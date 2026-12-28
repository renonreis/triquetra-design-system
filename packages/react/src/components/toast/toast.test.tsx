import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { createRef, type ComponentProps } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { axe } from '../../test/axe.js';
import { ICON_PATHS } from '../../icons/icons.js';
import { Toast } from './toast.js';
import { createToaster, type ToastOptions, type ToastStore } from './toaster.js';

const TYPES = ['success', 'error', 'info'] as const;
const HOUR = 3_600_000;

let toaster: ToastStore;
beforeEach(() => {
  vi.useFakeTimers();
  toaster = createToaster();
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

const wait = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));
const show = async (type: keyof ToastStore, options: ToastOptions) => {
  toaster[type](options);
  await wait(50);
};
const setup = async (props: Partial<ComponentProps<typeof Toast.Toaster>> = {}) => {
  const result = render(
    <>
      <button type="button">Page</button>
      <Toast.Toaster toaster={toaster} {...props} />
    </>,
  );
  await wait(50);
  return result;
};
const region = () => screen.getByRole('region');
const titles = () =>
  screen
    .queryAllByRole('status')
    .map((toast) => toast.querySelector('[data-part="title"]')?.textContent);
const button = (name: string) => screen.getByRole('button', { name });
const altT = async () => {
  fireEvent.keyDown(document.activeElement ?? document.body, {
    altKey: true,
    code: 'KeyT',
    key: 't',
  });
  await wait(50);
};

describe('Toast', () => {
  it.each([
    ['success', 'positive', 'checkbox-circle-line'],
    ['error', 'negative', 'close-circle-line'],
    ['info', 'informative', 'information-line'],
  ] as const)('shows a %s from code outside React (AC-1)', async (type, tone, icon) => {
    await setup();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    await show(type, { title: 'Report', description: 'It has 3 pages.' });
    const toast = screen.getByRole('status', { name: 'Report' });
    expect(toast).toHaveAccessibleDescription('It has 3 pages.');
    expect(toast).toHaveClass(`bg-status-${tone}-bg`, `text-status-${tone}-fg`);
    expect(toast.querySelector('path')).toHaveAttribute('d', ICON_PATHS[icon]);
    expect(region()).toContainElement(toast);
  });

  it('shows what was asked before the toaster was in the page (AC-1)', async () => {
    toaster.success({ title: 'Link copied' });
    await setup();
    expect(titles()).toEqual(['Link copied']);
  });

  it('runs the action once and closes the toast (AC-2)', async () => {
    await setup();
    const onClick = vi.fn();
    await show('success', { title: 'Project archived', action: { label: 'Undo', onClick } });
    fireEvent.click(button('Undo'));
    await wait(500);
    expect(onClick).toHaveBeenCalledOnce();
    expect(titles()).toEqual([]);
  });

  it.each(['success', 'info'] as const)('a %s leaves after 5 seconds (AC-3)', async (type) => {
    await setup();
    await show(type, { title: 'Link copied' });
    await wait(4500);
    expect(titles()).toEqual(['Link copied']);
    await wait(1000);
    expect(titles()).toEqual([]);
  });

  it('a failure stays until someone closes it (AC-3)', async () => {
    await setup();
    await show('error', { title: 'Payment failed' });
    await wait(HOUR);
    expect(titles()).toEqual(['Payment failed']);
    fireEvent.click(button('Close'));
    await wait(500);
    expect(titles()).toEqual([]);
  });

  it('a failure stays after the pointer and the focus leave it (AC-3)', async () => {
    await setup();
    await show('error', { title: 'Payment failed' });
    fireEvent.mouseEnter(region());
    await wait(50);
    fireEvent.mouseLeave(region());
    await altT();
    act(() => {
      button('Page').focus();
    });
    await wait(HOUR);
    expect(titles()).toEqual(['Payment failed']);
  });

  it.each(TYPES)('a %s with an action stays until someone acts on it (AC-3)', async (type) => {
    await setup();
    await show(type, { title: 'Project archived', action: { label: 'Undo', onClick: vi.fn() } });
    await wait(HOUR);
    expect(titles()).toEqual(['Project archived']);
    fireEvent.click(button('Undo'));
    await wait(500);
    expect(titles()).toEqual([]);
  });

  describe('stops the 5 seconds (AC-4)', () => {
    const hide = (state: 'hidden' | 'visible') => {
      vi.spyOn(document, 'visibilityState', 'get').mockReturnValue(state);
      fireEvent(document, new Event('visibilitychange'));
    };
    it.each<[string, () => unknown, () => unknown]>([
      [
        'under the pointer',
        () => fireEvent.mouseEnter(region()),
        () => fireEvent.mouseLeave(region()),
      ],
      [
        'with the focus',
        altT,
        () => {
          act(() => {
            button('Page').focus();
          });
        },
      ],
      [
        'in a hidden tab',
        () => {
          hide('hidden');
        },
        () => {
          hide('visible');
        },
      ],
    ])('%s', async (_case, stop, go) => {
      await setup();
      await show('info', { title: 'Export started' });
      await wait(3000);
      await stop();
      await wait(HOUR);
      expect(titles()).toEqual(['Export started']);
      await go();
      await wait(1000);
      expect(titles()).toEqual(['Export started']);
      await wait(1500);
      expect(titles()).toEqual([]);
    });
  });

  it('shows three at a time, and the others when there is a place (AC-5)', async () => {
    await setup();
    for (const title of ['A', 'B', 'C', 'D']) await show('error', { title });
    expect(titles()).toEqual(['C', 'B', 'A']);
    fireEvent.click(within(screen.getByRole('status', { name: 'A' })).getByRole('button'));
    await wait(500);
    expect(titles()).toEqual(['D', 'C', 'B']);
  });

  describe('focus (AC-6)', () => {
    it.each(TYPES)('a %s never takes it', async (type) => {
      await setup();
      act(() => {
        button('Page').focus();
      });
      await show(type, { title: 'Report', action: { label: 'Undo', onClick: vi.fn() } });
      await wait(HOUR);
      expect(button('Page')).toHaveFocus();
    });

    it('Alt+T goes to the newest toast and Escape closes it, back to where it was', async () => {
      await setup();
      act(() => {
        button('Page').focus();
      });
      await show('error', { title: 'Old' });
      await show('error', { title: 'New' });
      await altT();
      expect(screen.getByRole('status', { name: 'New' })).toHaveFocus();
      for (const left of [['Old'], []]) {
        fireEvent.keyDown(document.activeElement as Element, { key: 'Escape' });
        await wait(500);
        expect(titles()).toEqual(left);
      }
      expect(button('Page')).toHaveFocus();
    });

    it('Alt+T with no toast leaves it where it is', async () => {
      await setup();
      act(() => {
        button('Page').focus();
      });
      await altT();
      expect(button('Page')).toHaveFocus();
    });

    it('does not go back in the middle of a press on something else', async () => {
      await setup();
      act(() => {
        button('Page').focus();
      });
      await show('error', { title: 'Payment failed' });
      await altT();
      const toast = screen.getByRole('status');
      const back = vi.spyOn(button('Page'), 'focus');
      // A browser tells the toast that it lost the focus before it gives it to what was pressed.
      vi.spyOn(document, 'activeElement', 'get').mockReturnValue(document.body);
      fireEvent.blur(toast, { relatedTarget: region().ownerDocument.createElement('input') });
      await wait(50);
      expect(back).not.toHaveBeenCalled();
    });

    it('goes where the person takes it, not back to where it was', async () => {
      await setup();
      const { unmount } = render(<input />);
      const field = screen.getByRole('textbox');
      act(() => {
        button('Page').focus();
      });
      await show('error', { title: 'Payment failed' });
      await altT();
      act(() => {
        field.focus();
      });
      await wait(50);
      expect(field).toHaveFocus();
      unmount();
    });
  });

  it('names the region and the close button, also in another language (AC-7)', async () => {
    const { unmount } = await setup();
    expect(region()).toHaveAccessibleName('Notifications (Alt+T)');
    expect(region()).toHaveAttribute('aria-live', 'polite');
    unmount();
    await setup({ label: 'Avisos', closeLabel: 'Fechar' });
    await show('success', { title: 'Link copiado' });
    expect(region()).toHaveAccessibleName('Avisos (Alt+T)');
    expect(button('Fechar')).toBeInTheDocument();
  });

  it('renders in body, forwards its ref, spreads props and merges className (AC-8)', async () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = await setup({
      ref,
      lang: 'en',
      className: 'sm:max-w-md',
    });
    expect(ref.current).toBe(region());
    expect(container).not.toContainElement(region());
    expect(region()).toHaveAttribute('lang', 'en');
    expect(region()).toHaveClass('sm:max-w-md', 'start-4');
    expect(region()).not.toHaveClass('sm:max-w-sm');
  });

  it('throws for a toaster that createToaster did not make (AC-8)', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const other = { success: vi.fn(), error: vi.fn(), info: vi.fn() };
    expect(() => render(<Toast.Toaster toaster={other} />)).toThrow('createToaster()');
  });

  it.each(TYPES)('has no axe violations: %s (AC-7)', async (type) => {
    await setup();
    await show(type, { title: 'Report' });
    await show(type, {
      title: 'Project archived',
      description: 'Nobody can change it.',
      action: { label: 'Undo', onClick: vi.fn() },
    });
    vi.useRealTimers();
    expect(
      await axe(document.body, { rules: { region: { enabled: false } } }),
    ).toHaveNoViolations();
  });

  it('has no axe violations with no toast (AC-7)', async () => {
    await setup();
    vi.useRealTimers();
    expect(await axe(region())).toHaveNoViolations();
  });
});
