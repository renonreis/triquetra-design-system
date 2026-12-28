import { ark, type HTMLArkProps } from '@ark-ui/react/factory';
import { forwardRef, type MouseEvent } from 'react';
import { buttonVariants, type ButtonVariants } from './button.variants.js';

export interface ButtonProps extends HTMLArkProps<'button'>, ButtonVariants {
  /**
   * Shows a spinner and blocks activation. The button stays focusable and keeps its
   * accessible name; `aria-busy` and `aria-disabled` are set.
   */
  loading?: boolean;
}

/**
 * Starts an action, such as saving, inviting or deleting.
 *
 * ## When to use
 *
 * - To submit a form, open a `Dialog` or run an action on the page.
 * - For a link that must stand out like an action, with `asChild` around an `a`.
 *
 * ## When not to use
 *
 * - To go to another page from a sentence or a list. Use a plain link (`a`).
 * - For several actions on the same item. Use one button that opens a `Menu`.
 * - To turn a setting on or off. Use `Switch`.
 * - To move between views of the same content. Use `Tabs`.
 *
 * ## Which variant
 *
 * - `primary` (default): the main action of the view. Use one per view, or one per `Dialog` or
 *   form. A view may have none: when no action stands out, make them all `neutral`.
 * - `secondary`: a supporting action that also deserves attention, next to the main one.
 * - `neutral`: an everyday action with low emphasis, such as Export or Rename, or one that can be
 *   undone, such as Archive.
 * - `ghost`: the way out of an action, such as Cancel or Dismiss, or an action repeated on every
 *   row.
 * - `negative`: only an action that deletes something or cannot be undone, such as Delete. When it
 *   cannot be undone, confirm it in a `Dialog`.
 *
 * ## Which size
 *
 * - `md` (default) fits almost every button.
 * - `sm`: where space is tight, such as a row of a list, a toolbar, or inside a `Card`, a `Popover`
 *   or an `Alert`.
 * - `lg`: a view with little on it and one goal, such as signing in.
 * - Controls on the same row share a size: a button next to an `Input` takes the size of the input.
 *   In the `aesquina` theme the `lg` button is taller, so next to an `lg` input also give it the
 *   height of the input, with `className="h-12"`.
 *
 * ## Which order
 *
 * - The main action goes on the outer edge of the group: first when the buttons start on the left, as
 *   in a form or a `Card`, and last when they end on the right, as in `Dialog.Footer` and
 *   `Popover.Footer`.
 *
 * ## Good to know
 *
 * - While the action runs, set `loading` instead of `disabled`: the button keeps its focus and its
 *   name.
 * - A button with only an icon needs `aria-label`.
 * - A link cannot be disabled. Leave it out, or show its text without the link.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant, size, fullWidth, loading = false, className, children, onClick, type, ...props },
  ref,
) {
  const styles = buttonVariants({ variant, size, fullWidth, loading });

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (loading) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <ark.button
      ref={ref}
      type={props.asChild ? type : (type ?? 'button')}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      className={styles.root({ className })}
      onClick={handleClick}
      {...props}
    >
      {props.asChild ? (
        children
      ) : (
        <>
          <span className={styles.label()}>{children}</span>
          {loading ? <Spinner className={styles.spinner()} /> : null}
        </>
      )}
    </ark.button>
  );
});

function Spinner({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
