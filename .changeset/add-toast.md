---
'@renonreis/triquetra': minor
---

`Toast` tells people that something happened without stopping them, such as a link that was copied. Create a toaster once with `createToaster()`, render `<Toast.Toaster toaster={toaster} />` near the root of the app, and call `toaster.success`, `toaster.error` or `toaster.info` from any code in the browser, with a `title`, an optional `description` and one optional `action`, such as "Undo".

- A failure, and any toast with an action, stays until someone acts on it or closes it. The others leave after 5 seconds, and the count stops under the pointer, with the focus or in a hidden tab.
- It never takes the focus. Alt+T goes to the newest toast and Escape closes it.
- Three show at a time, at the bottom end of the screen, or along the whole width of a narrow one. The others wait.
- For a message with a place in the page, keep using `Alert`.
