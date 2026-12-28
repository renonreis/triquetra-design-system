import { tv } from '../../tv.js';

// One class per width, in the order of `widths` (responsive.ts): initial, sm, md, lg, xl.

export const size = {
  xs: ['text-xs', 'sm:text-xs', 'md:text-xs', 'lg:text-xs', 'xl:text-xs'],
  sm: ['text-sm', 'sm:text-sm', 'md:text-sm', 'lg:text-sm', 'xl:text-sm'],
  md: ['text-md', 'sm:text-md', 'md:text-md', 'lg:text-md', 'xl:text-md'],
  lg: ['text-lg', 'sm:text-lg', 'md:text-lg', 'lg:text-lg', 'xl:text-lg'],
  xl: ['text-xl', 'sm:text-xl', 'md:text-xl', 'lg:text-xl', 'xl:text-xl'],
  '2xl': ['text-2xl', 'sm:text-2xl', 'md:text-2xl', 'lg:text-2xl', 'xl:text-2xl'],
  '3xl': ['text-3xl', 'sm:text-3xl', 'md:text-3xl', 'lg:text-3xl', 'xl:text-3xl'],
  '4xl': ['text-4xl', 'sm:text-4xl', 'md:text-4xl', 'lg:text-4xl', 'xl:text-4xl'],
} as const;

/** The height of a line. It holds from the first width that has a size. */
export const line = [
  'leading-normal',
  'sm:leading-normal',
  'md:leading-normal',
  'lg:leading-normal',
  'xl:leading-normal',
] as const;

export const textVariants = tv({
  variants: {
    weight: { regular: 'font-regular', medium: 'font-medium', bold: 'font-bold' },
    tone: { default: 'text-fg-default', muted: 'text-fg-muted' },
    // `block`, because a `span` is never cut.
    truncate: { true: 'block truncate' },
  },
});
