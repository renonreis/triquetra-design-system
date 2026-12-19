import { ark, type HTMLArkProps } from '@ark-ui/react/factory';
import { forwardRef } from 'react';
import { badgeVariants, type BadgeVariants } from './badge.variants.js';

export interface BadgeProps extends Omit<HTMLArkProps<'span'>, 'asChild'>, BadgeVariants {
  /** Draws a decorative dot in the text color before the children. */
  dot?: boolean;
}

/**
 * A small static label for status and counts. It is plain text: no role, not focusable.
 * The text must carry the meaning on its own; the `tone`, `emphasis`, dot and icon only
 * reinforce it. Give a bare count hidden context, for example
 * `<Badge>3<span className="sr-only"> unread messages</span></Badge>`.
 *
 * - `emphasis="strong"` fills the badge, for a status that must stand out.
 * - An `svg` passed as a direct child is sized 12 px (`sm`) or 16 px (`md`); hide it from
 *   screen readers (`aria-hidden`).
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
