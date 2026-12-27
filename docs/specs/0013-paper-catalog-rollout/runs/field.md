# Run: Field

Spec 0013 rollout, wave 2, column 7 (x 10640). Run on 2026-12-19 under the standing approval (spec 0013 _Approval_); the write plan was shown to the maintainer before the first write. Its inputs were on `main`: the Input row (`Ca8`) and the Textarea component (`Ca6`, row in #113).

## Pin and sources

- **Pin:** `main` at `a9df669d`. Before the first write, `origin/main` was at `0ad60aaf`, and `git diff a9df669d origin/main -- packages/react/src/components/{field,input,textarea}/ packages/react/tokens/` was empty.
- **Gate:** a fresh `get_tokens` export (220 tokens, `contentHash.tokens` `894f8e09`); `tokens:paper:diff` exited 0 ("No drift"). The hash was `894f8e09` on every Paper call of the run.
- **Storybook:** published, [triquetra.renon.dev](https://triquetra.renon.dev). The newest successful `CI` run on `main` has head `0c425a8a`; `git diff 0c425a8a a9df669d` is empty for the three component folders and `packages/react/tokens/`.
- **Link `version`:** `0.9.0`. `git diff 6fa64bd0 a9df669d -- packages/react/src/components/field/` is empty.
- **Copy:** from the Field stories (meta `render`: "Email", placeholder `you@example.com`, "We only use it to send release notes.", "Enter a valid email address.") and the Textarea `InField` stories ("Message", "We reply within two working days.", "Write a message to continue.").
  - **Eyebrow:** the drawn `Input & Field` artboard on `Components` (read only) says `Components / 02 · 03`; Input took `02`, so Field is `Components / 03`.
  - **Description:** `field.tsx`'s doc comment, plus the drawn artboard's sentence about what Field.Root wires.
  - **Props note:** the drawn _Usage_ note ("prefer Field.Root invalid over Input invalid").

## API table

Read at `a9df669d`. Code from `field.tsx`, `field.variants.ts` (no variants: slots only) and the stories; Paper from `get_jsx_component` of `CaS`.

| Code prop or part                  | Code values and default                                               | Source                          | Paper prop   | Paper values and default                                  | Equal                                |
| ---------------------------------- | --------------------------------------------------------------------- | ------------------------------- | ------------ | --------------------------------------------------------- | ------------------------------------ |
| `Field.Root` `invalid`             | `boolean`; `false`                                                    | `ArkField.RootProps`, meta args | `invalid`    | `boolean`; `false`                                        | yes                                  |
| `Field.Root` `disabled`            | `boolean`; `false`                                                    | `ArkField.RootProps`, meta args | `disabled`   | `boolean`; `false`                                        | yes                                  |
| `Field.Root` `required`            | `boolean`; `false`                                                    | `ArkField.RootProps`, meta args | `required`   | `boolean`; `false`                                        | yes                                  |
| `Field.Root` `readOnly`            | `boolean`; `false`                                                    | `ArkField.RootProps`, meta args | `readOnly`   | `boolean`; `false`                                        | yes                                  |
| `Field.Label` children             | `ReactNode`; story `Email`                                            | stories                         | `label`      | `string`; `Email` (`''` hides the label)                  | yes, as text (spec 0013 text parts)  |
| `Field.RequiredIndicator` children | `ReactNode`; `'*'`, shown only when required                          | `field.tsx`                     | none         | drawn `*` when `required`                                 | yes (default children only)          |
| `Field.Input` / `Field.Textarea`   | the `Input` / `Textarea` element                                      | `field.tsx`                     | `control`    | named slot; default `<Input>` (`Ca8`)                     | yes, as a slot of registry instances |
| `Field.HelperText` children        | `ReactNode`; story `We only use it to send release notes.`            | stories                         | `helperText` | `string`; same (`''` hides it)                            | yes, as text                         |
| `Field.ErrorText` children         | `ReactNode`; story `Enter a valid email address.`; only while invalid | `field.tsx`, Ark                | `errorText`  | `string`; same; drawn only when `invalid` (`''` hides it) | yes, as text                         |
| none                               |                                                                       |                                 | `mode`       | `light`, `dark`; `light`                                  | design only                          |

No `state`: Field itself is not interactive (no role, not focusable; a label click focuses the control). Pointer and focus states belong to the control instance (`Input`/`Textarea` `state`).

Left out (behavior or pass through): `ids`, `id`, `asChild`, `className` on every part, the native attributes, and a custom `RequiredIndicator` child (code accepts any `ReactNode`, Paper draws the default `*`). The artboards' Props table lists the four Root props and the six parts.

## Part components

None. Field has no part a caller repeats: each part appears once. The control is a slot filled with existing registry components (`Input` `Ca8`, `Textarea` `Ca6`); this run created no part component and edited neither control.

## Binding audit

`CaS` (the `Field` function in the saved export `../../0012-paper-components/components/field.tsx`; the export inlines `Input`, and that part equals `input.tsx` byte for byte):

- **Tokens:** 26 `var()` references (16 unique), each a token in the export. No `--tq-brand-*` role, no built name, no color literal.
- **Colors:** `fg.default`, `fg.disabled`, `fg.muted` and `status.negative.fg`, each with its `-dark` twin, and no `-dark` without its light name.
- **Other tokens:** `space.1` (label gap) and `space.2` (root gap); `font.family.body`, `font.size.sm`/`xs`, `font.weight.medium`/`regular`, `font.line-height.normal`.
- **Literals:** only `width: '100%'` (code's `w-full`). No px literal.
- **Light and dark:** `find_nodes` for `var(--tq-*-dark)` on the light artboard finds nothing. On `Field · Dark`, all 108 color matches are `-dark` tokens.
- **Overrides:** `get_tree_summary` (depth 10) of both artboards shows no `[override]`.

**Result:** pass.

## Slots and overlays

No overlay. One named slot, `control` (`JSX.Element`), drawn between the label and the helper text, as code's children order:

- **Default control:** `<Input invalid={invalid} disabled={disabled} readOnly={readOnly} mode={mode} />`. In code, Ark's field context gives the control `aria-invalid`, `disabled` and `readOnly`. The slot default takes the same values from the Field props, so a placed `Field` with no slot content follows its root like `Field.Input` does. `mode` comes before `control` in the parameter list, because a default can only read the props before it. The Props panel shows `mode` last, because slots are edited on the canvas, not in the panel.
- **Supplied control:** a cell that needs other control props fills the slot with its own instance and sets the props that context would pass:
  - the Textarea cells use `<Textarea invalid mode>`;
  - the Validation cell uses `<Input invalid placeholder="">`, because the story's input has no placeholder.

  This is the run's choice for the brief's question. `Input` and `Textarea` expose `invalid`, `disabled` and `readOnly` as their own props, so the supplied instance carries them, and Field draws only its own parts.

- **Label:** a frame (`display: flex`, `gap` `space.1`, `align-items: center`) holding the `Label text` span and, when `required`, the `Required indicator` span. Code's label text is `"Email "`; its trailing space collapses to 0 px inside the flex label, so the indicator sits 4 px after the text in both.
- **Helper and error:** Ark renders `HelperText` in every state, and `ErrorText` only while invalid. The component draws the same, so the invalid cells show the helper text and then the error text, as code does.

Cells (8 per mode):

- **States:** `Default`, `Required`, `Invalid · required`, `Disabled`, `Read-only`.
- **With textarea:** the Textarea stories `InField` and `InFieldInvalid`, with a `Textarea` instance in the slot. They were deferred to this run by the Textarea run.
- **Validation:** `Submitted · empty`, a `Field` (`invalid`, `required`, `control` an `Input` with an empty placeholder) and a `Button` (`fullWidth`, "Subscribe") in a column with gap `space.4`. This is the story's form. Code stretches the button through the form's flex column; Paper draws the same width with `fullWidth`.

## Findings

- **Parity:** 774 rows, all `ok`; the negative control gives exactly one DIFF per mode ([parity](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/field.md)).
- **`create_artboard` landed in the column at once.** Both artboards were placed at (10640, 0) and (10640, 3000), with no move needed this time. The light artboard is 1915 px tall, so the dark one stays at y 3000.
- **A props type with `& { style?: React.CSSProperties }` is refused** by `write_jsx_component` ("Write props inline"). The first call failed and created nothing; the retry without it created `CaS`. `export_jsx_component` adds that `style` intersection on its own, so the saved exports carry it, but the source must not.
- **The `Validation` story is an interaction story.** Its `play` submits the empty form, then types a valid address, so its screenshot ends valid and focused. The cell draws the state the story is about, submitted and empty (invalid, error shown), and the measurement cleared the value after `play` to reach it. `Default`'s `play` also leaves the input focused; the measurement blurred it, as the Input run did.
- **Saving tool output to disk:** the run saved the `get_tokens` export and the `get_jsx_component` texts byte for byte by reading them back from the session transcript. That allowed a real byte comparison at the close (Input run proposal 4).
- **Glyph widths:** Paper rounds a text run's width (`Message` 60 px; the browser gives 59.375 px). Parity compares the gap after the label text, not the text width.
- **Code follow ups:** none found. Two follow ups for other components' artboards, now that Field is in the registry:
  - the Checkbox run's `InField` cell drew only the checkbox, and the Card run left out `WithForm` (see their runs files);
  - the Select stories `WithField` and `WithFieldInvalid` and the Switch story `InField` also wrap a `Field`.

  Those Select and Switch stories have no `Field.Label`, because the control carries its own label. A `Field` with `label=""` and the Select or Switch instance in `control` can draw them. A later run or sync on those components can place `Field` instances there. This run did not touch them.

## Rule proposals

The maintainer approved all four on 2026-12-19. They are folded into spec 0013 (_Compound parts_ slots, _Parallel runs_ baseline and _Parity_).

1. **Context to slot defaults:** when code passes the root's state to a child through context (Ark Field, Fieldset), the root's slot default instance takes those props from the root's own props. A supplied instance sets them itself. Proposal: add this to spec 0013 _Compound parts_ next to the slots rule.
2. **Interaction stories:** a story whose `play` changes the state draws the state the story asserts, and the parity file says how the measurement reached it (DOM setup after `play`). Proposal: add this to spec 0013 _Parity_.
3. **Byte comparison of component code:** save `get_jsx_component` and `get_tokens` output from the session transcript (`~/.claude/projects/<project>/<session>.jsonl`, the `tool_result` text) instead of retyping it. Proposal: add this to the baseline step as the way to keep exact copies.
4. **Text-adjacent positions:** compare gaps between parts, not glyph advance widths, which Paper rounds. Proposal: add this to the normalization list.

## Ledger summary

Created (all on `Library`, page `Pa9`, column 7):

- **Component** `CaS` `Field`, linked:
  - `exportName` `Field`, `filePath` `packages/react/src/components/field/field.tsx`;
  - `importSource` `@renonreis/triquetra`, `repoUrl` `git@github.com:renonreis/triquetra-design-system.git`;
  - `commit` `a9df669d`, `version` `0.9.0`.

  The link read back with `export_jsx_component` equals the registry row.

- **Artboard** `Field` (`a7YD`): placed at 10640, 0, 1440 × 1915 (fit-content), filled with `bg.canvas`. It holds:
  - `DocHeader` `a7YE`;
  - `DocSection` `a7YF` (States, 5 cells);
  - `DocSection` `a7YX` (With textarea, 2 cells);
  - `DocSection` `a7Z7` (Validation, 1 cell);
  - `DocSection` `a7ZF` (Props, 10 `DocPropsRow` instances and a note).
- **Artboard** `Field · Dark` (`a7ZT`): placed at 10640, 3000, 1440 × 1915 (fit-content), filled with `bg.canvas-dark`. Same content with `mode="dark"`: `a7ZU`, `a7ZV`, `a80D`, `a80N`, `a80V`.

Calls:

- `write_jsx_component` 2: one failed validation and created nothing; the other created `CaS`;
- `set_component_link` 1;
- `create_artboard` 2;
- `write_jsx` 10, all into the run's artboards or the `children` slot of its own `DocSection` `a7YF`;
- `update_styles` 2 (`height: fit-content` on `a7YD` and `a7ZT`);
- `finish_working_on_nodes` 1, with `a7YD` and `a7ZT` only.

No write timed out. `Ca1`–`Ca3`, `Ca5`, `Ca6` and `Ca8` were only placed as instances, never written.

Scope audit at the close:

- **`Components` (`p-4-0`):** all 27 artboards re-exported at 1x PNG. All 27 sha256 hashes equal the baseline, and the inventory (IDs, names, positions) is the same.
- **Tokens:** `contentHash.tokens` is still `894f8e09`.
- **Components the run used:** the `get_jsx_component` text of `Ca1`, `Ca2`, `Ca3`, `Ca8` and `Ca6` is byte for byte the baseline (sha256 `4851b727…`, `d61dceb8…`, `7bf64461…`, `b51d3821…`, `266fe9b2…`).
- **Other pages:** `Overview` has 1 artboard (`Cover`), `Brand` has 3 and `Foundations` has 3, the same as the baseline.
- **`Library`:** column 7 was empty at the baseline. It now holds only `a7YD` and `a7ZT`. The other columns hold other runs' artboards; they are not drift, and this run did not touch them.
