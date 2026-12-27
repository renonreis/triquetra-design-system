import { tv } from 'tailwind-variants';

export const menuVariants = tv({
  slots: {
    // Visible focus when Trigger renders its own button; merges with Button's ring under asChild.
    trigger:
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus',
    // The chevron in the trigger; Ark sets `data-state`, so it turns while the menu is open.
    indicator: [
      'flex size-4 shrink-0 items-center justify-center',
      'transition-transform duration-150 data-[state=open]:rotate-180',
    ],
    // Ark caps the positioner at the space left in the viewport (`fitViewport`). `min-w-0!` beats
    // Ark's inline `min-width: max-content`, so the list also shrinks on narrow screens.
    positioner: 'z-50 flex min-w-0! flex-col',
    content: [
      'flex min-h-0 max-w-xs min-w-24 flex-col gap-1 overflow-y-auto',
      'rounded-surface border border-border-default bg-bg-surface p-1',
      'text-start font-body text-fg-default shadow-md',
      // Shows only when the list itself has keyboard focus; the highlight shows where the arrows are.
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus',
    ],
    item: [
      'flex min-h-8 cursor-pointer items-center gap-2 rounded-control px-2 py-1',
      'text-sm leading-normal font-regular text-fg-default select-none',
      // An icon passed as a direct child is 16 px and keeps its size next to the label.
      '[&>svg]:size-4 [&>svg]:shrink-0',
      'data-disabled:cursor-not-allowed data-disabled:text-fg-disabled data-highlighted:bg-bg-subtle',
    ],
    itemGroup: 'flex flex-col gap-1',
    itemGroupLabel: 'px-2 py-1 text-xs leading-normal font-medium text-fg-muted',
    // `-mx-1` runs the line from border to border across the list's 4 px inset.
    separator: '-mx-1 h-px shrink-0 border-0 bg-border-default',
  },
  variants: {
    // `data-disabled:` and `data-highlighted:` above still apply on top of the tone's color.
    tone: {
      neutral: {},
      negative: { item: 'text-status-negative-fg' },
    },
  },
  defaultVariants: { tone: 'neutral' },
});
