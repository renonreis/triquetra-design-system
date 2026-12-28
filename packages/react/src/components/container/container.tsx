import { forwardRef } from 'react';
import { classesOf, type Responsive } from '../../responsive.js';
import { Box, type BoxProps } from '../box/index.js';
import * as styles from './container.variants.js';

type Space = Responsive<keyof typeof styles.pt>;

export interface ContainerProps extends Omit<BoxProps, 'grow' | 'span'> {
  /** The widest it gets: `lg` (default) for a page, `sm` for text or a form. */
  size?: 'sm' | 'lg';
  /** The space above and below the content: the name of a `space` token. */
  py?: Space;
  /** The space above, when it differs from the one below. It wins over `py` from its width up. */
  pt?: Space;
  /** The space below, when it differs from the one above. It wins over `py` from its width up. */
  pb?: Space;
}

/** The classes of one side: its own from its first width up, and the ones of `py` below that. */
const sideOf = (table: typeof styles.pt | typeof styles.pb, own?: Space, py?: Space) => {
  const classes = classesOf(table, own);
  const both = classesOf(table, py);
  const first = classes.findIndex(Boolean);
  return first === -1 ? both : [...both.slice(0, first), ...classes.slice(first)];
};

/**
 * Sets how wide a page gets, and the space at its sides.
 *
 * ## When to use
 *
 * - Once, around the content of a page.
 * - Around the content of each part of a page, when a part has its own background. The background
 *   goes on the element outside, so it reaches the edges of the screen.
 *
 * ## When not to use
 *
 * - Inside another `Container`: the space at the sides would add up. Use `Flex` or `Grid`.
 * - For a surface with a border or a shadow. Use `Card`.
 *
 * ## Which size
 *
 * - `lg` (default): a page. It gets up to 1440 px wide, with 20 px at each side, 32 px on a screen
 *   from 768 px and 64 px from 1024 px.
 * - `sm`: a text or a form alone in the page, such as signing in. It gets up to 640 px wide, with
 *   20 px at each side.
 *
 * ## Good to know
 *
 * - Use `py` for the space above and below the page. Between the parts of the page, the space comes
 *   from the `gap` of a `Flex`.
 * - It takes `as`, `hideBelow` and `hideFrom` too, as in `Box`: `as="main"` for the content of the
 *   page.
 */
export const Container = forwardRef<HTMLElement, ContainerProps>(function Container(
  { size, py, pt, pb, className, ...props },
  ref,
) {
  const classes = styles.containerVariants({
    size,
    className: [sideOf(styles.pt, pt, py), sideOf(styles.pb, pb, py), className],
  });
  return <Box ref={ref} className={classes} {...props} />;
});
