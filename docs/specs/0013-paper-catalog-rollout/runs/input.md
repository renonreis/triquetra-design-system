# Run: Input

Spec 0013 rollout, wave 1, column 2 (x 3040). Run on 2026-12-19 under the standing approval (spec 0013 _Approval_); the write plan was shown to the maintainer before the first write.

## Pin and sources

- **Pin:** `main` at `5f848de5`. Before the first write, `git diff 5f848de5 origin/main -- packages/react/src/components/input/ packages/react/tokens/` was empty (`origin/main` was still `5f848de5`).
- **Gate:** a fresh `get_tokens` export (220 tokens, `contentHash.tokens` `894f8e09`) and `tokens:paper:diff` exited 0.
- **Storybook:** published, [triquetra.renon.dev](https://triquetra.renon.dev). The newest successful `CI` run on `main` has head `5f848de5`, the pin itself.
- **Link `version`:** `0.9.0`. `git diff 6fa64bd0 5f848de5 -- packages/react/src/components/input/` is empty.
- **Copy:** from the `Input` stories (meta `args`: placeholder `you@example.com`; `ada@triquetra.dev`, `not-an-email`). The eyebrow, description and section notes come from the drawn `Input & Field` artboard on `Components` (read only), narrowed to Input. The eyebrow `Components / 02 · 03` becomes `Components / 02`. The description adds `Input.tsx`'s first words, "Text input". The `States` and `Sizes` notes are kept as they are.

## API table

Read at `5f848de5`. Code from `input.variants.ts`, `input.tsx` and the stories' meta `args`; Paper from `get_jsx_component` of `Ca8`.

| Code prop               | Code values and default                 | Source                                  | Paper prop    | Paper values and default                           | Equal                 |
| ----------------------- | --------------------------------------- | --------------------------------------- | ------------- | -------------------------------------------------- | --------------------- |
| `size`                  | `sm`, `md`, `lg`; `md`                  | `tv()` variants                         | `size`        | same order; `md`                                   | yes                   |
| `invalid`               | `boolean`; unset (no `aria-invalid`)    | `InputProps`                            | `invalid`     | `boolean`; `false`                                 | yes                   |
| `disabled`              | `boolean`; `false`                      | native `input` (`disabled:` classes)    | `disabled`    | `boolean`; `false`                                 | yes                   |
| `readOnly`              | `boolean`; `false`                      | native `input` (`read-only:` classes)   | `readOnly`    | `boolean`; `false`                                 | yes                   |
| `placeholder`           | `string`; meta `args` `you@example.com` | native `input` (`placeholder:` classes) | `placeholder` | `string`; `you@example.com`                        | yes                   |
| `value`, `defaultValue` | `string`; none (empty field)            | native `input`                          | `value`       | `string`; `''` (shows the placeholder)             | yes, as one text prop |
| none                    |                                         |                                         | `state`       | `rest`, `hover`, `active`, `focus-visible`; `rest` | design only           |
| none                    |                                         |                                         | `mode`        | `light`, `dark`; `light`                           | design only           |

Left out (behavior only, or no drawing): `type`, `name`, `required` (Input draws no indicator; `Field.RequiredIndicator` belongs to Field), `onChange` and the other events, `className`, `asChild`, and the other native `input` attributes. The Props table on the artboards lists `size`, `invalid`, `disabled`, `readOnly`, `placeholder`, `value` and `defaultValue`.

Paper draws `value` and `defaultValue` with one prop, `value`, because both draw the same text. An empty `value` draws the placeholder in `fg.muted`, as the `placeholder:` class does.

## Part components

None. `Input` is not a compound component and has no `children`: it is one root component with no slots.

## Binding audit

`Ca8` (the text `get_jsx_component` returns, also saved in `../../0012-paper-components/components/input.tsx`):

- **Tokens:** 35 `var()` references (32 unique), each a known token in the export. There is no `--tq-brand-*` role, no built name and no color literal. Every color has its `-dark` twin and every `-dark` has its light name.
- **Light and dark:** a `find_nodes` on the light artboard for `var(--tq-*-dark)` finds nothing. On `Input · Dark`, all 77 color matches are `-dark` tokens.
- **Literals:** `borderWidth: 1`, `outlineWidth: 2`, `outlineOffset: 0`, `minWidth: 0` and `flexGrow: 1`, as spec 0002 allows. The caption chrome uses the pilot's chrome literals (11 px mono, `0.06em`, 14 px line height).
- **Overrides:** `get_tree_summary` (depth 8) of both artboards shows no `[override]`.

## Slots and overlays

No slots and no overlay. The cells place `Input` with props only. The column width comes from the cell (`size.container.xs`, 320 px, the stories' `20rem` decorator); the component is `width: 100%`, as code's `w-full`.

The component draws state precedence from the order of the compiled CSS (`read-only` < `hover` < `focus-visible` < `disabled` < `aria-invalid` in `dist/styles.css`):

- **Border:** `invalid` wins over `disabled` and `hover`, and `disabled` wins over `hover`.
- **Fill:** `disabled` wins over `readOnly`.
- **Outline:** `border.negative` when `invalid`, `border.focus` otherwise.
- **Disabled field:** ignores `state`.
- **Placeholder:** stays `fg.muted`, even when the field is disabled.

## Findings

- **A `span` with layout styles becomes a frame.** `Value` (`flexGrow`, `minWidth`, `overflow`) is drawn as a frame holding a text node (`<id>.b.text-0`), and the text styles land on that node. Parity reads the text node.
- **`create_artboard` auto-places the artboard.** It puts the artboard in the first free spot, which can be another run's column. `Input` landed at 3040, 3000. Another run's `Tooltip` artboard sat at 3040, 3000 for a moment before it moved to its own column. Each artboard was moved at once with `update_styles` `left`/`top`, after `get_children` of the page showed the target spot free.
- **Exports go to `~/Downloads`.** Parallel runs share the folder, so the file names get `(n)` suffixes. Each file was moved by the path the call returned, right away. Two exports timed out on the first try (`TK-0`, `a5JC`); both retries worked.
- **The `Default` story's `play` changes the field.** It types a value and leaves the field focused. The measurement cleared and blurred the field to compare the args state.
- **Code follow ups:** none. Observation only, not a bug: an `invalid` and `disabled` field shows the negative border, because `aria-invalid:` comes after `disabled:` in the CSS. No story covers that pair, so the maintainer can decide whether that is intended.

## Rule proposals

1. **`state` on a component with no `active:` style.** Spec 0012 fixes the `state` values at `rest | hover | active | focus-visible`. Input has no `active:` class, so this run draws `active` with the hover border, because the pointer is over a pressed field, and its JSDoc says so. Proposal: allow a component without an `active:` style to drop `active`, or write down the "active draws hover" rule.
2. **Text controls:** a control whose content is its value, not its children (Input, Textarea, perhaps Select's value), takes `placeholder` and `value` string props, with `value` standing for both `value` and `defaultValue`. Proposal: add this to _Component rules_ next to the `children` rule.
3. **Placement step:** add to _Placement_: after `create_artboard`, check the page with `get_children` and move the artboard to its column with `update_styles` `left`/`top` before writing into it.
4. **Baseline of component code:** the run cannot save tool output to disk, so it compared the Doc components' `get_jsx_component` text by reading it, and checked only the presence and links of `Ca4` and `Ca5`, which this run does not use. Proposal: limit the baseline to the components the run places as instances. If byte equality matters, compare `export_jsx_component` with the saved `components/<name>.tsx`.

## Ledger summary

Created (all on `Library`, page `Pa9`, column 2):

- **Component** `Ca8` `Input`, linked (`exportName` `Input`, `filePath` `packages/react/src/components/input/input.tsx`, `importSource` `@renonreis/triquetra`, `repoUrl` `git@github.com:renonreis/triquetra-design-system.git`, `commit` `5f848de5`, `version` `0.9.0`).
- **Artboard** `Input` (`a6DR`): placed at 3040, 0, 1440 × 1278 (fit-content). It holds:
  - `DocHeader` `a6EO`;
  - `DocSection` `a6ER` (States), with 8 cells;
  - `DocSection` `a6IL` (Sizes), with 3 cells;
  - `DocSection` `a6JW` (Props), with 7 `DocPropsRow` instances and a note.
- **Artboard** `Input · Dark` (`a6LB`): placed at 3040, 3000, 1440 × 1278 (fit-content). It has the same content, with `mode="dark"` (`a6LF`, `a6LO`, `a6NF`, `a6NX`).

Calls:

- `write_jsx_component` 1, `set_component_link` 1, `create_artboard` 2;
- `update_styles` 4: two moves and two `height: fit-content`, all on the run's own artboards;
- `write_jsx` 10, `update_props` 1 (the `value` row of the light Props table, on a ledger instance);
- `finish_working_on_nodes` 1, with `a6DR` and `a6LB` only.

No write failed.

Scope audit at the close:

- **`Components` (`p-4-0`):** all 27 artboards re-exported at 1x PNG. All 27 sha256 hashes equal the baseline.
- **Tokens:** `contentHash.tokens` is still `894f8e09` on every call.
- **Doc components:** the `get_jsx_component` text of `Ca1`, `Ca2` and `Ca3` is unchanged (same code, `$id`s `a`–`h`, `a`–`f` and `a`–`d`).
- **Other pages:** `Overview` has 1 artboard (`Cover`), `Brand` has 3 and `Foundations` has 3. This inventory was taken at the close, not at the baseline: a gap in this run. No tool this run called can write to those pages.
- **New components:** the file now also lists the other rollout runs' components (`Ca6`, `Ca7`, `Ca9` to `CaP`) and their `Library` artboards. They are other runs' work, not drift. `Ca4` and `Ca5` are still present and linked.
