---
'@renonreis/triquetra': minor
---

New component: `Toast`, a short message on top of the page about something that just happened. Create a toaster with `createToaster()`, render `<Toast toaster={toaster} />` once near the root of the app, and call `toaster.success()`, `toaster.error()` or `toaster.info()` from any place in the code, such as after a request finishes. A toast can have one action, such as "Undo".

- An error, or any toast with an action, stays until the person closes it or uses the action. The others leave after 8 seconds, and the time stops while the pointer or the focus is on a toast or the page is in a hidden tab.
- Alt+T moves the focus to the toasts and Escape closes one. While a `Dialog` is open, the keyboard stays in it.
- For a message that belongs to the page, keep using `Alert`.
