# Run: Select

Spec 0013 rollout run, column 13 (x 19760) on `Library` (`Pa9`), 2026-12-19.

## Pin and sources

- **Pin:** `main` at `5f848de5`, the `git rev-parse --short=8` of the worktree at the start. `main` moved during the run (other runs' docs PRs, up to `ca8bc4e`), but only under `docs/`, so `packages/react/src/components/select/`, `packages/react/src/icons/` and `packages/react/tokens/` are unchanged from the pin.
- **Gate:** `tokens:paper:diff` on a fresh `get_tokens` export exited 0 (220 tokens, `contentHash.tokens` `894f8e09`). The token hash was `894f8e09` on every Paper call of the run.
- **Measurement:** the published Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)). The newest successful `CI` run on `main` had `5f848de5` itself as its head, so the diff to the pin is empty for the folder and the tokens.
- **Link `version`:** `0.9.0`, because `git diff 6fa64bd0 5f848de5 -- packages/react/src/components/select/` is empty.

## API table

Read at `5f848de5`: `select.tsx`, `select.variants.ts`, the stories, and Ark's `Select.RootProps`. Paper side: `get_jsx_component` of `CaR`. `size` is the only `tv()` variant (`sm | md | lg`, default `md`).

| Code prop                        | Code values and default                                                   | Source                    | Paper prop     | Paper values and default                                                                                 | Equal                                      |
| -------------------------------- | ------------------------------------------------------------------------- | ------------------------- | -------------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `Select.Root` `size`             | `'sm' \| 'md' \| 'lg'`; `'md'`                                            | `selectVariants`          | `size`         | same, same order; `'md'`                                                                                 | yes                                        |
| `Select.Root` `invalid`          | `boolean`; `false` (or the field's)                                       | Ark `RootProps`           | `invalid`      | `boolean`; `false`                                                                                       | yes                                        |
| `Select.Root` `disabled`         | `boolean`; `false` (or the field's)                                       | Ark `RootProps`           | `disabled`     | `boolean`; `false`                                                                                       | yes                                        |
| `Select.Root` `readOnly`         | `boolean`; `false` (or the field's)                                       | Ark `RootProps`           | `readOnly`     | `boolean`; `false`                                                                                       | yes                                        |
| `Select.Root` `open`             | `boolean`; `false` (uncontrolled when unset)                              | Ark `RootProps`           | `open`         | `boolean`; `false`                                                                                       | yes (spec 0013 _Overlays_)                 |
| `Select.ValueText` `placeholder` | `string`; stories: "Pick a framework"                                     | Ark `ValueTextProps`      | `placeholder`  | `string`; "Pick a framework"                                                                             | yes (text part as a `string` prop)         |
| `Select.Label` children          | `ReactNode`; stories: "Framework"                                         | `SelectLabelProps`        | `label`        | `string`; "Framework" (empty leaves the label out)                                                       | yes, as text                               |
| `Select.ValueText` content       | the selected labels, comma separated (Ark, from `value` and `collection`) | Ark                       | `valueText`    | `string`; `''` shows the placeholder                                                                     | yes, as text (the drawn result of `value`) |
| `Select.Content` children        | `Select.Item` / `Select.ItemGroup` elements                               | `SelectContentProps`      | `children`     | slot `JSX.Element[]`; five `SelectItem` (React, Vue, Svelte, Solid, Angular disabled) with `mode={mode}` | yes (named slot)                           |
| `Select.ClearTrigger`            | optional part inside `Control`                                            | `SelectClearTriggerProps` | `clearTrigger` | slot `JSX.Element`; none                                                                                 | yes (named slot, see _Rule proposals_)     |
| none                             |                                                                           |                           | `state`        | `rest`, `hover`, `active`, `focus-visible`; `rest`                                                       | design only                                |
| none                             |                                                                           |                           | `mode`         | `light`, `dark`; `light`                                                                                 | design only                                |

`children` and `clearTrigger` come after `mode` so their defaults can read it (Paper lists only value props in the panel).

Left out (behavior or no drawn effect, listed in the artboard's Props table where the drawn artboard lists them):

- `collection` (required): its labels reach Paper as `valueText` and as the item instances.
- `value`, `defaultValue`, `onValueChange`: drawn through `valueText` and each item's `selected`.
- `multiple`: no visual effect of its own. The value text joins the labels, and several items are `selected`.
- `required`: no visual effect on Select (the asterisk belongs to `Field.Label`, see the Field run).
- `positioning` (default `{ sameWidth: true, fitViewport: true }`, merged under the caller's), `defaultOpen`, `lazyMount` (`true`), `unmountOnExit` (`true`), `closeOnSelect`, `loopFocus`, `name`, `form`, `id`, `ids`, `translations` and Ark's other Root callbacks.
- Each part's `className` and native props, and `asChild`.
- The positioner's `z-50`, and the hidden native `<select>`.

## Part components

Unlinked, named `<Namespace><Part>` (spec 0013 _Component rules_):

| Component            | Paper ID | Mirrors                                                         | Props                                                                                                                       |
| -------------------- | -------- | --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| SelectItem           | `CaJ`    | `Select.Item` with `Select.ItemText` and `Select.ItemIndicator` | `disabled` (`false`), `children` (`string`, "React"), `selected` (design only, `false`), `state` (`rest`), `mode` (`light`) |
| SelectItemGroupLabel | `CaK`    | `Select.ItemGroupLabel`                                         | `children` (`string`, "Brands"), `mode` (`light`)                                                                           |
| SelectClearTrigger   | `CaM`    | `Select.ClearTrigger`                                           | `state` (`rest`), `mode` (`light`)                                                                                          |

- `SelectItem` `selected` is the design only exception that spec 0013 allows (like Menu's `checked`): in code the root's `value` checks the item through Ark context (`data-state=checked`: medium weight and the check indicator). Its `state` `hover` draws the highlighted item (`data-highlighted`, `bg.subtle`); `disabled` ignores `state`.
- `SelectClearTrigger` is not repeated, but it has its own states (hover: `bg.subtle` and `fg.default`; focus-visible ring) and callers add it or not, so it is a part component in a slot rather than a boolean on `Select` (see _Rule proposals_).

## Binding audit

The audit covers the code of `CaR`, `CaJ`, `CaK` and `CaM` (the saved exports `components/select.tsx`, `select-item.tsx`, `select-item-group-label.tsx`, `select-clear-trigger.tsx`):

- Every `var()` is a known Paper token: 28 names in all (colors `bg.surface`, `bg.subtle`, `bg.disabled`, `border.default`, `border.strong`, `border.focus`, `border.negative`, `fg.default`, `fg.muted`, `fg.disabled`; `space.1`, `2`, `3`, `4`, `6`, `8`, `10`, `12`, `16`; `radius.control`, `radius.surface`; `font.family.body`, `font.size.xs/sm/md`, `font.weight.regular/medium`, `font.line-height.normal`).
- No `--tq-brand-*` role, no name built from parts, no color literal outside `shadow.md`.
- Every color token has its `-dark` twin, picked by `mode` (checked by script on all four).
- The only literals are spec 0002 _Allowed literals_: border width 1, outline width 2 and offset 0, the 16 px chevron and check and the 14 px close icon (`size-4`, and the close icon's 14 px from `icons.tsx`), and the two `shadow.md` layers per mode (`oklch(0.23 0.009 260 / 0.08)` and `/ 0.06` light, `oklch(0 0 0 / 0.4)` and `/ 0.3` dark), plus `0` for `top`, `bottom`, `minWidth` and `flexBasis`.

Artboard audit:

- `get_tree_summary` (depth 10) of both artboards shows no `[override]`; each holds 69 instances.
- Every instance on `Select · Dark` has `mode="dark"`, including the two clear triggers in hidden slots. Per section `find_nodes` found no light color token in its chrome, and the screenshot confirmed it.
- Chrome copies the pilot's artboards: the 56 px gap, the mono captions and the DocHeader, DocSection and DocPropsRow instances.

## Slots and overlays

- **Trigger:** Select draws its own trigger, as the brief asks, because the trigger is a Select part: label, value text and indicator. The indicator sits in an absolute area at the size's `end` inset, as in code, and rotates 180° with `open` (code: `rotate: 180deg` from `data-[state=open]:rotate-180`).
- **Open state:** `open` (default `false`) draws `Content` in flow 8 px below the trigger (Ark's gutter) at the trigger's width (`sameWidth`). Positioner and Portal are not drawn.
- **Content:** the `children` slot holds `SelectItem` and `SelectItemGroupLabel` instances. `Select.ItemGroup` (a flex column with gap 4) is not drawn: inside `Content` (also gap 4) a flat list of labels and items lands at the same positions, which the parity rows confirm (`y in content`).
- **Clear trigger:** the `clearTrigger` slot takes a `SelectClearTrigger` instance. `Select` shows it only with a value and neither `disabled` nor `readOnly`, which is what the code renders (`ClearTrigger` returns `null` then, and the `pe-16`/`pe-12` padding only applies with a value).
- **Cells** (28 per mode):
  - States matrix: rest, hover, focus-visible, invalid, invalid + focus-visible, disabled and read only, each with placeholder and value; multiple; clearable with multiple values; clearable before and after its play function.
  - Sizes: sm, md, lg.
  - Examples: Open; Open with Svelte highlighted; MultipleOpen; Grouped; Default after its play function; WithField; WithFieldInvalid.
- **Copy:** from the stories and the drawn `Select` artboard on `Components` (read only): eyebrow "Components / 08", description, section notes and Props rows. The drawn artboard's `clearable` row became a `Select.ClearTrigger` row, because `clearable` is a story arg, not a code prop.

## Findings

- **Parity:** 2172 rows (1086 light, 1086 dark) over 28 cells, all `ok`; the negative control reported one DIFF per mode ([parity](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/select.md)).
- **Precedence read from code, drawn as is:**
  - Hover's border (`enabled:hover:border-fg-muted`) also wins over `data-invalid` and `data-readonly` (two extra probes). An invalid Select under the pointer loses its red border.
  - The placeholder color (`data-placeholder-shown:text-fg-muted`) wins over `disabled:text-fg-disabled`, so a disabled empty Select keeps `fg.muted` placeholder text, while its label and chevron turn `fg.disabled`.

  Both are **code follow ups for the maintainer** (no change made here): if they are not intended, a `patch` PR would order the variants (for example `data-invalid:hover:border-border-negative` and `disabled:data-placeholder-shown:text-fg-disabled`). Paper would follow in a component sync.

- **Item size:** code derives the item's `min-h` and text size from the root's `size` (lg: `min-h-10 text-md`) through context. `SelectItem` draws the sm and md look only, the only one a story renders open. See _Rule proposals_.
- **`create_artboard` ignores `left`/`top`** (as the Tooltip run found): the light artboard landed at (10640, 3000), an empty spot. It was moved to (19760, 0) with `update_styles` right away, before any content.
- **Dark placement:** the light artboard is 3285 px tall (more than 2920), so `Select · Dark` sits at (19760, 4000), the first multiple of 1000 that leaves at least 80 px, as spec 0013 _Placement_ says.
- **Exports collide in `~/Downloads`:** one baseline export file disappeared before it was moved (most likely renamed by a parallel run's export of the same name). It was exported again, and every later file was moved by the exact path the tool returned.
- **Stray node:** a `write_jsx` added an empty rectangle (`a7PR`) to the second Examples row by mistake. It was this run's own node and was deleted right away; the WithFieldInvalid cell went into a third row.
- **The export inlines `SelectItem`:** `export_jsx_component` of `CaR` inlines `SelectItem`, because the `children` default uses it. The file is saved as returned.
- **WithField cells:** they draw only the Select part. The Field parts (label from the field, helper and error text) belong to `Field`, a later run.

## Rule proposals

1. **Unrepeated part with its own states:** spec 0013 makes repeated parts part components. Allow the same for a part that appears once but has its own states and is optional in code (`Select.ClearTrigger`, later perhaps `Dialog.CloseTrigger`): a part component in a named slot, shown under the conditions the code renders it.
2. **Context derived size on parts:** let a part component take a design only `size` when code derives it from the root's context (Select's items, Menu's items), with the root passing it to the default slot content. Without it, the lg open list has no cell.
3. **Field cells:** after the Field run, redraw `WithField` and `WithFieldInvalid` with the Field parts around a `Select` instance.
4. **Place artboards after creating them:** confirms the Tooltip run's proposal 2.

## Ledger summary

Writes, in order, all succeeded:

1. `write_jsx_component` created `CaJ` `SelectItem`, `CaK` `SelectItemGroupLabel`, `CaM` `SelectClearTrigger` and `CaR` `Select`. Then `set_component_link` linked `CaR` only: `exportName` `Select`, `filePath` `packages/react/src/components/select/select.tsx`, `importSource` `@renonreis/triquetra`, `repoUrl` `git@github.com:renonreis/triquetra-design-system.git`, `commit` `5f848de5`, `version` `0.9.0`.
2. `create_artboard` `Select` (`a7ES`), moved to (19760, 0), height `fit-content`.
3. `write_jsx` into `a7ES`: `a7FL` DocHeader; `a7GJ` States (matrix `a7GK`, rows `a7HT` to `a7MY`); `a7N3` Sizes; `a7OQ` Examples (rows `a7OR`, `a7PS`, `a7R3`); `a7RP` Props (rows `a7RR` to `a7S3`, four of them changed with `update_props`). `delete_nodes` on the stray `a7PR` (this run's own).
4. `duplicate_nodes` of `a7ES` as `Select · Dark` (`a7U1`), `rename_nodes`, moved to (19760, 4000); `update_props` `mode="dark"` on every instance and `update_styles` on its chrome (`-dark` tokens).
5. `finish_working_on_nodes` with `a7ES` and `a7U1` only.

Scope audit at the close:

- **`Components` (`p-4-0`):** 27 artboards and 5588 nodes, as at the baseline. All 27 were re-exported at 1x and all 27 sha256 hashes equal the baseline.
- **Other pages:** the inventories of `Overview` (`7-0`), `Brand` (`a4CL`, `a4EV`, `a4EW`) and `Foundations` (`11-0`, `DZ-0`, `a4WC`) are unchanged.
- **Tokens:** `contentHash.tokens` is still `894f8e09`.
- **Doc components:** the `get_jsx_component` text of `Ca1` to `Ca3` has the same sha256 at the baseline and at the close.
- **This run's new things:** `CaJ`, `CaK`, `CaM` and `CaR`, and their 138 instances, all inside `a7ES` and `a7U1`. Column 13 holds only these two artboards.
- **Other rollout runs, not drift:** their artboards on `Library` (Textarea, Input, Card, Switch, Tabs, Alert, Dialog, Popover, RadioGroup, Checkbox, Tooltip and Menu, in their own columns) and their components (`Ca6` to `CaI`, `CaL` and `CaN` to `CaQ`). This run did not touch any of them.
