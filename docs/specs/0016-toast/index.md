# 0016. Toast

**Date**: 2026-12-28
**Status**: Accepted (the maintainer confirmed the main decisions and chose this version on 2026-12-28; issue #30)

## Why a component

`Toast`, a short message on top of the page about something that just happened.

1. No. `Alert` is the closest one, and it stays in the page, where the app renders it. A toast appears over any page, is called from code outside React, has a timer and leaves.
2. No. No token makes a message float, queue or leave.
3. No. Timers that pause, a live region that exists before the message, and focus that goes back after a close are behavior, not a composition. Each product would write them again.
4. The public site of a private product, in the 6 screens where a person can copy a link, to confirm that the link was copied.

## Summary

An app creates one toaster, renders one `Toast` with it, and calls `toaster.success()`, `toaster.error()` or `toaster.info()` from any place in its code. It wraps the Ark UI toast, which handles the live region, the timers, the pauses and the focus.

## Acceptance criteria

- **AC-1**: A call from any code, inside or outside React, shows a toast, also when it comes before `Toast` is on the page. The focus does not move.
- **AC-2**: Three types: `success`, `error` and `info`, each with its icon and color. The title says it in words, because the icon is hidden from screen readers.
- **AC-3**: One optional action, `{ label, onClick }`. Using it runs `onClick` once and closes the toast.
- **AC-4**: An `error`, and any toast with an action, never leaves by itself. The others leave after 8 seconds. The time stops while the pointer or the focus is on a toast and while the tab of the page is hidden. The app cannot change these times.
- **AC-5**: When the toasts do not fit on the screen, the region scrolls. None is cut or covers another.
- **AC-6**: Keyboard: Alt+T moves the focus to the region, or does nothing with no toast on the screen, Tab goes through the toasts, Escape closes the one with the focus. The focus then goes to the next toast, or back to where it was.
- **AC-7**: Screen reader: a region with a name and `aria-live="polite"`, on the page before any toast, and each toast with `role="status"` and its title as its name. An open `Dialog` does not hide it.
- **AC-8**: At 320 px wide (WCAG 1.4.10) the toast fits, long words break and the page does not scroll sideways. The page beside the toasts still takes the pointer.
- **AC-9**: Light, dark, both brands and high contrast.
- **AC-10**: It works in Next.js with server rendering, with no hydration error.
- **AC-11**: Stories, tests, the text that says when to use `Toast` and when to use `Alert`, and a `minor` changeset.

## Decisions

| Decision                                                               | Why                                                                                                                                         | Not chosen                                                                                                       |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| One component, with the parts drawn inside                             | The toasts come from data, so an app has nothing to compose, and all of them look the same                                                  | `Toast.Root`, `Toast.Title`…: more public API that no one asked for. It can come later without breaking this one |
| `Toaster` is our own small object, not the Ark store                   | The store has `duration`, `update`, `remove` and `promise`, and each one can make an error leave, or never show, before the person reads it | Returning the Ark store                                                                                          |
| The duration comes from the type and the action, and is not an option  | "Nobody loses an important message because it left too soon" holds in every app. Ark's default gives an error 5 seconds and a success 2     | A `duration` per call                                                                                            |
| No limit of visible toasts below Ark's 24                              | With a lower one, an error could wait hidden behind toasts that nobody closes                                                               | At most 3, and a queue                                                                                           |
| The toasts are in the normal flow of the region, which scrolls         | Ark places each one with `position: absolute` and a measured offset, and then those that do not fit leave the screen, out of reach          | Ark's stacked layout                                                                                             |
| Bottom corner, at the end; the full width on narrow screens            | Away from the titles and the main navigation. A phone has no corner to spare                                                                | A `placement` prop: no product needs it yet                                                                      |
| Above every overlay, with the `z-index` Ark writes on the region       | Dialogs come later in `body`, so with `z-overlay` their backdrop would cover the toasts                                                     | `z-overlay`                                                                                                      |
| The `Popover` surface, with only the icon in the color of the status   | A floating panel looks like the others, and the text keeps the contrast of the page                                                         | The tinted background of `Alert`                                                                                 |
| No animation                                                           | The rule of every overlay today (spec 0007, _Overlay pattern_, item 6)                                                                      | Its own animation                                                                                                |
| `label` replaces the whole name of the region: "Notifications (Alt+T)" | Ark builds "Notifications, bottom-end (altKey+T)", with words of its code that no app can translate                                         | Ark's `label`                                                                                                    |

**Tokens**: no new one. `status.positive.fg` and `status.informative.fg` now declare `bg.surface` as a background, so their contrast there is measured (4.5:1) in every brand, theme and mode. Their values do not change.

## Known limits

- While a `Dialog` is open, its focus trap keeps the keyboard inside, and Ark has no option to let the toasts in. The pointer and the screen reader still reach them. An error waits, so the keyboard reaches it after the dialog closes. The docs say to use an `Alert` inside the dialog for its own errors.
- The announcements were not heard in a real screen reader (`verify.md`).
- Paper: no artboard. The maintainer did not ask for one, and no component needs one to ship.

## Follow-up

- [ ] `warning`, a toast that follows a request while it runs, another corner, and the keyboard while a `Dialog` is open, when a product needs them (_Deferred_ in `docs/scope/scope.md`)
