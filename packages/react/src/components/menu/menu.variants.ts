import { tv, type VariantProps } from '../../tv.js';

export const menuVariants = tv({
  slots: {
    // Visible focus when Trigger renders its own button; merges with Button's ring under asChild.
    trigger: 'focus-visible:focus-ring',
    // The chevron in the trigger; Ark sets `data-state`, so it turns while the menu is open.
    indicator: [
      'flex size-4 shrink-0 items-center justify-center',
      'transition-transform duration-normal data-[state=open]:rotate-180',
    ],
    // Ark caps the positioner at the space left in the viewport (`fitViewport`). `min-w-0!` beats
    // Ark's inline `min-width: max-content`, so the list also shrinks on narrow screens.
    positioner: 'z-overlay flex min-w-0! flex-col',
    content: [
      'flex min-h-0 max-w-xs min-w-24 flex-col gap-1 overflow-y-auto',
      'rounded-surface border border-border-default bg-bg-surface p-1',
      'text-start font-body text-fg-default shadow-md',
      // Shows only when the list itself has keyboard focus; the highlight shows where the arrows are.
      'focus-visible:focus-ring',
    ],
    item: [
      'flex min-h-8 cursor-pointer items-center gap-2 rounded-control px-2 py-1',
      'text-sm leading-normal font-regular select-none',
      // An icon passed as a direct child is 16 px and keeps its size next to the label.
      '[&>svg]:size-4 [&>svg]:shrink-0',
      'data-disabled:cursor-not-allowed data-disabled:text-fg-disabled data-highlighted:bg-bg-subtle',
      'forced-colors:data-highlighted:focus-ring forced-colors:data-highlighted:-outline-offset-2',
    ],
    itemGroup: 'flex flex-col gap-1',
    itemGroupLabel: 'px-2 py-1 text-xs leading-normal font-medium text-fg-muted',
    // `-mx-1` runs the line from border to border across the list's 4 px inset.
    separator: '-mx-1 h-px shrink-0 border-0 bg-border-default forced-colors:border-t',
  },
  variants: {
    // Of one item, not of the menu. An icon draws in the text color, and `data-disabled:` wins over
    // both tones.
    tone: {
      neutral: { item: 'text-fg-default' },
      negative: { item: 'text-status-negative-fg' },
    },
  },
  defaultVariants: { tone: 'neutral' },
});

export type MenuVariants = VariantProps<typeof menuVariants>;
