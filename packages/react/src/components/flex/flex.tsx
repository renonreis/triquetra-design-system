import { forwardRef } from 'react';
import { classesOf, type Responsive } from '../../responsive.js';
import { Box, type BoxProps } from '../box/index.js';
import * as styles from './flex.variants.js';

export interface FlexProps extends BoxProps {
  /** `row` (default) puts the children side by side; `column`, one below the other. */
  direction?: Responsive<keyof typeof styles.direction>;
  /** Across the direction: the vertical position in a row, the horizontal one in a column. */
  align?: Responsive<keyof typeof styles.align>;
  /** Along the direction. `between` puts the first and the last at the ends. */
  justify?: Responsive<keyof typeof styles.justify>;
  /** `wrap` moves to a new line the children that don't fit. */
  wrap?: Responsive<keyof typeof styles.wrap>;
  /** The space between the children: the name of a `space` token. */
  gap?: Responsive<keyof typeof styles.gap>;
}

/**
 * Puts things in a row or in a column, with the same space between them.
 *
 * ## When to use
 *
 * - For the parts of a page or the fields of a form, one below the other.
 * - For a row where each thing has its own width, such as a title and its buttons.
 * - For a column on a phone that becomes a row on a wider screen.
 *
 * ## When not to use
 *
 * - For columns of the same width, or that line up from one row to the next. Use `Grid`.
 * - For the width of a page and the space at its sides. Use `Container`.
 * - Between the parts of a component that brings its own space, such as `Card` or `Field`.
 *
 * ## Which gap
 *
 * The closer two things are, the more they belong together.
 *
 * - `1` to `3`: the parts of one thing, such as a name and its status, or two buttons.
 * - `4` to `6`: things of the same kind, such as the fields of a form or a list of cards.
 * - `8` and up: the parts of a page.
 *
 * ## Good to know
 *
 * - A value may change with the width of the screen: `direction={{ initial: 'column', md: 'row' }}`.
 *   Each one holds from its width up: `sm` is 640 px, `md` 768, `lg` 1024 and `xl` 1280.
 * - All the space comes from `gap`, so do not give the children a margin.
 * - In a column, each child takes the whole width. To keep a button at its own width, put it in a
 *   `Flex` inside the column.
 * - The children show in the order you write them. There is no `reverse`: it would change what people
 *   see, and not the order of the keyboard and of the screen reader.
 * - It takes the props of `Box` too, such as `as="ul"` for a list and `grow` inside another `Flex`.
 */
export const Flex = forwardRef<HTMLElement, FlexProps>(function Flex(
  { direction, align, justify, wrap, gap, className, ...props },
  ref,
) {
  const classes = styles.flexVariants({
    className: [
      classesOf(styles.direction, direction),
      classesOf(styles.align, align),
      classesOf(styles.justify, justify),
      classesOf(styles.wrap, wrap),
      classesOf(styles.gap, gap),
      className,
    ],
  });
  return <Box ref={ref} className={classes} {...props} />;
});
