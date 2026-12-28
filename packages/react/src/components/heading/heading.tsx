import { ark, type HTMLArkProps } from '@ark-ui/react/factory';
import { forwardRef } from 'react';
import { classesOf, type Responsive } from '../../responsive.js';
import * as text from '../text/text.variants.js';
import { headingVariants } from './heading.variants.js';

export interface HeadingProps extends Omit<HTMLArkProps<'h2'>, 'asChild'> {
  /** The level in the outline of the page. It does not change the look: `size` does. */
  as: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  /**
   * The name of a `font.size` token (default `xl`). It brings the space between its letters. It does
   * not change the level: `as` does.
   */
  size?: Responsive<keyof typeof text.size>;
  /** Keeps the text on one line, and cuts what does not fit with an ellipsis. */
  truncate?: boolean;
}

/** What `as` takes. A template with no type checking may pass something else, or nothing. */
const LEVELS: HeadingProps['as'][] = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];

/**
 * The title of a page, or of one of its parts.
 *
 * ## When to use
 *
 * - Once with `as="h1"`, for the title of the page.
 * - With `as="h2"` and the ones below, for the title of each part of the page.
 *
 * ## When not to use
 *
 * - For the title of a `Card`, a `Dialog`, a `Popover` or an `Alert`. Use its own, such as
 *   `Card.Title`: `Dialog.Title` and `Popover.Title` also name what opens.
 * - For a text that only has to be large, such as a price. Use `Text`: many people go from title to
 *   title with a screen reader, and this one leads nowhere.
 * - For the label of a field or of a group of options. Use `Field.Label` or `RadioGroup.Label`.
 *
 * ## Which level
 *
 * - The level is the place in the outline of the page, not the look. Pick it as if nobody could see
 *   the page, and then pick the `size`.
 * - Go down one level at a time: an `h3` belongs to the `h2` above it.
 *
 * ## Which size
 *
 * - `3xl` and `4xl`: the title of a page that people read, such as an article or a product.
 * - `2xl`: the title of a page that people work in, such as a list of projects.
 * - `xl` (default): a part of the page.
 * - `lg` and `md`: a part inside another one.
 * - `sm` and `xs`: the title of a short list, such as the links of a footer.
 * - Titles of the same level in a page share a size.
 *
 * ## Good to know
 *
 * - The font, the weight and the space between the letters come from the theme, so a brand sets how
 *   its titles look. There is no prop for them.
 * - For a part in another color, put a `Text` inside, such as a muted count.
 * - `size` may change with the width of the screen: `size={{ initial: '2xl', lg: '4xl' }}`. Each value
 *   holds from its width up: `sm` is 640 px, `md` 768, `lg` 1024 and `xl` 1280. Without `initial`, it
 *   starts at `xl`.
 * - A title in two or more lines gets lines of about the same length. With `truncate` it keeps one,
 *   so use it only where people can read the whole title in another place.
 */
export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(function Heading(
  { as: level, size, truncate, className, ...props },
  ref,
) {
  const Tag = ark[LEVELS.find((one) => one === level) ?? 'h2'];
  const classes = headingVariants({
    // Both values have a class, so anything else, such as `null`, has to be one of them.
    truncate: truncate === true,
    className: [classesOf(text.size, size), className],
  });
  return <Tag ref={ref} className={classes} {...props} />;
});
