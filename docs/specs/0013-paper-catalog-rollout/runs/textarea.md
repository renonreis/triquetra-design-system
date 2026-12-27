# Rollout run: Textarea

Spec 0013, wave 1, column 3 (x 4560). Run on 2026-12-19 by one agent thread, in parallel with the other wave 1 runs.

## Pin and sources

- **Pin:** `main` at `5f848de5` (`git rev-parse --short=8`), the merge of spec 0013 (#110).
- **Gate:** `tokens:paper:diff` on a fresh `get_tokens` export exited 0 (220 tokens, `contentHash.tokens` `894f8e09`). It was checked again before the first write: `git diff 5f848de5 origin/main -- packages/react/src/components/textarea/ packages/react/tokens/` was empty, the hash was unchanged and the column was empty.
- **Storybook:** published, [triquetra.renon.dev](https://triquetra.renon.dev). The newest successful `CI` run on `main` has head `5f848de5`, the pin itself. Measured on 2026-12-19 at 14:39 UTC.
- **Link version:** `0.9.0`, because `git diff 6fa64bd0 5f848de5 -- packages/react/src/components/textarea/` is empty.

## API table

Read at `5f848de5`: code from `textarea.tsx`, `textarea.variants.ts` (with the shared `textControlBase` in `input.variants.ts`) and the stories' meta `args`; Paper from `get_jsx_component` of `Ca6`.

| Code prop     | Code values and default                        | Source                                      | Paper prop    | Paper values and default                           | Equal                                                              |
| ------------- | ---------------------------------------------- | ------------------------------------------- | ------------- | -------------------------------------------------- | ------------------------------------------------------------------ |
| `size`        | `sm`, `md`, `lg`; `md`                         | `tv()` variants                             | `size`        | same order; `md`                                   | yes                                                                |
| `invalid`     | `boolean`; unset (`aria-invalid` only if true) | `TextareaProps`                             | `invalid`     | `boolean`; `false`                                 | yes                                                                |
| `autoresize`  | `boolean`; `false`                             | `TextareaProps`                             | `autoresize`  | `boolean`; `false`                                 | yes (draws the height; code also turns `resize` off)               |
| `rows`        | `number`; `3`                                  | `TextareaProps`                             | `rows`        | `number`; `3`                                      | yes                                                                |
| `disabled`    | `boolean`; `false`                             | native `textarea` (`disabled:` classes)     | `disabled`    | `boolean`; `false`                                 | yes                                                                |
| `readOnly`    | `boolean`; `false`                             | native `textarea` (`read-only:` classes)    | `readOnly`    | `boolean`; `false`                                 | yes                                                                |
| `placeholder` | `string`; meta `args` `Write a short message`  | native `textarea`                           | `placeholder` | `string`; `Write a short message`                  | yes                                                                |
| `value`       | `string`; none                                 | native `textarea` (stories: `defaultValue`) | `value`       | `string`; `''`                                     | yes, as text; `defaultValue` draws the same                        |
| none          |                                                |                                             | `state`       | `rest`, `hover`, `active`, `focus-visible`; `rest` | design only (`active` draws as hover; code has no `active:` style) |
| none          |                                                |                                             | `mode`        | `light`, `dark`; `light`                           | design only                                                        |

Left out:

- `defaultValue`: drawn by `value`.
- `required`, `name`, `id`, `onChange`, `aria-*` and `className`: behavior or pass through; nothing is drawn.
- The browser's resize grip: the browser paints it, so it is not a style.

All of these stay on the artboard's Props table, which documents the code API.

## Part components

None. `Textarea` is not a compound component: one Paper component, `Ca6`, linked to the `Textarea` export. `Field.Textarea` is the same component (`const FieldTextarea = Textarea`); the Field run (wave 2) places `Ca6` instances in its own slot.

## Binding audit

Run on the code from `get_jsx_component` of `Ca6`:

- **Variables:** 33 `var()` references, every one a token in the export, none a `--tq-brand-*` role.
- **Colors:** 10 light color tokens, each with its `-dark` twin and no `-dark` without a light one. No built name and no color literal.
- **Token groups:** radius `--tq-radius-control`; padding `--tq-space-1/2/3/4`; minimum heights `--tq-space-8/10/12`; type `--tq-font-family-body`, `--tq-font-size-sm/md`, `--tq-font-weight-regular`, `--tq-font-line-height-normal`.
- **Literals:**
  - `borderWidth: 1`, `outlineWidth: 2`, `outlineOffset: 0` (spec 0002);
  - `minWidth: 0` and `width: '100%'` (`min-w-0 w-full`);
  - the per row line heights 21 and 24 px, which give the content heights. These are spec 0003's allowed derived heights: rows × line height, with padding and border added by the box.

**Result:** pass.

`get_tree_summary` of both artboards (cells at depth 7, chrome at depth 4) shows no `[override]`.

## Slots and overlays

No slots and no overlay. The text is a `string` drawn in a styled `Text` span, following the pilot's finding that text does not inherit color or font. A `Content` frame holds the rows height (`rows × line height`), fixed and clipped, or `fit-content` with that minimum when `autoresize` is on. The root keeps the code's `min-h-8/10/12` as `minHeight`.

State precedence was read from the order of the compiled CSS rules in the published Storybook, and the component follows it:

- **Border:** `aria-invalid` > `disabled` > `hover` > rest.
- **Background:** `disabled` > `read-only` > surface.
- **Focus outline:** `border.negative` when invalid, otherwise `border.focus`.
- **Placeholder:** stays `fg.muted`, even when disabled (`placeholder:` targets `::placeholder`).

## Findings

- **Cells:** 18 per mode: States (7 rows × placeholder and with value), Sizes (sm, md, lg) and Autoresize.
  - Five cells per mode are synthesized, as on the drawn `2XD-0`. They are measured on a story page with the DOM value set or cleared (see [parity](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/textarea.md)).
  - `InField` and `InFieldInvalid` are not drawn here: their label, required indicator, helper and error are Field parts, which the Field run draws with `Ca6` in its slot. Their controls are measured against the rest and invalid placeholder cells.
- **Parity:** 708 rows, all `ok`; the negative control gives one DIFF per mode.
- **`create_artboard` placement:** it ignores `left` and `top` and puts the artboard in "the best empty spot". Both artboards landed at (3040, 3000), the Input column's dark slot. Each was moved to its slot with `update_styles` right after it was created, before any other run wrote there.
- **Export file names:** `export` writes into `~/Downloads` under the artboard name, adding ` (n)` on a name clash. Parallel runs export artboards with the same names (`Checkbox`, `Badge`…), so a run must hash the path each call returns at once, never a fixed name.
- **Code follow ups:** none. One observation for the maintainer, not a bug: a disabled empty textarea (and Input) keeps its placeholder in `fg.muted`, which has more contrast than the `fg.disabled` value text.

## Rule proposals

- **Placement after create:** _Placement_ should say that `create_artboard` does not take a position. The run moves the artboard to its column in the next call, and checks that the column slot is empty first.
- **Exports:** in parallel runs, hash every export by the path the call returns (the baseline and the scope audit both do this).
- **Unregistered DS components:** a story cell that needs a DS component not yet in the registry (here `Field`) is drawn by that component's run, not as a drawing. The run that defers it measures the shared part against its own cells and lists the deferred cells.

## Ledger summary

- **Component:**
  - `Ca6` `Textarea`, created and then linked: `exportName` `Textarea`, `filePath` `packages/react/src/components/textarea/textarea.tsx`, `importSource` `@renonreis/triquetra`, `repoUrl` `git@github.com:renonreis/triquetra-design-system.git`, `commit` `5f848de5`, `version` `0.9.0`.
  - The link read back with `get_jsx_component` equals the registry row.
- **Artboards on `Library` (`Pa9`):**
  - `Textarea` (`a6DB`) at (4560, 0), 1440 × 2314.
  - `Textarea · Dark` (`a6KE`) at (4560, 3000).
  - Both are fit-content, filled with `canvas` / `canvas-dark`. Their only children are the run's `DocHeader` (`a6DD`, `a6KG`), `DocSection` (`a6DY`, `a6IA`, `a6JI`; `a6PG`, `a6R6`, `a6U4`), `DocPropsRow` and `Textarea` instances, plus caption and layout layers.
- **Calls:** 16 writes, no error and no timeout:
  - `write_jsx_component` × 1;
  - `set_component_link` × 1;
  - `create_artboard` × 2;
  - `update_styles` × 2 (position and fit-content, on `a6DB` and `a6KE` only);
  - `write_jsx` × 9 (into `a6DB`, `a6KE` or the `children` slot of `a6DY`);
  - `finish_working_on_nodes` × 1, with `a6DB` and `a6KE`.
- **Scope audit (close):**
  - **Components page:** all 27 `Components` (`p-4-0`) artboards were exported again at 1x, and every sha256 equals the baseline.
  - **Tokens:** `contentHash.tokens` is still `894f8e09`.
  - **Doc components:** the `get_jsx_component` text of `DocHeader`, `DocSection` and `DocPropsRow` is unchanged (sha256 `e9e8b561…`, `e948ebe5…`, `51bc8101…`).
  - **Other pages:** Overview, Brand and Foundations have the same inventories.
  - **`Library`:** besides the four pilot artboards and this run's two, it holds other rollout runs' artboards in their own columns (Input, Checkbox, Switch, RadioGroup, Card, Alert, Tabs, Tooltip, Popover, Dialog). The pilot `Badge` artboards now have six children instead of four, from the Badge run. All of these are expected, not drift. This run did not touch them.
