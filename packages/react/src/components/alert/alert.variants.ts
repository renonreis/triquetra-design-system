import { tv, type VariantProps } from '../../tv.js';

export const alertVariants = tv({
  slots: {
    root: 'flex w-full items-start gap-3 rounded-surface border p-4 font-body text-sm leading-5',
    indicator: 'flex size-5 shrink-0 items-center justify-center',
    content: 'flex min-w-0 flex-1 flex-col gap-1',
    title: 'font-semibold',
    description: 'font-regular',
    actions: 'mt-2 flex flex-wrap gap-2',
  },
  variants: {
    tone: {
      neutral: { root: 'border-border-default bg-bg-subtle text-fg-default' },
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
    // `soft` is the tone variant above. `strong` fills the alert (compound variants below); its
    // border takes the fill's color, so the box keeps its size. The focus ring of the actions takes
    // the text's color: `border.focus` almost disappears on the fill.
    emphasis: { soft: {}, strong: {} },
  },
  compoundVariants: [
    {
      emphasis: 'strong',
      tone: 'neutral',
      class: {
        root: 'border-bg-inverse bg-bg-inverse text-fg-inverse',
        actions: '**:focus-visible:outline-fg-inverse',
      },
    },
    {
      emphasis: 'strong',
      tone: 'positive',
      class: {
        root: 'border-status-positive-bg-strong bg-status-positive-bg-strong text-status-positive-fg-on-strong',
        actions: '**:focus-visible:outline-status-positive-fg-on-strong',
      },
    },
    {
      emphasis: 'strong',
      tone: 'warning',
      class: {
        root: 'border-status-warning-bg-strong bg-status-warning-bg-strong text-status-warning-fg-on-strong',
        actions: '**:focus-visible:outline-status-warning-fg-on-strong',
      },
    },
    {
      emphasis: 'strong',
      tone: 'negative',
      class: {
        root: 'border-status-negative-bg-strong bg-status-negative-bg-strong text-status-negative-fg-on-strong',
        actions: '**:focus-visible:outline-status-negative-fg-on-strong',
      },
    },
    {
      emphasis: 'strong',
      tone: 'informative',
      class: {
        root: 'border-status-informative-bg-strong bg-status-informative-bg-strong text-status-informative-fg-on-strong',
        actions: '**:focus-visible:outline-status-informative-fg-on-strong',
      },
    },
    {
      emphasis: 'strong',
      tone: 'notice',
      class: {
        root: 'border-status-notice-bg-strong bg-status-notice-bg-strong text-status-notice-fg-on-strong',
        actions: '**:focus-visible:outline-status-notice-fg-on-strong',
      },
    },
    {
      emphasis: 'strong',
      tone: 'highlight',
      class: {
        root: 'border-status-highlight-bg-strong bg-status-highlight-bg-strong text-status-highlight-fg-on-strong',
        actions: '**:focus-visible:outline-status-highlight-fg-on-strong',
      },
    },
  ],
  defaultVariants: { tone: 'informative', emphasis: 'soft' },
});

export type AlertVariants = VariantProps<typeof alertVariants>;
