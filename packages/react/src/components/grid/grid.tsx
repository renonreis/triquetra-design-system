import { forwardRef } from 'react';
import { classesOf, type Responsive } from '../../responsive.js';
import { Box, type BoxProps } from '../box/index.js';
import * as flex from '../flex/flex.variants.js';
import * as styles from './grid.variants.js';

export interface GridProps extends BoxProps {
  /** How many equal columns (default `1`), or two columns by their share: `2fr 1fr`. */
  columns?: Responsive<keyof typeof styles.columns>;
  /** The vertical position of the children in their row. By default, all get the same height. */
  align?: Responsive<keyof typeof flex.align>;
  /** The space between the children: the name of a `space` token. */
  gap?: Responsive<keyof typeof flex.gap>;
}

/**
 * Puts things in columns: up to four of the same width, or two in a proportion.
 *
 * ## When to use
 *
 * - For things of the same kind side by side, such as a list of cards.
 * - For the two parts of a page, such as an article and what goes with it.
 *
 * ## When not to use
 *
 * - For a row where each thing has its own width. Use `Flex`.
 * - For things one below the other on every screen. Use `Flex` with `direction="column"`.
 * - For data that people compare by row and column. Use a `table`.
 *
 * ## Which columns
 *
 * - `1` (default) to `4`: things of the same kind.
 * - `2fr 1fr`: the main part and a smaller one, such as an article and its summary.
 * - `5fr 4fr`: two parts that weigh almost the same, such as a photo and its text.
 * - A phone has room for one, so start there: `columns={{ initial: '1', lg: '2fr 1fr' }}`.
 *
 * ## Good to know
 *
 * - Each value holds from its width up: `sm` is 640 px, `md` 768, `lg` 1024 and `xl` 1280.
 * - For an item that takes more than one column, put it in a `Box` with `span`.
 * - It takes the props of `Box` too, such as `as="ul"` for a list. `gap` works as in `Flex`.
 */
export const Grid = forwardRef<HTMLElement, GridProps>(function Grid(
  { columns, align, gap, className, ...props },
  ref,
) {
  const classes = styles.gridVariants({
    className: [
      classesOf(styles.columns, columns),
      classesOf(flex.align, align),
      classesOf(flex.gap, gap),
      className,
    ],
  });
  return <Box ref={ref} className={classes} {...props} />;
});
