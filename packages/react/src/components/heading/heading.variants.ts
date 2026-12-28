import { tv } from '../../tv.js';

export const headingVariants = tv({
  // `text-xl` holds until the first width that has a size.
  base: 'font-heading text-xl leading-tight font-semibold wrap-break-word',
  variants: {
    // One or the other: `text-balance` also lets the text take more lines.
    truncate: { true: 'truncate', false: 'text-balance' },
  },
});
