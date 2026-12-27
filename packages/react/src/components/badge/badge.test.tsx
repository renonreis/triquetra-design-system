import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it } from 'vitest';
import { axe } from '../../test/axe.js';
import { Icon } from '../../icons/icons.js';
import { Badge, type BadgeProps } from './badge.js';
import { badgeVariants } from './badge.variants.js';

const TONES = [
  'neutral',
  'positive',
  'warning',
  'negative',
  'informative',
  'notice',
  'highlight',
] as const;

describe('Badge', () => {
  it('renders a span with its text, neutral and md by default (AC-6)', () => {
    render(<Badge>Draft</Badge>);
    const badge = screen.getByText('Draft');
    expect(badge.tagName).toBe('SPAN');
    expect(badge).toHaveClass('bg-bg-subtle', 'text-fg-muted', 'border-border-default', 'h-6');
  });

  it('applies the tone and size (AC-6, AC-8)', () => {
    render(
      <Badge tone="negative" size="sm">
        Failed
      </Badge>,
    );
    expect(screen.getByText('Failed')).toHaveClass(
      'bg-status-negative-bg',
      'text-status-negative-fg',
      'border-status-negative-border',
      'h-5',
      'text-xs',
    );
  });

  it.each(TONES)('maps the %s tone to its status tokens (AC-8)', (tone) => {
    const [bg, fg, border] =
      tone === 'neutral'
        ? ['bg-bg-subtle', 'text-fg-muted', 'border-border-default']
        : [`bg-status-${tone}-bg`, `text-status-${tone}-fg`, `border-status-${tone}-border`];
    render(<Badge tone={tone}>Label</Badge>);
    expect(screen.getByText('Label')).toHaveClass(bg, fg, border, 'border', 'rounded-full');
  });

  it.each([
    ['sm', 'h-5', 'text-xs', 'leading-4'],
    ['md', 'h-6', 'text-sm', 'leading-5'],
  ] as const)('sizes %s with its height and text (AC-8)', (size, height, text, leading) => {
    render(<Badge size={size}>Label</Badge>);
    expect(screen.getByText('Label')).toHaveClass(height, text, leading, 'px-2', 'font-medium');
  });

  it('forwards its ref and spreads props (AC-6)', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Badge ref={ref} id="status" data-testid="badge" aria-hidden="true">
        Paid
      </Badge>,
    );
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
    expect(ref.current).toHaveAttribute('id', 'status');
    expect(ref.current).toHaveAttribute('data-testid', 'badge');
    expect(ref.current).toHaveAttribute('aria-hidden', 'true');
  });

  it('merges className through tv (AC-6)', () => {
    render(<Badge className="ml-auto px-3">Paid</Badge>);
    const badge = screen.getByText('Paid');
    expect(badge).toHaveClass('ml-auto', 'px-3');
    expect(badge).not.toHaveClass('px-2');
  });

  it('is static: no role, not focusable, skipped by Tab (AC-7)', async () => {
    const user = userEvent.setup();
    render(
      <>
        <button type="button">Before</button>
        <Badge>Draft</Badge>
        <button type="button">After</button>
      </>,
    );
    const badge = screen.getByText('Draft');
    expect(badge).not.toHaveAttribute('role');
    expect(badge).not.toHaveAttribute('tabindex');
    await user.tab();
    expect(screen.getByRole('button', { name: 'Before' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
  });

  it('sets no aria attribute of its own (AC-7)', () => {
    render(<Badge tone="positive">Paid</Badge>);
    const names = [...screen.getByText('Paid').attributes].map((a) => a.name);
    expect(names.filter((n) => n.startsWith('aria-'))).toEqual([]);
  });

  it('does not take asChild (AC-6)', () => {
    // @ts-expect-error asChild is not part of BadgeProps
    const props: BadgeProps = { asChild: true };
    expect(props).toBeDefined();
  });

  it('keeps hidden context in the text of a count (AC-7)', () => {
    render(
      <Badge>
        3<span className="sr-only"> unread messages</span>
      </Badge>,
    );
    expect(screen.getByText('3').textContent).toBe('3 unread messages');
  });

  const cases: [string, BadgeProps][] = [
    ...TONES.map((tone): [string, BadgeProps] => [`${tone} md`, { tone, children: tone }]),
    ['neutral sm', { size: 'sm', children: 'Draft' }],
    [
      'count',
      {
        tone: 'negative',
        children: (
          <>
            12<span className="sr-only"> failed jobs</span>
          </>
        ),
      },
    ],
  ];

  it.each(cases)('has no axe violations: %s (AC-9)', async (_name, props) => {
    const { container } = render(<Badge {...props} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  describe('emphasis, dot and icons (spec 0011)', () => {
    const strong = (tone: (typeof TONES)[number]) =>
      tone === 'neutral'
        ? ['bg-bg-inverse', 'text-fg-inverse', 'border-bg-inverse']
        : [
            `bg-status-${tone}-bg-strong`,
            `text-status-${tone}-fg-on-strong`,
            `border-status-${tone}-bg-strong`,
          ];

    it('is soft by default: the tone look, no strong class (AC-7)', () => {
      render(<Badge tone="positive">Active</Badge>);
      const badge = screen.getByText('Active');
      expect(badge).toHaveClass('bg-status-positive-bg');
      expect(badge.className).not.toMatch(/strong|inverse/);
    });

    it.each(TONES)('fills the %s tone with its strong tokens (AC-7)', (tone) => {
      render(
        <Badge tone={tone} emphasis="strong">
          Label
        </Badge>,
      );
      const badge = screen.getByText('Label');
      expect(badge).toHaveClass(...strong(tone), 'border', 'rounded-full', 'h-6');
      // The soft classes are merged away, never left next to the strong ones.
      const soft = tone === 'neutral' ? 'bg-bg-subtle' : `bg-status-${tone}-bg`;
      expect(badge).not.toHaveClass(soft);
    });

    it('keeps the size in the strong look (AC-7)', () => {
      render(
        <Badge tone="negative" emphasis="strong" size="sm">
          Failed
        </Badge>,
      );
      expect(screen.getByText('Failed')).toHaveClass('h-5', 'text-xs', 'leading-4');
    });

    it('draws no dot by default (AC-8)', () => {
      render(<Badge>Draft</Badge>);
      expect(screen.getByText('Draft').querySelector('[data-part="dot"]')).toBeNull();
    });

    it('draws a decorative dot before the children, in the text color (AC-8)', () => {
      render(
        <Badge tone="negative" emphasis="strong" dot>
          Failed
        </Badge>,
      );
      const badge = screen.getByText('Failed');
      const dot = badge.firstElementChild;
      expect(dot).toHaveAttribute('data-part', 'dot');
      expect(dot).toHaveAttribute('aria-hidden', 'true');
      expect(dot?.tagName).toBe('SPAN');
      expect(dot).toHaveClass('size-2', 'shrink-0', 'rounded-full', 'bg-current');
      expect(badge.textContent).toBe('Failed');
    });

    it.each([
      ['sm', '[&>svg]:size-3'],
      ['md', '[&>svg]:size-4'],
    ] as const)('sizes a direct svg child for %s and never shrinks it (AC-8)', (size, cls) => {
      render(
        <Badge size={size} tone="informative">
          <Icon name="information-line" />
          Info
        </Badge>,
      );
      const badge = screen.getByText('Info');
      expect(badge).toHaveClass(cls, '[&>svg]:shrink-0');
      expect(badge.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    });

    it('exports the emphasis variant and the dot slot in badgeVariants (AC-7, AC-8)', () => {
      const styles = badgeVariants({ tone: 'warning', emphasis: 'strong' });
      expect(styles.root()).toContain('bg-status-warning-bg-strong');
      expect(styles.dot()).toContain('bg-current');
    });

    const strongCases: [string, BadgeProps][] = [
      ...TONES.map((tone): [string, BadgeProps] => [
        `strong ${tone}`,
        { tone, emphasis: 'strong', children: tone },
      ]),
      [
        'strong negative with dot',
        { tone: 'negative', emphasis: 'strong', dot: true, children: 'Failed' },
      ],
      ['soft neutral sm with dot', { size: 'sm', dot: true, children: 'Draft' }],
      [
        'strong informative with icon',
        {
          tone: 'informative',
          emphasis: 'strong',
          children: (
            <>
              <Icon name="information-line" />
              Info
            </>
          ),
        },
      ],
    ];

    it.each(strongCases)('has no axe violations: %s (AC-11)', async (_name, props) => {
      const { container } = render(<Badge {...props} />);
      expect(await axe(container)).toHaveNoViolations();
    });
  });
});
