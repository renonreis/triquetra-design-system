import { ark, type HTMLArkProps } from '@ark-ui/react/factory';
import { forwardRef, type Ref } from 'react';
import { classesOf, type Responsive, type Width } from '../../responsive.js';
import * as styles from './box.variants.js';

/** The elements that only group content. A form, a link or a button goes in `asChild`. */
type LayoutElement =
  | 'div'
  | 'span'
  | 'main'
  | 'header'
  | 'footer'
  | 'nav'
  | 'section'
  | 'article'
  | 'aside'
  | 'ul'
  | 'ol'
  | 'li';

export interface BoxProps extends HTMLArkProps<'div'> {
  /**
   * The HTML element, a `div` by default. In a template that passes the children as HTML, such as
   * `.astro`, use it and not `asChild`, which needs a React element to give its classes to: without
   * one, they are lost with no warning.
   */
  as?: LayoutElement;
  /** In a `Flex`, takes the space the others leave. A long text inside wraps or truncates. */
  grow?: boolean;
  /**
   * In a `Grid`, how many columns it takes. `full` takes the whole row. A number needs a grid with
   * that many columns, so with one column on a phone, start it later: `{ lg: '2' }`.
   */
  span?: Responsive<keyof typeof styles.span>;
  /** Hides it on screens narrower than this, from screen readers too. */
  hideBelow?: Width;
  /** Hides it on screens of this width or wider, from screen readers too. */
  hideFrom?: Width;
}

/**
 * One block inside a `Flex` or a `Grid`: how much space it takes, and on which screens it shows.
 *
 * ## When to use
 *
 * - With `grow`, for the part that takes the space the others leave, such as a search field next to
 *   its button.
 * - With `span`, for an item that takes more than one column of a `Grid`.
 * - With `hideBelow` or `hideFrom`, for what shows only on some screens, such as a menu button on a
 *   phone.
 * - With `as="li"`, for an item of a list made with `Flex` or `Grid`.
 *
 * ## When not to use
 *
 * - To put things side by side, or one below the other. Use `Flex` or `Grid`, which take these
 *   props too.
 * - For a surface with a border or a shadow. Use `Card`.
 * - Around something that needs none of these props. Leave it out.
 *
 * ## Which element
 *
 * - `as` takes the elements that only group content, such as `main`, `nav` or `ul`.
 * - For a form, a link or a button, use `asChild` around it.
 * - In an `.astro` file, use only `as`. There the children arrive as HTML, not as React elements, so
 *   `asChild` loses its classes and its `id` with no warning.
 *
 * ## Good to know
 *
 * - `hideBelow` and `hideFrom` hide from everyone, but what they hide is still in the page: two
 *   versions of the same thing must not share an `id`.
 * - As `ul` or `ol`, it stays a list for everyone. Our lists have no bullets, and Safari does not
 *   announce one without them, so it comes with `role="list"`. With `asChild`, write the role.
 */
export const Box = forwardRef<HTMLElement, BoxProps>(function Box(
  {
    as,
    // Safari announces a list with no bullets only when it has the role.
    role = as === 'ul' || as === 'ol' ? 'list' : undefined,
    grow,
    span,
    hideBelow,
    hideFrom,
    className,
    ...props
  },
  ref,
) {
  // A template with no type checking passes an empty value for data that is missing. React would write
  // `<null>`, or stop the page with an empty text.
  const Tag = ark[as || 'div'] as typeof ark.div;
  const classes = styles.boxVariants({
    grow,
    hideBelow,
    hideFrom,
    className: [classesOf(styles.span, span), className],
  });
  return (
    <Tag ref={ref as Ref<HTMLDivElement>} role={role} className={classes || undefined} {...props} />
  );
});
