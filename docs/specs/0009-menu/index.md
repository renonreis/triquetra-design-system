# 0009. Menu

**Date**: 2026-12-04
**Status**: Accepted
**Amended**: 2026-12-27, `Menu.Item` takes `tone="negative"` for a destructive action (AC-15, _Destructive item_). Before, "Delete" looked like any other item.

## Summary

Menu is a list of actions that opens from a button: items, separators, labelled groups and disabled items. It wraps Ark UI's Menu, which already gives the keyboard (arrows, Home, End, typeahead, Enter, Escape), moves focus into the list and back to the button, and sets the ARIA roles. It is a compound component with Ark's part names, on Popover's surface with Select's item style, opens below the button aligned to its start, hugs its content between 96 and 320 px wide, wraps long labels and never grows past the space left in the viewport. It follows the _Overlay pattern_ of spec 0007 and the focus, close and sizing choices of spec 0008. Like Popover, it is drawn in Paper first (light and dark), then built to match and measured against it.

## Requirements

**User stories**:

- As a product developer, I want one menu of actions for a button, so that I do not wire roving highlight, typeahead and dismissal in each product.
- As a keyboard user, I want to open the menu, move with the arrows, jump by typing and run an item with Enter, so that I never need a pointer.
- As a screen reader user, I want the button announced as opening a menu and each item, group and disabled state announced, so that I know what I can do.
- As a user on a narrow or short screen, I want the menu to fit and scroll, and long labels to wrap, so that I can read and reach every item (WCAG 1.4.10).
- As the DS maintainer, I want Menu to reuse Popover's overlay choices and Select's item style, so that the overlays look and behave as one family.

**Acceptance criteria**:

- **AC-1**: Gates before any Paper write, in order: (1) this spec is confirmed and merged to `main` (the _design first_ variant in `AGENTS.md`); (2) the maintainer approves a write plan pinned to a `main` SHA and a Paper baseline, given for Menu. No write before both.
- **AC-2**: The Components page (`p-4-0`) has a new light artboard `Menu`, 1440 px wide, height `fit-content`, fill `--tq-color-bg-canvas`, laid out as _Artboard content and placement_ says, with every cell of the _State inventory_ drawn with the _Design values_ and the measured Button values.
- **AC-3**: A sibling `Menu · Dark` has the same structure and copy; every color reference is a `-dark` token and every shadow is the dark `shadow.md` literal. The binding audit finds no light color token or light shadow on it, and no `-dark` token or dark shadow on the light artboard.
- **AC-4**: The run follows spec 0002 (_Binding rules_, _Allowed literals_ plus the additions here, tools, ledger, stops and recovery) and spec 0008's _Procedure_ with the changes in _Procedure_. The recheck after the pilot compares Paper with the baseline plus exactly the pilot's nodes. The scope audit compares every artboard that existed at the baseline (hash of its `get_jsx` text, or of its 1x PNG export where the JSX comes back inline), their positions and `contentHash.tokens`, all equal.
- **AC-5**: The maintainer reviews the pilot, then both artboards before the run closes. Any change asked is drawn and read back in the same run and written into _Design values_. Only then the scope audit runs and `finish_working_on_nodes` gets the two artboard IDs. No Paper write after the close under this run.
- **AC-6**: `Menu` is exported from `@renonreis/triquetra` as `{ Root, Trigger, Content, Item, ItemGroup, ItemGroupLabel, Separator }`, with one prop type per part (`MenuRootProps` … `MenuSeparatorProps`) and `menuVariants` (no `MenuVariants` type: there are no variants). `Root` passes every Ark prop through with these defaults, each overridable: `lazyMount` and `unmountOnExit` `true`, `positioning` merged as `{ placement: 'bottom-start', fitViewport: true, ...positioning }`. `Content` renders `Portal` → `Positioner` → content. Every part but `Root` forwards its ref, spreads the remaining props, keeps `asChild` and merges `className` through `tv()`. `Item` adds two things of its own, both overridable or composable: `tabIndex={-1}` on the rendered element (so an `asChild` link is not a Tab stop, as a `div` item is not), and, when `disabled`, a click handler that calls `preventDefault` (so a disabled link never navigates) after the caller's `onClick`. A part outside `Root` that reads Ark's context throws Ark's own error.
- **AC-7**: Behavior, all from Ark: closed at first render with nothing in the DOM. A click on the trigger opens it with no item highlighted; Enter, Space or ArrowDown on the trigger open it with the first enabled item highlighted, ArrowUp with the last. Focus is on the list (`role="menu"`), which points at the highlighted item with `aria-activedescendant`. ArrowDown and ArrowUp move the highlight and skip disabled items, without wrapping (Ark's `loopFocus` `false`); Home and End go to the first and last enabled item; typing a letter highlights the next item that starts with it. Enter, or a click, on an enabled item calls `Root`'s `onSelect` with its `value`, closes the menu and returns focus to the trigger; `closeOnSelect={false}` on `Root` or on one `Item` keeps the menu open. A click on a disabled item does nothing (a disabled link does not navigate) and the menu stays open. Escape closes it and returns focus to the trigger; a press outside closes it. Tab and Shift+Tab while open do not move focus and the menu stays open (Ark holds them when the list has no Tab stop inside, which `Item`'s `tabIndex={-1}` guarantees; Escape is the way out). Nested in a Dialog, Escape closes only the menu and focus returns to its trigger.
- **AC-8**: Accessibility: the trigger has `aria-haspopup="menu"` and `aria-expanded`, plus `aria-controls` while the list is mounted (Ark drops it while closed under `lazyMount`); the list has `role="menu"` and is named by the trigger (`aria-labelledby`); each item has `role="menuitem"`, and a disabled one `aria-disabled="true"`; `ItemGroup` has `role="group"` named by its `ItemGroupLabel`; `Separator` is an `hr` with `role="separator"`. `Item` with `asChild` around an `a` keeps the link (`href`), gets `role="menuitem"` and `tabindex="-1"`.
- **AC-9**: Sizing: the list hugs its widest item, never narrower than 96 px (`min-w-24`) nor wider than 320 px (`max-w-xs`); a longer label wraps onto more lines, never truncated. It shrinks when the viewport leaves less (304 px at a 320 px viewport, no horizontal page scroll), and is never taller than the space left on its side; it scrolls inside. The caller can set another width with `className`.
- **AC-10**: Styles follow _Design values_ in light and dark. No token and no contrast pair is added: `fg.default` on `bg.surface` and `bg.subtle`, and `fg.muted` on `bg.surface`, are already tested.
- **AC-11**: `menu.stories.tsx` (meta tagged `visual`) has the 4 visual and 8 interaction stories in _Stories_, run in light and dark with the a11y addon in `error` mode. `menu.test.tsx` covers the scenarios in _Critical test scenarios_, including `axe` closed and open.
- **AC-12**: 8 new baselines (4 visual stories × light and dark) from the Playwright Docker image, then `pnpm test:visual:docker` passes in compare only mode with no other baseline changed. The Docker suite runs alone.
- **AC-13**: `rationale.md` links the parity table [`menu.md`](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0009-menu/parity/menu.md) (4 cells per mode, _Parity_), measured on the code PR's Storybook, plus a read only negative control. Every row is `match` or resolved before the merge.
- **AC-14**: The code PR carries a `minor` changeset.
- **AC-15** (added on 2026-12-27): `Item` takes `tone`: `neutral` (default, the look of AC-10) or `negative`, whose text and icon use `status.negative.fg`, also on the highlight. A disabled item keeps `fg.disabled` and does not run. The pair `status.negative.fg` on `bg.subtle` is declared (minimum 4.5:1) and tested in light and dark. The docs say that color alone is not enough: the label must name the action.

## Decision

**Chosen option**: Option 1: a compound `Menu` on Ark's Menu with seven parts (`Root`, `Trigger`, `Content`, `Item`, `ItemGroup`, `ItemGroupLabel`, `Separator`), Popover's surface with Select's item style and 4 px inset, `bottom-start`, width that hugs its content between 96 and 320 px and yields to the viewport, wrapped labels, items that are never a Tab stop and disabled links that never navigate, no indicator, icons, shortcuts, checkbox or radio items, submenus, arrow or animation, designed in Paper first.

It needs no token, contrast pair, dependency or Paper token sync, and changes no existing component.

**Implementation skills**: none listed in `AGENTS.md`; its conventions, spec 0007's _Overlay pattern_, spec 0008's choices and Ark UI's anatomy govern.

## Feature design

**Data model**: none. The surface is the React API, the two Paper artboards and the parity table.

**State transitions** (Ark's machine): `closed` → (trigger click, Enter, Space, ArrowDown, ArrowUp, or `open` set) → `open` → (item selected with `closeOnSelect`, trigger click, Escape, outside press, or `open` unset) → `closed`. While `open`, the highlighted value moves with the arrows, Home, End, typeahead and the pointer.

**API surface**:

| Part             | Wraps                                       | Ref                 | Notes                                                                                                                                                                                                                                                                                         |
| ---------------- | ------------------------------------------- | ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Root`           | `ArkMenu.Root`                              | none                | `MenuRootProps` is `ArkMenu.RootProps`: `open`, `defaultOpen`, `onOpenChange`, `onSelect`, `positioning`, `closeOnSelect` (`true`), `loopFocus` (`false`), `typeahead` (`true`), `highlightedValue`, `defaultHighlightedValue`, `onHighlightChange`, `navigate`, `lazyMount`, `unmountOnExit` |
| `Trigger`        | `ArkMenu.Trigger`                           | `HTMLButtonElement` | usually `asChild` around a `Button`                                                                                                                                                                                                                                                           |
| `Content`        | `Portal` → `Positioner` → `ArkMenu.Content` | `HTMLDivElement`    | ref and props go to the list                                                                                                                                                                                                                                                                  |
| `Item`           | `ArkMenu.Item`                              | `HTMLDivElement`    | `value` (required, unique in the menu), `disabled`, `valueText` (typeahead text when the children are not plain text), `closeOnSelect`, `onSelect`; `asChild` for an `a`; sets `tabIndex={-1}` and blocks a disabled link's navigation (AC-6)                                                 |
| `ItemGroup`      | `ArkMenu.ItemGroup`                         | `HTMLDivElement`    | named by its `ItemGroupLabel`                                                                                                                                                                                                                                                                 |
| `ItemGroupLabel` | `ArkMenu.ItemGroupLabel`                    | `HTMLDivElement`    | first child of its `ItemGroup`                                                                                                                                                                                                                                                                |
| `Separator`      | `ArkMenu.Separator`                         | `HTMLHRElement`     | between items or groups                                                                                                                                                                                                                                                                       |

Files: `packages/react/src/components/menu/` (`menu.tsx`, `menu.variants.ts`, `menu.stories.tsx`, `menu.test.tsx`, `index.ts`) and one export line in `src/index.ts`, after `popover`. Styles travel from `Root` by context, as Popover. Usage:

```tsx
<Menu.Root onSelect={({ value }) => run(value)}>
  <Menu.Trigger asChild>
    <Button variant="neutral">Actions</Button>
  </Menu.Trigger>
  <Menu.Content>
    <Menu.Item value="edit">Edit</Menu.Item>
    <Menu.Item value="duplicate">Duplicate</Menu.Item>
    <Menu.Item value="archive" disabled>
      Archive
    </Menu.Item>
    <Menu.Separator />
    <Menu.Item value="delete">Delete</Menu.Item>
  </Menu.Content>
</Menu.Root>
```

The JSDoc of `Root` says: a menu is for actions; to pick a value use `Select`, for content or a form use `Popover`; the trigger's text names the menu, so give it a visible label (or `aria-label` on an icon button); every `Item` needs a unique `value`, and `onSelect` receives it; items that are links take `asChild` around an `a` (pass `navigate` for a client router), and a disabled one keeps its `href` but never navigates; Escape closes it and focus returns to the trigger.

### Design values

| Slot             | Classes                                                                                                                                                                                                                                                                 |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `trigger`        | `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus`                                                                                                                                                                             |
| `positioner`     | `z-50 flex min-w-0! flex-col`                                                                                                                                                                                                                                           |
| `content`        | `flex min-h-0 min-w-24 max-w-xs flex-col gap-1 overflow-y-auto rounded-surface border border-border-default bg-bg-surface p-1 text-start font-body text-fg-default shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus` |
| `item`           | `flex min-h-8 cursor-pointer items-center gap-2 rounded-control px-2 py-1 text-sm leading-normal font-regular text-fg-default select-none data-highlighted:bg-bg-subtle data-disabled:cursor-not-allowed data-disabled:text-fg-disabled`                                |
| `itemGroup`      | `flex flex-col gap-1`                                                                                                                                                                                                                                                   |
| `itemGroupLabel` | `px-2 py-1 text-xs leading-normal font-medium text-fg-muted`                                                                                                                                                                                                            |
| `separator`      | `-mx-1 h-px shrink-0 border-0 bg-border-default`                                                                                                                                                                                                                        |

`min-w-0!` is Popover's (spec 0008): Ark writes `min-width: max-content` inline on the positioner, which beats `max-width: var(--available-width)`; without it the list overflows a 320 px viewport. `-mx-1` lets the separator run from border to border across the 4 px inset. The item keeps `gap-2` for content a caller puts next to the label, and writes `font-regular` out so Paper binds the weight. The list's focus ring is Select's: it shows only when the list itself has keyboard focus, and the highlighted item (`bg.subtle`) shows where the arrows are.

Geometry, border box, measured on the local draft (Chromium, 1200 px wide): 1 px border, 4 px padding, 4 px between rows. Items 32 px high (14 px text on a 21 px line, 4 px vertical and 8 px side padding), 50 px with a label on two lines; group labels 26 px (12 px text on an 18 px line); separator 1 px with 4 px above and below. `Default` and `Highlighted` 96 by 155 px (the 96 px minimum wins), `Groups` 108 by 215 px (hugs "Invite people"), `LongLabel` 320 by 173 px (first label on two lines). Gap to the trigger: Ark's `gutter` (8 px); the list's start edge is aligned with the trigger's start edge. `radius.surface` and `radius.control` from the tokens.

**Allowed literals added to spec 0002's list**: layout widths in _Artboard content and placement_ (608 px cells, the 448 by 312 px stage; 312 is the tallest content, 40 + 8 + 215, plus 24 px padding on each side, rounded up to 4); the 1 px separator height (the same value as the 1 px border width already allowed); the separator's `-4 px` horizontal margin (`-mx-1`, `space.1` negated, which Paper cannot bind); and, only if Paper drops the binding of a dimension token on `minWidth`, `maxWidth` or `minHeight` (as spec 0002 and 0007 allow), the px values 96 (`space.24`), 320 (`size.container.xs`) and 32 (`space.8`), each recorded in the ledger; the 190 px Props name column (as spec 0008); the 360 px Props default column (the template's 340 px wraps `{ placement: 'bottom-start', fitViewport: true }` onto two lines). `shadow.md` per mode is already in spec 0002's list (Select).

### Destructive item

Added on 2026-12-27 (AC-15). `tone="negative"` puts `text-status-negative-fg` in place of the item's `text-fg-default`; every other class stays, so `data-disabled:text-fg-disabled` still wins on a disabled item and the highlight is still `bg.subtle`. An icon follows the text through `currentColor`. Contrast on `bg.subtle`: 7.4:1 in light, 6.0:1 in dark. The names are Badge's; the other status tones have no use on an action.

Three more visual stories, each with "Approve", a `Separator` and "Delete project" (`negative`), both with an icon: `Destructive`, `DestructiveHighlighted` (`defaultHighlightedValue="delete"`) and `DestructiveDisabled`. Each `play` compares the computed color of the text and icon with the token.

### Stories

Meta: `title: 'Components/Menu'`, `component: Menu.Root`, `tags: ['autodocs', 'visual']`, `parameters: { layout: 'fullscreen' }`, one decorator `<div className="flex min-h-dvh items-center justify-center">`. Triggers are `Button variant="neutral"` (size `md`). The _actions_ content is: "Edit" (`edit`), "Duplicate" (`duplicate`), "Archive" (`archive`, `disabled`), a `Separator`, "Delete" (`delete`).

| Story          | Tags      | Root props                                    | Trigger and content                                                                                                                                                                                                                                                             |
| -------------- | --------- | --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Default`      | visual    | `open`                                        | `Actions`; the actions content                                                                                                                                                                                                                                                  |
| `Highlighted`  | visual    | `open`, `defaultHighlightedValue="duplicate"` | as `Default`; "Duplicate" shows the highlight                                                                                                                                                                                                                                   |
| `Groups`       | visual    | `open`                                        | `Project`; group "Project" ("Rename" `rename`, "Duplicate" `duplicate`), `Separator`, group "Share" ("Copy link" `copy-link`, "Invite people" `invite`)                                                                                                                         |
| `LongLabel`    | visual    | `open`                                        | `Actions`; the actions content with the first label "Edit the project settings and every member permission at once"                                                                                                                                                             |
| `Keyboard`     | `!visual` | none                                          | Enter on the trigger highlights "Edit"; ArrowDown twice lands on "Delete" (skips "Archive"); again stays; Home, End; "d" goes to "Duplicate"; Tab and Shift+Tab keep focus on the list and the menu open; Enter calls `onSelect` with `duplicate`, closes, focus on the trigger |
| `ArrowOpen`    | `!visual` | none                                          | ArrowDown on the trigger opens on "Edit", Escape closes with focus on the trigger, ArrowUp opens on "Delete", Space opens on "Edit"                                                                                                                                             |
| `Pointer`      | `!visual` | none                                          | a click opens with no highlight; a click on "Archive" keeps it open and calls nothing; a click on "Duplicate" calls `onSelect`, closes, focus on the trigger                                                                                                                    |
| `KeepOpen`     | `!visual` | none                                          | "Duplicate" with `closeOnSelect={false}`: selecting it calls `onSelect` and the menu stays open                                                                                                                                                                                 |
| `OutsideClick` | `!visual` | none                                          | plus a button "Elsewhere": pressing it closes the menu                                                                                                                                                                                                                          |
| `Nested`       | `!visual` | none                                          | a Dialog with the menu: Escape closes only the menu and focus returns to its trigger, a second Escape closes the dialog                                                                                                                                                         |
| `Overflow`     | `!visual` | none                                          | 40 items: the list stays inside the viewport and scrolls; End highlights the last item and it is scrolled into view                                                                                                                                                             |
| `Narrow`       | `!visual` | `open`, viewport global 320 by 568            | `LongLabel`'s content: `data-placement="bottom-start"`, 7 to 9 px below the trigger, 304 px wide, 8 px from both viewport sides (Floating UI's shift moves it off the trigger's start edge, so that check is skipped), and the page does not scroll sideways                    |

Each visual `play` (only these four) waits until the element with `role="menu"` has `data-placement="bottom-start"`, sits 7 to 9 px below the trigger and its start edge is within 1 px of the trigger's (_Overlay pattern_ item 7). Ark focuses the list on open, even when `open` is set from the first render, and with no pointer event before it Chromium shows the list's keyboard ring; so each visual `play` then waits for that focus and blurs the list, which stays open (`open` is controlled) with its highlight. The screenshots show the menu as a pointer opens it, as Paper draws it.

### State inventory (artboard cells and parity)

4 cells per mode, one per visual story. Closed is the Button alone. Highlighted covers both pointer hover and keyboard highlight (one data attribute); disabled is drawn in `Default`. Hover of a disabled item shows no highlight and is not drawn.

### Artboard content and placement

- **Chrome**: as spec 0007 (`40N-0`, Tooltip, is the template read with `get_jsx` at the baseline; its chrome is `3UA-0`'s), with the Props name column at 190 px (spec 0008) and the default column at 360 px.
- **Header**: eyebrow `Components / 16`, title `Menu`, description "A list of actions that opens from a button. Arrow keys move, typing jumps, Enter runs.", snippet `import { Menu } from '@renonreis/triquetra';`.
- **Sections**: `States` (one row: `Default`, `Highlighted`), `Content` (one row: `Groups`, `LongLabel`), `Props`.
- **Cells**: 608 px wide, height `fit-content`; a stage (448 by 312 px, `space.6` padding, no fill, width bound to `--tq-size-container-md`) and the story name as caption, as spec 0007. The stage centers one column (trigger, then the list, `space.2` apart); inside the column both are start aligned.
- **List frame**: a column, width `fit-content` with `minWidth` bound to `--tq-space-24` and `maxWidth` bound to `--tq-size-container-xs`, height `fit-content`; its children stretch to its width (`alignItems: stretch`), so a highlight fills the row.
- **Item frame**: row, `minHeight` bound to `--tq-space-8`, `alignItems: center`, padding and radius per _Design values_; its text sets its own family, size, line height, weight (`--tq-font-weight-regular`) and color, left aligned, and fills the row so it wraps. Group labels set theirs the same way (`--tq-font-weight-medium`).
- **Separator frame**: height 1 px, fill `--tq-color-border-default`, horizontal margin `-4 px` so it runs border to border; if the pilot shows Paper drops the negative margin, stop and report before drawing on.
- **Node structure** (mirrors the DOM): stage → column → trigger frame (`Button`) → label; list (`Menu`) → `Item` frames (label text), `ItemGroup` frames (`ItemGroupLabel`, items), `Separator`. Parts a story does not render are absent.
- **Measured values** (bound to the tokens their variants name; stop and report if one has no token): trigger `Button` `neutral` `md`, read from the Button stories on `main` at the design SHA, light and dark (`AGENTS.md`, _Design first_).
- **Props** rows (name, type, default): `positioning` · `PositioningOptions` · `{ placement: 'bottom-start', fitViewport: true }`; `onSelect` · `(details: { value }) => void` · none; `closeOnSelect` · `boolean` · `true`; `loopFocus` · `boolean` · `false`; `typeahead` · `boolean` · `true`; `lazyMount` · `boolean` · `true`; `unmountOnExit` · `boolean` · `true`; `open` / `defaultOpen` · `boolean` · `false`. Note: "Compose Root, Trigger and Content. Every Item needs a unique value. The trigger's text names the menu."
- **Placement**: light at world y 0, 80 px right of the rightmost artboard whose y is 0 (Popover today at x 18240, 1440 wide, so x 19760). Dark under it, at y = the larger of the dark row y (3990) and the bottom of the tallest light artboard plus 160. Shift right in 80 px steps on overlap. Existing artboards never move.
- **Dark**: as spec 0007, plus every `shadow.md` literal replaced with its dark value.

### Procedure

Spec 0008's _Procedure_ with these changes:

1. **Baseline**: `main` pinned, `get_jsx` or PNG hash of every artboard on `p-4-0` (23 expected, the Popover pair included). **Storybook measurement**: Button on its own stories at the pinned `main` SHA, light and dark. The list's geometry comes from _Design values_; its sizes were measured on the local draft and are recorded there.
2. **Approvals**: the write plan, the pilot and the design review each wait for an explicit OK in this run; Popover's approvals do not carry over.
3. **Pilot**: `Menu` light; confirm on a scale 2 screenshot that `Default` is 96 px wide with one line per item, `Groups` hugs "Invite people" on one line, and `LongLabel`'s first label is two lines.
4. **Parity after code**: the code side finds every part by `[data-scope="menu"][data-part]` (`content`, `item`, `item-group`, `item-group-label`, `separator`) in DOM order, and the trigger by `[data-scope="menu"][data-part="trigger"]`.

### Parity

- **Rows**: one per part and property, 4 cells per mode; a part a cell does not render gets one `present` row.
- **List**: width, height, padding, gap, radius, background, border color and width, box shadow (every layer), placement side, gap to the trigger (as spec 0007) and start edge offset (`list.left − trigger.left`, `bottom-start` in place of 0007's center offset), nearest whole px.
- **Items**: height, side and vertical padding, radius, background (highlighted or not), text color (enabled, disabled), font family, size, weight, line height, number of lines (counted with `Range.getClientRects()` on the text node in code and from the text box height over line height in Paper, never from the item's height, which `min-h-8` pads).
- **Group labels**: padding, text color, font size, weight, line height.
- **Separator**: height, color, width relative to the list's border box, space above and below (measured to the bottom of the previous sibling and the top of the next, `Item` or `ItemGroup`).
- **Trigger**: the columns of spec 0008's trigger rows: width, height, horizontal padding, radius, background, text color, font family, size, weight, line height. A difference is a Paper fix in this run or a code question for Button, never a Menu change.
- **Excluded**: Paper only chrome and exact text box widths.
- **Negative control**: in the comparison input only, replace the Paper background of `Highlighted`'s "Duplicate" item with the value of `bg.surface`; it must report a DIFF in both modes.
- Normalization as spec 0005 (shadows layer by layer, as spec 0002). After a code fix the affected rows are measured again in both modes.

**Value sourcing**:

| Action | Value produced or displayed                         | Source                                                                   |
| ------ | --------------------------------------------------- | ------------------------------------------------------------------------ |
| Draw   | cells, copy, highlight and disabled per cell        | _Stories_, _State inventory_                                             |
| Draw   | list and item colors, padding, radius, type, widths | _Design values_, `tokens.json` at the design SHA                         |
| Draw   | shadows                                             | `tokens/themes/default/{light,dark}.tokens.json`, `shadow.md`            |
| Draw   | gap and alignment                                   | Ark's `gutter` 8, `bottom-start`                                         |
| Draw   | trigger                                             | Button stories on `main` measured in Storybook, bound to Button's tokens |
| Draw   | chrome, Props copy, position                        | _Artboard content and placement_, `40N-0`, `get_basic_info`              |
| Draw   | dark color per node                                 | the dark artboard's own `get_jsx`, light name plus `-dark`               |
| Code   | classes, defaults                                   | _Design values_ (after any AC-5 change), AC-6                            |
| Code   | roles, ids, `aria-*`, focus, highlight, keyboard    | Ark's Menu                                                               |
| Code   | accessible name of the list                         | the trigger (`aria-labelledby`), so its visible text or `aria-label`     |
| Code   | value passed to `onSelect`                          | the selected `Item`'s `value` prop                                       |
| Code   | typeahead text of an item                           | `valueText`, else the item's text content (Ark)                          |
| Code   | space left in the viewport                          | Ark's `--available-width` and `--available-height` (`fitViewport`)       |
| Parity | code value and Paper value                          | Storybook at the measurement SHA, `get_jsx` of the ledger nodes          |

**Key invariants**:

- Focus management, keyboard handling, highlight, typeahead, dismissal, positioning and ARIA come from Ark; Menu's own behavior is only `Item`'s `tabIndex={-1}` and the disabled link guard (AC-6).
- Nothing of a closed menu is in the DOM with the default mounting.
- The list never leaves the viewport horizontally and is never taller than the space left; no label is cut.
- Semantic token utilities only: no `dark:`, no arbitrary values, no enter or exit animation.
- No token or existing component changes; no Paper write outside the ledger or after the close.

**Security model**: no data and no secrets; content is React children. Paper writes are limited by AC-1, AC-4, AC-5 and the ledger.

**Configuration required**: none.

**Critical test scenarios** (jsdom with `userEvent` unless marked as a story):

- Closed renders nothing; a click, Enter and Space open; a second click closes; `onOpenChange` reports each change; controlled `open` is respected, verifies **AC-7**.
- Arrow navigation skips disabled items and does not wrap; Home, End and typeahead; Enter calls `onSelect` with the value and the item's own `onSelect`, closes and returns focus to the trigger; `closeOnSelect={false}` on `Root` and on one `Item` keeps it open; a disabled `asChild` link's click is `defaultPrevented`, verifies **AC-6**, **AC-7** (where jsdom lacks layout, the `Keyboard`, `ArrowOpen` and `Pointer` stories prove it in Chromium).
- A click on a disabled item calls nothing and keeps the menu open; Escape and an outside press close it, verifies **AC-7**.
- Roles and names: trigger ARIA, `role="menu"` named by the trigger, `menuitem`, `aria-disabled`, group named by its label, separator; an `asChild` link item is an `a` with its `href`, `role="menuitem"` and `tabindex="-1"`, verifies **AC-8**; with a link item in the list, Tab keeps focus on the list, verifies **AC-7**.
- Portal in `document.body`; defaults and a caller override of `lazyMount`, `unmountOnExit` and `placement`; refs, spread props and `className` merge on every part, verifies **AC-6**, **AC-9**.
- `Overflow` story: inside the viewport, scrolling, the highlighted item scrolled into view; `Narrow` story: 304 px at a 320 px viewport, no sideways page scroll, verifies **AC-9**.
- `Nested` story: Escape closes only the menu, verifies **AC-7**.
- `axe` closed and open (with a group, a separator and a disabled item); every story in light and dark, verifies **AC-11**.
- Docker compare only run, parity negative control, post pilot recheck and scope audit, verifies **AC-4**, **AC-5**, **AC-10**, **AC-12**, **AC-13**.

## Build plan

Tracer Bullet with design first.

1. Spec PR (this spec, scope row linked), merged, satisfies **AC-1**
2. Paper run: baseline, Button measurement, write plan approval, pilot light, pilot review, recheck, dark, satisfies **AC-1** to **AC-4**
3. Design review of both artboards, scope audit, close, ledger summary in `rationale.md` (docs PR), satisfies **AC-4**, **AC-5**
4. Code PR: `menu/` with the seven parts on the _Overlay pattern_, export, satisfies **AC-6** to **AC-10**
5. Same PR: 4 visual and 8 interaction stories and the tests, satisfies **AC-7**, **AC-8**, **AC-9**, **AC-11**
6. Same PR: 8 Docker baselines, then compare only, alone, satisfies **AC-10**, **AC-12**
7. Same PR: parity table with negative control, every row resolved, satisfies **AC-13**
8. Same PR: `minor` changeset; merge with required checks green, satisfies **AC-14**

## Consequences

**Positive**:

- The second interactive overlay reuses Popover's surface, positioner fix and mounting, and Select's item, so the three read as one family.
- Keyboard, typeahead and ARIA come whole from Ark; the component holds only styles and defaults.
- Wraps instead of truncating, so no action label is ever hidden; reflows at 320 px and scrolls on short screens.

**Negative / tradeoffs**:

- Tab inside an open menu does nothing (Ark holds it); keyboard users leave with Escape or by choosing. The WAI-ARIA menu button pattern lets Tab close the menu.
- The highlight (`bg.subtle` on `bg.surface`) is a soft cue, as in Select; the list's own focus ring shows only when the list has keyboard focus.
- No trigger chevron, no icons, no shortcuts: callers who want them compose them inside `Item` or `Button` until the follow ups land.
- `min-w-0!` depends on Ark's inline positioner style, as in Popover.
- `Item` carries two small behaviors of its own (`tabIndex={-1}`, the disabled link guard) that an Ark change could make redundant, never harmful.
- Hugging means the width changes with the labels and the language (between 96 and 320 px).

**Neutral**:

- `Menu` is a compound object, so React Server Components use it inside their own client components.
- `Item` is a `div` (Ark's); link items need `asChild`.

## Follow-up

- [ ] `Menu.CheckboxItem`, `Menu.RadioItemGroup` and `Menu.RadioItem` with an item indicator, when a product needs toggles in a menu
- [ ] Submenus (`Menu.TriggerItem`) and the context menu trigger (`Menu.ContextTrigger`), when a product needs them
- [x] Trigger chevron (`Menu.Indicator`) and item icons, with the icon set ([spec 0011](../0011-icons-status-emphasis/index.md))
- [ ] Shortcut text, when a product needs it (`aria-keyshortcuts`, platform symbols; spec 0011 leaves it out)
- [x] A destructive item tone (`status.negative` text, its contrast pair on `bg.subtle`): shipped as `tone="negative"` on 2026-12-27 (AC-15)
- [ ] `Menu.Arrow` and motion with the shared overlay follow ups (spec 0007)
- [ ] Parity: compare the start edge offset with a 1 px tolerance, like trigger widths, so a sub-pixel snap of the list is not a `DIFF` (the `groups` deviation in [the parity table](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0009-menu/parity/menu.md#differences))

## Rationale

Reasoning and options: see [rationale.md](rationale.md).
