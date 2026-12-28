import { createToaster as createArkToaster, type CreateToasterReturn } from '@ark-ui/react';
import type { ReactNode } from 'react';

export interface ToastOptions {
  /** Says what happened, in words: the icon is hidden from screen readers. */
  title: ReactNode;
  /** Says what it means or what to do next. */
  description?: ReactNode;
  /** One action, such as "Undo". Using it closes the toast. */
  action?: { label: string; onClick: () => void };
}

/** Shows toasts from any place in the code of the app. Each call returns the id of its toast. */
export interface Toaster {
  /** Something worked. Leaves after 8 seconds, unless it has an action. */
  success: (options: ToastOptions) => string;
  /** Something failed. Stays until the person closes it. */
  error: (options: ToastOptions) => string;
  /** Just information. Leaves after 8 seconds, unless it has an action. */
  info: (options: ToastOptions) => string;
  /** Closes the toast with this id, or every toast without one. */
  dismiss: (id?: string) => void;
}

/** How long a toast that nobody has to act on stays, in ms. */
const DURATION = 8000;

const stores = new WeakMap<Toaster, CreateToasterReturn>();

/** The Ark store behind a toaster. Not public: it could close an error before anyone reads it. */
export function storeOf(toaster: Toaster): CreateToasterReturn {
  const store = stores.get(toaster);
  if (!store) throw new Error('<Toast> needs a `toaster` made with `createToaster()`.');
  return store;
}

/**
 * Creates the object that shows toasts. Create one for the app, in a file of its own, and render
 * one `Toast` with it.
 */
export function createToaster(): Toaster {
  const store = createArkToaster({
    placement: 'bottom-end',
    // The space to the edges is the padding of the region (toast.variants.ts).
    offsets: '0px',
    // The gap between toasts (`space.3`): Ark keeps the timers stopped while the pointer crosses it.
    gap: 12,
    // No exit animation, so a closed toast does not wait.
    removeDelay: 0,
  });
  // Alt+T would move the focus to the empty region. Ark reads the key at each press, so with no toast
  // it gets one that no keyboard has.
  const { hotkey } = store.attrs;
  Object.defineProperty(store.attrs, 'hotkey', {
    get: () => (store.getCount() > 0 ? hotkey : ['no toast']),
  });
  const show =
    (type: 'success' | 'error' | 'info') =>
    ({ title, description, action }: ToastOptions) =>
      store.create({
        type,
        title,
        description,
        action,
        // What failed, and what the person can act on, waits for them.
        duration: type === 'error' || action ? Infinity : DURATION,
      });
  const toaster: Toaster = {
    success: show('success'),
    error: show('error'),
    info: show('info'),
    dismiss: (id) => {
      store.dismiss(id);
    },
  };
  stores.set(toaster, store);
  return toaster;
}
