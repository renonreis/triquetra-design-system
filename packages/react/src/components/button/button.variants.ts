import { tv, type VariantProps } from '../../tv.js';

export const buttonVariants = tv({
  slots: {
    root: [
      'relative inline-flex shrink-0 items-center justify-center gap-2',
      'rounded-button font-body font-medium whitespace-nowrap select-none',
      'transition-colors duration-fast',
      'focus-visible:focus-ring',
      // In high contrast the browser drops the background, the only edge a button has.
      'forced-colors:border',
      'disabled:cursor-not-allowed disabled:bg-bg-disabled disabled:text-fg-disabled',
      'aria-busy:cursor-progress',
    ],
    label: 'inline-flex items-center gap-2',
    spinner: 'absolute inset-0 m-auto size-4 animate-spin',
  },
  variants: {
    // `not-disabled`, not `enabled`: a link (`asChild`) is never `:enabled`, so it would not react.
    variant: {
      primary: {
        root: 'bg-action-primary-bg text-action-primary-fg not-disabled:hover:bg-action-primary-bg-hover not-disabled:active:bg-action-primary-bg-active',
      },
      secondary: {
        root: 'bg-action-secondary-bg text-action-secondary-fg not-disabled:hover:bg-action-secondary-bg-hover not-disabled:active:bg-action-secondary-bg-active',
      },
      neutral: {
        root: 'bg-action-neutral-bg text-action-neutral-fg not-disabled:hover:bg-action-neutral-bg-hover not-disabled:active:bg-action-neutral-bg-active',
      },
      negative: {
        root: 'bg-action-negative-bg text-action-negative-fg not-disabled:hover:bg-action-negative-bg-hover not-disabled:active:bg-action-negative-bg-active',
      },
      ghost: {
        root: 'bg-transparent text-fg-default not-disabled:hover:bg-bg-subtle not-disabled:active:bg-bg-muted disabled:bg-transparent',
      },
    },
    size: {
      sm: { root: 'h-button-sm px-3 text-sm' },
      md: { root: 'h-button-md px-4 text-sm' },
      lg: { root: 'h-button-lg px-5 text-md' },
    },
    fullWidth: {
      true: { root: 'w-full' },
    },
    loading: {
      // opacity (not visibility) keeps the label in the accessible name while loading.
      true: { label: 'opacity-0' },
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
});

export type ButtonVariants = VariantProps<typeof buttonVariants>;
