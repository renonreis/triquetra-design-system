import { ark, type HTMLArkProps } from '@ark-ui/react/factory';
import { forwardRef } from 'react';
import { classesOf, type Responsive } from '../../responsive.js';
import * as styles from './text.variants.js';

export interface TextProps extends HTMLArkProps<'span'> {
  /**
   * The HTML element: `p` for a paragraph, `div` for a text with blocks inside, `strong` for what
   * matters more, which the browser writes in bold. In a template that passes the children as HTML,
   * such as `.astro`, use it and not `asChild`, which needs a React element to give its classes to:
   * without one, they are lost with no warning.
   */
  as?: 'span' | 'p' | 'div' | 'strong';
  /**
   * The name of a `font.size` token. It brings the height of its lines and the space between its
   * letters. Without it, the text keeps the three from what is around it.
   */
  size?: Responsive<keyof typeof styles.size>;
  /** Without it, the text keeps the weight of what is around it. */
  weight?: 'regular' | 'medium' | 'bold';
  /** `muted` is for what supports the main text. Without it, the text keeps the color around it. */
  tone?: 'default' | 'muted';
  /** Keeps the text on one line, and cuts what does not fit with an ellipsis. */
  truncate?: boolean;
}

/** What `as` takes. A template with no type checking may pass something else, or nothing. */
const ELEMENTS: TextProps['as'][] = ['span', 'p', 'div', 'strong'];

/**
 * A text of the page, in the sizes, the weights and the colors of the theme.
 *
 * ## When to use
 *
 * - For a paragraph, with `as="p"`.
 * - For a short text next to something, such as a date or a price.
 * - For a part of another text that looks different, such as a muted count inside a `Heading`.
 *
 * ## When not to use
 *
 * - For the title of a page or of one of its parts. Use `Heading`.
 * - For a text of a component that has a part for it, such as `Card.Description`,
 *   `Dialog.Description` or `Alert.Title`.
 * - For the label, the help or the error of a field. Use `Field.Label`, `Field.HelperText` and
 *   `Field.ErrorText`: a screen reader reads them with the control.
 * - For a status or a count that stands out. Use `Badge`.
 * - For a link. Use `Link`: it takes the size and the weight of the `Text` around it.
 *
 * ## Which size
 *
 * - `md`: the text of a page, such as a paragraph.
 * - `sm`: the text of a list, a form or a card, as in the other components.
 * - `xs`: what people read last, such as a date under a name.
 * - `lg` and `xl`: the first sentence of a page, under its title.
 * - `2xl` to `4xl`: a number that people look for first, such as a price.
 * - Without one, the text keeps the size of what is around it. Leave it out inside another text.
 *
 * ## Which tone
 *
 * - Without one, the text keeps the color around it. That fits almost every text, also inside a
 *   `Button`, an `Alert` or another background with a color.
 * - `muted`: what supports the main text, such as a date. It is made for the background of the page
 *   and of a `Card`: on a stronger one it is hard to read.
 * - `default`: a part of a muted text that has the normal color.
 *
 * ## Which element
 *
 * - `span` (default): a part of a line. It may go inside a paragraph, a title or a button.
 * - `p`: a paragraph, or a short text in a line of its own, such as the date under a name. A `span`
 *   there would keep the taller line of what is around it.
 * - `div`: a text with blocks inside, such as a list.
 * - `strong`: what matters more in a sentence. The browser writes it in bold, and `weight` changes
 *   that.
 * - For a `time` or another element, use `asChild` around it. In an `.astro` file, write that element
 *   inside the `Text`: there the children arrive as HTML, not as React elements, so `asChild` loses its
 *   classes and its `id` with no warning.
 *
 * ## Good to know
 *
 * - A size brings the height of its lines and the space between its letters. Both come from the
 *   theme.
 * - `size` may change with the width of the screen: `size={{ initial: 'md', lg: 'lg' }}`. Each value
 *   holds from its width up: `sm` is 640 px, `md` 768, `lg` 1024 and `xl` 1280.
 * - `truncate` is for a text that people can read whole in another place, such as the page of the
 *   item. In a row, put it in a `Box` with `grow`, so that it is cut instead of pushing the others.
 */
export const Text = forwardRef<HTMLElement, TextProps>(function Text(
  { as, size, weight, tone, truncate, className, ...props },
  ref,
) {
  const Tag = ark[ELEMENTS.find((one) => one === as) ?? 'span'] as typeof ark.span;
  const sizes = classesOf(styles.size, size);
  const classes = styles.textVariants({
    weight,
    tone,
    truncate,
    // The line comes only with a size: a taller one inside a `Heading` would push its lines apart.
    className: [styles.line[sizes.findIndex(Boolean)], sizes, className],
  });
  return <Tag ref={ref} className={classes || undefined} {...props} />;
});
