import { tv } from '../../tv.js';

export const tooltipVariants = tv({
  slots: {
    // Visible focus when Trigger renders its own button; merges with Button's ring under asChild.
    trigger: 'focus-visible:focus-ring',
    // Ark caps the positioner at the space left in the viewport (`fitViewport`). `min-w-0!` beats
    // Ark's inline `min-width: max-content`, so the text also wraps on narrow screens.
    positioner: 'z-overlay min-w-0!',
    content:
      'max-w-xs rounded-control bg-bg-inverse px-2 py-1 text-start font-body text-xs leading-4 font-regular text-fg-inverse forced-colors:border',
  },
});
