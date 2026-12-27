# 0009. Rationale

## Context

Slice 3 adds the two overlays the catalog misses most (scope, feature 10). Popover (spec 0008) shipped first and settled focus, close behavior, sizing and the `min-w-0!` positioner fix for interactive overlays. Menu is the second: a list of actions opened from a button, with items, separators, groups and disabled items, full keyboard navigation and typeahead. Spec 0007 fixed portal, mounting, positioning, layering, surface and stories for every overlay.

Ark UI ships a Menu (`@zag-js/menu` 1.47, `@ark-ui/react` 5.40). It gives the trigger `aria-haspopup="menu"`, moves focus to the list (`role="menu"`) and points at the highlighted item with `aria-activedescendant`, handles arrows, Home, End and typeahead, closes on select, Escape and an outside press, and also offers checkbox and radio items, submenus, a context menu trigger, an indicator and an arrow.

A local draft (not merged) was run in Storybook's Chromium before writing this, with Select's item style and Popover's surface. It found:

- A click opens with no item highlighted; Enter, Space and ArrowDown open on the first item, ArrowUp on the last. Arrows skip a disabled item and stop at the ends (no wrap). Home, End and typeahead work. Enter runs the item, closes and returns focus to the trigger. A click on a disabled item does nothing.
- Tab inside the open menu is held by Ark (`preventDefault` when the event is not a valid Tab out); the menu stays open and focus stays on the list.
- `defaultHighlightedValue` with `open` from the first render shows the highlight, so the highlighted state can be screenshotted.
- The positioner carries the same inline `min-width: max-content` as Popover's; with `min-w-0!` a list with a long label measured 304 px at a 320 px viewport, no sideways page scroll.
- Nested in a Dialog, Escape closed only the menu and focus returned to its trigger.
- An `asChild` anchor item kept its `href` and took `role="menuitem"`. Whether Enter follows it in Storybook was not settled by the draft (the test iframe must not navigate); the code PR proves the link item in jsdom.

## Options considered

### Option 1: Compound `Menu` with seven parts, Popover's surface, Select's item, hugging width with wrapped labels

**Pros**: covers the scope's items, separators, groups and disabled items; behavior and ARIA from Ark; no token change; reflows at 320 px; no label hidden.
**Cons**: the width moves with the content; no toggles or submenus yet.

### Option 2: Also ship checkbox and radio items, submenus and the context menu trigger now

**Pros**: the full Ark anatomy in one go; fewer later PRs.
**Cons**: needs an item indicator icon and states nobody asked for; four more parts to draw, test and keep at parity; no product needs them yet.

### Option 3: Width equal to the trigger (`sameWidth`), as Select

**Pros**: one fixed relation to the trigger, no jumps.
**Cons**: a short "Actions" button makes a cramped list; a wide trigger makes a wide one. Select matches because the value lives in the trigger; a menu does not.

### Option 4: Truncate long labels on one line, as Select

**Pros**: every row is the same height.
**Cons**: hides part of an action's name, which needs a tooltip to read; wrapping keeps the full label at every width.

## Rationale

Option 1 does the scope's job with what Ark, Popover and Select already prove. Picks taken as recommended (the engineer asked for that on 2026-12-04), each with its runner up:

- **Parts**: Ark's names for the seven parts the scope lists. Runner up: Option 2.
- **Surface**: Popover's (Select's surface, `rounded-surface`, `shadow.md`) with Select's 4 px inset and 4 px row gap, so the list reads like Select's. No runner up (_Overlay pattern_ item 5).
- **Item**: Select's `md` item (32 px, 14 px text, `bg.subtle` highlight, `fg.disabled`), with `leading-normal` written out so Paper binds it. Runner up: Popover's 16 px padding, too loose for a list.
- **Placement `bottom-start`**, Ark's menu default and the usual place for a list read from its start edge. Popover uses `bottom` because a 320 px panel centers better. Runner up: `bottom`.
- **Width**: hug the widest item between 96 px (`space.24`, the largest spacing token under the container sizes) and 320 px (`size.container.xs`, Popover's width and Tooltip's maximum), shrinking with the viewport. Runner up: Option 3.
- **Long labels wrap**. Runner up: Option 4.
- **Keyboard**: Ark's defaults (`loopFocus` `false`, typeahead on, `closeOnSelect` on, Tab held). The project rule is to not reimplement Ark's keyboard handling, and Escape and selection are always a way out, so there is no keyboard trap. Runner up: close on Tab with an own key handler, closer to the WAI-ARIA menu button pattern but against `AGENTS.md`.
- **List focus ring**: Select's `focus-visible` outline on the list, the highlight on the item. Runner up: no ring on the list, which would leave no strong focus cue.
- **No trigger chevron, icons, shortcut text, destructive tone, arrow or motion**: follow ups that need the icon set, a tone pair or the shared overlay work.
- **Stories**: 4 visual (`Default`, `Highlighted`, `Groups`, `LongLabel`), 8 interaction. Runner up: a `Top` story, already proven by Tooltip and Popover.
- **Paper**: the trigger measured from Button's stories; the list sizes from the draft; shadow literals as spec 0002.

No Ask first item came up: no dependency, no token naming or hierarchy change, no public API change of an existing component, no CI change.

## Destructive item (2026-12-27)

The first version left the destructive tone as a follow up, because it needed a contrast pair. AC-15 adds it:

- **`tone` on `Item`, with `neutral` (default) and `negative`**: Badge's names, so one word means the same in both. Runner up: every status tone of Badge, but the others have no use on an action.
- **`status.negative.fg`, no new token**: it measures 7.43:1 in light and 6.02:1 in dark on `bg.subtle`, over the 4.5:1 minimum, so the pair is only declared. No value and no minimum changes.
- **Only the text and icon change**: the highlight and the disabled color stay the same as in every other item.
- **The label names the action**: color alone does not reach everyone (WCAG 1.4.1), and the component cannot check a label, so the docs say it.
- **`minor`**: a new optional prop; items without `tone` look the same.
- **Undo**: revert before it is published. After that, a new version keeps accepting `tone` with no visual effect, so callers do not break.

## Cross check (2026-12-04)

A read only review by another model (Gemini 4 Hydrogen on Antigravity; the engineer picked it because neither Gemini 3.8 Flash nor GPT OSS 120B was available there) found 6 decision gaps and 4 soundness points. Following the engineer's instruction to take the recommended picks, the fixes were applied:

- **Paper item**: `minHeight` bound to `space.8`, centered, the list's children stretched so the highlight fills the row, the regular weight written out (and `font-regular` added to the `item` slot).
- **Separator**: the `-4 px` margin is an allowed literal; the pilot stops if Paper drops it.
- **Dimension fallbacks**: 96, 320 and 32 px allowed only if Paper drops the token binding, as specs 0002 and 0007.
- **Parity formulas**: start edge offset is `list.left − trigger.left`; separator space is measured to its siblings; lines are counted on the text, not the padded item.
- **Tests**: `Keyboard` asserts Tab and Shift+Tab; `Groups` values named.
- **Trigger parity**: the columns of spec 0008's trigger rows.
- **Tab with a link item** (checked in `@zag-js/dom-query` 1.47: `isValidTabEvent` lets Tab through when the list holds a tabbable element, and Ark sets no `tabIndex` on items): `Item` sets `tabIndex={-1}`, so a link item behaves like a `div` item. Runner up: a JSDoc note asking callers to do it, easy to forget.
- **Disabled link** (checked in `@zag-js/menu` 1.47: the item click handler returns without `preventDefault`): `Item` prevents the click's default when `disabled`. Runner up: a JSDoc note.
- **`Narrow`**: checks placement, gap, width and viewport edges, not the start edge that Floating UI's shift moves.
- **`aria-controls`**: required only while the list is mounted.

## Parity

Measured on the code PR (AC-13): [`menu.md`](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0009-menu/parity/menu.md), 652 rows, 650 `match`, 2 `DIFF`, both accepted as a `deviation` (the `groups` start edge offset, [_Differences_](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0009-menu/parity/menu.md#differences)), negative control DIFF in both modes.

## Run ledger summary

| Item                          | Value                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Design SHA                    | `f9a5170` (`main`), unchanged from the baseline to the close                                                                                                                                                                                                                                                                                                                                                                     |
| Paper file and page           | `01M7R4TP595GEKCEE8SHQCTJMX`, `p-4-0` (Components)                                                                                                                                                                                                                                                                                                                                                                               |
| Baseline `contentHash.tokens` | `054362e7` before and after the run; `tokens:paper:diff` on a fresh export: no drift                                                                                                                                                                                                                                                                                                                                             |
| Storybook measurement         | Button `neutral` `md` on `main`, 1280 × 720, light and dark: 40 px high, 16 px side padding, 6 px radius, no border, 14 px medium text on a 21 px line; background `action.neutral.bg`, text `action.neutral.fg` in each mode                                                                                                                                                                                                    |
| Approvals                     | all on 2026-12-17, by the maintainer: the write plan on `f9a5170`; the pilot, with the 360 px Props default column; both artboards as drawn (design review)                                                                                                                                                                                                                                                                      |
| Ledger                        | 19 write calls, every target a node the run created or the page `p-4-0`: `create_artboard` 1, `write_html` 4 (header, States with `Default`, Content with `Groups`, Props), `duplicate_nodes` 3 (`Highlighted`, `LongLabel`, the dark artboard), `rename_nodes` 3, `set_text_content` 2, `update_styles` 6 (light root type, highlight fill, light height, Props default column, dark position, dark color batch); no tool error |
| Light artboard                | `a5JC` Menu at x 19760, y 0, 1440 wide, height `fit-content`                                                                                                                                                                                                                                                                                                                                                                     |
| Dark artboard                 | `a5N1` Menu · Dark at x 19760, y 3990; a `duplicate_nodes` of the light one plus one `update_styles` batch built from its own `get_jsx` (91 color references, 4 shadows)                                                                                                                                                                                                                                                         |
| Pilot checks                  | scale 2 screenshot: `Default` and `Highlighted` 96 × 155 px, one line per item; `Groups` 108 × 215 px, "Invite people" on one line; `LongLabel` 320 × 173 px, first label on two lines                                                                                                                                                                                                                                           |
| Binding audit                 | light: every color a semantic token, none `-dark`, none literal, only the light `shadow.md` literal; dark: every color a `-dark` token, only the dark `shadow.md` literal, structure equal to the light artboard. Paper kept the `space.24`, `size.container.xs` and `space.8` bindings and the `-4 px` separator margin, so no dimension fallback was used                                                                      |
| Recheck after the pilot       | `main` unchanged; the 23 baseline artboards plus `a5JC`; `contentHash.tokens` unchanged                                                                                                                                                                                                                                                                                                                                          |
| Scope audit                   | page holds the 23 baseline artboards plus these 2; positions, `contentHash.tokens` and the SHA-256 of the 1x PNG export of all 23 equal the baseline                                                                                                                                                                                                                                                                             |
| Close                         | `finish_working_on_nodes` with `a5JC` and `a5N1`                                                                                                                                                                                                                                                                                                                                                                                 |

Differences from the spec, recorded in this run:

- **Props default column**: 360 px instead of the template's 340, so `{ placement: 'bottom-start', fitViewport: true }` stays on one line; approved with the pilot and added to _Allowed literals_.
- **Dropped defaults**: Paper drops `text-align: left` on the item text and `align-items: stretch` on `ItemGroup`, both its defaults; the drawing is the same.
- **Artboard root type**: Paper keeps its own 12 px on 16 px on the artboard root; every text node sets its own size.
