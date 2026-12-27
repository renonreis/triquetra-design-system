import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, type ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { axe } from '../../test/axe.js';
import { Alert, type AlertRootProps } from './alert.js';
import { alertVariants } from './alert.variants.js';
import { Button } from '../button/index.js';
import { ICON_PATHS } from '../../icons/icons.js';

const TONES = [
  'neutral',
  'positive',
  'warning',
  'negative',
  'informative',
  'notice',
  'highlight',
] as const;

const part = (container: HTMLElement, name: string) =>
  container.querySelector(`[data-scope="alert"][data-part="${name}"]`);

function Full({
  description = true,
  indicator = true,
  ...props
}: AlertRootProps & {
  description?: boolean;
  indicator?: boolean;
}) {
  return (
    <Alert.Root {...props}>
      {indicator ? <Alert.Indicator /> : null}
      <Alert.Content>
        <Alert.Title>Payment failed</Alert.Title>
        {description ? <Alert.Description>Your card was declined.</Alert.Description> : null}
      </Alert.Content>
    </Alert.Root>
  );
}

describe('Alert', () => {
  it('renders the title and description in a div, informative by default (AC-6)', () => {
    const { container } = render(<Full />);
    const root = part(container, 'root');
    expect(root?.tagName).toBe('DIV');
    expect(root).toHaveClass(
      'bg-status-informative-bg',
      'text-status-informative-fg',
      'border-status-informative-border',
    );
    expect(screen.getByText('Payment failed').tagName).toBe('P');
    expect(screen.getByText('Your card was declined.').tagName).toBe('DIV');
  });

  it.each(TONES)('maps the %s tone to its tokens (AC-8)', (tone) => {
    const [bg, fg, border] =
      tone === 'neutral'
        ? ['bg-bg-subtle', 'text-fg-default', 'border-border-default']
        : [`bg-status-${tone}-bg`, `text-status-${tone}-fg`, `border-status-${tone}-border`];
    const { container } = render(<Full tone={tone} />);
    expect(part(container, 'root')).toHaveClass(bg, fg, border, 'border', 'rounded-surface', 'p-4');
  });

  it.each([
    ['informative', 'info', 'information-line'],
    ['neutral', 'info', 'information-line'],
    ['positive', 'check', 'checkbox-circle-line'],
    ['warning', 'warning', 'alert-line'],
    ['negative', 'error', 'close-circle-line'],
    ['notice', 'megaphone-line', 'megaphone-line'],
    ['highlight', 'star-line', 'star-line'],
  ] as const)(
    'the %s tone shows the %s icon, Remix %s (AC-7, AC-9; spec 0011)',
    (tone, icon, remix) => {
      const { container } = render(<Full tone={tone} />);
      const svg = part(container, 'indicator')?.querySelector('svg');
      expect(svg).toHaveAttribute('data-icon', icon);
      expect(svg).toHaveAttribute('aria-hidden', 'true');
      expect(svg?.querySelector('path')).toHaveAttribute('d', ICON_PATHS[remix]);
    },
  );

  it('renders custom indicator children instead of the tone icon (AC-7)', () => {
    const { container } = render(
      <Alert.Root>
        <Alert.Indicator>
          <svg data-testid="custom" />
        </Alert.Indicator>
      </Alert.Root>,
    );
    const indicator = part(container, 'indicator');
    expect(indicator?.querySelector('[data-testid="custom"]')).not.toBeNull();
    expect(indicator?.querySelector('[data-icon]')).toBeNull();
    expect(indicator).toHaveAttribute('aria-hidden', 'true');
  });

  it('forwards refs on every part and spreads props (AC-6)', () => {
    const refs = {
      root: createRef<HTMLDivElement>(),
      indicator: createRef<HTMLSpanElement>(),
      content: createRef<HTMLDivElement>(),
      title: createRef<HTMLParagraphElement>(),
      description: createRef<HTMLDivElement>(),
    };
    render(
      <Alert.Root ref={refs.root} id="notice" data-testid="alert">
        <Alert.Indicator ref={refs.indicator} data-x="i" />
        <Alert.Content ref={refs.content} data-x="c">
          <Alert.Title ref={refs.title} id="t">
            Saved
          </Alert.Title>
          <Alert.Description ref={refs.description} data-x="d">
            Done.
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>,
    );
    expect(refs.root.current).toBeInstanceOf(HTMLDivElement);
    expect(refs.root.current).toHaveAttribute('id', 'notice');
    expect(refs.root.current).toHaveAttribute('data-testid', 'alert');
    expect(refs.indicator.current).toBeInstanceOf(HTMLSpanElement);
    expect(refs.indicator.current).toHaveAttribute('data-x', 'i');
    expect(refs.content.current).toHaveAttribute('data-x', 'c');
    expect(refs.title.current).toBeInstanceOf(HTMLParagraphElement);
    expect(refs.title.current).toHaveAttribute('id', 't');
    expect(refs.description.current).toHaveAttribute('data-x', 'd');
  });

  it('keeps data-scope and data-part on every part (AC-6)', () => {
    const { container } = render(<Full data-part="other" />);
    for (const name of ['root', 'indicator', 'content', 'title', 'description']) {
      expect(part(container, name)).not.toBeNull();
    }
  });

  it('merges className through tv (AC-6)', () => {
    const { container } = render(<Full className="mt-4 p-6" />);
    const root = part(container, 'root');
    expect(root).toHaveClass('mt-4', 'p-6');
    expect(root).not.toHaveClass('p-4');
  });

  it('title takes asChild for a heading (AC-6)', () => {
    render(
      <Alert.Root>
        <Alert.Title asChild>
          <h2>Payment failed</h2>
        </Alert.Title>
      </Alert.Root>,
    );
    expect(screen.getByRole('heading', { level: 2, name: 'Payment failed' })).toHaveClass(
      'font-semibold',
    );
  });

  it('sets no role or aria attribute on the root by default (AC-7)', () => {
    const { container } = render(<Full />);
    const root = part(container, 'root');
    expect(root).not.toHaveAttribute('role');
    const names = [...(root?.attributes ?? [])].map((a) => a.name);
    expect(names.filter((n) => n.startsWith('aria-'))).toEqual([]);
  });

  it.each(['status', 'alert'] as const)('passes role="%s" through (AC-7)', (role) => {
    render(<Full role={role} tone="negative" />);
    expect(screen.getByRole(role)).toHaveTextContent('Payment failed');
  });

  it('is not focusable: Tab skips it (AC-7)', async () => {
    const user = userEvent.setup();
    render(
      <>
        <button type="button">Before</button>
        <Full />
        <button type="button">After</button>
      </>,
    );
    await user.tab();
    expect(screen.getByRole('button', { name: 'Before' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
  });

  it.each(['Indicator', 'Content', 'Title', 'Description', 'Actions'] as const)(
    'throws when Alert.%s is outside Alert.Root (AC-6)',
    (name) => {
      const Part = Alert[name] as (props: { children?: ReactNode }) => ReactNode;
      const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
      expect(() => render(<Part />)).toThrow(`<Alert.${name}> must be used inside <Alert.Root>.`);
      spy.mockRestore();
    },
  );

  const cases: [string, Parameters<typeof Full>[0]][] = [
    ...TONES.map((tone): [string, Parameters<typeof Full>[0]] => [tone, { tone }]),
    ['title only', { tone: 'positive', description: false }],
    ['without indicator', { tone: 'warning', indicator: false }],
  ];

  it.each(cases)('has no axe violations: %s (AC-9)', async (_name, props) => {
    const { container } = render(<Full {...props} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('falls back to the informative look and icon when tone is undefined (AC-6, AC-7)', () => {
    const { container } = render(<Full tone={undefined} />);
    expect(part(container, 'root')).toHaveClass('bg-status-informative-bg');
    expect(part(container, 'indicator')?.querySelector('svg')).toHaveAttribute('data-icon', 'info');
  });

  it('keeps the indicator hidden even when the caller passes aria-hidden="false" (AC-7)', () => {
    const { container } = render(
      <Alert.Root>
        <Alert.Indicator aria-hidden="false" />
      </Alert.Root>,
    );
    expect(part(container, 'indicator')).toHaveAttribute('aria-hidden', 'true');
  });

  it('exports alertVariants with one slot per part (AC-6)', () => {
    const styles = alertVariants({ tone: 'negative' });
    expect(styles.root()).toContain('bg-status-negative-bg');
    expect(styles.indicator()).toContain('size-5');
    expect(styles.content()).toContain('gap-1');
    expect(styles.title()).toContain('font-semibold');
    expect(typeof styles.description()).toBe('string');
  });

  it('accepts block content in the description without axe violations (AC-6, AC-9)', async () => {
    const { container } = render(
      <Alert.Root tone="warning">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>Fix these fields</Alert.Title>
          <Alert.Description>
            <ul>
              <li>Email is required.</li>
              <li>Password is too short.</li>
            </ul>
          </Alert.Description>
        </Alert.Content>
      </Alert.Root>,
    );
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(await axe(container)).toHaveNoViolations();
  });

  describe('actions (AC-13 to AC-15)', () => {
    const withActions = (props: AlertRootProps) => (
      <Alert.Root {...props}>
        <Alert.Content>
          <Alert.Title>Payment failed</Alert.Title>
          <Alert.Description>Your card was declined.</Alert.Description>
          <Alert.Actions data-part="other">
            <Button size="sm">Update card</Button>
            <Button size="sm">Contact support</Button>
          </Alert.Actions>
        </Alert.Content>
      </Alert.Root>
    );

    it('holds the buttons after the description, in the order of the keyboard', async () => {
      const user = userEvent.setup();
      const { container } = render(withActions({}));
      const actions = part(container, 'actions');
      expect(part(container, 'description')?.nextElementSibling).toBe(actions);
      for (const name of ['Update card', 'Contact support']) {
        await user.tab();
        expect(screen.getByRole('button', { name })).toHaveFocus();
        expect(actions).toContainElement(screen.getByRole('button', { name }));
      }
    });

    it('forwards its ref, spreads props and merges className', () => {
      const ref = createRef<HTMLDivElement>();
      const { container } = render(
        <Alert.Root>
          <Alert.Actions ref={ref} id="actions" className="mt-4" />
        </Alert.Root>,
      );
      expect(ref.current).toBe(part(container, 'actions'));
      expect(ref.current).toHaveAttribute('id', 'actions');
      expect(ref.current).toHaveClass('mt-4', 'flex-wrap');
      expect(ref.current).not.toHaveClass('mt-2');
    });

    it.each(TONES)(
      '%s: only the strong look changes the ring, to the color of its text',
      (tone) => {
        const ring = (emphasis: 'soft' | 'strong') =>
          alertVariants({ tone, emphasis })
            .actions()
            .match(/\S*outline\S*/g);
        const text = tone === 'neutral' ? 'fg-inverse' : `status-${tone}-fg-on-strong`;
        expect(ring('soft')).toBeNull();
        expect(ring('strong')).toEqual([`**:focus-visible:outline-${text}`]);
      },
    );

    it.each(TONES)('has no axe violations: %s', async (tone) => {
      const { container } = render(withActions({ tone }));
      expect(await axe(container)).toHaveNoViolations();
    });
  });

  describe('emphasis (spec 0011)', () => {
    const strong = (tone: (typeof TONES)[number]) =>
      tone === 'neutral'
        ? ['bg-bg-inverse', 'text-fg-inverse', 'border-bg-inverse']
        : [
            `bg-status-${tone}-bg-strong`,
            `text-status-${tone}-fg-on-strong`,
            `border-status-${tone}-bg-strong`,
          ];

    it('is soft by default: the tone look, no strong class (AC-7)', () => {
      const { container } = render(<Full tone="negative" />);
      const root = part(container, 'root');
      expect(root).toHaveClass('bg-status-negative-bg');
      expect(root?.className).not.toMatch(/strong|inverse/);
    });

    it.each(TONES)('fills the %s tone with its strong tokens (AC-7)', (tone) => {
      const { container } = render(<Full tone={tone} emphasis="strong" />);
      const root = part(container, 'root');
      expect(root).toHaveClass(...strong(tone), 'border', 'rounded-surface', 'p-4');
      // The soft classes are merged away, never left next to the strong ones.
      const soft = tone === 'neutral' ? 'bg-bg-subtle' : `bg-status-${tone}-bg`;
      expect(root).not.toHaveClass(soft);
    });

    it.each([
      ['informative', 'info', 'information-line'],
      ['neutral', 'info', 'information-line'],
      ['positive', 'check', 'checkbox-circle-line'],
      ['warning', 'warning', 'alert-line'],
      ['negative', 'error', 'close-circle-line'],
      ['notice', 'megaphone-line', 'megaphone-line'],
      ['highlight', 'star-line', 'star-line'],
    ] as const)(
      'keeps the %s icon in the strong look, colored by the text (AC-7)',
      (tone, dataIcon, name) => {
        const { container } = render(<Full tone={tone} emphasis="strong" />);
        const svg = part(container, 'indicator')?.querySelector('svg');
        expect(svg).toHaveAttribute('data-icon', dataIcon);
        expect(svg).toHaveAttribute('fill', 'currentColor');
        expect(svg?.querySelector('path')).toHaveAttribute('d', ICON_PATHS[name]);
      },
    );

    it.each(TONES)('has no axe violations: strong %s (AC-11)', async (tone) => {
      const { container } = render(<Full tone={tone} emphasis="strong" />);
      expect(await axe(container)).toHaveNoViolations();
    });

    it('exports the emphasis variant in alertVariants (AC-7)', () => {
      expect(alertVariants({ tone: 'warning', emphasis: 'strong' }).root()).toContain(
        'bg-status-warning-bg-strong',
      );
    });
  });
});
