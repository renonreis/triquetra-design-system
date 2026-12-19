# Run: Tooltip

Spec 0013 rollout run, column 11 (x 16720) on `Library` (`Pa9`), 2026-12-19.

## Pin and sources

- **Pin:** `main` at `5f848de5`, the `git rev-parse --short=8` of the worktree at the start.
- **Gate:** `tokens:paper:diff` on a fresh `get_tokens` export exited 0 (220 tokens, `contentHash.tokens` `894f8e09`).
- **Measurement:** the published Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)). The newest successful `CI` run on `main` has `5f848de5` itself as its head, so the diff to the pin is empty for `packages/react/src/components/tooltip/` and `packages/react/tokens/`.
- **Link `version`:** `0.9.0`, because `git diff 6fa64bd0 5f848de5 -- packages/react/src/components/tooltip/` is empty.

## API table

Read at `5f848de5`: `tooltip.tsx`, `tooltip.variants.ts`, the stories, and Ark's `Tooltip.RootProps`. Paper side: `get_jsx_component` of `Ca7`. `tooltipVariants` has slots and no variants, so no prop comes from `tv()`.

| Code prop                         | Code values and default                                                                      | Source                | Paper prop | Paper values and default                                                                 | Equal                                       |
| --------------------------------- | -------------------------------------------------------------------------------------------- | --------------------- | ---------- | ---------------------------------------------------------------------------------------- | ------------------------------------------- |
| `Tooltip.Root` `open`             | `boolean`; `false` (uncontrolled when unset)                                                 | Ark `RootProps`       | `open`     | `boolean`; `false`                                                                       | yes (spec 0013 _Overlays_)                  |
| `Tooltip.Content` `children`      | `ReactNode`; stories use `SHORT` "Download a CSV of this report"                             | `TooltipContentProps` | `content`  | `string`; "Download a CSV of this report"                                                | yes, as text (text part as a `string` prop) |
| `Tooltip.Trigger` (with children) | the described control; stories: `asChild` around `<Button variant="neutral">Export</Button>` | `TooltipTriggerProps` | `trigger`  | slot `JSX.Element`; `<Button variant="neutral" children="Export" mode={mode} />` (`Ca5`) | yes (named slot, spec 0013 _Overlays_)      |
| none                              |                                                                                              |                       | `mode`     | `light`, `dark`; `light`                                                                 | design only                                 |

No `state`: the content is not interactive. Hover, active and focus belong to the control in the `trigger` slot, which has its own `state` prop (`Ca5`).

Left out (behavior, listed in the artboard's Props table where the drawn artboard lists them):

- `positioning`: `PositioningOptions`, default `{ placement: 'top' }`, merged under the caller's object. Spec 0013 _Overlays_ keeps it out of Paper, so `Bottom`, `Left` and `Right` have no cell (see _Rule proposals_).
- `openDelay` (400), `closeDelay` (150), `interactive` (`true`), `disabled` (`false`), `lazyMount` (`true`), `unmountOnExit` (`true`), `defaultOpen` (`false`).
- `onOpenChange`, `closeOnEscape`, `closeOnPointerDown`, `closeOnScroll`, `closeOnClick`, `id`, `ids` and Ark's other Root callbacks.
- `Trigger` `asChild` and `className`.
- `Content` `className` and its native `div` props.
- The positioner's `z-50`.

## Part components

None. Tooltip has no part that callers repeat: `Root`, `Trigger` and `Content` each appear once. The root component `Tooltip` (`Ca7`) draws `Content` itself, and takes the trigger through the `trigger` slot.

## Binding audit

The audit covers `Ca7`'s code (`get_jsx_component`, and the saved export `components/tooltip.tsx`):

- Every `var()` is a known Paper token: `--tq-color-bg-inverse`, `--tq-color-fg-inverse` and their `-dark` twins, `--tq-space-1`, `--tq-space-2`, `--tq-radius-control`, `--tq-size-container-xs`, `--tq-font-family-body`, `--tq-font-size-xs` and `--tq-font-weight-regular`.
- No `--tq-brand-*` role, no name built from parts, no color literal.
- Every color token has its `-dark` twin, picked by `mode`.
- The only literals are `flexShrink: 0` (as the pilot) and `lineHeight: '16px'` (`leading-4`, spec 0002 _Allowed literals_). `width: 'fit-content'` is a keyword.

Artboard audit:

- `get_tree_summary` (depth 10) of both artboards shows no `[override]`.
- `find_nodes` finds no `-dark` value on `Tooltip`.
- All 62 color references on `Tooltip · Dark` are `-dark` tokens.
- Chrome literals copy the pilot's `Button` artboard: the 56 px artboard gap, the 11/14 px mono captions and the 18 px note line height. Cell layout copies spec 0007's: 608 px cells and 136 px stages, the stage width bound to `--tq-size-container-md`.

## Slots and overlays

- **Open state:** `open` (default `false`, as in code) draws `Content` in flow above the `trigger` slot: a column with `gap: var(--tq-space-2)` (Ark's 8 px gutter) and `alignItems: center` (cross axis offset 0). This is the default placement (`top`), as spec 0013 _Overlays_ asks. Positioner and Portal are not drawn.
- **Content:** `width: fit-content` up to `maxWidth: var(--tq-size-container-xs)` (320 px). `LongText` wraps to two lines at 320 px, with the same line break as in code.
- **Trigger slot:** the default is a `Button` instance (`Ca5`: `neutral`, "Export") whose `mode` follows the Tooltip's `mode`. `trigger` is declared after `mode` so its default can read it.
- **Cells:**
  - Placements: `Default` (`open`) and `Closed` (no props: the code default, trigger only).
  - Long text: `LongText` (`open`, long copy).
  - A note under Placements points to Storybook for `Bottom`, `Left` and `Right`.
- **Copy:** from the stories and the drawn `Tooltip` artboard on `Components` (read only): eyebrow "Components / 14", description, section notes, Props rows and note.

## Findings

- **`create_artboard` ignores `left`/`top`:** it put both artboards at (3040, 3000), which is the Input run's column. Each one was moved to column 11 with `update_styles` (`left`, `top`) right away, before any content was written. While the artboard was there it was empty and held no other run's node.
- **Export file names collide:** Paper `export` writes into `~/Downloads`, and parallel runs' exports collide there (`Button (1).png`, `Tooltip (2).png`…). Each file was moved by the exact path the tool returned.
- **Export timeout:** one baseline export timed out (`a5JC`, read only) and the retry succeeded.
- **Whole-pixel widths:** Paper sizes the text boxes to whole pixels: the one line tooltip is 182 px, against 181.34 px in code. That is within spec 0007's 1 px tolerance for widths that hug text.
- **The export inlines `Button`:** `export_jsx_component` of `Ca7` also inlines `Button` (`Ca5`), because the `trigger` default uses it. The file is saved as returned.
- **No code follow up.** The code renders what spec 0007 describes. No bug was seen.

## Rule proposals

1. **Overlay placement:** with spec 0013 _Overlays_ as written, the `Library` cannot draw the `Bottom`, `Left` and `Right` stories without an override, so they have no cell, while the drawn `Components` artboard shows all four. Proposal: let overlays take `placement?: 'top' | 'bottom' | 'left' | 'right'`, mirroring `positioning.placement`. Its JSDoc would start "Mirrors positioning.placement". It would change the root's `flexDirection` and the order of its children, with the default being the code's default. The new exception would then be listed beside `selected` and `checked`. Popover, Menu and Select would gain the same.
2. **Place artboards after creating them:** a run creates an artboard, then sets `left` and `top` with `update_styles` before its first `write_jsx`. `create_artboard` drops them and picks "the best empty spot", which can be another run's column.
3. **Closed cell for overlays:** overlay artboards show one cell with no props (`open` false, the code default), so the default instance a designer places is documented.

## Ledger summary

Writes, in order, all succeeded:

1. `write_jsx_component` created `Ca7` `Tooltip`, then `set_component_link` linked it: `exportName` `Tooltip`, `filePath` `packages/react/src/components/tooltip/tooltip.tsx`, `importSource` `@renonreis/triquetra`, `repoUrl` `git@github.com:renonreis/triquetra-design-system.git`, `commit` `5f848de5`, `version` `0.9.0`.
2. `create_artboard` `Tooltip` (`a6DC`), moved to (16720, 0).
3. `write_jsx`: `a6DE` DocHeader, `a6DF` Placements (cells `a6DH` and `a6DL`, instances `a6DJ` and `a6DN`), `a6DS` Long text (instance `a6DW`) and `a6EC` Props (rows `a6EE` to `a6EL`), then height `fit-content` (1333 px).
4. `create_artboard` `Tooltip · Dark` (`a6EP`), moved to (16720, 3000).
5. `write_jsx`: `a6F2` DocHeader, `a6FL` Placements (instances `a6FP` and `a6FT`), `a6G4` Long text (instance `a6G8`) and `a6HX` Props (rows `a6HZ` to `a6I6`), then height `fit-content` (1333 px).
6. `finish_working_on_nodes` with `a6DC` and `a6EP` only.

Scope audit at the close:

- **`Components` (`p-4-0`):** the 27 artboards were re-exported at 1x, and all 27 sha256 hashes equal the baseline.
- **Other pages:** the inventories of `Overview`, `Brand` and `Foundations` are unchanged.
- **Tokens:** `contentHash.tokens` is still `894f8e09`.
- **Components:** the code of `Ca1` to `Ca5` (`get_jsx_component`) has the same sha256 at the baseline and at the close.
- **This run's new things:** `Ca7` has 6 instances, all inside `a6DC` and `a6EP`. Column 11 holds only these two artboards.
- **Other rollout runs, not drift:**
  - their artboards on `Library`: Textarea, Input, Card, Switch, Tabs, Alert, Dialog, Popover and RadioGroup, light and some dark, all in their own columns;
  - their components;
  - the `Badge` and `Badge · Dark` artboards growing from 4 to 6 children.

  This run did not touch any of them.
