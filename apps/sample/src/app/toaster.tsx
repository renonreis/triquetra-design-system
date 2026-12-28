'use client';

import { createToaster, Toast } from '@renonreis/triquetra';

/** Shows a toast from any client code of the app: `toaster.success({ title: 'Saved' })`. */
export const toaster = createToaster();

/** Where the toasts appear. The root layout renders it once. */
export function Toasts() {
  return <Toast toaster={toaster} />;
}
