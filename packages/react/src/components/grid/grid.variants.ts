import { tv } from '../../tv.js';

// One class per width, in the order of `widths` (responsive.ts): initial, sm, md, lg, xl.

export const columns = {
  '1': ['grid-cols-1', 'sm:grid-cols-1', 'md:grid-cols-1', 'lg:grid-cols-1', 'xl:grid-cols-1'],
  '2': ['grid-cols-2', 'sm:grid-cols-2', 'md:grid-cols-2', 'lg:grid-cols-2', 'xl:grid-cols-2'],
  '3': ['grid-cols-3', 'sm:grid-cols-3', 'md:grid-cols-3', 'lg:grid-cols-3', 'xl:grid-cols-3'],
  '4': ['grid-cols-4', 'sm:grid-cols-4', 'md:grid-cols-4', 'lg:grid-cols-4', 'xl:grid-cols-4'],
  '2fr 1fr': [
    'grid-cols-2-1',
    'sm:grid-cols-2-1',
    'md:grid-cols-2-1',
    'lg:grid-cols-2-1',
    'xl:grid-cols-2-1',
  ],
  '5fr 4fr': [
    'grid-cols-5-4',
    'sm:grid-cols-5-4',
    'md:grid-cols-5-4',
    'lg:grid-cols-5-4',
    'xl:grid-cols-5-4',
  ],
} as const;

// One column until told otherwise. With none, a text cut with an ellipsis inside a child would make
// the page as wide as the whole text.
export const gridVariants = tv({ base: 'grid grid-cols-1' });
