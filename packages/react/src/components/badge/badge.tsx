import { ark, type HTMLArkProps } from '@ark-ui/react/factory';
import { forwardRef } from 'react';
import { badgeVariants, type BadgeVariants } from './badge.variants.js';

export interface BadgeProps extends Omit<HTMLArkProps<'span'>, 'asChild'>, BadgeVariants {
  /** Draws a decorative dot in the text color before the children. */
  dot?: boolean;
}

/**
 * A small static label for the status of an item, or for a count. It is plain text: no role, not
 * focusable.
 *
 * ## When to use
 *
 * - For the state of one item in a list, a table or a title: Draft, Active, Failed.
 * - For a count next to a name, such as unread messages.
 *
 * ## When not to use
 *
 * - For a message that needs a sentence. Use `Alert`.
 * - For something the person clicks. Use a small `Button`.
 * - For a hint about a control. Use `Tooltip`.
 *
 * ## Which tone and emphasis
 *
 * - The tones mean the same as in `Alert`, which describes each one. In a badge: `neutral`
 *   (default) for Draft or a count, `positive` for Active, `warning` for Pending, `negative` for
 *   Failed, `informative` for New, `notice` for Updated and `highlight` for Featured.
 * - `soft` (default) fits almost every badge. `strong` fills it, for the one status that must stand
 *   out in a list.
 *
 * ## Which size
 *
 * - `md` (default) fits almost every badge.
 * - `sm`: next to small text, or where space is tight, such as a row of a list.
 *
 * ## Good to know
 *
 * - The text must carry the meaning on its own; the tone, the emphasis, the dot and the icon only
 *   reinforce it.
 * - Give a bare count hidden context: `<Badge>3<span className="sr-only"> unread
 *   messages</span></Badge>`.
 * - An `svg` passed as a direct child is sized 12 px (`sm`) or 16 px (`md`). Hide it from screen
 *   readers (`aria-hidden`).
 */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { tone, size, emphasis, dot = false, className, children, ...props },
  ref,
) {
  const styles = badgeVariants({ tone, size, emphasis });
  return (
    <ark.span ref={ref} className={styles.root({ className })} {...props}>
      {dot && <span aria-hidden="true" data-part="dot" className={styles.dot()} />}
      {children}
    </ark.span>
  );
});
