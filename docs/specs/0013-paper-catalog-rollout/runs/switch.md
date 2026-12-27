# Run: Switch

Spec 0013 rollout run, column 5 (x 7600) on `Library` (`Pa9`), 2026-12-19.

## Pin and sources

- **Pin:** `main` at `5f848de5`, the `git rev-parse --short=8` of the worktree at the start. `origin/main` had not moved at the recheck before the first write.
- **Gate:** `tokens:paper:diff` on a fresh `get_tokens` export exited 0 ("No drift", 220 tokens, `contentHash.tokens` `894f8e09`).
- **Measurement:** the published Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)). The newest successful `CI` run on `main` is at `6fa64bd0`, and its diff to the pin is empty for `packages/react/src/components/switch/` and `packages/react/tokens/`.
- **Link `version`:** `0.9.0`, because `git diff 6fa64bd0 5f848de5 -- packages/react/src/components/switch/` is empty.

## API table

Read at `5f848de5`: `switch.tsx`, `switch.variants.ts`, the stories, and Ark's `Switch.RootProps`. Paper side: `get_jsx_component` of `CaA`. `switchVariants` has one variant, `size`.

| Code prop                 | Code values and default                                 | Source             | Paper prop | Paper values and default                           | Equal                                    |
| ------------------------- | ------------------------------------------------------- | ------------------ | ---------- | -------------------------------------------------- | ---------------------------------------- |
| `Switch.Root` `size`      | `sm`, `md`, `lg`; `md`                                  | `tv()` variant     | `size`     | `sm`, `md`, `lg`; `md`                             | yes                                      |
| `Switch.Root` `checked`   | `boolean`; unset (uncontrolled, `defaultChecked` false) | Ark `RootProps`    | `checked`  | `boolean`; `false`                                 | yes (spec 0012 exception, as `selected`) |
| `Switch.Root` `disabled`  | `boolean`; `false`                                      | Ark `RootProps`    | `disabled` | `boolean`; `false`                                 | yes                                      |
| `Switch.Root` `invalid`   | `boolean`; `false` (also from `Field.Root`)             | Ark `RootProps`    | `invalid`  | `boolean`; `false`                                 | yes                                      |
| `Switch.Root` `readOnly`  | `boolean`; `false` (also from `Field.Root`)             | Ark `RootProps`    | `readOnly` | `boolean`; `false`                                 | yes                                      |
| `Switch.Label` `children` | text; stories use "Email notifications"                 | `SwitchLabelProps` | `label`    | `string`; "Email notifications"                    | yes, as text (styled `span`, spec 0012)  |
| none                      |                                                         |                    | `state`    | `rest`, `hover`, `active`, `focus-visible`; `rest` | design only                              |
| none                      |                                                         |                    | `mode`     | `light`, `dark`; `light`                           | design only                              |

`state` follows the code: a disabled switch ignores it, `readOnly` ignores `hover` (no `data-hover` style while read only), and `active` draws `rest` because Switch has no active style.

Left out (no visual change, or behavior; the artboard's Props table lists `defaultChecked` and `required`):

- `defaultChecked`: Paper's `checked` stands for both, as its JSDoc says.
- `required`: no visual change in Switch itself; the `Field` label draws the marker.
- `name`, `value`, `onCheckedChange`, `id`, `ids` and Ark's other Root props.
- `Control` and `Thumb` `children` (the default thumb is drawn) and every part's `className`.

## Part components

None. `Root`, `Control`, `Thumb` and `Label` each appear once per switch, and callers don't repeat any of them. The root component `Switch` (`CaA`) draws all four.

## Binding audit

The audit covers `CaA`'s code (`get_jsx_component`, and the saved export `components/switch.tsx`):

- 42 `var()` references, every one a known Paper token: the track, thumb, label and outline colors (`border-strong`, `fg-muted`, `action-primary-bg`, `action-primary-bg-hover`, `action-primary-fg`, `bg-surface`, `bg-disabled`, `fg-disabled`, `fg-default`, `border-focus`, `border-negative`) with their `-dark` twins; `--tq-space-1` (padding), `--tq-space-2` (gap) and `--tq-space-3` to `--tq-space-12` (control and thumb sizes); `--tq-radius-full`, `--tq-font-family-body`, `--tq-font-size-sm`, `--tq-font-size-md` and `--tq-font-weight-regular`.
- No `--tq-brand-*` role, no name built from parts, no hex or `rgb()` color.
- Every color token has its `-dark` twin, picked by `mode`.
- The only literals:
  - the `shadow.sm` value per mode, as `oklch()` (spec 0002 _Allowed literals_: Paper has no shadow tokens);
  - line heights `20px`, `24px` and `32px` (`leading-5`, `leading-6`, `leading-8`);
  - `outlineWidth` 1 and 2, and `outlineOffset` 2 (Tailwind `outline`, `outline-2` and `outline-offset-2`);
  - `flexShrink: 0`, as the pilot.

Artboard audit:

- `get_tree_summary` (depth 8) of both artboards shows no `[override]`.
- Every cell is a `Switch` instance set only through props. Chrome comes from `DocHeader`, `DocSection` and `DocPropsRow` instances, and the captions copy the pilot's `Button` artboard.

## Slots and overlays

No slots, and Switch is not an overlay. The label is a `string` prop, drawn in a styled `span`.

Cells, from the stories and the drawn `Switch` artboard on `Components` (`190-0`, read only):

- **States:** `Default`, `Checked`, `Hover`, `CheckedHover`, `FocusVisible`, `Invalid`, `InvalidFocusVisible`, `Disabled`, `DisabledChecked` and `ReadOnly`. The drawn artboard also has four cells with no story of their own: checked with Tab focus, checked and invalid, checked and invalid with Tab focus, and off and read only. The `Library` draws them too, and the parity measures them on code by keyboard or URL args (see [the parity table](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/switch.md)).
- **Sizes:** sm, md and lg, off and on.
- **Examples:** `InField`, the switch with `invalid` and `required` as `Field.Root` passes them.
- **Copy:** eyebrow "Components / 07", description, section notes, Props rows and captions.

## Findings

- **No code follow up.** The code renders what the drawn artboard shows. No bug was seen.
- **Dark checked + focus:** in dark mode the checked track (`action.primary.bg`) and the focus ring (`border.focus`) both resolve to primary 400. Only the 2 px offset gap separates the ring from the track. This is a design note for the maintainer, not a bug.
- **Shadow hex quantization:** Paper stores the `oklch()` shadow literal as 8-bit hex with alpha (`#1A1D210F`), which reads back as hue 255.6° against 260° in code (chroma 0.009, so the hue barely shows). The parity compares that shadow on L, C and alpha.
- **Storybook URL args:** `args=` in the iframe URL only applies to args the meta declares. `defaultChecked` is not one, so the synthesized checked cells were measured with keyboard actions instead (`Space` on the focused switch). `readOnly` is in the meta, so `defaultChecked:!false;readOnly:!true` on `Checked` worked for the off and read only cell.
- **`create_artboard` ignores `left`/`top`:** it put the artboards at (3040, 3000) and (6080, 3000). Each one was moved to column 5 with `update_styles` right away, before any content was written.
- **Export timeout:** the baseline and close export of `a5N1` (`Menu · Dark`, read only) timed out once each, and the retry succeeded.
- **InField helper and error text:** `Field.HelperText` and `Field.ErrorText` are not drawn. Their caption says they come with the wave 2 `Field` run.

## Rule proposals

1. **`state` for components without an active style:** spec 0012 lists `rest | hover | active | focus-visible` for every interactive component. Switch has no active style, so `active` draws `rest`. Proposal: let a run leave a `state` value out when the code has no style for it, and say so in the JSDoc.
2. **Synthesized cells:** when the drawn `Components` artboard has cells with no story, the run measures them on code with keyboard actions or URL args and records the method in the parity file. Proposal: say this in spec 0013 _Parity_, with the note that URL args work only for args in the meta.
3. **Place artboards after creating them:** same as the Tooltip run's proposal 2.

## Ledger summary

Writes, in order, all succeeded:

1. `write_jsx_component` created `CaA` `Switch`, then `set_component_link` linked it: `exportName` `Switch`, `filePath` `packages/react/src/components/switch/switch.tsx`, `importSource` `@renonreis/triquetra`, `repoUrl` `git@github.com:renonreis/triquetra-design-system.git`, `commit` `5f848de5`, `version` `0.9.0`. The link was read back in the export header.
2. `create_artboard` `Switch` (`a6I9`), moved to (7600, 0), then height `fit-content` (1440 × 1719).
3. `write_jsx`:
   - `a6K6` DocHeader;
   - `a6RI` States (matrix `a6RJ`; instances `a6RS`, `a6RV`, `a6S1`, `a6S4`, `a6SA`, `a6SD`, `a6SJ`, `a6SM`, `a6SS`, `a6SV`, `a6T1`, `a6T4`, `a6TA`, `a6TD`);
   - `a6VE` Sizes (instances `a6VI`, `a6VJ`, `a6VM`, `a6VN`, `a6VQ`, `a6VR`);
   - `a6W1` Examples (instance `a6W4`);
   - `a6WS` Props.
4. `create_artboard` `Switch · Dark` (`a6XH`), moved to (7600, 3000), then height `fit-content`.
5. `write_jsx`, with `mode="dark"`:
   - `a6YR` DocHeader;
   - `a729` States (instances `a72J`, `a72M`, `a72S`, `a72V`, `a731`, `a734`, `a73A`, `a73D`, `a73J`, `a73M`, `a73S`, `a73V`, `a741`, `a744`);
   - `a74T` Sizes (instances `a74X`, `a74Y`, `a751`, `a752`, `a755`, `a756`);
   - `a75Q` Examples (instance `a75T`);
   - `a76O` Props.
6. `finish_working_on_nodes` with `a6I9` and `a6XH` only.

Totals: `write_jsx_component` 1, `set_component_link` 1, `create_artboard` 2, `update_styles` 3 (own artboards only), `write_jsx` 10, `finish_working_on_nodes` 1. No write error.

Scope audit at the close:

- **`Components` (`p-4-0`):** the 27 artboards were re-exported at 1x, and all 27 sha256 hashes equal the baseline.
- **Other pages:** the inventories of `Overview`, `Brand` and `Foundations` are unchanged.
- **Tokens:** `contentHash.tokens` is still `894f8e09`.
- **Components:** the code of `Ca1` to `Ca3` (`get_jsx_component`) is identical at the baseline and at the close. The exports of `Ca4` and `Ca5` equal the saved `badge.tsx` and `button.tsx` (links `6fa64bd0`, `0.9.0`).
- **This run's new things:** `CaA` has 42 instances, all inside `a6I9` and `a6XH`. Column 5 holds only these two artboards.
- **Other rollout runs, not drift:**
  - their artboards on `Library`: Textarea, Input, Card, Tooltip, Tabs, Alert, Dialog, Popover, RadioGroup, Checkbox, Menu and Select, light and dark, each in its own column;
  - their components;
  - the `Badge` and `Badge · Dark` artboards growing from 4 to 6 children.

  This run did not touch any of them.
