# 0014. Rationale

## Context

A product confirms on six screens that a link was copied, and the catalog has nothing for it: `Alert` needs a place in the page. Ark UI 5.40 ships a Toast (`@zag-js/toast` 1.47) with a store, a queue, timers and a live region.

Reading and running it showed what its docs do not say:

- A `success` leaves after 2 seconds and an `error` after 5, unless each call sets a `duration`.
- When the focus is on a toast and the person clicks on a field, Ark takes the focus back to where it was before. The `PressOutside` story fails without our code.
- Its shortcut focuses the region even with no toast, so the person loses their place for nothing.
- An `id` on the region breaks the shortcut and the "press on a toast is not a press outside" of a dialog, because Ark looks for its own id.
- It writes `--x`, `--y`, `--opacity` and `--z-index` on each toast and leaves it to us to apply them. A class cannot (no arbitrary values), so they go in `style`.

## Options considered

### Option 1: A store with three functions, and one part

**Pros**: the rule about failures is in the API, not in a text; one line to call; small to maintain.
**Cons**: another layout needs a change here.

### Option 2: Export Ark's store and its parts (`Toast.Root`, `Toast.Title`…)

**Pros**: any layout and every feature of Ark.
**Cons**: each app writes the same markup, and `duration` lets a failure disappear.

### Option 3: A `useToast` hook

**Pros**: known from other libraries.
**Cons**: does not work outside React, which is the first thing asked.

## Rationale

Option 1. Opening it later adds to the API, while closing Option 2 would break apps. Picks, each with its runner up:

- **What stays**: failures and toasts with an action. Runner up: a longer time, which someone still misses.
- **5 seconds for the rest**, stopped under the pointer, with the focus or in a hidden tab. Runner up: the 2 seconds Ark gives a success, too short to read a sentence.
- **Bottom end, whole width on a phone**. Runner up: top, which covers the navigation.
- **Three at a time**. Runner up: no limit, which can cover the page.
- **Alt+T**, Ark's own shortcut. Runner up: F6, which browsers use.
- **Names `success`, `error` and `info`**, Ark's own, and the ones the store already had. Runner up: the tones of `Alert`; those name a look, and these name what happened.
- **`title` and `description` are strings**. Runner up: any node; a link inside a toast that leaves is easy to miss, and `action` is there for it.
- **Polite, also for a failure**: it stays, so nothing is lost by waiting for the reader to finish. Runner up: `role="alert"`, which interrupts.
- **The spec in the same PR as the code**: approving the plan confirmed it.
