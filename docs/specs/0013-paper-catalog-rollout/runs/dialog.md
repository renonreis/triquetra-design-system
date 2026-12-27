# Run: Dialog

Spec 0013 rollout run for `Dialog` (column 14, x 21280), 2026-12-19.

## Pin and sources

- **Pin:** `main` at `5f848de5`.
- **Gate:** `tokens:paper:diff` on a fresh `get_tokens` export exited 0 (`contentHash.tokens` `894f8e09`, 220 tokens).
- **Link version:** the `dialog/` folder has no diff to the `0.9.0` release commit `6fa64bd0`, so the link carries `version` `0.9.0`.
- **Storybook source:** published Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)). The newest successful `CI` run on `main` has head `5f848de5`, the pin itself.
- **Recheck before the first write:**
  - `git diff 5f848de5 origin/main -- packages/react/src/components/dialog/ packages/react/tokens/` was empty.
  - The column was empty.
  - `Ca1`, `Ca2`, `Ca3` and `Ca5` code was unchanged.

## API table

Code from `dialog.tsx`, `dialog.variants.ts` and the stories' meta `args` at `5f848de5`; Paper from `get_jsx_component` of `CaF`.

| Code prop                         | Code values and default                               | Source                    | Paper prop     | Paper values and default                                | Equal                              |
| --------------------------------- | ----------------------------------------------------- | ------------------------- | -------------- | ------------------------------------------------------- | ---------------------------------- |
| `Root` `size`                     | `sm`, `md`, `lg`; `md`                                | `tv()` variants           | `size`         | same order; `md`                                        | yes                                |
| `Root` `open` (and `defaultOpen`) | `boolean`; `false`                                    | Ark `Dialog.RootProps`    | `open`         | `boolean`; `false`                                      | yes (`defaultOpen` draws the same) |
| `Content` `backdrop`              | `boolean`; `true`                                     | `DialogContentProps`      | `backdrop`     | `boolean`; `true`                                       | yes                                |
| `Title` children                  | `ReactNode`; story "Delete project?"                  | `DialogTitleProps`        | `title`        | `string`; "Delete project?"                             | yes, as text                       |
| `Description` children            | `ReactNode`, optional; story copy                     | `DialogDescriptionProps`  | `description`  | `string`; story copy; empty hides it                    | yes, as text                       |
| none                              |                                                       |                           | `mode`         | `light`, `dark`; `light`                                | design only                        |
| `Trigger` (with `asChild`)        | the caller's element; story `Button` "Delete project" | `DialogTriggerProps`      | `trigger`      | slot, `JSX.Element`; `Button` instance "Delete project" | yes                                |
| `Body` children                   | free content; absent in `Open`                        | `DialogBodyProps`         | `body`         | slot, `JSX.Element`; empty                              | yes                                |
| `Footer` children                 | actions; story ghost "Cancel" and negative "Delete"   | `DialogFooterProps`       | `footer`       | slot, `JSX.Element[]`; two `Button` instances           | yes                                |
| `CloseTrigger` without children   | corner icon button named "Close"; optional            | `DialogCloseTriggerProps` | `closeTrigger` | slot, `JSX.Element`; the drawn 32 px icon button        | yes                                |

**Left out** (behavior only, listed in the artboard's Props table where useful):

- **`Root`:**
  - Ark state and callbacks: `onOpenChange`, `lazyMount` and `unmountOnExit` (both `true` here), `modal` (Ark default `true`).
  - Interaction and focus options: `closeOnEscape`, `closeOnInteractOutside`, `trapFocus`, `preventScroll`, `restoreFocus`, `initialFocusEl`, `finalFocusEl`, `persistentElement`.
  - `role` (`dialog` or `alertdialog`, which doesn't change the drawing), `id` and `ids`.
- **Parts:** `asChild` on `Trigger` and `CloseTrigger`, `className` on every part.
- **Positioning:** none to list. Dialog has no positioning props; Portal and Positioner are not drawn (spec 0013 _Overlays_).

**No `state`:** the visible interactive states belong to Button, which brings its own `state`. The close button's hover (`hover:bg-bg-subtle hover:text-fg-default`), the focus ring on the content and the focus ring on the close button appear in no story, and spec 0008 left them undrawn for Popover too.

## Part components

None. Dialog's parts each appear once per dialog (Header, Title, Description, Body, Footer, the corner CloseTrigger), so `CaF` draws them. The parts callers compose (Trigger, Body, Footer, CloseTrigger) are named slots, and Button goes into them as `Ca5` instances.

## Binding audit

`CaF` code (the text `get_jsx_component` returns):

- **Tokens:** 35 `var()` references (25 unique), every one a known token. None is a `--tq-brand-*` role or a built name.
- **Colors:**
  - Every `--tq-color-*` light name has its `-dark` twin and the other way round.
  - There are no hex or rgb literals.
- **Literals:**
  - `shadow.lg` per mode, from `tokens/themes/default/{light,dark}.tokens.json`, both layers in order. Light: `0 12 24 -4 oklch(23% 0.009 260 / 0.12)` and `0 4 8 -4 oklch(23% 0.009 260 / 0.06)`. Dark: `0 12 24 -4 oklch(0% 0 0 / 0.5)` and `0 4 8 -4 oklch(0% 0 0 / 0.3)`.
  - `inset: 0` for the backdrop, `padding: 0` and `top`/`left` `auto` when closed, and `flexShrink: 0`.
  - The `close-line` icon geometry: 16 px box, 24 px `viewBox` and the path from `icons.tsx`, with the fill bound to `fg.muted`.
- **Note:** Paper stores the shadow colors as 8 bit hex (`#1A1D211F`). Converted back, they are within the OKLCH tolerance of the token values.

## Slots and overlays

- **`open`:**
  - The instance's own box becomes the backdrop: `bg.overlay`, the positioner's `p-4` and the content centered.
  - The trigger stays at the top left under the backdrop, at `space.4`, as the story renders it.
  - `open` false draws only the trigger.
  - The instance fills its parent (`width` and `height` 100%), so a `Library` cell sets the backdrop size; the cells are 480 px high.
- **`backdrop={false}`:** drops the overlay layer and keeps the centering.
- **Slot order:** the slots come after `mode` in the parameter list, so their defaults follow the mode (`<Button mode={mode} />`). The Props panel order is unchanged, because slots have no panel control.
- **Story checkpoints:** the cells fill slots to draw them, with no override:
  - **`Closed`:** `trigger` gets a `focus-visible` Button, because `play` ends with Escape and focus goes back to the trigger.
  - **`Open`, `Small` and `Large`:** `footer` gets Cancel at `focus-visible`, because Ark focuses the first button on open.

## Findings

- **Paper:** a component root with `width`/`height` `100%` fills a fixed height parent frame, which makes "a Dialog cell is sized to the backdrop" a property of the cell, not of the component.
- **Paper:** a box shadow written as OKLCH is stored as 8 bit hex. It stays within tolerance.
- **Paper:** `create_artboard` ignores `left`/`top` in its styles and places the artboard in the first free spot. A follow up `update_styles` with `left`/`top` on the run's own artboard moves it.
- **Chrome:** it reports `justify-content: flow-end` for Tailwind v4's `justify-end` on the footer. It draws as `flex-end`.
- **Not drawn:** `WithForm`. Its body is a `Field` with an `Input` (`Field.Root`, `Field.Label`, `Field.RequiredIndicator`, `Field.Input`). Neither Field nor Input was in the registry at the pin, and spec 0013 forbids drawing a DS component in a slot. The cell is a follow up (below).
- **Code follow ups:** none found.

**Follow ups**:

- [ ] Add the `WithForm` cell (light and dark) once `Field` is in the registry (wave 2): fill `body` with a `Field` instance (label "Email", required, placeholder "you@example.com") and `footer` with ghost "Cancel" and secondary "Send invite". Measure the new rows.

## Rule proposals

- **Slot defaults that depend on `mode`:** declare the slots after `mode` in the parameter list, because a default can read only earlier parameters. Spec 0012 _Component rules_ could say "value props in panel order, then slots".
- **Story checkpoints with focus:** a cell draws the state after `play`, including Ark's initial focus. Spec 0013 _Overlays_ could say that the first focusable element of an open modal is drawn `focus-visible` through a slot fill.
- **`shadow.lg`:** add it per mode to spec 0002's _Allowed literals_ (it lists `shadow.sm` and `shadow.md`).

## Ledger summary

- **Created:** component `CaF` `Dialog`, linked to `Dialog` / `packages/react/src/components/dialog/dialog.tsx` @ `5f848de5`, `version` `0.9.0`. Artboards on `Library` (`Pa9`): `Dialog` (`a6R5`, at 21280, 0) and `Dialog · Dark` (`a6YS`, at 21280, 3000). Both are 1440 wide with height `fit-content` (2007 px).
- **Content:**
  - `DocHeader`, `DocSection` and `DocPropsRow` instances.
  - Six `Dialog` instances per mode: closed, open md, sm and lg.
  - `Button` instances in the `footer` and `trigger` slots.
  - Layout frames and captions.
- **Edits:**
  - `update_props` on three of the run's own `DocPropsRow` instances (shorter names).
  - Slot fill `trigger` on the two closed instances, after the first parity run.
  - `set_text_content` on the run's own two captions.
- **Audits:**
  - `get_tree_summary` (depth 10) of both artboards shows no `[override]`.
  - [Parity](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/dialog.md): 620 rows, all `ok`. The negative control reports one DIFF per mode.
- **Scope audit at the close:**
  - **`Components` (`p-4-0`):** the 27 artboards were re-exported at 1x, and all 27 sha256 hashes equal the baseline.
  - **Other pages:** inventories and positions are unchanged on `Overview`, `Brand` and `Foundations`.
  - **Tokens:** `contentHash.tokens` is still `894f8e09`.
  - **Components the run uses:** `Ca1`, `Ca2`, `Ca3` and `Ca5` code hashes are unchanged.
  - **New items:** the run's only new things are `CaF`, `a6R5` and `a6YS`. Other rollout runs added their own components (`Ca6` to `CaE`, `CaG` to `CaR`) and artboards in their columns during this run; those are not drift. `Badge` and `Badge · Dark` gained children from the Badge wave 2 run.
  - **Close:** `finish_working_on_nodes` with `a6R5` and `a6YS` only.
- **Errors:** none.
