# Run: Tabs

Spec 0013 rollout run, column 10 (x 15200) on `Library` (`Pa9`), 2026-12-19.

## Pin and sources

- **Pin:** `main` at `5f848de5`, the `git rev-parse --short=8` of the worktree at the start. Before the first write, `git diff 5f848de5 origin/main -- packages/react/src/components/tabs/ packages/react/tokens/` was empty again.
- **Gate:** `tokens:paper:diff` on a fresh `get_tokens` export exited 0 ("No drift"), `contentHash.tokens` `894f8e09`.
- **Measurement:** the published Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)). The newest successful `CI` run on `main` has `5f848de5` itself as its head, so the diff to the pin is empty for `packages/react/src/components/tabs/` and `packages/react/tokens/`. The tabs folder last changed in `d568198`.
- **Link `version`:** `0.9.0`, because `git diff 6fa64bd0 5f848de5 -- packages/react/src/components/tabs/` is empty.

## API table

Read at `5f848de5`: `tabs.tsx`, `tabs.variants.ts`, the stories, and Ark's `Tabs` part props. Paper side: `get_jsx_component` of `CaC` and `CaB`. `variant`, `size` and `orientation` come from `tabsVariants` (`tv()` order, defaults from `defaultVariants`); `Tabs.Root` passes them to the other parts through a styles context.

| Code prop                                 | Code values and default                                             | Source                        | Paper prop                                     | Paper values and default                                                     | Equal                                                                                                      |
| ----------------------------------------- | ------------------------------------------------------------------- | ----------------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `Tabs.Root` `variant`                     | `line`, `enclosed`; `line`                                          | `tv()`                        | `Tabs` `variant`                               | `line`, `enclosed`; `line`                                                   | yes                                                                                                        |
| `Tabs.Root` `size`                        | `sm`, `md`, `lg`; `md`                                              | `tv()`                        | `Tabs` `size`                                  | `sm`, `md`, `lg`; `md`                                                       | yes                                                                                                        |
| `Tabs.Root` `orientation`                 | `horizontal`, `vertical`; `horizontal`                              | `TabsRootProps` (also `tv()`) | `Tabs` `orientation`                           | `horizontal`, `vertical`; `horizontal`                                       | yes                                                                                                        |
| `Tabs.Root` `defaultValue`                | `string`; unset (stories: `tokens`)                                 | Ark `RootProps`               | `Tabs` `defaultValue`                          | `string`; `tokens`                                                           | yes, with the stories' value as default (it picks the selected default trigger and the default panel copy) |
| `Tabs.Trigger` (repeated, in `Tabs.List`) | the tabs; stories: Tokens, Components, Patterns, Archive (disabled) | `TabsTriggerProps`            | `Tabs` `children`                              | slot `JSX.Element[]`; four `TabsTrigger` instances, as the stories           | yes (part instances in a slot, spec 0013)                                                                  |
| `Tabs.Content` `children`                 | `ReactNode`; the selected panel's copy                              | `TabsContentProps`            | `Tabs` `content`                               | slot `JSX.Element`; a styled `Panel text` with the selected tab's story copy | yes (named slot)                                                                                           |
| `Tabs.Trigger` `disabled`                 | `boolean`; `false`                                                  | Ark `TriggerProps`            | `TabsTrigger` `disabled`                       | `boolean`; `false`                                                           | yes                                                                                                        |
| `Tabs.Trigger` `children`                 | `ReactNode`; text in every story                                    | `TabsTriggerProps`            | `TabsTrigger` `children`                       | `string`; `Tokens`, in a styled `Label`                                      | yes, as text                                                                                               |
| none (Ark `data-selected`)                |                                                                     |                               | `TabsTrigger` `selected`                       | `boolean`; `false`                                                           | design only (spec 0013 exception)                                                                          |
| none (`Tabs.Root` context)                |                                                                     |                               | `TabsTrigger` `variant`, `size`, `orientation` | as on `Tabs`                                                                 | design only, see _Rule proposals_                                                                          |
| none                                      |                                                                     |                               | `state` (both)                                 | `rest`, `hover`, `active`, `focus-visible`; `rest`                           | design only                                                                                                |
| none                                      |                                                                     |                               | `mode` (both)                                  | `light`, `dark`; `light`                                                     | design only                                                                                                |

`Tabs` `state` is passed to the default triggers and draws the panel's focus ring (`FocusVisible` shows the ring on every trigger and on the panel). `TabsTrigger` `state="hover"` turns the label `fg.default` unless the trigger is disabled, as code's `hover:` loses to `data-[disabled]:`. `active` draws like `rest`: code has no `active:` style.

The two slots come last, after `mode`, so their defaults can read `variant`, `size`, `orientation`, `defaultValue`, `state` and `mode`. That is how the triggers and the panel follow the root in code (context), with no override on an instance.

Left out (behavior), listed in the artboard's Props table where it matters:

- `value` (controlled, drawn as `defaultValue`), `onValueChange`, `onFocusChange`, `activationMode` (`automatic`; `manual` changes focus, not the drawing), `loopFocus`, `composite`, `deselectable`, `lazyMount`, `unmountOnExit`, `translations`, `id`, `ids`.
- `Tabs.Trigger` `value`, `Tabs.Content` `value`: the values match triggers to panels; Paper draws only the selected panel.
- `Tabs.List` props: `aria-label` and native `div` props. `Tabs.List` has no prop that changes the drawing, so it has no Paper prop; `Tabs` draws it.
- `className` on every part, and their native element props.

## Part components

| Component     | Paper ID | Props                                                                                 | Linked            |
| ------------- | -------- | ------------------------------------------------------------------------------------- | ----------------- |
| `TabsTrigger` | `CaB`    | `disabled`, `children`, `variant`, `size`, `orientation`, `selected`, `state`, `mode` | no (part of Tabs) |

`Tabs.Trigger` is the part callers repeat. `Tabs.List` and `Tabs.Content` appear once and are drawn by `Tabs` (`CaC`): the list frame with its `Rule`, and the content frame around the `content` slot.

## Binding audit

The audit covers the code of `CaC` and `CaB` (`get_jsx_component`, and the saved exports `components/tabs.tsx` and `components/tabs-trigger.tsx`):

- Every `var()` is a known Paper token: `--tq-color-fg-default`, `--tq-color-fg-muted`, `--tq-color-fg-disabled`, `--tq-color-action-primary-bg`, `--tq-color-bg-surface`, `--tq-color-bg-subtle`, `--tq-color-border-default`, `--tq-color-border-focus` and their `-dark` twins, `--tq-space-1`, `-2`, `-3`, `-4`, `-5`, `-6`, `-8`, `-10`, `-12`, `--tq-radius-control`, `--tq-size-container-lg`, `--tq-font-family-body`, `--tq-font-size-sm`, `--tq-font-size-md`, `--tq-font-weight-medium` and `--tq-font-line-height-normal`.
- No `--tq-brand-*` role and no name built from parts. Every color token has its `-dark` twin, picked by `mode`.
- Literals, all allowed by spec 0002 or layout only: border widths 2 and 0 (the line indicator); outline 2 px, offset 2 px; the 1 px `Rule` and its `0` edges; corner radius `0` where code has none (`rounded-t-control`, `rounded-l-control`); `shadow.sm` per mode as written in the token files (`oklch(23% 0.009 260 / 0.06) 0px 1px 2px 0px`, `oklch(0% 0 0 / 0.3) 0px 1px 2px 0px`), because Paper has no shadow tokens; `transparent`; `zIndex: 1`, `position`, `flexShrink: 0`, `flexGrow: 1`, `flexBasis: 0`.

Artboard audit:

- `get_tree_summary` (depth 10) of both artboards shows no `[override]`.
- Every color reference in the 30 instances' computed styles is a light token on `Tabs` (120) and a `-dark` token on `Tabs · Dark` (120).
- `find_nodes` finds 30 `CaC` instances, all inside the two artboards.
- Chrome copies the pilot's: `DocHeader`, `DocSection` and `DocPropsRow` instances, 11/14 px mono captions, 512 px cells.

## Slots and overlays

- Tabs is not an overlay.
- **Triggers:** the `children` slot holds `TabsTrigger` instances. The default four pass the root's `variant`, `size`, `orientation`, `state` and `mode`, and `selected={defaultValue === key}`; Archive is `disabled`. `ManualActivation` (Components focused, Tokens selected) and both `VerticalTallPanel` cells (two triggers) pass their own instances in the slot.
- **Panel:** the `content` slot defaults to the story copy for `defaultValue`. `VerticalTallPanel` passes five paragraphs.
- **Cells**, from the stories:
  - Variants: `Line`, `Enclosed`.
  - States: `Hover` (line, enclosed), `FocusVisible` (line, enclosed), `SecondSelected`, `ManualActivation`.
  - Orientation: `Vertical`, `VerticalEnclosed`, `VerticalTallPanel` (line, enclosed).
  - Sizes: `Small`, `md` (`Line`), `Large`.
  - Props: `variant`, `size`, `orientation`, `defaultValue`, `value`, `activationMode`, Trigger `disabled`, and a note on the parts.
- **Copy:** from the stories and the drawn `Tabs` artboard on `Components` (read only): eyebrow "Components / 09", description, snippet, section notes.

## Findings

- **A conditional layer goes after the slot.** The first draft rendered the `Rule` only for `line` (`{line && <div …/>}`). Paper placed it after the `children` slot, so it painted over the selected indicator: a 4x export showed the indicator's bottom pixel row grey. The `Rule` is now always rendered (transparent for `enclosed`), and `TabsTrigger` has `position: relative; zIndex: 1`, so the triggers sit over it whatever the layer order. Pixels checked again: the bottom row is the indicator blue under Tokens and the rule grey elsewhere.
- **The rule is a layer, not a list border.** Code draws the rule as the list's border and pulls each trigger 1 px over it (`-mb-px`). Paper can't put a child over its parent's border, so the rule is a 1 px absolute layer on the list's edge. The boxes are the same: list 40 px, trigger 40 px, trigger bottom on the list bottom (parity rows _Rule_ and _outer edge vs list edge_).
- **Focus ring on a disabled trigger.** The `FocusVisible` story's pseudo state puts the ring on every trigger, Archive (disabled) included, because the trigger's `focus-visible:` classes have no disabled guard. Paper draws it the same way. In a browser a disabled trigger can't take focus, so this only shows in the pseudo story. Not a bug; listed so a later change to the guard also updates `CaB`.
- **Whole-pixel text widths.** Paper sizes text boxes to whole pixels, so text-derived widths differ by under 1 px (trigger 79 against 78.19, vertical list 118 against 117.36). They are excluded from parity, like Badge's width.
- **Export timeouts and file names.** Three baseline exports timed out (`TK-0`, `3RR-0`, `a5RR`, read only) and the retries succeeded. Exports land in `~/Downloads` with collision numbers from parallel runs; each file was moved by the exact path the tool returned.
- **No code follow up.** The code renders what the stories show. No bug was seen.

## Rule proposals

1. **Context props on part components** (accepted by the maintainer on 2026-12-19 and folded into spec 0013 _Part components_). Spec 0013 allows one design only prop on a part component (`selected`, `checked`). `TabsTrigger` also needs `variant`, `size` and `orientation`, because in code `Tabs.Trigger` reads them from `Tabs.Root` through context, and Paper has no context. Without them a trigger can't draw `enclosed`, `sm`, `lg` or vertical, and the cells would need overrides. Proposal: a part component may take the root props its part reads from context, with the root's values and defaults and the JSDoc "Design only: in code the part takes it from <Root>". The root passes them to its default part instances. Select, RadioGroup and Menu parts have the same need.
2. **Slots after `mode`.** Declare a root component's slots after `mode`, so their defaults can pass the root's props to the default part instances. This is how `CaC` follows code's context with no override.
3. **Always render layers that must stay under a slot.** Paper puts a conditional layer after the slot children. A layer that must stay under them (a rule, a track) is always rendered, transparent when off, and the parts above it take `zIndex: 1`.

## Ledger summary

Writes, all succeeded:

1. `write_jsx_component` created `CaB` `TabsTrigger`, then `CaC` `Tabs`. Both were later rewritten with `write_jsx_component` (keeping every `$id`) for the `Rule` order fix above; the instances follow the components, with no override.
2. `create_artboard` `Tabs` (`a6MG`) at (15200, 0) and `write_jsx`: `a6O8` DocHeader, `a6P8` Variants, `a76Z` States (rows `a770`, `a77T`, `a781`), `a78Q` Orientation (rows `a78R`, `a792`), `a7BK` Sizes, `a7C6` Props (rows `a7C8` to `a7CE`, note `a7CF`); height `fit-content` (2701 px).
3. `create_artboard` `Tabs · Dark` (`a7DL`) at (15200, 3000) and `write_jsx`: `a7ER` DocHeader, `a7ET` Variants, `a7FD` States (rows `a7FE`, `a7G5`, `a7GV`), `a7HD` Orientation (rows `a7HE`, `a7J2`), `a7K7` Sizes, `a7LG` Props (rows `a7LI` to `a7LO`, note `a7LP`); height `fit-content` (2701 px).
4. `set_component_link` on `CaC`: `exportName` `Tabs`, `filePath` `packages/react/src/components/tabs/tabs.tsx`, `importSource` `@renonreis/triquetra`, `repoUrl` `git@github.com:renonreis/triquetra-design-system.git`, `commit` `5f848de5`, `version` `0.9.0`. Read back with `get_jsx_component`. `CaB` stays unlinked.
5. `finish_working_on_nodes` with `a6MG` and `a7DL` only.

Instances: 15 `Tabs` per artboard (light `a6PB`, `a6PE`, `a772`, `a775`, `a77N`, `a77Q`, `a77V`, `a77Y`, `a78T`, `a78W`, `a78Z`, `a7A8`, `a7BO`, `a7BR`, `a7BU`; dark `a7EW`, `a7EZ`, `a7FG`, `a7FJ`, `a7FZ`, `a7G2`, `a7GP`, `a7GS`, `a7HG`, `a7HJ`, `a7IW`, `a7IZ`, `a7KB`, `a7KE`, `a7KH`), plus the `TabsTrigger` instances passed in the slots of `ManualActivation` (`a782` to `a785`, `a7GW` to `a7GZ`) and `VerticalTallPanel` (`a793`, `a794`, `a7AB`, `a7AC`, `a7J3`, `a7J4`, `a7JB`, `a7JC`).

Scope audit at the close:

- **`Components` (`p-4-0`):** the 27 artboards were re-exported at 1x, and all 27 sha256 hashes equal the baseline.
- **Other pages:** the inventories of `Overview` (`7-0`), `Brand` (`a4CL`, `a4EV`, `a4EW`) and `Foundations` (`11-0`, `DZ-0`, `a4WC`) are unchanged.
- **Tokens:** `contentHash.tokens` is still `894f8e09`.
- **Components:** the code of `Ca1` to `Ca3` (`get_jsx_component`) has the same sha256 at the baseline and at the close. This run did not touch `Ca4` or `Ca5`.
- **This run's new things:** `CaB`, `CaC` and their instances, all inside `a6MG` and `a7DL`. Column 10 holds only these two artboards.
- **Other rollout runs, not drift:** their artboards on `Library` (Textarea, Tooltip, Input, Card, Switch, Alert, Dialog, Popover, RadioGroup, Checkbox, Menu, Select, light and dark, each in its own column), their components (`Ca6` to `CaA`, `CaD` to `CaR`), and the `Badge` artboards growing to 6 children. This run did not touch any of them.
