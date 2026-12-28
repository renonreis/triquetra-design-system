import { Portal, Toast as ArkToast, Toaster as ArkToaster, type ToasterProps } from '@ark-ui/react';
import { forwardRef } from 'react';
import { toastVariants, type ToastVariants } from './toast.variants.js';
import { storeOf, type Toaster } from './toaster.js';
import { Icon, type IconName } from '../../icons/icons.js';
import { Button } from '../button/index.js';

type ToastType = NonNullable<ToastVariants['type']>;

const ICONS: Record<ToastType, IconName> = {
  success: 'checkbox-circle-line',
  error: 'close-circle-line',
  info: 'information-line',
};

export interface ToastProps extends Omit<
  ToasterProps,
  'toaster' | 'children' | 'asChild' | 'label'
> {
  /** What `createToaster()` returned. */
  toaster: Toaster;
  /** Names the region of the toasts for screen readers. Defaults to `Notifications (Alt+T)`. */
  label?: string;
  /** Names the close button of each toast. Defaults to `Close`. */
  closeLabel?: string;
}

/**
 * A short message about something that just happened, on top of the page and out of the way. Render
 * it once, near the root of the app, and show each message from any place in the code:
 *
 * ```tsx
 * // toaster.ts
 * export const toaster = createToaster();
 *
 * // Near the root of the app
 * <Toast toaster={toaster} />
 *
 * // Anywhere, such as after a request finishes
 * toaster.success({ title: 'File saved' });
 * ```
 *
 * ## When to use
 *
 * - To confirm what the person just did, when the page does not show it: a file was saved, a link
 *   was copied.
 * - To tell how something in the background ended, on whatever page the person is now.
 * - To offer one way back, such as "Undo" after archiving a project.
 *
 * ## When not to use
 *
 * - For a message that belongs to a page or a section, or that is true for a while, such as a trial
 *   about to end. Use `Alert`: it stays in the page, next to what it is about.
 * - For an error in one field. Use `Field`, with `Field.ErrorText`.
 * - When the person must decide before going on. Use `Dialog`.
 * - For an error of what the person does inside an open dialog. Use `Alert`, in the dialog.
 * - For something the page already shows, such as a new row in a list.
 *
 * ## Toast or Alert
 *
 * - Is it about something that just happened, and does it make sense on any page? `Toast`.
 * - Does the person need it to understand or fix this page, or to find it again later? `Alert`. A
 *   closed toast is gone.
 *
 * ## Which type
 *
 * - `toaster.success()`: something worked.
 * - `toaster.error()`: something failed.
 * - `toaster.info()`: something happened, neither good nor bad.
 *
 * The title says it in words: the icon and its color only reinforce it.
 *
 * ## How long it stays
 *
 * - An error, and any toast with an action, stays until the person closes it or uses the action.
 * - The others leave after 8 seconds. The time stops while the pointer or the focus is on a toast,
 *   and while the page is in a hidden tab.
 * - The time cannot be changed. When a message needs longer, it is an `Alert`.
 *
 * ## Good to know
 *
 * - Screen readers announce each toast when they finish speaking, and the focus does not move.
 *   Alt+T moves it to the toasts, and Escape closes the one with the focus. While a `Dialog` is
 *   open, the keyboard stays in it: Alt+T works again after it closes.
 * - Do not make the action the only way to do something: the person can close the toast.
 * - The newest toast is on top. When they do not fit on the screen, they scroll.
 */
export const Toast = forwardRef<HTMLDivElement, ToastProps>(function Toast(
  { toaster, label = 'Notifications (Alt+T)', closeLabel = 'Close', className, ...props },
  ref,
) {
  return (
    <Portal>
      <ArkToaster
        ref={ref}
        toaster={storeOf(toaster)}
        // Ark's `label` adds the placement and the name of the key in code: "bottom-end (altKey+T)".
        aria-label={label}
        className={toastVariants().region({ className })}
        {...props}
      >
        {({ type, title, description, action }) => {
          const name = type as ToastType;
          const styles = toastVariants({ type: name });
          return (
            <ArkToast.Root className={styles.root()}>
              <span className={styles.indicator()}>
                <Icon name={ICONS[name]} />
              </span>
              <div className={styles.content()}>
                <ArkToast.Title className={styles.title()}>{title}</ArkToast.Title>
                {description ? (
                  <ArkToast.Description className={styles.description()}>
                    {description}
                  </ArkToast.Description>
                ) : null}
                {action ? (
                  <ArkToast.ActionTrigger asChild>
                    <Button size="sm" variant="neutral" className={styles.actionTrigger()}>
                      {action.label}
                    </Button>
                  </ArkToast.ActionTrigger>
                ) : null}
              </div>
              <ArkToast.CloseTrigger aria-label={closeLabel} className={styles.closeTrigger()}>
                <Icon name="close-line" width={16} height={16} />
              </ArkToast.CloseTrigger>
            </ArkToast.Root>
          );
        }}
      </ArkToaster>
    </Portal>
  );
});
