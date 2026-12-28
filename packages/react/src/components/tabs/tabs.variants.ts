import { tv, type VariantProps } from '../../tv.js';

export const tabsVariants = tv({
  slots: {
    root: 'flex min-w-0 font-body text-fg-default',
    list: 'relative flex shrink-0',
    trigger: [
      'inline-flex shrink-0 items-center justify-center gap-2',
      'font-medium whitespace-nowrap text-fg-muted select-none',
      'transition-colors duration-fast hover:text-fg-default',
      'focus-visible:focus-ring',
      'data-[selected]:text-fg-default',
      'data-[disabled]:cursor-not-allowed data-[disabled]:text-fg-disabled',
    ],
    content: 'flex-1 rounded-control text-sm leading-normal focus-visible:focus-ring',
  },
  variants: {
    variant: {
      // Selected tab marked by an underline (or a side line when vertical).
      line: {
        list: 'border-border-default',
        trigger: 'border-transparent data-[selected]:border-action-primary-bg',
      },
      // Selected tab raised as a surface inside a subtle track.
      enclosed: {
        list: 'gap-1 rounded-control bg-bg-subtle p-1 forced-colors:border',
        trigger: [
          'rounded-control data-[selected]:bg-bg-surface data-[selected]:shadow-sm',
          // Only the selected tab has a border. The others keep its room, so no label moves.
          'forced-colors:not-data-[selected]:mx-px forced-colors:data-[selected]:border',
        ],
      },
    },
    size: {
      sm: { trigger: 'h-8 px-3 text-sm' },
      md: { trigger: 'h-10 px-4 text-sm' },
      lg: { trigger: 'h-12 px-5 text-md' },
    },
    orientation: {
      // A list wider than the space it has scrolls on its own. The scroll padding keeps room for the
      // focus ring when the browser brings the focused tab into view.
      horizontal: {
        root: 'flex-col gap-4',
        list: 'max-w-full scroll-px-1 scrollbar-thin flex-row overflow-x-auto',
      },
      vertical: { root: 'flex-row gap-6', list: 'flex-col', trigger: 'justify-start' },
    },
  },
  compoundVariants: [
    {
      variant: 'line',
      orientation: 'horizontal',
      // The rule is drawn by the tabs and, after the last one, by the list: a border on the list
      // would sit outside the scroll area, where the selected tab cannot cover it. The focus ring is
      // inside the tab, so the scroll area never cuts it.
      class: {
        list: 'after:h-px after:grow after:self-end after:bg-border-default forced-colors:after:border-t',
        trigger: [
          'relative rounded-t-control border-b-2 focus-visible:-outline-offset-2',
          'before:absolute before:inset-x-0 before:top-full before:mt-px before:h-px before:bg-border-default',
          'data-[selected]:before:hidden forced-colors:before:border-t',
          // High contrast also shows the transparent border of the other tabs.
          'forced-colors:data-[selected]:border-b-4',
        ],
      },
    },
    {
      variant: 'line',
      orientation: 'vertical',
      class: {
        list: 'border-r',
        trigger: '-mr-px rounded-l-control border-r-2 forced-colors:data-[selected]:border-r-4',
      },
    },
    // Keep the enclosed track as tall (or wide) as its tabs; the vertical line rule still stretches.
    {
      variant: 'enclosed',
      class: { list: 'self-start' },
    },
  ],
  defaultVariants: { variant: 'line', size: 'md', orientation: 'horizontal' },
});

export type TabsVariants = VariantProps<typeof tabsVariants>;
