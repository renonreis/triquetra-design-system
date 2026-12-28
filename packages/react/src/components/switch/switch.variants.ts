import { tv, type VariantProps } from '../../tv.js';

export const switchVariants = tv({
  slots: {
    root: [
      'inline-flex items-center gap-2 font-body text-fg-default',
      'cursor-pointer data-disabled:cursor-not-allowed data-readonly:cursor-default',
    ],
    control: [
      'inline-flex shrink-0 items-center rounded-full p-1 forced-colors:border',
      // The time of the thumb, not of a color: they change together.
      'bg-border-strong transition-colors duration-normal',
      'data-hover:not-data-readonly:bg-fg-muted',
      'data-[state=checked]:bg-action-primary-bg',
      'data-[state=checked]:data-hover:not-data-readonly:bg-action-primary-bg-hover',
      'data-invalid:outline data-invalid:outline-offset-2 data-invalid:outline-border-negative',
      'data-focus-visible:focus-ring',
      // Two attributes, so focus outranks the resting 1px invalid outline (like Input).
      'data-invalid:data-focus-visible:focus-ring data-invalid:data-focus-visible:outline-border-negative',
      // Two attributes, so they outrank the single-attribute checked fill.
      'data-disabled:bg-bg-disabled data-disabled:data-[state=checked]:bg-bg-disabled',
      // The color of the borders in high contrast, here and in the thumb.
      'data-disabled:text-fg-disabled',
    ],
    thumb: [
      'rounded-full bg-bg-surface shadow-sm',
      // In high contrast, a ring while off and a disc while on (`size`), in the middle of its end.
      'forced-colors:-ms-px forced-colors:border forced-colors:data-disabled:bg-bg-surface',
      'transition-transform duration-normal',
      'data-[state=checked]:bg-action-primary-fg',
      'data-disabled:bg-fg-disabled data-disabled:shadow-none data-disabled:data-[state=checked]:bg-fg-disabled',
    ],
    label: 'select-none data-disabled:text-fg-disabled',
  },
  variants: {
    // Track = thumb + 2 × p-1; the thumb travels the track width minus its height.
    size: {
      sm: {
        control: 'h-5 w-8',
        thumb: [
          'size-3 data-[state=checked]:translate-x-3 rtl:data-[state=checked]:-translate-x-3',
          'forced-colors:data-[state=checked]:border-6',
        ],
        label: 'text-sm leading-5',
      },
      md: {
        control: 'h-6 w-10',
        thumb: [
          'size-4 data-[state=checked]:translate-x-4 rtl:data-[state=checked]:-translate-x-4',
          'forced-colors:data-[state=checked]:border-8',
        ],
        label: 'text-sm leading-6',
      },
      lg: {
        control: 'h-8 w-12',
        thumb: [
          'size-6 data-[state=checked]:translate-x-4 rtl:data-[state=checked]:-translate-x-4',
          'forced-colors:data-[state=checked]:border-12',
        ],
        label: 'text-md leading-8',
      },
    },
  },
  defaultVariants: { size: 'md' },
});

export type SwitchVariants = VariantProps<typeof switchVariants>;
