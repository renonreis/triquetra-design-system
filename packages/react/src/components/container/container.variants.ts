import { tv } from '../../tv.js';

// One class per width, in the order of `widths` (responsive.ts): initial, sm, md, lg, xl.

export const pt = {
  '0': ['pt-0', 'sm:pt-0', 'md:pt-0', 'lg:pt-0', 'xl:pt-0'],
  '1': ['pt-1', 'sm:pt-1', 'md:pt-1', 'lg:pt-1', 'xl:pt-1'],
  '2': ['pt-2', 'sm:pt-2', 'md:pt-2', 'lg:pt-2', 'xl:pt-2'],
  '3': ['pt-3', 'sm:pt-3', 'md:pt-3', 'lg:pt-3', 'xl:pt-3'],
  '4': ['pt-4', 'sm:pt-4', 'md:pt-4', 'lg:pt-4', 'xl:pt-4'],
  '5': ['pt-5', 'sm:pt-5', 'md:pt-5', 'lg:pt-5', 'xl:pt-5'],
  '6': ['pt-6', 'sm:pt-6', 'md:pt-6', 'lg:pt-6', 'xl:pt-6'],
  '8': ['pt-8', 'sm:pt-8', 'md:pt-8', 'lg:pt-8', 'xl:pt-8'],
  '10': ['pt-10', 'sm:pt-10', 'md:pt-10', 'lg:pt-10', 'xl:pt-10'],
  '12': ['pt-12', 'sm:pt-12', 'md:pt-12', 'lg:pt-12', 'xl:pt-12'],
  '16': ['pt-16', 'sm:pt-16', 'md:pt-16', 'lg:pt-16', 'xl:pt-16'],
  '20': ['pt-20', 'sm:pt-20', 'md:pt-20', 'lg:pt-20', 'xl:pt-20'],
  '24': ['pt-24', 'sm:pt-24', 'md:pt-24', 'lg:pt-24', 'xl:pt-24'],
} as const;

export const pb = {
  '0': ['pb-0', 'sm:pb-0', 'md:pb-0', 'lg:pb-0', 'xl:pb-0'],
  '1': ['pb-1', 'sm:pb-1', 'md:pb-1', 'lg:pb-1', 'xl:pb-1'],
  '2': ['pb-2', 'sm:pb-2', 'md:pb-2', 'lg:pb-2', 'xl:pb-2'],
  '3': ['pb-3', 'sm:pb-3', 'md:pb-3', 'lg:pb-3', 'xl:pb-3'],
  '4': ['pb-4', 'sm:pb-4', 'md:pb-4', 'lg:pb-4', 'xl:pb-4'],
  '5': ['pb-5', 'sm:pb-5', 'md:pb-5', 'lg:pb-5', 'xl:pb-5'],
  '6': ['pb-6', 'sm:pb-6', 'md:pb-6', 'lg:pb-6', 'xl:pb-6'],
  '8': ['pb-8', 'sm:pb-8', 'md:pb-8', 'lg:pb-8', 'xl:pb-8'],
  '10': ['pb-10', 'sm:pb-10', 'md:pb-10', 'lg:pb-10', 'xl:pb-10'],
  '12': ['pb-12', 'sm:pb-12', 'md:pb-12', 'lg:pb-12', 'xl:pb-12'],
  '16': ['pb-16', 'sm:pb-16', 'md:pb-16', 'lg:pb-16', 'xl:pb-16'],
  '20': ['pb-20', 'sm:pb-20', 'md:pb-20', 'lg:pb-20', 'xl:pb-20'],
  '24': ['pb-24', 'sm:pb-24', 'md:pb-24', 'lg:pb-24', 'xl:pb-24'],
} as const;

export const containerVariants = tv({
  base: 'mx-auto w-full',
  variants: {
    size: { sm: 'max-w-xl px-5', lg: 'max-w-page px-5 md:px-8 lg:px-16' },
  },
  defaultVariants: { size: 'lg' },
});
