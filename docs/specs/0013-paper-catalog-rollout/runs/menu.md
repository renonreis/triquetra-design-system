# Run: Menu

Spec 0013 rollout run, column 15 (x 22800) on `Library` (`Pa9`), 2026-12-19.

## Pin and sources

- **Pin:** `main` at `5f848de5`, the `git rev-parse --short=8` of the worktree at the start. Before the first write, `git diff 5f848de5 origin/main` on `packages/react/src/components/menu/` and `packages/react/tokens/` was still empty.
- **Gate:** `tokens:paper:diff` on a fresh `get_tokens` export exited 0 ("No drift", `contentHash.tokens` `894f8e09`). The export is byte-identical to the other runs' exports.
- **Measurement:** the published Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)). The newest successful `CI` run on `main` has `5f848de5` itself as its head.
- **Link `version`:** `0.9.0`, because `git diff 6fa64bd0 5f848de5` is empty for `packages/react/src/components/menu/`, `packages/react/src/icons/` and `packages/react/tokens/`.

## API table

Read at `5f848de5`: `menu.tsx`, `menu.variants.ts`, the stories, and Ark's `Menu` part props. Paper side: `get_jsx_component` of `CaQ` and its parts (saved exports in `0012-paper-components/components/menu*.tsx`). `menuVariants` has slots and no variants, so no prop comes from `tv()`.

| Code prop                                           | Code values and default                                                                                                      | Source                              | Paper prop                      | Paper values and default                                                                  | Equal                                           |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | ------------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `Menu.Root` `open`                                  | `boolean`; `false` (uncontrolled when unset)                                                                                 | Ark `RootProps`                     | `Menu` `open`                   | `boolean`; `false`                                                                        | yes (spec 0013 _Overlays_)                      |
| `Menu.Trigger` (with children)                      | the button that opens the menu; stories: `asChild` around `<Button variant="neutral">Actions</Button>`                       | `MenuTriggerProps`                  | `Menu` `trigger`                | slot `JSX.Element`; `<Button variant="neutral" children="Actions" mode={mode} />` (`Ca5`) | yes (named slot)                                |
| `Menu.Content` children                             | `Item`, `ItemGroup`, `ItemGroupLabel` and `Separator` parts; stories: Edit, Duplicate, Archive (disabled), separator, Delete | `MenuContentProps`                  | `Menu` `children`               | slot `JSX.Element[]`; the same five parts as `MenuItem` and `MenuSeparator` instances     | yes (parts as instances)                        |
| `Menu.Item` `disabled`                              | `boolean`; `false`                                                                                                           | Ark `ItemProps`                     | `MenuItem` `disabled`           | `boolean`; `false`                                                                        | yes                                             |
| `Menu.Item` children                                | `ReactNode`; stories: "Edit"                                                                                                 | Ark `ItemProps`                     | `MenuItem` `children`           | `string`; "Edit"                                                                          | yes, as text                                    |
| `Menu.Item` `svg` child before the label            | optional, 16 px, `aria-hidden`                                                                                               | `menu.variants.ts` `[&>svg]:size-4` | `MenuItem` `icon`               | slot `JSX.Element`; empty                                                                 | yes (named slot)                                |
| `Menu.ItemGroupLabel` children                      | `ReactNode`; stories: "Project"                                                                                              | Ark `ItemGroupLabelProps`           | `MenuItemGroupLabel` `children` | `string`; "Project"                                                                       | yes, as text                                    |
| `Menu.Separator`                                    | no drawing prop                                                                                                              | Ark `SeparatorProps`                | `MenuSeparator`                 | `mode` only                                                                               | yes                                             |
| `Menu.Indicator` children                           | `ReactNode`; default the DS chevron `arrow-down-s-line`                                                                      | `MenuIndicatorProps`                | `MenuIndicator`                 | the chevron, no `children` prop                                                           | yes for the default; a custom icon is not drawn |
| `Menu.Indicator` open state                         | read from `Menu.Root` (Ark sets `data-state`), 180° while open                                                               | Ark                                 | `MenuIndicator` `open`          | `boolean`; `false`                                                                        | design only (see _Rule proposals_)              |
| none (pointer or arrow keys set `data-highlighted`) |                                                                                                                              | Ark                                 | `MenuItem` `state`              | `rest`, `hover`, `active`, `focus-visible`; `rest`                                        | design only                                     |
| none                                                |                                                                                                                              |                                     | `mode` on all five              | `light`, `dark`; `light`                                                                  | design only                                     |

No `state` on `Menu`: the trigger's states belong to the `Button` in the `trigger` slot (`Ca5` has its own `state`), and the list's focus-visible outline shows only while the list itself has keyboard focus, which no visual story draws.

Left out (behavior, listed in the artboard's Props table, where the drawn `Components` artboard lists them):

- `positioning`: `PositioningOptions`, default `{ placement: 'bottom-start', fitViewport: true }`, merged under the caller's object.
- `lazyMount` (`true`), `unmountOnExit` (`true`), `defaultOpen` (`false`), `onSelect`, `closeOnSelect` (`true`, also per item), `loopFocus` and `typeahead` (Ark's defaults).
- `defaultHighlightedValue`, `highlightedValue`, `onOpenChange`, `onHighlightChange`, `navigate`, `id`, `ids` and Ark's other Root callbacks.
- `Item` `value` (required, unique) and `asChild` (link items), `valueText`, `onClick`.
- `Trigger` `asChild`, every part's `className` and native props.
- `Menu.ItemGroup` (see _Slots and overlays_), the positioner's `z-50` and `min-w-0!`.

## Part components

Spec 0013 _Compound parts_: the parts callers repeat inside `Menu.Content` are unlinked part components. `Menu.Root`, `Menu.Trigger` and `Menu.Content` each appear once, so the root component `Menu` draws them itself.

| Component          | Paper ID | Mirrors               | Props                                                             |
| ------------------ | -------- | --------------------- | ----------------------------------------------------------------- |
| MenuItem           | `CaL`    | `Menu.Item`           | `disabled`, `children` (`string`), `state`, `mode`, `icon` (slot) |
| MenuItemGroupLabel | `CaN`    | `Menu.ItemGroupLabel` | `children` (`string`), `mode`                                     |
| MenuSeparator      | `CaO`    | `Menu.Separator`      | `mode`                                                            |
| MenuIndicator      | `CaP`    | `Menu.Indicator`      | `open`, `mode`                                                    |

- `MenuItem` `state`: in code the pointer and the arrow keys set the same `data-highlighted`, and both draw `bg.subtle`. So every state other than `rest` draws that highlight; a `disabled` item ignores it, as in code.
- `MenuIndicator`'s chevron is drawn in `action.neutral.fg`, the `fg` of the neutral `Button` the stories put it in (code uses `currentColor`). Its fill equals code in both modes.
- The `icon` slot of `MenuItem` is filled in `WithIcons` with an inline 16 px `svg` (the Remix `check-line` and `close-line` paths of the story), filled with `fg.default` or its `-dark` twin.

## Binding audit

The audit covers the code of `CaL`, `CaN`, `CaO`, `CaP` and `CaQ` (`get_jsx_component`, and the saved exports):

- Every `var()` is a known Paper token: `--tq-color-bg-surface`, `--tq-color-bg-subtle`, `--tq-color-border-default`, `--tq-color-fg-default`, `--tq-color-fg-muted`, `--tq-color-fg-disabled`, `--tq-color-action-neutral-fg` and their `-dark` twins; `--tq-space-1`, `-2`, `-4`, `-8`, `-24`; `--tq-radius-control`, `--tq-radius-surface`; `--tq-size-container-xs`; `--tq-font-family-body`, `--tq-font-size-xs`, `--tq-font-size-sm`, `--tq-font-weight-regular`, `--tq-font-weight-medium` and `--tq-font-line-height-normal`.
- No `--tq-brand-*` role, no name built from parts, no color literal outside `shadow.md`.
- Every color token has its `-dark` twin, picked by `mode`.
- The literals are:
  - `borderWidth: 1` (the list border);
  - the separator's `height: 1` and `marginLeft`/`marginRight: -4` (`h-px` and `-mx-1`: geometry, like the 1 px tab overlap spec 0002 allows; each equals code);
  - `flexShrink: 0`, `flexGrow: 1` and `minWidth: 0` (layout);
  - `width`/`height: 16` on the item icon's `svg` (`size-4` on an svg child, as `Icon`);
  - `rotate: 180deg` on the open indicator;
  - `shadow.md` as oklch literals per mode, because Paper has no shadow tokens (AGENTS.md, _Paper token sync_). Paper stores them as hex: `#1A1D2114`, `#1A1D210F` (light) and `#00000066`, `#0000004D` (dark).

Artboard audit:

- `get_tree_summary` (depth 10) of both artboards shows no `[override]`.
- No light color token on `Menu · Dark` and no `-dark` token on `Menu`, the icon `svg` fills and the chrome captions included.
- Chrome copies the pilot's `Button` artboard and the `Doc*` components (`Ca1` to `Ca3`) with their defaults; captions are 11 px mono, as the pilot's.

## Slots and overlays

- **Open state:** `open` (default `false`, as in code) draws the list in flow below the `trigger` slot: a column with `gap: var(--tq-space-2)` (Ark's 8 px gutter) and `alignItems: start` (`bottom-start`). Positioner and Portal are not drawn.
- **List:** `width: fit-content` between `minWidth: var(--tq-space-24)` (96 px) and `maxWidth: var(--tq-size-container-xs)` (320 px). `LongLabel` wraps its first item to two lines at 320 px, with the same line break as in code (item 50 px tall).
- **Trigger slot:** the default is a `Button` instance (`Ca5`: `neutral`, "Actions") whose `mode` follows the Menu's `mode`. `trigger` and `children` are declared after `mode` so their defaults can read it.
- **`Menu.ItemGroup` is not drawn:** a group is a column with `gap-1` inside a list with `gap-1`, so drawing its `ItemGroupLabel` and `Item`s flat in `children` gives the same positions (measured: `Groups` 108 × 215 against 107.92 × 215). The group's role and label link are behavior.
- **Indicator in the trigger:** not drawn inside the `Button` (see _Findings_). `IndicatorClosed` and `WithIcons` show the `Menu` and a `MenuIndicator` instance side by side in a frame (gap `space-4`), with a caption that says the chevron goes inside the trigger in code.
- **Cells** (light and dark):
  - States: `Default` (`open`) and `Highlighted` (`open`, `Duplicate` with `state="hover"`).
  - Content: `Groups` (`open`, two labelled groups and a separator, trigger "Project") and `LongLabel` (`open`, long first label).
  - Indicator and icons: `IndicatorClosed` (closed `Menu`, closed `MenuIndicator`) and `WithIcons` (`open`, two items with icons, open `MenuIndicator`).
  - Props: eight `DocPropsRow` (`open / defaultOpen`, `positioning`, `onSelect`, `closeOnSelect`, `loopFocus`, `typeahead`, `lazyMount`, `unmountOnExit`) and the note "Compose Root, Trigger and Content. Every Item needs a unique value. The trigger's text names the menu."
- **Copy:** from the stories and the drawn `Menu` artboard on `Components` (read only): eyebrow "Components / 16", description, section notes, Props rows and note.

## Findings

- **Deviation, trigger chevron (waits for the maintainer):** in code `IndicatorClosed` and `WithIcons` put `Menu.Indicator` inside the trigger's `Button`, after the label. Paper's `Button` (`Ca5`) takes `children` as a `string`, so nothing can go after its label without an override. The cells draw the chevron beside the menu instead, and [the parity table](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/menu.md) records 8 `deviation` rows (trigger width 82 against 105.53 px, and the chevron's position, in two cells and two modes). **Follow up:** give `Button` an optional slot after the label (for example `endIcon`, mirroring an element after the text, which code's `Button` lays out in its `gap-2` label), in a component sync of `Button`; then redraw the two cells with the `MenuIndicator` in that slot. This run can't edit `Ca5`.
- **`create_artboard` ignores `left`/`top`:** it put the light artboard at (6080, 3000) and the dark one at (10640, 3000). Each was moved to column 15 with `update_styles` right away, before any content was written; both were empty while there.
- **Export timeouts and file names:** two read only exports timed out (`a66K` at the baseline, `IB-0` at the close); each retry succeeded. Files land in `~/Downloads` with `(n)` suffixes because of parallel runs; each was moved by the exact path the tool returned.
- **The root export inlines its parts:** `export_jsx_component` of `CaQ` also inlines `Button` (`Ca5`, the `trigger` default), `MenuItem` and `MenuSeparator` (the `children` default). `components/menu.tsx` is saved in that order: `Button`, `MenuItem`, `MenuSeparator`, `Menu`. The parts have their own files too.
- **No code follow up.** The code renders what spec 0009 and the stories describe. No bug was seen.

## Rule proposals

1. **Design only `open` on a part:** `MenuIndicator` needs an `open` prop that code's `Menu.Indicator` doesn't have (it reads the Root's state). Proposal: add "the open state a part reads from its Root" to the list of design only exceptions beside `selected` and `checked`, with JSDoc that starts "Design only:". `Select`'s indicator and `Dialog`/`Popover` triggers would use the same.
2. **A slot after the label on `Button`:** see _Findings_. Any component that puts an icon after a `Button`'s label (Menu, Select, Popover triggers) hits the same wall.
3. **`DocPropsRow` type column:** the default 340 px column wraps `{ placement: 'bottom-start', fitViewport: true }` onto two lines, while the drawn `Components` artboard uses 360 px. Proposal: a `typeWidth` prop on `DocPropsRow` or a 360 px default, in a sync of the `Doc*` components (this run can't edit them). The run kept the default, so the line wraps.
4. **Flat groups:** a group part whose only drawing is a `gap` equal to its parent's (`Menu.ItemGroup`) need not be a part component; its children go flat in the parent's slot. State that in spec 0013 _Compound parts_ so `Select` and future lists do the same.

## Ledger summary

Writes, in order, all succeeded:

1. `write_jsx_component` created the parts `CaL` `MenuItem`, `CaN` `MenuItemGroupLabel`, `CaO` `MenuSeparator` and `CaP` `MenuIndicator` (unlinked).
2. `write_jsx_component` created `CaQ` `Menu`, then `set_component_link` linked it: `exportName` `Menu`, `filePath` `packages/react/src/components/menu/menu.tsx`, `importSource` `@renonreis/triquetra`, `repoUrl` `git@github.com:renonreis/triquetra-design-system.git`, `commit` `5f848de5`, `version` `0.9.0`.
3. `create_artboard` `Menu` (`a7EQ`), moved to (22800, 0).
4. `write_jsx`: `a7FC` DocHeader, `a7G6` States (`a7G9` Default, `a7GC` Highlighted), `a7IB` Content (`a7IE` Groups, `a7IP` LongLabel), `a7LR` Indicator and icons (`a7LV` and `a7LX`, `a7M1` and `a7M9`) and `a7NE` Props (8 rows and the note), then height `fit-content` (1788 px).
5. `create_artboard` `Menu · Dark` (`a7PG`), moved to (22800, 3000).
6. `write_jsx`: `a7PH` DocHeader, `a7PZ` States (`a7Q2`, `a7Q5`), `a7R4` Content (`a7R7`, `a7RI`), `a7SS` Indicator and icons (`a7SW` and `a7SY`, `a7T2` and `a7TA`) and `a7TP` Props, then height `fit-content` (1788 px).
7. `finish_working_on_nodes` with `a7EQ` and `a7PG` only.

Scope audit at the close:

- **`Components` (`p-4-0`):** the 27 artboards were re-exported at 1x, and all 27 sha256 hashes equal the baseline; positions are unchanged.
- **Other pages:** the inventories of `Overview`, `Brand` and `Foundations` are unchanged.
- **Tokens:** `contentHash.tokens` is still `894f8e09` on every call.
- **Components:** the code of `Ca1` to `Ca3` (`get_jsx_component`) equals the baseline; `Ca5`'s code, inlined in `CaQ`'s export, equals `components/button.tsx`.
- **This run's new things:** `CaL`, `CaN`, `CaO`, `CaP`, `CaQ` and their instances, all inside `a7EQ` and `a7PG`. Column 15 holds only these two artboards.
- **Other rollout runs, not drift:** their artboards on `Library` (Textarea, Tooltip, Input, Card, Switch, Tabs, Alert, Dialog, Popover, RadioGroup, Checkbox, Select and others, each in its own column) and their components. The pilot artboards at y 0 and 1520 are unchanged. This run did not touch any of them.
