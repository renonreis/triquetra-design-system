import { tv } from '../../tv.js';

// One class per width, in the order of `widths` (responsive.ts): initial, sm, md, lg, xl.

export const span = {
  '1': ['col-span-1', 'sm:col-span-1', 'md:col-span-1', 'lg:col-span-1', 'xl:col-span-1'],
  '2': ['col-span-2', 'sm:col-span-2', 'md:col-span-2', 'lg:col-span-2', 'xl:col-span-2'],
  '3': ['col-span-3', 'sm:col-span-3', 'md:col-span-3', 'lg:col-span-3', 'xl:col-span-3'],
  full: [
    'col-span-full',
    'sm:col-span-full',
    'md:col-span-full',
    'lg:col-span-full',
    'xl:col-span-full',
  ],
} as const;

export const boxVariants = tv({
  variants: {
    // `min-w-0` lets a long text wrap or truncate instead of pushing the others out.
    grow: { true: 'min-w-0 flex-1' },
    hideBelow: {
      sm: 'max-sm:hidden',
      md: 'max-md:hidden',
      lg: 'max-lg:hidden',
      xl: 'max-xl:hidden',
    },
    hideFrom: { sm: 'sm:hidden', md: 'md:hidden', lg: 'lg:hidden', xl: 'xl:hidden' },
  },
});
