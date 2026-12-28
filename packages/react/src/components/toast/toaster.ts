import { createToaster as createArkToaster, type CreateToasterReturn } from '@ark-ui/react';

export interface ToastAction {
  /** What the button says, such as "Undo". */
  label: string;
  /** Runs on press. The toast closes after it. */
  onClick: () => void;
}

export interface ToastOptions {
  /** Says what happened, in words: a screen reader never hears the color or the icon. */
  title: string;
  /** What it means, or what to do now. */
  description?: string;
  /** One action. A toast that has one stays until someone acts on it or closes it. */
  action?: ToastAction;
}

export interface ToastStore {
  /** Something worked. Leaves after 5 seconds, unless it has an action. */
  success: (options: ToastOptions) => void;
  /** Something failed. Stays until someone acts on it or closes it. */
  error: (options: ToastOptions) => void;
  /** Something happened, neither good nor bad. Leaves after 5 seconds, unless it has an action. */
  info: (options: ToastOptions) => void;
}

const DURATION = 5000;
const arkToasters = new WeakMap<ToastStore, CreateToasterReturn>();

/**
 * Creates what shows the toasts. Call it once, outside the components, export the result and give it
 * to `Toast.Toaster`. Any code that runs in the browser can then call `success`, `error` or `info`.
 */
export function createToaster(): ToastStore {
  // Ark's own `gap` (16 px) and `offsets` (1rem) are equal to `space.4`. `Toast.Toaster` handles Alt+T.
  const ark = createArkToaster({ placement: 'bottom-end', max: 3, hotkey: ['none'] });
  const show =
    (type: keyof ToastStore) =>
    ({ title, description, action }: ToastOptions) => {
      const stays = type === 'error' || action !== undefined;
      ark.create({ type, title, description, action, duration: stays ? Infinity : DURATION });
    };
  const toaster: ToastStore = {
    success: show('success'),
    error: show('error'),
    info: show('info'),
  };
  arkToasters.set(toaster, ark);
  return toaster;
}

export function arkToasterOf(toaster: ToastStore): CreateToasterReturn {
  const ark = arkToasters.get(toaster);
  if (!ark) throw new Error('<Toast.Toaster> needs a `toaster` made by createToaster().');
  return ark;
}
