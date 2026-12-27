# 0012. Rationale

## Context

Paper launched components on 2026-12-15 ([blog](https://paper.design/blog/components), [docs](https://paper.design/docs/components)), in public beta. What the release and the Paper MCP guides (`components/creating`, `components/using`, `components/extracting`, `components/breaking-changes`) give us, read on 2026-12-18:

- A component is one exported JSX function component, saved with `write_jsx_component`. It runs in a sandbox as a pure function of its props: no hooks, no state, no event handlers, inline `style` objects only, no imports but other Paper components. `var(--name)` resolves against the file's tokens, so a token change reaches every instance.
- Props are typed inline and get panel controls: string, number, boolean, enum (a union of literals: the natural home for `tv()` variants), color, image, slot (`JSX.Element` or `JSX.Element[]`) and component. Every prop is optional with a default.
- Instances are placed with `write_jsx` (import `paper:components/<id>`), changed with `update_props`, and their slots filled with `write_jsx` and `slot`. An edit to a layer the component draws is an override on that instance; it wins over props and the component's code, and survives component updates through each element's `$id`.
- `set_component_link` records `exportName`, `filePath`, `importSource`, `repoUrl`, `commit` and `version`. The guide is explicit: "Linking doesn't sync changes." Syncing is an agent task on request: `git diff "$commit" -- "$filePath"`, edit the side that lags, send the full link back with the new commit.
- Breaking changes (rename, remove, retype a prop; swap or merge components) go in three steps: add the new beside the old, move the uses, remove the old.
- Canvas editing of a main component is "coming soon"; today agents write component code. The maintainer is the only user of the file, so that is acceptable.

The file today (read only, 2026-12-18): no components; the `Components` page (`p-4-0`) has 25 artboards and about 5,100 nodes, all drawn layers, light artboards plus `· Dark` siblings since spec 0002. Every Button cell, for example, is a separate frame with its own bound styles. Parity with code is proven by hand, per spec, with tables measured in Storybook.

## Options considered

### Option 1: One component per DS component, code props plus design only `state` and `mode`, linked, docs rebuilt from instances on a new page

**Pros**: one definition per component; Paper props equal code props; light, dark and states from one definition; the link makes code drift a `git diff`; the drawn artboards stay untouched until the new ones are proven; the doc chrome becomes reusable.
**Cons**: two props exist only in Paper; a temporary second copy of the docs; a new sync procedure to follow after merges.

### Option 2: Separate light and dark components (`Button`, `Button · Dark`)

**Pros**: mirrors today's artboard pairs; no design only `mode` prop.
**Cons**: two definitions to keep in step for each component, the duplication this work is meant to remove; twice the links and syncs.

### Option 3: Convert the drawn artboards in place (Paper's _extracting_ flow: replace each copy with an instance)

**Pros**: no second page; positions and artboard IDs kept.
**Cons**: writes to existing artboards, which every Paper rule so far forbids; a mistake loses drawn work with no undo; the baseline audit of spec 0002 no longer applies.

### Option 4: Components without links

**Pros**: no sync procedure; no dependency on the link format.
**Cons**: drift is found only by measuring; nothing tells an agent which commit a definition reflects.

### Option 5: Wait for Paper modes and canvas editing

**Pros**: no design only `mode`; designers could edit definitions directly.
**Cons**: no date; the duplication and manual parity continue meanwhile. `mode` can be removed later with the breaking change steps.

## Rationale

Option 1. The maintainer chose it on 2026-12-18, with these calls:

- **Dark mode as a design only prop** (`mode`), not duplicated components. In code the mode is never a prop; it comes from `data-mode`. Paper has no modes, so the prop stands in for them and says so in its JSDoc.
- **Interactive state as a design only prop** (`state`). The browser decides hover, active and focus; Paper cannot, so the prop draws them. Code props that are real state (`disabled`, `loading`, `checked`, `invalid`) stay code props.
- **New artboards, then retire the drawn ones**: the new `Library` page is written only by approved runs; the `Components` page is renamed and moved after a divider at the end of the rollout, never deleted.
- **Pilot with Badge and Button**: Badge is the smallest (a `span`, two enums, no state); Button adds variants, sizes, every interactive state, a boolean that changes layout (`fullWidth`) and a drawn part (the spinner).
- **Public beta risk accepted**: the maintainer is the only user of the file.

Why the link points at the repo file, not only the package: the sync diffs the folder at a commit, which needs `filePath` and `commit`; `importSource` is kept so an agent building an app knows the import. The pilot left `version` out because Paper then followed `main` (spec 0001's rule for tokens); see _Later decisions_ for why it now carries the published version.

Why the sync diffs the folder, not the linked file: the styles live in `<name>.variants.ts`, so a diff of `<name>.tsx` alone misses most visual changes.

Why token names are full literals: a name built from parts (`` `var(--tq-color-${role}-bg)` ``) cannot be found by a search after a token rename, and the binding audit cannot read it. It is unclear whether Paper's `set_tokens` `newName` rewrites `var()` names inside component code (it keeps layer bindings); the sync searches the code either way.

Why no overrides on documentation artboards: the artboards document the component. A cell that needs an override shows a missing prop or slot, which belongs in the component and, if the code lacks it too, in a code question.

Order with other work: the gate is the token diff (Paper equals `main` at the pinned SHA). A token rename merged after the pilot reaches Paper through the token sync, and the component sync then updates the pilot's token names, which tests that path early.

## Later decisions (2026-12-18)

Taken by the maintainer after the pilot, on the question of lock in. They change the rules above; the pilot's artifacts stay as recorded.

- **Paper is a mirror, kept replaceable.** Code and the DTCG tokens are the source of truth. Nothing in `packages/`, `apps/` or CI depends on Paper and no code is generated from it. The one repo tool tied to Paper's format already existed before this spec: spec 0001's payload and diff (`scripts/paper-tokens*.ts` and its test), small and removable. What does live only in Paper (the component code with its `paper:components` imports, `$id`s and panel JSDoc; the design only `state` and `mode`; instances and overrides) is limited by saving each component's `export_jsx_component` in `components/` after every run and sync: the design is then versioned in git, and a change made in Paper shows as a diff. Storybook stays the canonical documentation.
- **The `-dark` suffix exists only in Paper.** In code, light and dark use the same token name (`--tq-color-fg-muted`), switched by `data-mode` from `light.tokens.json` and `dark.tokens.json`. The suffix appears only in the payload the build writes for Paper (`paper-tokens.json`), which is not in the published package, so consumers never see it.
- **Sync at each release, not at each merge.** December had 17 merges to `main` and 3 releases (#86, #96, #100), so syncing at release means about five times fewer syncs. Paper then shows exactly the published version, the one an app can install, and the link can carry `version`. Tokens and components sync together when the `chore: release` PR merges. The exception is a Paper run that needs something merged but not yet released (as this pilot needed spec 0011's tokens): it syncs on demand first, and its gate does not change.
- **API drift check deferred.** The component sync already finds code changes with a `git diff` of the folder since the link's commit, and the saved exports show Paper side changes in git. What the script would add is an automatic comparison of the two APIs, at the cost of a second repo tool tied to Paper's format; it cannot run in CI, which has no Paper access. It comes back when the catalog passes about 8 components, or when someone besides the maintainer edits components in Paper (for example once canvas editing ships), through an adapter to a neutral JSON and never as a required check.

## API parity

Read on 2026-12-18 at `8a041d9b`: code from `<name>.variants.ts`, `<name>.tsx` and the stories' meta `args`; Paper from `get_jsx_component`.

**Badge** (`Ca4`):

| Code prop  | Code values and default                                                | Source          | Paper prop | Paper values and default | Equal                               |
| ---------- | ---------------------------------------------------------------------- | --------------- | ---------- | ------------------------ | ----------------------------------- |
| `tone`     | `neutral`, `positive`, `warning`, `negative`, `informative`; `neutral` | `tv()` variants | `tone`     | same order; `neutral`    | yes                                 |
| `size`     | `sm`, `md`; `md`                                                       | `tv()` variants | `size`     | same order; `md`         | yes                                 |
| `emphasis` | `soft`, `strong`; `soft`                                               | `tv()` variants | `emphasis` | same order; `soft`       | yes                                 |
| `dot`      | `boolean`; `false`                                                     | `BadgeProps`    | `dot`      | `boolean`; `false`       | yes                                 |
| `children` | `ReactNode`; meta `args` `Draft`                                       | `BadgeProps`    | `children` | `string`; `Draft`        | yes, as text (see _Pilot findings_) |
| none       |                                                                        |                 | `mode`     | `light`, `dark`; `light` | design only                         |

Left out: an `svg` passed as a child (12 px at `sm`, 16 px at `md`). `children` stays text in Paper and code has no icon prop, so Paper cannot add one (_Component rules_). `className` and the native `span` props only pass through.

`emphasis` and `dot` were added by the `0.9.0` release sync on 2026-12-19, read at `6fa64bd0`.

**Button** (`Ca5`):

| Code prop   | Code values and default                                           | Source                                | Paper prop  | Paper values and default                           | Equal                               |
| ----------- | ----------------------------------------------------------------- | ------------------------------------- | ----------- | -------------------------------------------------- | ----------------------------------- |
| `variant`   | `primary`, `secondary`, `neutral`, `negative`, `ghost`; `primary` | `tv()` variants                       | `variant`   | same order; `primary`                              | yes                                 |
| `size`      | `sm`, `md`, `lg`; `md`                                            | `tv()` variants                       | `size`      | same order; `md`                                   | yes                                 |
| `fullWidth` | `true` (unset draws as `false`)                                   | `tv()` variants                       | `fullWidth` | `boolean`; `false`                                 | yes                                 |
| `loading`   | `boolean`; `false`                                                | `ButtonProps`                         | `loading`   | `boolean`; `false`                                 | yes                                 |
| `disabled`  | `boolean`; `false`                                                | native `button` (`disabled:` classes) | `disabled`  | `boolean`; `false`                                 | yes                                 |
| `children`  | `ReactNode`; meta `args` `Button`                                 | `ButtonProps`                         | `children`  | `string`; `Button`                                 | yes, as text (see _Pilot findings_) |
| none        |                                                                   |                                       | `state`     | `rest`, `hover`, `active`, `focus-visible`; `rest` | design only                         |
| none        |                                                                   |                                       | `mode`      | `light`, `dark`; `light`                           | design only                         |

Left out (behavior only): `asChild`, `type` (`button` unless `asChild`), `onClick`, `className`. They are listed in the artboard's Props table, which documents the code API.

## Parity results

The `Library` instances against Storybook, for the pilot (AC-8) and spec 0013's runs. Every negative control reported a DIFF in both modes. The tables left `main` on 2026-12-26; the links open them in the Git history.

| Component  | Table                                                                                                                                                                       | Light rows | Dark rows | Result                                                                                                          |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | --------- | --------------------------------------------------------------------------------------------------------------- |
| Alert      | [alert.md](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/alert.md)             | 504        | 504       | all `ok`                                                                                                        |
| Badge      | [badge.md](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/badge.md)             | 654        | 654       | all `ok` (308 rows in the pilot, 1,000 in spec 0013's Badge run)                                                |
| Button     | [button.md](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/button.md)           | 333        | 333       | all `ok`                                                                                                        |
| Card       | [card.md](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/card.md)               | 333        | 333       | all `ok`                                                                                                        |
| Checkbox   | [checkbox.md](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/checkbox.md)       | 531        | 531       | all `ok`                                                                                                        |
| Dialog     | [dialog.md](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/dialog.md)           | 310        | 310       | all `ok`                                                                                                        |
| Field      | [field.md](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/field.md)             | 387        | 387       | all `ok`                                                                                                        |
| Input      | [input.md](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/input.md)             | 182        | 182       | all `ok`                                                                                                        |
| Menu       | [menu.md](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/menu.md)               | 530        | 530       | 1,052 `ok`, 8 `deviation` (the trigger chevron, see [runs/menu.md](../0013-paper-catalog-rollout/runs/menu.md)) |
| Popover    | [popover.md](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/popover.md)         | 307        | 307       | 612 `ok`, 2 `not drawn` (the `Top` placement, which spec 0013 leaves out of Paper)                              |
| RadioGroup | [radio-group.md](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/radio-group.md) | 884        | 665       | all `ok` (dark is a partial read)                                                                               |
| Select     | [select.md](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/select.md)           | 1,086      | 1,086     | all `ok`                                                                                                        |
| Switch     | [switch.md](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/switch.md)           | 504        | 504       | all `ok`                                                                                                        |
| Tabs       | [tabs.md](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/tabs.md)               | 608        | 608       | all `ok`                                                                                                        |
| Textarea   | [textarea.md](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/textarea.md)       | 354        | 354       | all `ok`                                                                                                        |
| Tooltip    | [tooltip.md](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/tooltip.md)         | 80         | 80        | all `ok`                                                                                                        |

## Pilot findings

What the run learned about Paper components (public beta, 2026-12-18), and what changed in the rules because of it:

- **Text does not inherit from a frame.** A text node takes neither color nor font from its parent, so a `children` slot filled with plain text drew in black Inter at 16 px. When the code's content is text, `children` is a `string` prop drawn in a styled `Label` span; named parts that are elements stay slots. _Component rules_ and `AGENTS.md` now say so.
- **Component names come from the function name.** `Doc · Header` cannot be a function name, so the chrome is `DocHeader`, `DocSection` and `DocPropsRow`. _Component rules_ and `AGENTS.md` now use the `Doc<Part>` form.
- **SVG `strokeOpacity` is dropped**, and so is a `color-mix()` stroke. The spinner track sits in its own `Track` layer at `opacity: 0.25`, which draws the same as code's `strokeOpacity="0.25"`. A comment in the component says why.
- **CSS `outline` works** (style, width, offset, color), so `focus-visible` draws the code's ring with no box shadow stand-in.
- **A `%` line height token works** (`var(--tq-font-line-height-normal)`), so Button binds it as code does (`leading-normal` through `--tq-font-*`); Badge keeps spec 0002's allowed `leading-4` and `leading-5` px literals.
- **`transparent` is omitted** from `get_computed_styles`; the parity script treats a missing background as transparent.
- **`create_page` adds the page after the active page.** `Library` landed after `Foundations` at creation; it sits after `Overview` now. `arrange_pages` is not a run tool, so the order is the maintainer's to set.
- **Drift fixed by the pilot**: the drawn `Button` artboard (`IB-0`) used an 18 px line height and a spinner without its 25% track. The component follows the code (150% line height, track at 25%); the drawn artboard stays as it is until the retirement.

## Run ledger summary

Run on 2026-12-18, `main` pinned at `8a041d9b`. The maintainer waived the separate write plan approval and the pilot review stops in this session ("pode seguir, não precisa esperar o meu ok"); gates (1) and (2) of AC-2 held.

- **Baseline**: `tokens:paper:diff` on a fresh `get_tokens` export exited 0 (`contentHash.tokens` `894f8e09`, 220 tokens, the strong status tokens of spec 0011 included). `Components` (`p-4-0`): 25 artboards, 5,116 nodes, no components; 1x PNG export of each artboard hashed (sha256). The other pages listed by `get_basic_info`.
- **Created**, in order: components `Ca1` DocHeader, `Ca2` DocSection, `Ca3` DocPropsRow, `Ca4` Badge (linked); page `Pa9` `Library`; artboard `Badge` (`a5QM`, at 0, 0); `Ca4` rewritten (`children` as text) and its Tones section rebuilt in place; artboard `Badge · Dark` (`a5V3`, 0, 3000); component `Ca5` Button (linked); artboards `Button` (`a5XP`, 1520, 0) and `Button · Dark` (`a63M`, 1520, 3000). `Ca5` was rewritten twice (spinner `Track` layer; line height token), keeping every `$id`.
- **Audits**: binding audit of `Ca4` and `Ca5` code: every `var()` a known token, no `--tq-brand-*` role, no built name, no color literal, every color with its `-dark` twin; literals only `borderWidth: 1`, `outlineWidth: 2`, `outlineOffset: 2`, `flexShrink: 0`, `inset: 0`, `opacity: 0.25`, the 16 px spinner box and Badge's `leading-4`/`leading-5` px line heights. `get_tree_summary` (depth 8) of the four artboards: no `[override]`. Parity: [badge](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/badge.md) 308 rows and [button](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/button.md) 666 rows, all `ok`, negative controls DIFF in both modes.
- **Close**: the 25 `p-4-0` artboards re-exported at 1x, all 25 hashes equal to the baseline; `contentHash.tokens` still `894f8e09`; the file's components are exactly `Ca1` to `Ca5`. `p-4-0` now also holds `Icons & Emphasis` and `Icons & Emphasis · Dark`, drawn by spec 0011's own approved artboards run in parallel, not by this run. Links read back with `get_jsx_component` equal the registry rows. Sync rehearsal (AC-12): `git diff 8a041d9b origin/main -- packages/react/src/components/{badge,button}/ ':!*.stories.tsx' ':!*.test.tsx'` empty for both. `finish_working_on_nodes` with the four artboard IDs.
- **Errors**: two export timeouts on the first try, both retried and succeeded; no write failed.
