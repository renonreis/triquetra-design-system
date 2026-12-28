import { Portal, Toast as ArkToast, Toaster as ArkToaster, type ToasterProps } from '@ark-ui/react';
import { forwardRef, useEffect, useRef, type CSSProperties, type FocusEvent } from 'react';
import { toastVariants } from './toast.variants.js';
import { arkToasterOf, type ToastStore } from './toaster.js';
import { Icon, type IconName } from '../../icons/icons.js';
import { Button } from '../button/index.js';

export interface ToastToasterProps extends Omit<
  ToasterProps,
  'asChild' | 'children' | 'id' | 'toaster'
> {
  /** What `createToaster` returned. */
  toaster: ToastStore;
  /** Names the region of the toasts for a screen reader. Defaults to "Notifications". */
  label?: string;
  /** Names the close button of each toast. Defaults to "Close". */
  closeLabel?: string;
}

const ICONS: Record<keyof ToastStore, IconName> = {
  success: 'checkbox-circle-line',
  error: 'close-circle-line',
  info: 'information-line',
};

/** Ark computes where each toast goes and leaves it in these variables. */
const POSITION: CSSProperties = {
  translate: 'var(--x) var(--y)',
  opacity: 'var(--opacity)',
  zIndex: 'var(--z-index)',
};

// Ark goes to the region even when it is empty. This goes to the newest toast, where Escape works.
// Not with Ctrl: Windows sends Ctrl+Alt for AltGr, which types a letter.
const focusNewest = (event: KeyboardEvent) => {
  if (!event.altKey || event.ctrlKey || event.code !== 'KeyT') return;
  const newest = document.querySelector<HTMLElement>(
    '[data-scope="toast"][data-part="root"][data-state="open"]',
  );
  if (!newest) return;
  event.preventDefault();
  newest.focus();
};

/**
 * Gives the focus back when the toast that has it closes. Ark does it too, but also when the person
 * takes the focus somewhere else, and so pulls them back.
 */
function useFocusReturn() {
  const from = useRef<HTMLElement | null>(null);
  return {
    onFocus: (event: FocusEvent<HTMLElement>) => {
      const previous = event.relatedTarget as HTMLElement | null;
      if (previous && !event.currentTarget.parentElement?.contains(previous)) {
        from.current = previous;
      }
      // The region of Ark gets this same event next. With nothing here, it has nowhere to go back to.
      event.relatedTarget = null;
    },
    onBlur: ({ currentTarget, relatedTarget }: FocusEvent<HTMLElement>) => {
      if (currentTarget.parentElement?.contains(relatedTarget)) return;
      // The person took it to another element. During a press that one does not have it yet.
      if (relatedTarget) {
        from.current = null;
        return;
      }
      queueMicrotask(() => {
        // When the person goes to another window, the toast is still the active element.
        if (document.activeElement !== document.body) return;
        from.current?.focus({ preventScroll: true });
        from.current = null;
      });
    },
  };
}

const Toaster = forwardRef<HTMLDivElement, ToastToasterProps>(function ToastToaster(
  { toaster, label = 'Notifications', closeLabel = 'Close', className, ...props },
  ref,
) {
  const focusReturn = useFocusReturn();
  useEffect(() => {
    document.addEventListener('keydown', focusNewest);
    return () => {
      document.removeEventListener('keydown', focusNewest);
    };
  }, []);
  return (
    <Portal>
      <ArkToaster
        ref={ref}
        toaster={arkToasterOf(toaster)}
        aria-label={`${label} (Alt+T)`}
        className={toastVariants().toaster({ className })}
        {...props}
      >
        {({ type, title, description, action }) => {
          const kind = type as keyof ToastStore;
          const styles = toastVariants({ type: kind });
          return (
            <ArkToast.Root className={styles.root()} style={POSITION} {...focusReturn}>
              <span className={styles.indicator()} aria-hidden="true">
                <Icon name={ICONS[kind]} />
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
              <span className={styles.close()}>
                <ArkToast.CloseTrigger className={styles.closeTrigger()} aria-label={closeLabel}>
                  <Icon name="close-line" width={16} height={16} />
                </ArkToast.CloseTrigger>
              </span>
            </ArkToast.Root>
          );
        }}
      </ArkToaster>
    </Portal>
  );
});

/**
 * A short message over the page about something that just happened. It never takes the focus, so
 * people go on with what they were doing.
 *
 * ## When to use
 *
 * - To confirm an action whose result is not on the screen: a link was copied, a file was saved.
 * - To say how something that ran in the background ended, wherever the person is now.
 * - To offer a way back right after an action, such as "Undo".
 *
 * ## When not to use
 *
 * - When the message is about a part of the page, or has to be there when the person comes back to
 *   it. Use `Alert`.
 * - For an error in one field. Use `Field`, with `Field.ErrorText`.
 * - When the person must decide before going on. Use `Dialog`.
 * - When the page already shows the result, such as a new item in a list. Say nothing.
 *
 * ## Toast or Alert
 *
 * - `Toast` is about a moment. It opens over the page, from any code, and leaves.
 * - `Alert` is about a state. It has a place in the page and stays while the state lasts.
 * - A failure can be either: a toast when the action can just be tried again, an alert when
 *   something in the page has to change first, such as a declined card.
 *
 * ## Which type
 *
 * - `success`: something worked.
 * - `error`: something failed. Say what to do now.
 * - `info`: something happened, neither good nor bad.
 *
 * ## How to show one
 *
 * Create the toaster once, in a file of its own, and render `Toast.Toaster` once, near the root of
 * the app:
 *
 * ```tsx
 * // toaster.ts
 * export const toaster = createToaster();
 *
 * // app.tsx
 * <Toast.Toaster toaster={toaster} />
 *
 * // anywhere in the browser, also outside React
 * toaster.success({ title: 'Link copied' });
 * toaster.info({ title: 'Project archived', action: { label: 'Undo', onClick: restore } });
 * ```
 *
 * ## Good to know
 *
 * - An `error`, and any toast with an action, stays until someone acts on it or closes it. The others
 *   leave after 5 seconds, a count that stops while the pointer or the focus is on a toast, or the
 *   tab is hidden.
 * - Three show at a time. The others wait for a place.
 * - Alt+T takes the keyboard to the newest toast, Tab to its buttons, and Escape closes it.
 * - While a `Dialog` is open the keyboard stays in it, so Alt+T works after it closes. A toast that
 *   matters is still there.
 * - Keep it to a title and a sentence: on a short screen, three long toasts do not fit.
 */
export const Toast = {
  /**
   * Shows the toasts, at the bottom end of the screen, or along the whole width of a narrow one.
   * Render it once. In an app in another language, set `label` and `closeLabel`.
   */
  Toaster,
};
