import { tv, type VariantProps } from '../../tv.js';

export const toastVariants = tv({
  slots: {
    // Ark fixes the region to the corner and puts it above every overlay. The padding is the
    // distance to the edges: inside the region, so its scroll does not cut a shadow or a ring.
    // The region takes no pointer, so the page beside the toasts still works.
    region: [
      'pointer-events-none! start-0 max-h-dvh gap-3 overflow-y-auto overscroll-contain p-4',
      'focus-visible:focus-ring focus-visible:-outline-offset-2',
    ],
    // `relative!` beats Ark's inline `position: absolute`: in the flow, the toasts never overlap
    // and the region scrolls when they do not fit.
    root: [
      'relative! flex w-full max-w-sm shrink-0 items-start gap-3',
      'rounded-surface border border-border-default bg-bg-surface p-4',
      'text-start font-body text-sm leading-5 text-fg-default shadow-md',
      'focus-visible:focus-ring',
    ],
    indicator: 'flex size-5 shrink-0 items-center justify-center',
    content: 'flex min-w-0 flex-1 flex-col items-start gap-1 wrap-anywhere',
    title: 'font-semibold',
    description: 'text-fg-muted',
    actionTrigger: 'mt-2',
    // The negative margins keep the 32 px target in the corner without making the toast taller.
    closeTrigger: [
      '-my-2 -me-2 inline-flex size-8 shrink-0 items-center justify-center rounded-control text-fg-muted',
      'transition-colors duration-fast hover:bg-bg-subtle hover:text-fg-default',
      'focus-visible:focus-ring focus-visible:outline-offset-0',
    ],
  },
  variants: {
    type: {
      success: { indicator: 'text-status-positive-fg' },
      error: { indicator: 'text-status-negative-fg' },
      info: { indicator: 'text-status-informative-fg' },
    },
  },
  defaultVariants: { type: 'info' },
});

export type ToastVariants = VariantProps<typeof toastVariants>;
