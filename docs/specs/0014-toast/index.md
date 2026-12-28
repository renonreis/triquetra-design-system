# 0014. Toast

**Date**: 2026-12-28
**Status**: Accepted

## Why a component

`Toast`, a short message over the page about something that just happened.

1. **A variation of one we have?** No. `Alert` has a place in the page and stays while its state lasts. A toast has no place in the page, is called from code and leaves.
2. **A difference of brand or theme?** No. It is behavior: a queue, a count that stops, a region for screen readers.
3. **Can the ones we have compose it?** No. None of them opens without a trigger, waits in a queue or leaves by itself.
4. **Which product, and in which screen?** The public site of a private product, on the six screens where a person can copy a link, to confirm that the link was copied.

## Summary

Toast tells people that something happened without stopping them. The app creates a store with `createToaster()`, renders `Toast.Toaster` once, and any code in the browser calls `success`, `error` or `info` on the store. It wraps Ark UI's Toast, which has the queue, the timers and the live region. It has the soft look of `Alert`, three types and one optional action.

## Requirements

**User stories**:

- As a product developer, I want to show a message from any code, such as after a request, so that I do not carry state to the page for it.
- As a person using the product, I want to know that my action worked without losing my place, and to have time to undo it.
- As a keyboard or screen reader user, I want to hear the message, reach its action and go back to where I was.

**Acceptance criteria**:

- **AC-1**: `toaster.success`, `toaster.error` and `toaster.info` work outside React and before `Toast.Toaster` is in the page. Each has its own icon and the colors of the `positive`, `negative` or `informative` status.
- **AC-2**: A toast takes a `title`, an optional `description` and one optional `action` (`label`, `onClick`). The action runs once and closes the toast.
- **AC-3**: An `error`, and any toast with an `action`, stays until someone acts on it or closes it. The API has no option to change that. The others leave after 5 seconds.
- **AC-4**: The 5 seconds stop while the pointer or the focus is on a toast, or the tab is hidden, and go on from where they stopped.
- **AC-5**: Three toasts show at a time, the newest at the bottom. The others wait for a place.
- **AC-6**: A toast never takes the focus. Alt+T goes to the newest one, Tab to its buttons and Escape closes it. The focus then goes to the next toast, or back to where it was. When the person takes the focus somewhere else, it stays there. With no toast, Alt+T does nothing.
- **AC-7**: The region is a polite live region with a name, each toast is a `status` named by its title, and `label` and `closeLabel` translate the two texts of its own. axe passes for each type, in light and dark.
- **AC-8**: `Toast.Toaster` renders in `body`, forwards its ref, spreads its props onto the region and merges `className`. It does not take `id`: Ark finds the region by its own.
- **AC-9**: From 640 px (`sm`) it is a column of 384 px (`max-w-sm`), 16 px from the bottom and the end. Below that it takes the whole width less 16 px on each side. At 320 px long words wrap and the page does not scroll sideways.
- **AC-10**: It shows above an open `Dialog`, and pressing it does not close the dialog.
- **AC-11**: The comment of `Toast` compares it with `Alert`.
- **AC-12**: A `minor` changeset. No token and no contrast pair is added.

## Decision

**Chosen option**: Option 1 of [rationale.md](rationale.md): a store with three functions and one part, `Toast.Toaster`, on Ark's Toast.

Undoing it: revert the PR. After a release, removing the exports takes a `major` version.

**Sign that it worked**: the site of the product confirms a copied link with the published version.

## Feature design

**API surface**:

| Export                               | Kind      | Notes                                                                                            |
| ------------------------------------ | --------- | ------------------------------------------------------------------------------------------------ |
| `createToaster()`                    | function  | Returns a `ToastStore`. Called once, outside the components                                      |
| `ToastStore`                         | type      | `success`, `error` and `info`, each takes `ToastOptions`                                         |
| `ToastOptions`, `ToastAction`        | types     | `title`, `description?`, `action?`; `label`, `onClick`                                           |
| `Toast.Toaster`, `ToastToasterProps` | component | `toaster` (required), `label` ("Notifications"), `closeLabel` ("Close") and the props of a `div` |
| `toastVariants`                      | `tv()`    | One slot per part, and the variant `type`                                                        |

**Its place in the _Overlay pattern_ (spec 0007)**: it renders in a `Portal`, as item 1 says. The rest does not fit, because a toast has no trigger:

- `Toast.Toaster` is always mounted. A screen reader announces only what enters a live region that was already there.
- It keeps the `z-index` that Ark writes, the highest there is, and not `z-overlay`. With the same layer, a dialog that opens later would cover it.
- It enters and leaves with the `motion.*` tokens (`duration-normal`), so with reduced motion it only appears.

**Focus**: Ark gives the focus back to where it was each time it leaves the toasts, even when the person clicked on a field: the click is lost. `Toast.Toaster` hides from Ark where the focus came from, and gives it back only when the toast closes and nothing else has it. It also handles Alt+T, because Ark focuses the region even when it is empty.

**Look**: the soft look of `Alert`, with `shadow-lg`. The action is a `neutral` `Button` of size `sm`, as in `Alert`. The close button is 32 px.

## Consequences

**Positive**:

- One line shows a message, and nobody can configure a failure that disappears.

**Negative / tradeoffs**:

- While a `Dialog` is open it keeps the keyboard, so Alt+T works only after it closes. The pointer works.
- Three failures in the page hold back the messages that come next.
- On a very short screen, three long toasts do not fit, and the oldest go past the top until the newest close.
- Alt+T can be taken by the browser or the system of the person. The toasts are also at the end of the tab order.

## Follow-up

- [ ] Close or change a toast from code, and a toast that follows a promise, when a product needs them
- [ ] A `warning` type, when a product needs it
- [ ] Reach a toast with the keyboard while a `Dialog` is open (changes `Dialog`)
