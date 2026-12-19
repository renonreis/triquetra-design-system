# Run: RadioGroup

Spec 0013 rollout run, column 6 (x 9120) on `Library` (`Pa9`), 2026-12-19.

## Pin and sources

- **Pin:** `main` at `5f848de5`, the `git rev-parse --short=8` of the worktree at the start.
- **Gate:** `tokens:paper:diff` on a fresh `get_tokens` export exited 0 (220 tokens, `contentHash.tokens` `894f8e09`).
- **Measurement:** the published Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)). The newest successful `CI` run on `main` has `5f848de5` itself as its head, so the diff to the pin is empty for `packages/react/src/components/radio-group/` and `packages/react/tokens/`.
- **Link `version`:** `0.9.0`, because `git diff 6fa64bd0 5f848de5 -- packages/react/src/components/radio-group/` is empty.

## API table

Read at `5f848de5`: `radio-group.tsx`, `radio-group.variants.ts`, the stories, and Ark's `RadioGroup` props. Paper side: `get_jsx_component` of `CaH` (`RadioGroup`) and `CaG` (`RadioGroupItem`). `radioGroupVariants` has one variant, `size`; `orientation` comes from Ark and is styled with `data-[orientation=horizontal]`.

| Code prop                                      | Code values and default                        | Source                    | Paper prop                  | Paper values and default                               | Equal                                               |
| ---------------------------------------------- | ---------------------------------------------- | ------------------------- | --------------------------- | ------------------------------------------------------ | --------------------------------------------------- |
| `RadioGroup.Root` `size`                       | `sm`, `md`, `lg` (`tv()` order); `md`          | `RadioGroupVariants`      | `RadioGroup` `size`         | `sm`, `md`, `lg`; `md`                                 | yes                                                 |
| `RadioGroup.Root` `orientation`                | `vertical`, `horizontal`; `vertical`           | Ark `RootProps`           | `orientation`               | `vertical`, `horizontal`; `vertical`                   | yes                                                 |
| `RadioGroup.Root` `value` (and `defaultValue`) | `string`; none (nothing checked)               | Ark `RootProps`           | `value`                     | `string`; `''` (nothing checked)                       | yes (`defaultValue` draws the same, folded in)      |
| `RadioGroup.Root` `disabled`                   | `boolean`; `false`                             | Ark `RootProps`           | `disabled`                  | `boolean`; `false`                                     | yes                                                 |
| `RadioGroup.Root` `invalid`                    | `boolean`; `false`                             | Ark `RootProps`           | `invalid`                   | `boolean`; `false`                                     | yes                                                 |
| `RadioGroup.Root` `readOnly`                   | `boolean`; `false`                             | Ark `RootProps`           | `readOnly`                  | `boolean`; `false`                                     | yes                                                 |
| `RadioGroup.Label` children                    | `ReactNode`; stories: "Contact method"         | `RadioGroupLabelProps`    | `label`                     | `string`; "Contact method"                             | yes, as text (a part used once, as a `string` prop) |
| `RadioGroup.Item` (repeated) children          | the items; stories: Email, Phone, Text message | `RadioGroupItemProps`     | `children`                  | slot `JSX.Element[]`; three `RadioGroupItem` instances | yes (slot of part instances)                        |
| `RadioGroup.Item` `disabled`                   | `boolean`; `false`                             | Ark `ItemProps`           | `RadioGroupItem` `disabled` | `boolean`; `false`                                     | yes                                                 |
| `RadioGroup.Item` `invalid`                    | `boolean`; `false`                             | Ark `ItemProps`           | `RadioGroupItem` `invalid`  | `boolean`; `false`                                     | yes                                                 |
| `RadioGroup.ItemText` children                 | `ReactNode`; stories: "Email"                  | `RadioGroupItemTextProps` | `RadioGroupItem` `text`     | `string`; "Email"                                      | yes, as text                                        |
| none (`value === Item value`)                  |                                                | Ark context               | `RadioGroupItem` `checked`  | `boolean`; `false`                                     | design only (spec 0013 exception)                   |
| none (`size` from Root)                        |                                                | `StylesContext`           | `RadioGroupItem` `size`     | `sm`, `md`, `lg`; `md`                                 | design only (see _Findings_)                        |
| none (`readOnly` from Root)                    |                                                | Ark context               | `RadioGroupItem` `readOnly` | `boolean`; `false`                                     | design only (see _Findings_)                        |
| none                                           |                                                |                           | `RadioGroupItem` `state`    | `rest`, `hover`, `active`, `focus-visible`; `rest`     | design only                                         |
| none                                           |                                                |                           | `mode` (both)               | `light`, `dark`; `light`                               | design only                                         |

`RadioGroup` has no `state`: pointer and focus belong to an item. Cells that show hover or focus pass `RadioGroupItem` children with `state`. The control has no pressed style in code, so `active` draws as `rest`. On `RadioGroup`, `children` is declared after `mode`, so its default items can read `value`, `disabled`, `invalid`, `size`, `readOnly` and `mode` (as Tooltip's `trigger`).

Left out (behavior, listed in the artboard's Props table where it lists them):

- `name`, `form`, `required`, `onValueChange`, `id`, `ids` and Ark's other Root callbacks.
- `RadioGroup.Item` `value`: it only decides `checked`, which the item draws through `checked`.
- `ItemControl` children (the default dot span) and `ItemHiddenInput`.
- `className` on every part, and the native props.

## Part components

- `RadioGroupItem` (`CaG`), part of `RadioGroup`, unlinked: `RadioGroup.Item` with its `ItemControl` (control and dot) and `ItemText`. Props: `disabled`, `invalid`, `text`, `checked`, `size`, `readOnly`, `state`, `mode`. Export saved in `components/radio-group-item.tsx`.
- `RadioGroup.Label` is used once per group, so it is drawn by `RadioGroup` itself (the `label` prop), not as a part component.

## Binding audit

The audit covers the code of `CaG` and `CaH` (`get_jsx_component`, and the saved exports `components/radio-group-item.tsx` and `components/radio-group.tsx`, which inlines `RadioGroupItem`):

- Every `var()` is a known Paper token: 36 distinct in `CaG`, 38 in `CaH` (the label adds `--tq-font-weight-medium` and `--tq-font-line-height-normal`). Colors: `action-primary-bg`, `action-primary-bg-hover`, `action-primary-fg`, `bg-surface`, `bg-subtle`, `bg-disabled`, `border-strong`, `border-default`, `border-focus`, `border-negative`, `fg-default`, `fg-muted`, `fg-disabled`. Others: `space-2` to `space-6`, `radius-full`, `font-family-body`, `font-size-sm`, `font-size-md`, `font-weight-regular`.
- No `--tq-brand-*` role, no name built from parts, no color literal.
- Every color token has its `-dark` twin, picked by `mode`, and no `-dark` token is used without its light twin.
- The only literals are `borderWidth: 1` (`border`), `outlineWidth: 2` and `outlineOffset: 2` (`focus-visible:outline-2 outline-offset-2`), `flexShrink: 0` (as the pilot), the line heights `'16px'`, `'20px'` and `'24px'` (`leading-4`, `leading-5`, `leading-6`, spec 0002 _Allowed literals_), and `width: '100%'` (the label's `basis-full` in horizontal).
- The control cascade follows the compiled CSS order (`packages/react/dist/styles.css` at the pin), not the order of the classes in `radio-group.variants.ts`:
  - border: checked and invalid → `border-negative`; checked and hover → `action-primary-bg-hover`; checked and disabled → `border-default`; checked → `action-primary-bg`; invalid → `border-negative`; hover → `fg-muted`; disabled → `border-default`; otherwise `border-strong`.
  - background: checked and hover → `action-primary-bg-hover`; checked and disabled → `bg-disabled`; checked → `action-primary-bg`; readOnly → `bg-subtle`; disabled → `bg-disabled`; otherwise `bg-surface`.
  - outline at `focus-visible`: `border-negative` when invalid, else `border-focus`. A disabled item ignores `state` (Ark sets no `data-hover` or `data-focus-visible` on it).

Artboard audit:

- `get_tree_summary` (depth 10) of every section of both artboards shows no `[override]`.
- `RadioGroup · Dark` passes `mode="dark"` to every instance; its captions and chrome use `-dark` tokens.

## Slots and overlays

- **No overlay.** RadioGroup is in flow.
- **`children` slot:** the default holds three `RadioGroupItem` instances (Email, Phone, Text message, values `email`, `phone`, `sms`) whose props follow the root's. So most cells set only root props (`value="email"`, `invalid`, `disabled`, `readOnly`, `size`, `orientation`).
- **Explicit children:** `Hover`, `CheckedHover`, `FocusVisible`, `CheckedFocusVisible`, `InvalidFocusVisible` and `DisabledItem` pass their own `RadioGroupItem` instances, with `state` or `disabled` on the item the story targets.
- **Cells:**
  - States (size md, one group per story): Default, Checked, Hover, CheckedHover, FocusVisible, CheckedFocusVisible, Invalid, InvalidFocusVisible, Disabled, DisabledItem, ReadOnly.
  - Sizes, orientation and form: Sizes (sm, md, lg), Horizontal, InForm.
  - Props: 12 `DocPropsRow` instances and the keyboard note.
- **`InForm` error text:** the story renders "Choose how we should contact you." as its own `<p>`, not a RadioGroup part. It is a plain doc text layer under the instance (`status-negative-fg`, `font-size-xs`, medium, 150%), and is measured in the parity.
- **Copy:** from the stories and the drawn `Radio Group` artboard on `Components` (read only): eyebrow "Components / 11", description, section notes, Props rows and note.

## Findings

- **Context props on a part component:** `RadioGroup.Item` reads `size` from the Root (the `StylesContext` in `radio-group.tsx`) and `readOnly` from Ark's context. Spec 0013 allows one design only prop on a part (`checked` / `selected`). Without `size` and `readOnly`, `RadioGroupItem` could not draw `Sizes` or `ReadOnly`, and the root's `size` and `readOnly` could not reach the default items. So `CaG` has two more design only props, each with a JSDoc that says where code takes it from. This needs the maintainer's OK (see _Rule proposals_).
- **The class order is not the cascade order:** Tailwind sorts the compiled rules by variant, so `data-[state=checked]:data-[hover]:` beats `data-[invalid]:`, and `data-[readonly]` loses to `data-[state=checked]`. The component's conditions were written from `dist/styles.css`, and the parity confirms them in every state, in both modes.
- **`create_artboard` ignores `left`/`top`:** it put both artboards at (6080, 3000), the Checkbox run's column. Each one was moved to column 6 with `update_styles` (`left`, `top`) right away, before any content was written. While the artboard was there it was empty and held no other run's node.
- **Export file names collide:** Paper `export` writes into `~/Downloads`, where parallel runs' exports collide (`Badge (4).png`…). Each file was moved by the exact path the tool returned and hashed there.
- **Export timeouts:** two baseline exports timed out (`2EE-0`, `a66K`, read only); the retries succeeded.
- **`gap` collapses:** `get_computed_styles` reports a single `gap` when the row and column gaps are equal. The parity compares it as both.
- **One tool call error:** a `set_text_content` call with the wrong argument shape failed and wrote nothing. The retry set the caption of the light `Hover` cell (a plain text layer of this run, not an instance).
- **No code follow up.** The code renders what the stories show. No bug was seen.

## Rule proposals

The maintainer approved all three on 2026-12-19. They are folded into spec 0013 (_Compound parts_, _Placement_ and the key invariants).

1. **Context props on part components:** extend spec 0013's part exception from `checked` / `selected` to "the root props a part reads through context" (here `size` and `readOnly`), as design only props after the code props and before `state`, each with a JSDoc that names the context. The root's default slot passes them down.
2. **Place artboards after creating them** (as the Tooltip run proposed): a run creates an artboard, then sets `left` and `top` with `update_styles` before its first `write_jsx`.
3. **Story markup in cells:** a story that adds markup around the component (here `InForm`'s error paragraph) may draw it as a plain doc text layer, named `… (story markup)`, measured in the parity like a part.

## Ledger summary

Writes, in order. All succeeded except the `set_text_content` noted in _Findings_, which wrote nothing:

1. `write_jsx_component` created `CaG` `RadioGroupItem`, then `CaH` `RadioGroup`.
2. `set_component_link` linked `CaH`: `exportName` `RadioGroup`, `filePath` `packages/react/src/components/radio-group/radio-group.tsx`, `importSource` `@renonreis/triquetra`, `repoUrl` `git@github.com:renonreis/triquetra-design-system.git`, `commit` `5f848de5`, `version` `0.9.0`. `CaG` stays unlinked.
3. `create_artboard` `RadioGroup` (`a6X4`), moved to (9120, 0).
4. `write_jsx`: `a6YQ` DocHeader, `a6YT` States (rows 1 to 4, 11 cells), `a768` Sizes, orientation and form (instances `a76C`, `a76D`, `a76E`, `a76H`, `a76L`, error text `a76M`) and `a777` Props (rows `a779` to `a77K`, note `a77M`); `set_text_content` on the Hover caption; height `fit-content` (2204 px).
5. `create_artboard` `RadioGroup · Dark` (`a786`), moved to (9120, 3000).
6. `write_jsx`: `a78Y` DocHeader, `a79B` States, `a7D5` Sizes, orientation and form (instances `a7D9`, `a7DA`, `a7DB`, `a7DE`, `a7DI`, error text `a7DJ`) and `a7EA` Props (rows `a7EC` to `a7EN`, note `a7EP`); height `fit-content` (2204 px).
7. `finish_working_on_nodes` with `a6X4` and `a786` only.

Scope audit at the close:

- **`Components` (`p-4-0`):** the 27 artboards were re-exported at 1x, and all 27 sha256 hashes equal the baseline.
- **Other pages:** the inventories of `Overview`, `Brand` and `Foundations` are unchanged.
- **Tokens:** `contentHash.tokens` is still `894f8e09`.
- **Components:** the code of `Ca1` to `Ca3` (`get_jsx_component`) equals the baseline. `Ca4` and `Ca5` were not saved at the baseline. At the close, their exports match the 0.9.0 sync files `components/badge.tsx` and `components/button.tsx` (header, line count and key lines), and their links still point at `6fa64bd0` / `0.9.0`.
- **This run's new things:** `CaG` and `CaH`, used only inside `a6X4` and `a786`. Column 6 holds only these two artboards.
- **Other rollout runs, not drift:**
  - their artboards on `Library`: Input, Textarea, Checkbox, Switch, Card, Alert, Tabs, Tooltip, Popover, Select, Dialog and Menu, light and dark, all in their own columns;
  - their components (`Ca6` to `CaF`, `CaI` to `CaR`);
  - the `Badge` and `Badge · Dark` artboards growing from 4 to 6 children.

  This run did not touch any of them.
