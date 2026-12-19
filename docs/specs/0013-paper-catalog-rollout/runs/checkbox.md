# Run: Checkbox

Spec 0013 rollout run, column 4 (x 6080) on `Library` (`Pa9`), 2026-12-19.

## Pin and sources

- **Pin:** `main` at `5f848de5`, the `git rev-parse --short=8` of the worktree at the start.
- **Gate:** `tokens:paper:diff` on a fresh `get_tokens` export exited 0 (220 tokens, `contentHash.tokens` `894f8e09`).
- **Measurement:** the published Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)). The newest successful `CI` run on `main` at the start was `6fa64bd0`. `git diff 6fa64bd0 5f848de5` is empty for `packages/react/src/components/checkbox/`, `packages/react/src/components/icons/`, `packages/react/src/styles/` and `packages/react/tokens/`.
- **Link `version`:** `0.9.0`, because `git diff 6fa64bd0 5f848de5 -- packages/react/src/components/checkbox/` is empty.

## API table

Read at `5f848de5`: `checkbox.tsx`, `checkbox.variants.ts`, the stories, and Ark's `Checkbox.RootProps`. Paper side: `get_jsx_component` of `CaI`.

| Code prop                   | Code values and default                                | Source                             | Paper prop | Paper values and default                           | Equal                                                 |
| --------------------------- | ------------------------------------------------------ | ---------------------------------- | ---------- | -------------------------------------------------- | ----------------------------------------------------- |
| `Checkbox.Root` `size`      | `sm`, `md`, `lg`; `md`                                 | `tv()` (`checkboxVariants`)        | `size`     | `sm`, `md`, `lg`; `md`                             | yes                                                   |
| `Checkbox.Root` `checked`   | `boolean \| 'indeterminate'`; unchecked (uncontrolled) | Ark `RootProps`                    | `checked`  | `false`, `true`, `'indeterminate'`; `false`        | yes (`defaultChecked` draws the same, see _Findings_) |
| `Checkbox.Root` `disabled`  | `boolean`; `false`                                     | Ark `RootProps`                    | `disabled` | `boolean`; `false`                                 | yes                                                   |
| `Checkbox.Root` `invalid`   | `boolean`; `false`                                     | Ark `RootProps`                    | `invalid`  | `boolean`; `false`                                 | yes                                                   |
| `Checkbox.Root` `readOnly`  | `boolean`; `false`                                     | Ark `RootProps`                    | `readOnly` | `boolean`; `false`                                 | yes                                                   |
| `Checkbox.Label` `children` | `ReactNode`; stories use "Accept the terms"            | `CheckboxLabelProps`               | `label`    | `string`; "Accept the terms" (`''` hides it)       | yes, as text (text part as a `string` prop)           |
| none                        |                                                        | `data-hover`, `data-focus-visible` | `state`    | `rest`, `hover`, `active`, `focus-visible`; `rest` | design only                                           |
| none                        |                                                        |                                    | `mode`     | `light`, `dark`; `light`                           | design only                                           |

Left out (behavior, or no change to what is drawn):

- `required`: Ark sets `data-required`, but no class in `checkboxVariants` reads it, so nothing changes on screen.
- `name`, `value`, `form`, `id`, `ids`, `onCheckedChange` and Ark's other Root props.
- `defaultChecked`: draws the same as `checked` (see _Findings_).
- `asChild` and `className` on every part, and the parts' native props.
- `Checkbox.Control` children: a custom indicator. The default (check mark, or a dash when indeterminate) is what the component draws.
- `Checkbox.Indicator` `indeterminate`: internal to the default Control.
- `Checkbox.Group` props (`value`, `defaultValue`, `onValueChange`, `name`, `disabled`, `invalid`, `readOnly`): see _Part components_.

## Part components

None. `Checkbox.Control`, `Checkbox.Indicator` and `Checkbox.Label` appear once per checkbox, so the root component `Checkbox` (`CaI`) draws them itself, and the label text is the `label` prop.

`Checkbox.Group` was weighed as a part component and left out. In code it only lays out its children (`flex flex-col gap-3`) and passes the group state through context. The part callers repeat inside it is `Checkbox` itself, which already has a component. The `Group` cell is a plain layout frame named `Checkbox.Group` (column, `gap: var(--tq-space-3)`) inside a `fieldset` frame with the legend "Topics", holding three `Checkbox` instances. Its row gap is a parity row. See _Rule proposals_ 1.

## Binding audit

The audit covers `CaI`'s code (`get_jsx_component`, and the saved export `components/checkbox.tsx`):

- 36 `var()` references, every one a known Paper token. The color tokens are `--tq-color-border-default`, `--tq-color-border-strong`, `--tq-color-border-negative`, `--tq-color-border-focus`, `--tq-color-fg-default`, `--tq-color-fg-muted`, `--tq-color-fg-disabled`, `--tq-color-bg-surface`, `--tq-color-bg-subtle`, `--tq-color-bg-disabled`, `--tq-color-action-primary-bg`, `--tq-color-action-primary-bg-hover` and `--tq-color-action-primary-fg`. The others are `--tq-space-2`, `--tq-space-4`, `--tq-space-5`, `--tq-space-6`, `--tq-radius-control`, `--tq-font-family-body`, `--tq-font-size-sm`, `--tq-font-size-md` and `--tq-font-weight-regular`.
- No `--tq-brand-*` role, no name built from parts, no color literal.
- Each of the 13 light color tokens has its `-dark` twin, picked by `mode`.
- The only literals are:
  - `lineHeight` `16px`, `20px` and `24px` (`leading-4`, `leading-5`, `leading-6`, spec 0002 _Allowed literals_);
  - `borderWidth: 1`, `outlineWidth: 2` and `outlineOffset: 2` (`border`, `outline-2`, `outline-offset-2`);
  - `flexShrink: 0` (as the pilot);
  - the indicator's `width` and `height` of `100%` (`size-full`);
  - the icon geometry: `viewBox="0 0 24 24"` and the Remix `check-line` and `subtract-line` paths, copied from `icons/icons.tsx`.
- The link, read back with `get_jsx_component`, equals the planned link.

Artboard audit:

- `get_tree_summary` (depth 10) of both artboards shows no `[override]`.
- `find_nodes` finds no `-dark` value on `Checkbox`.
- All 166 color references on `Checkbox · Dark` are `-dark` tokens.
- Both artboards are 1440 × 1892 px, so the dark one at y 3000 does not overlap the light one.
- Chrome colors and spacing are tokens. Its literals follow the pilot's `Button` artboard: the 11/14 px mono captions and notes, and the 200 px caption column.

## Slots and overlays

- **Slots:** none. The label text is the `label` prop.
- **Overlays:** none.
- **States matrix** (section "States"): three columns (`checked` `false`, `true`, `'indeterminate'`), seven rows (rest, hover, focus visible, invalid, invalid · focus visible, disabled, read only). Each cell is one instance with props only.
- **Sizes:** `sm`, `md` and `lg`, checked, with a caption.
- **Examples:**
  - `InField`: Field is not in the registry yet, so the cell draws only the `Checkbox invalid` instance with a note. `Field.HelperText` and `Field.ErrorText` are not drawn. Follow up below.
  - `Group`: as in _Part components_.
- **Props:** 9 `DocPropsRow` rows and a note. The note says that `state` and `mode` are design only, and that `required`, `name`, `value` and the Group props are left out.
- **Copy:** from the stories and the drawn `Checkbox` artboard on `Components` (`TK-0`, read only): eyebrow "Components / 06", description, section notes and the Props rows.

## Findings

- **`active` draws as rest.** `checkboxVariants` has no `active` style. Ark sets `data-active` but no class reads it, so the `state` value `active` draws the rest look. That is the right result, since `state` keeps one value list across the interactive components.
- **`checked` and `defaultChecked`:** both end in the same `data-state`, so Paper has one `checked` prop. The `Checked` story uses `defaultChecked`.
- **Read only keeps the checked color.** Measured in code: read only unchecked uses `bg.subtle`. Read only checked or indeterminate keeps `action.primary.bg`, and on hover `action.primary.bg-hover`, because `data-readonly` only touches the unchecked background. The component follows the code.
- **The disabled state ignores hover and focus.** Ark sets no `data-hover` or focus while disabled, so the component draws `disabled` the same for every `state`. Invalid keeps `border.negative` on hover, and its focus outline is `border.negative`.
- **Drift on the drawn artboard:** `TK-0` on `Components` still draws the old stroke check (viewBox 16, strokes). The code and this component use the Remix filled icons (`check-line`, `subtract-line`) from spec 0011. That artboard is off limits for this run. Redrawing it, or retiring it now that `Library` has the component, is left to the maintainer.
- **Storybook URL args cannot set `checked`:** `CheckedState` is not a URL arg type, so `args=checked:!true` is ignored. The parity combinations open the `Checked` or `Indeterminate` story and set only the boolean flags through args.
- **`create_artboard` ignores `left` and `top`:** it put both artboards at (6080, 3000). The light one was moved to (6080, 0) with `update_styles` before any content was written. The dark one was already at the right place.
- **Export file names collide:** Paper `export` writes into `~/Downloads`, and parallel runs' exports collide there. Two baseline exports timed out, and one file vanished before it was copied. Each file is now moved by the exact path the tool returned, right after the call.
- **No code follow up.** The code renders what its stories describe. No bug was seen.
- **Follow up (Paper):** when Field gets a registry component, add a Field instance to the `InField` cell (helper and error text).

## Rule proposals

1. **Layout-only container parts:** a compound part that only lays out root instances and passes state through context (`Checkbox.Group`, and later `RadioGroup` if its items are the root) gets no part component. Its cell is a layout frame named after the part, with its gap bound to the token, holding root instances. Its gap is a parity row.
2. **Cells that need an unregistered component:** a story that composes a component not yet in the registry (`InField` with Field) is drawn with the registered component only, plus a note in the cell. The run's _Findings_ get a follow up to add the instance once the other component exists.
3. **Move exports right away:** spec 0013 _Baseline_ could say that each `export` file is moved by the returned path in the same step, since parallel runs share `~/Downloads`.

## Ledger summary

Writes, in order, all succeeded:

1. `write_jsx_component` created `CaI` `Checkbox`. Then `set_component_link` linked it: `exportName` `Checkbox`, `filePath` `packages/react/src/components/checkbox/checkbox.tsx`, `importSource` `@renonreis/triquetra`, `repoUrl` `git@github.com:renonreis/triquetra-design-system.git`, `commit` `5f848de5`, `version` `0.9.0`.
2. `create_artboard` `Checkbox` (`a767`). `update_styles` moved it to (6080, 0) and set height `fit-content`.
3. 8 `write_jsx` calls on `a767`:
   - `a77U` DocHeader;
   - `a787` States, written in four calls (the rest row and column heads first, then the hover and focus rows, the invalid rows, and the disabled and read only rows);
   - `a7F1` Sizes;
   - `a7FM` Examples (InField and Group);
   - `a7H0` Props.

   The artboard ends at 1892 px.

4. `create_artboard` `Checkbox · Dark` (`a7HL`). `update_styles` set it at (6080, 3000) with height `fit-content`.
5. 6 `write_jsx` calls on `a7HL`:
   - `a7IA` DocHeader;
   - `a7KK` States, in three calls;
   - `a7S4` Sizes and `a7S5` Examples, in one call;
   - `a7TC` Props.

   The artboard ends at 1892 px.

6. `finish_working_on_nodes` with `a767` and `a7HL` only.

Totals: 1 `write_jsx_component`, 1 `set_component_link`, 2 `create_artboard`, 2 `update_styles` (artboards only), 14 `write_jsx`. No errors, no deletes, no overrides.

Scope audit at the close:

- **`Components` (`p-4-0`):** the 27 artboards were re-exported at 1x, and all 27 sha256 hashes equal the baseline.
- **Other pages:** the inventories of `Overview` (`7-0`), `Brand` (`a4CL`, `a4EV`, `a4EW`) and `Foundations` (`11-0`, `DZ-0`, `a4WC`) are unchanged.
- **Tokens:** `contentHash.tokens` is still `894f8e09`.
- **Doc components:** the `export_jsx_component` output of `Ca1`, `Ca2` and `Ca3` is byte for byte the saved `doc-header.tsx`, `doc-section.tsx` and `doc-props-row.tsx`. This run placed no other registry component, and wrote none.
- **This run's new things:** `CaI` has 56 instances, all inside `a767` and `a7HL`. Column 4 holds only these two artboards.
- **Other rollout runs, not drift:**
  - their artboards on `Library`: Input, Textarea, Switch, RadioGroup, Card, Alert, Tabs, Tooltip, Popover, Select, Dialog and Menu, all in their own columns;
  - their components and part components (`Ca6` to `CaH`, `CaJ` to `CaR`).

  This run did not touch any of them.
