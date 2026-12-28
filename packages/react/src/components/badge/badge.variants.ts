import { tv, type VariantProps } from '../../tv.js';

export const badgeVariants = tv({
  slots: {
    root: [
      'inline-flex shrink-0 items-center justify-center gap-1',
      'rounded-full border px-2 font-body font-medium whitespace-nowrap',
      // An icon passed as a direct child keeps its size next to the text.
      '[&>svg]:shrink-0',
    ],
    dot: 'size-2 shrink-0 rounded-full bg-current forced-colors:border-4',
  },
  variants: {
    tone: {
      neutral: { root: 'border-border-default bg-bg-subtle text-fg-muted' },
      positive: {
        root: 'border-status-positive-border bg-status-positive-bg text-status-positive-fg',
      },
      warning: {
        root: 'border-status-warning-border bg-status-warning-bg text-status-warning-fg',
      },
      negative: {
        root: 'border-status-negative-border bg-status-negative-bg text-status-negative-fg',
      },
      informative: {
        root: 'border-status-informative-border bg-status-informative-bg text-status-informative-fg',
      },
      notice: {
        root: 'border-status-notice-border bg-status-notice-bg text-status-notice-fg',
      },
      highlight: {
        root: 'border-status-highlight-border bg-status-highlight-bg text-status-highlight-fg',
      },
    },
    size: {
      sm: { root: 'h-5 text-xs leading-4 [&>svg]:size-3' },
      md: { root: 'h-6 text-sm leading-5 [&>svg]:size-4' },
    },
    // `soft` is the tone variant above. `strong` fills the badge (compound variants below); its
    // border takes the fill's color, so the box keeps its size.
    emphasis: { soft: {}, strong: {} },
  },
  compoundVariants: [
    {
      emphasis: 'strong',
      tone: 'neutral',
      class: { root: 'border-bg-inverse bg-bg-inverse text-fg-inverse' },
    },
    {
      emphasis: 'strong',
      tone: 'positive',
      class: {
        root: 'border-status-positive-bg-strong bg-status-positive-bg-strong text-status-positive-fg-on-strong',
      },
    },
    {
      emphasis: 'strong',
      tone: 'warning',
      class: {
        root: 'border-status-warning-bg-strong bg-status-warning-bg-strong text-status-warning-fg-on-strong',
      },
    },
    {
      emphasis: 'strong',
      tone: 'negative',
      class: {
        root: 'border-status-negative-bg-strong bg-status-negative-bg-strong text-status-negative-fg-on-strong',
      },
    },
    {
      emphasis: 'strong',
      tone: 'informative',
      class: {
        root: 'border-status-informative-bg-strong bg-status-informative-bg-strong text-status-informative-fg-on-strong',
      },
    },
    {
      emphasis: 'strong',
      tone: 'notice',
      class: {
        root: 'border-status-notice-bg-strong bg-status-notice-bg-strong text-status-notice-fg-on-strong',
      },
    },
    {
      emphasis: 'strong',
      tone: 'highlight',
      class: {
        root: 'border-status-highlight-bg-strong bg-status-highlight-bg-strong text-status-highlight-fg-on-strong',
      },
    },
  ],
  defaultVariants: { tone: 'neutral', size: 'md', emphasis: 'soft' },
});

export type BadgeVariants = VariantProps<typeof badgeVariants>;
