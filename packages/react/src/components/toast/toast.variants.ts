import { tv } from '../../tv.js';

export const toastVariants = tv({
  slots: {
    // Ark puts it at the bottom end with inline styles, and leaves the other side free. Here it takes
    // the whole width of a narrow screen, and one column at the end of a wider one.
    toaster: 'start-4 ms-auto sm:max-w-sm',
    root: [
      'flex w-full items-start gap-3 rounded-surface border p-4 shadow-lg',
      'font-body text-sm leading-5',
      'transition duration-normal',
      'focus-visible:focus-ring',
    ],
    indicator: 'flex size-5 shrink-0 items-center justify-center',
    content: 'flex min-w-0 flex-1 flex-col items-start gap-1 wrap-anywhere',
    title: 'font-semibold',
    description: 'font-regular',
    actionTrigger: 'mt-2',
    // As tall as the first line, so the larger button inside is centered on it.
    close: 'flex size-5 shrink-0 items-center justify-center',
    closeTrigger: [
      'inline-flex size-8 shrink-0 items-center justify-center rounded-control text-fg-default',
      'transition-colors duration-fast hover:bg-bg-subtle',
      'focus-visible:focus-ring focus-visible:outline-offset-0',
    ],
  },
  variants: {
    // The soft look of Alert.
    type: {
      success: {
        root: 'border-status-positive-border bg-status-positive-bg text-status-positive-fg',
      },
      error: {
        root: 'border-status-negative-border bg-status-negative-bg text-status-negative-fg',
      },
      info: {
        root: 'border-status-informative-border bg-status-informative-bg text-status-informative-fg',
      },
    },
  },
  defaultVariants: { type: 'info' },
});
