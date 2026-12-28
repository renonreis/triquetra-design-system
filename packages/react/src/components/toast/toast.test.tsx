import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { axe } from '../../test/axe.js';
import { Toast, type ToastProps } from './toast.js';
import { createToaster, type Toaster } from './toaster.js';
import { ICON_PATHS } from '../../icons/icons.js';

const TYPES = ['success', 'error', 'info'] as const;

function setup(props: Partial<ToastProps> = {}) {
  const toaster = createToaster();
  render(
    <>
      <button type="button">Page</button>
      <Toast toaster={toaster} {...props} />
    </>,
  );
  return toaster;
}

/** Runs a call outside React, as an app does, and lets the toast settle. */
const call = (run: () => unknown) =>
  act(async () => {
    await run();
    await Promise.resolve();
  });

const toastOf = (text: string) => {
  const toast = screen.getByText(text).closest<HTMLElement>('[role="status"]');
  if (!toast) throw new Error(`Toast "${text}" not found`);
  return toast;
};

describe('Toast', () => {
  it('shows a toast from code outside React, without moving the focus', async () => {
    const toaster = setup();
    screen.getByRole('button', { name: 'Page' }).focus();
    expect(screen.queryByRole('status')).toBeNull();
    await call(() => toaster.success({ title: 'File saved', description: 'In Reports.' }));
    const toast = toastOf('File saved');
    expect(toast).toHaveTextContent('In Reports.');
    expect(screen.getByRole('button', { name: 'Page' })).toHaveFocus();
  });

  it('shows a toast that came before the component', async () => {
    const toaster = createToaster();
    toaster.error({ title: 'Payment failed' });
    render(<Toast toaster={toaster} />);
    expect(await screen.findByText('Payment failed')).toBeInTheDocument();
  });

  it.each([
    ['success', 'checkbox-circle-line', 'text-status-positive-fg'],
    ['error', 'close-circle-line', 'text-status-negative-fg'],
    ['info', 'information-line', 'text-status-informative-fg'],
  ] as const)('%s has its own icon and color', async (type, icon, color) => {
    const toaster = setup();
    await call(() => toaster[type]({ title: 'Message' }));
    const svg = toastOf('Message').querySelector(`[data-icon="${icon}"]`);
    expect(svg?.querySelector('path')).toHaveAttribute('d', ICON_PATHS[icon]);
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg?.parentElement).toHaveClass(color);
  });

  it('announces toasts politely, in a region that exists before them', async () => {
    const toaster = setup();
    const region = screen.getByRole('region', { name: 'Notifications (Alt+T)' });
    expect(region).toHaveAttribute('aria-live', 'polite');
    expect(region.parentElement).toBe(document.body);
    await call(() => toaster.info({ title: 'Link copied' }));
    expect(within(region).getByRole('status', { name: 'Link copied' })).toBeInTheDocument();
  });

  it('moves the focus with Alt+T only while there is a toast', async () => {
    const user = userEvent.setup();
    const toaster = setup();
    const page = screen.getByRole('button', { name: 'Page' });
    const press = () => call(() => user.keyboard('{Alt>}t{/Alt}'));
    page.focus();
    await press();
    expect(page).toHaveFocus();
    await call(() => toaster.error({ title: 'Payment failed' }));
    await press();
    expect(screen.getByRole('region')).toHaveFocus();

    act(() => {
      page.focus();
    });
    await call(() => {
      toaster.dismiss();
    });
    await waitFor(() => {
      expect(screen.queryByRole('status')).toBeNull();
    });
    await press();
    expect(page).toHaveFocus();
  });

  it('puts the newest toast first', async () => {
    const toaster = setup();
    await call(() => {
      toaster.info({ title: 'First' });
      toaster.info({ title: 'Second' });
    });
    expect(screen.getAllByRole('status')[0]).toBe(toastOf('Second'));
  });

  it('runs the action once and closes', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const toaster = setup();
    await call(() => toaster.info({ title: 'Archived', action: { label: 'Undo', onClick } }));
    await user.click(screen.getByRole('button', { name: 'Undo' }));
    expect(onClick).toHaveBeenCalledTimes(1);
    await waitFor(() => {
      expect(screen.queryByText('Archived')).toBeNull();
    });
  });

  it('closes with its button, with Escape and from code', async () => {
    const user = userEvent.setup();
    const toaster = setup();
    const ids: string[] = [];
    await call(() => {
      for (const title of ['One', 'Two', 'Three', 'Four', 'Five'])
        ids.push(toaster.error({ title }));
    });
    await user.click(within(toastOf('One')).getByRole('button', { name: 'Close' }));
    await waitFor(() => {
      expect(screen.queryByText('One')).toBeNull();
    });
    act(() => {
      toastOf('Two').focus();
    });
    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByText('Two')).toBeNull();
    });
    await call(() => {
      toaster.dismiss(ids[2]);
    });
    await waitFor(() => {
      expect(screen.queryByText('Three')).toBeNull();
    });
    expect(screen.getAllByRole('status')).toHaveLength(2);
    await call(() => {
      toaster.dismiss();
    });
    await waitFor(() => {
      expect(screen.queryByRole('status')).toBeNull();
    });
  });

  it('takes the texts of the app, its ref, props and className', async () => {
    const ref = createRef<HTMLDivElement>();
    const toaster = setup({
      ref,
      label: 'Avisos (Alt+T)',
      closeLabel: 'Fechar',
      id: 'toasts',
      className: 'p-6',
    } as Partial<ToastProps>);
    await call(() => toaster.success({ title: 'Salvo' }));
    expect(screen.getByRole('region', { name: 'Avisos (Alt+T)' })).toBe(ref.current);
    expect(ref.current).toHaveAttribute('id', 'toasts');
    expect(ref.current).toHaveClass('p-6');
    expect(ref.current).not.toHaveClass('p-4');
    expect(screen.getByRole('button', { name: 'Fechar' })).toBeInTheDocument();
  });

  it('needs a toaster made with createToaster', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<Toast toaster={{} as Toaster} />)).toThrow('createToaster()');
    spy.mockRestore();
  });

  it.each(TYPES)('has no axe violations: %s', async (type) => {
    const toaster = setup();
    await call(() =>
      toaster[type]({
        title: 'Message',
        description: 'More about it.',
        action: { label: 'Undo', onClick: () => {} },
      }),
    );
    expect(await axe(document.body)).toHaveNoViolations();
  });

  it('has no axe violations while empty', async () => {
    setup();
    expect(await axe(document.body)).toHaveNoViolations();
  });
});

describe('how long a toast stays', () => {
  const wait = (ms: number) =>
    act(async () => {
      await vi.advanceTimersByTimeAsync(ms);
    });
  const start = () => {
    vi.useFakeTimers();
    return setup();
  };

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it.each(['success', 'info'] as const)('%s leaves after 8 seconds', async (type) => {
    const toaster = start();
    await call(() => toaster[type]({ title: 'Message' }));
    await wait(7800);
    expect(screen.getByText('Message')).toBeInTheDocument();
    await wait(400);
    expect(screen.queryByText('Message')).toBeNull();
  });

  it.each(TYPES)('%s with an action never leaves by itself', async (type) => {
    const toaster = start();
    await call(() =>
      toaster[type]({ title: 'Message', action: { label: 'Undo', onClick: () => {} } }),
    );
    await wait(60 * 60 * 1000);
    expect(screen.getByText('Message')).toBeInTheDocument();
  });

  it('an error never leaves by itself', async () => {
    const toaster = start();
    await call(() => toaster.error({ title: 'Payment failed' }));
    await wait(60 * 60 * 1000);
    expect(screen.getByText('Payment failed')).toBeInTheDocument();
  });

  it.each([
    [
      'the pointer is on it',
      () => fireEvent.mouseEnter(toastOf('Saved')),
      () => fireEvent.mouseLeave(screen.getByRole('region')),
    ],
    [
      'the focus is in it',
      () => {
        within(toastOf('Saved')).getByRole('button').focus();
      },
      () => {
        screen.getByRole('button', { name: 'Page' }).focus();
      },
    ],
    [
      'the tab of the page is hidden',
      () => {
        vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('hidden');
        fireEvent(document, new Event('visibilitychange'));
      },
      () => {
        vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('visible');
        fireEvent(document, new Event('visibilitychange'));
      },
    ],
  ])('the time stops while %s', async (_case, stop, resume) => {
    const toaster = start();
    await call(() => toaster.success({ title: 'Saved' }));
    await wait(5000);
    await call(stop);
    await wait(60_000);
    expect(screen.getByText('Saved')).toBeInTheDocument();
    await call(resume);
    await wait(2500);
    expect(screen.getByText('Saved')).toBeInTheDocument();
    await wait(1000);
    expect(screen.queryByText('Saved')).toBeNull();
  });
});
