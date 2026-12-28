import { ark, type HTMLArkProps } from '@ark-ui/react/factory';
import { forwardRef } from 'react';
import { linkVariants } from './link.variants.js';

interface LinkBaseProps extends HTMLArkProps<'a'> {
  /**
   * Where the link goes. With `asChild`, it goes on the child. With none, there is no link: it looks
   * like the text around it, and the keyboard does not stop at it.
   */
  href?: string;
  /** `muted` is for a link that supports the main text, such as the ones of a footer. */
  tone?: 'default' | 'muted';
  /**
   * `hover` shows the line only with the pointer on the link. It is for a link on its own, such as in
   * a footer, never for one inside a sentence.
   */
  underline?: 'always' | 'hover';
}

// A link goes somewhere, so `href` is required, except with `asChild`, where the child has it. In this
// order, the error of TypeScript asks for the `href`. In the other one, it asks for `asChild`.
export type LinkProps = LinkBaseProps & ({ asChild: true } | { href: string; asChild?: false });

/**
 * A link to another page, or to another part of this one, in a text or on its own.
 *
 * ## When to use
 *
 * - In a sentence, around the words that say where it goes.
 * - On its own, such as in a footer or in a list of pages.
 *
 * ## When not to use
 *
 * - To start an action, such as saving or deleting. Use `Button`.
 * - For a link that must stand out like an action. Use `Button`, with `asChild` around an `a`.
 * - For a list of actions on the same item. Use `Menu`.
 * - To move between views of the same content. Use `Tabs`.
 * - Around something larger than a text, such as a whole `Card`. Use an `a`.
 *
 * ## Which tone
 *
 * - `default`: almost every link, also inside an `Alert`.
 * - `muted`: a link that supports the main text, such as the ones of a footer. It is made for the
 *   background of the page and of a `Card`: on a stronger one it is hard to read.
 * - Inside an `Alert` with the `strong` emphasis, both are hard to read. Put a `Button` in
 *   `Alert.Actions`.
 *
 * ## When to take the line out
 *
 * - Never inside a sentence. The line is what tells the link from the text around it: not everyone
 *   sees the color, and in some themes it is the color of the text.
 * - On its own, where the place already says that it is a link, such as in a footer. Use
 *   `underline="hover"`: the line shows with the pointer on it.
 *
 * ## Good to know
 *
 * - The size and the weight come from the text around it, so there is no prop for them. For a link on
 *   its own, put it in a `Text`, such as `<Text size="sm">`.
 * - A link on its own has to be easy to touch, so it needs 24 px of height. It has them with
 *   `underline="hover"`. With the line, it has them right inside a `Flex` or a `Grid`, such as
 *   `<Flex as="li">`.
 * - In a row with other texts, give the `Flex` an `align`, such as `baseline`. Without one, a small
 *   link sits a little lower than they do.
 * - For the link of a router, such as the one of Next.js, use `asChild` around it, with the `href` on
 *   it: `<Link asChild><NextLink href="/guide">Guide</NextLink></Link>`.
 * - In an `.astro` file, use it directly, with `href`. There the children arrive as HTML, not as React
 *   elements, so `asChild` loses its classes with no warning.
 * - With no `href`, such as when the data is missing, it is only text: it looks like what is around it,
 *   and the keyboard does not stop at it.
 * - To cut a long link with an ellipsis, put `<Text asChild truncate>` around it. Inside a text that is
 *   cut, the ring of the keyboard is cut too.
 */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { href, tone, underline, className, ...props },
  ref,
) {
  const isLink = Boolean(href) || props.asChild;
  const classes = isLink
    ? linkVariants({
        // Anything else, such as `null`, is the same as nothing.
        tone: tone === 'muted' ? tone : 'default',
        underline: underline === 'hover' ? underline : 'always',
        className,
      })
    : className;
  return <ark.a ref={ref} href={href || undefined} className={classes} {...props} />;
});
