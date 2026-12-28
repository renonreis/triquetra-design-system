import { tv } from '../../tv.js';

// One class per width, in the order of `widths` (responsive.ts): initial, sm, md, lg, xl.

export const direction = {
  row: ['flex-row', 'sm:flex-row', 'md:flex-row', 'lg:flex-row', 'xl:flex-row'],
  column: ['flex-col', 'sm:flex-col', 'md:flex-col', 'lg:flex-col', 'xl:flex-col'],
} as const;

export const align = {
  start: ['items-start', 'sm:items-start', 'md:items-start', 'lg:items-start', 'xl:items-start'],
  center: [
    'items-center',
    'sm:items-center',
    'md:items-center',
    'lg:items-center',
    'xl:items-center',
  ],
  end: ['items-end', 'sm:items-end', 'md:items-end', 'lg:items-end', 'xl:items-end'],
  baseline: [
    'items-baseline',
    'sm:items-baseline',
    'md:items-baseline',
    'lg:items-baseline',
    'xl:items-baseline',
  ],
  stretch: [
    'items-stretch',
    'sm:items-stretch',
    'md:items-stretch',
    'lg:items-stretch',
    'xl:items-stretch',
  ],
} as const;

export const justify = {
  start: [
    'justify-start',
    'sm:justify-start',
    'md:justify-start',
    'lg:justify-start',
    'xl:justify-start',
  ],
  center: [
    'justify-center',
    'sm:justify-center',
    'md:justify-center',
    'lg:justify-center',
    'xl:justify-center',
  ],
  end: ['justify-end', 'sm:justify-end', 'md:justify-end', 'lg:justify-end', 'xl:justify-end'],
  between: [
    'justify-between',
    'sm:justify-between',
    'md:justify-between',
    'lg:justify-between',
    'xl:justify-between',
  ],
} as const;

export const wrap = {
  nowrap: ['flex-nowrap', 'sm:flex-nowrap', 'md:flex-nowrap', 'lg:flex-nowrap', 'xl:flex-nowrap'],
  wrap: ['flex-wrap', 'sm:flex-wrap', 'md:flex-wrap', 'lg:flex-wrap', 'xl:flex-wrap'],
} as const;

export const gap = {
  '0': ['gap-0', 'sm:gap-0', 'md:gap-0', 'lg:gap-0', 'xl:gap-0'],
  '1': ['gap-1', 'sm:gap-1', 'md:gap-1', 'lg:gap-1', 'xl:gap-1'],
  '2': ['gap-2', 'sm:gap-2', 'md:gap-2', 'lg:gap-2', 'xl:gap-2'],
  '3': ['gap-3', 'sm:gap-3', 'md:gap-3', 'lg:gap-3', 'xl:gap-3'],
  '4': ['gap-4', 'sm:gap-4', 'md:gap-4', 'lg:gap-4', 'xl:gap-4'],
  '5': ['gap-5', 'sm:gap-5', 'md:gap-5', 'lg:gap-5', 'xl:gap-5'],
  '6': ['gap-6', 'sm:gap-6', 'md:gap-6', 'lg:gap-6', 'xl:gap-6'],
  '8': ['gap-8', 'sm:gap-8', 'md:gap-8', 'lg:gap-8', 'xl:gap-8'],
  '10': ['gap-10', 'sm:gap-10', 'md:gap-10', 'lg:gap-10', 'xl:gap-10'],
  '12': ['gap-12', 'sm:gap-12', 'md:gap-12', 'lg:gap-12', 'xl:gap-12'],
  '16': ['gap-16', 'sm:gap-16', 'md:gap-16', 'lg:gap-16', 'xl:gap-16'],
  '20': ['gap-20', 'sm:gap-20', 'md:gap-20', 'lg:gap-20', 'xl:gap-20'],
  '24': ['gap-24', 'sm:gap-24', 'md:gap-24', 'lg:gap-24', 'xl:gap-24'],
} as const;

export const flexVariants = tv({ base: 'flex' });
