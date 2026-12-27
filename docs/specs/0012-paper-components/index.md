# 0012. Paper components linked to code

**Date**: 2026-12-18
**Status**: Retired
**Amended**: 2026-12-26, the maintainer stopped the component mirror (see _Retirement_)

## Retirement

The pilot and the rollout ([spec 0013](../0013-paper-catalog-rollout/index.md)) covered the 16 exported components at 0.9.0. Keeping them equal to the code cost more than the mirror gave back:

- The four Paper specs held about 72% of the words in the Markdown files under `docs/`, almost all in parity tables. The tables left `main` on 2026-12-26 and stay in the Git history.
- 40 of the 118 commits on `main` name Paper in the title.
- Storybook already documents every component, and nothing in the code reads from Paper.

The definitions, their links and the `Library` page stay in the Paper file, out of step with the code from now on. There is no component sync. Tokens keep their own sync ([spec 0001](../0001-token-contract-paper-parity/index.md)). The _Component rules_ below still apply when the maintainer asks to design with a component in Paper.

## Summary

Paper now has components (public beta, launched 2026-12-15): a definition written as one JSX function component, instances placed on the canvas, props with panel controls, slots, per instance overrides and a link to the export that implements it in code. The Triquetra file has none: its 25 component artboards are about 5,100 hand drawn layers, each DS component copied into dozens of cells, twice (light and dark). This spec moves the file to components. Each DS component gets one Paper definition whose props mirror the code (same names, values and defaults), plus two design only props, `state` (hover, active, focus) and `mode` (light, dark), because Paper has neither pointer state nor modes. Each definition is linked to its export in this repo at a pinned `main` commit. Documentation artboards are rebuilt from instances on a new `Library` page, and the drawn artboards are retired, not deleted, once the catalog is covered. A new _Paper component sync_ keeps definitions in step with the last release, together with the token sync (at each release since 2026-12-18; at first it was after each merge). Paper stays a mirror: code and the DTCG tokens remain the source of truth, and each component's export is saved in the repo. This spec sets the rules and runs the pilot (Badge and Button); the rest of the catalog and the retirement are later features, and an automated API drift check is deferred.

## Requirements

**User stories**:

- As the DS maintainer, I want one Paper definition per DS component, so that a design change is made once and every use follows.
- As the DS maintainer, I want each definition linked to the code it mirrors, at a known commit, so that an agent can tell what changed in code since the definition was last synced.
- As the designer, I want the definition's props to be the component's real props (`variant`, `size`, `tone`…), so that what I pick in Paper is what a developer writes.
- As the designer, I want to show hover, active and focus, and dark mode, with a prop, so that I do not need a separate drawing for each state and mode.
- As an agent, I want a fixed write scope, tool list and sync procedure, so that I can create and update components without touching tokens, other pages or the drawn artboards.

**Acceptance criteria**:

- **AC-1**: One docs PR (this one) reconciles every text that limits Paper writes: root `AGENTS.md` (_Design sources_, the _Paper token sync_ "Never" line, a new _Paper components_ section with the run and the component sync, _Boundaries_), spec 0001's key invariant, and the scope (feature 13 plus the follow ups). No text contradicts another.
- **AC-2**: Gates before any Paper write, in order: (1) this spec is merged to `main`; (2) on a `main` SHA, `tokens:paper:diff` on a fresh `get_tokens` export exits 0; (3) the maintainer approves a write plan pinned to that SHA and a Paper baseline. No write before all three.
- **AC-3**: The file has two Paper components, `Badge` and `Button`, each written with `write_jsx_component` as _Component rules_ says, with the props in _Pilot API_ in that order, and each listed in [registry.md](registry.md) with its ID, link and commit.
- **AC-4**: Each pilot component is linked with `set_component_link`: `exportName` (`Badge`, `Button`), `filePath` (`packages/react/src/components/<name>/<name>.tsx`), `importSource` `@renonreis/triquetra`, `repoUrl` `git@github.com:renonreis/triquetra-design-system.git` and `commit` (the pinned SHA, 8 characters). The pilot sent no `version`, since the rule then was that Paper follows `main`; since the release cadence decision (2026-12-18, see _Paper component sync_) the link carries `version`, added at the first release sync. The link is read back with `get_jsx_component` and equals the registry row.
- **AC-5**: Binding audit on each component's code (the text `get_jsx_component` returns): every color is a semantic `--tq-color-*` token written in full as a string literal (light name for `mode="light"`, the same name plus `-dark` for `mode="dark"`), never a `--tq-brand-*` role, never a built name (`var(--tq-color-${x})`) and never a color literal; radius, padding, gap and type use `--tq-radius-*`, `--tq-space-*` and `--tq-font-*`. Literals are allowed only as spec 0002's _Allowed literals_ (and its additions in specs 0003 to 0009) allow.
- **AC-6**: A new page `Library` (created by the run) holds four artboards, `Badge`, `Badge · Dark`, `Button` and `Button · Dark`, 1440 px wide with height `fit-content`. Every component cell is an instance whose state comes only from props and slots: `get_tree_summary` of the four artboards shows no `[override]` inside an instance. The documentation chrome (header, section header, props row) is made of three unlinked Paper components, `DocHeader`, `DocSection` and `DocPropsRow`, so later artboards reuse it (Paper names a component after its function, so the planned `Doc · Header` form cannot be used).
- **AC-7**: The dark artboards place the same instances with `mode="dark"` on a `--tq-color-bg-canvas-dark` fill; the chrome takes `mode` too. The audit finds no light color token on a dark artboard and no `-dark` token on a light one.
- **AC-8**: Parity: [`badge.md`](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/badge.md) and [`button.md`](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/button.md) compare every cell of _State inventory_ in both modes, Paper instance (`get_computed_styles`) against Storybook at the pinned SHA, with spec 0002's rows, normalization and results, plus a read only negative control that must report a DIFF. Every row is `match` or resolved as spec 0002 AC-7 says before the run closes.
- **AC-9**: API parity: `rationale.md` has a table per pilot component with each code prop (name, values, default, source: the `tv()` variants or the props interface) next to the Paper prop, all equal, plus the two design only props and the code props Paper leaves out (with the reason).
- **AC-10**: The maintainer reviews the Badge pilot (component, link, light artboard) before anything else is written, then all four artboards before the run closes. Any change asked is made in the component, never as an override, and read back.
- **AC-11**: Scope audit at the close: the pages and artboards that existed at the baseline are unchanged (inventory, `get_jsx` text hash or 1x PNG hash, positions), `contentHash.tokens` equals the baseline, and the only new things are the `Library` page, its four artboards and the five components. Then `finish_working_on_nodes` with the four artboard IDs.
- **AC-12**: The component sync is rehearsed once at the end of the run, read only: for both components, `git diff <commit> -- packages/react/src/components/<name>/` (stories and tests excluded) on the pinned SHA is empty, and the report says so.

## Decision

**Chosen option**: Option 1: one Paper component per DS component, props mirroring the code plus design only `state` and `mode`, linked to the in-repo export at a pinned commit, documentation rebuilt from instances on a new `Library` page, the drawn artboards retired after the rollout, and a component sync (at each release, see _Paper component sync_).

## Feature design

**Data model**: none in code. The artifacts are the Paper components, their links, the `Library` page, `registry.md`, the copies of the component exports in `components/`, the parity tables and the run ledger. The repo changes are `AGENTS.md`, spec 0001's invariant, the scope and this spec.

### Component rules

These hold for every Paper component that mirrors a DS component, in the pilot and after it.

- **Name**: the code export (`Badge`, `Button`). A compound component is one Paper component named after its namespace export (`Card`) and linked to it; a part callers repeat is an unlinked part component named `<Namespace><Part>` (`MenuItem`), as [spec 0013](../0013-paper-catalog-rollout/index.md) decided. Documentation chrome is named `Doc<Part>` (`DocHeader`, `DocSection`, `DocPropsRow`: Paper takes the name from the function) and never linked.
- **Code props**: the props a designer can set in code that change what is drawn, with the same name, the same values in the same order as the `tv()` variants, and the same default (`defaultVariants`, or the component's own default). Booleans stay booleans (`disabled`, `loading`, `fullWidth`). Props that change only behavior (`onClick`, `type`, `asChild`) are left out and listed in the API table.
- **Content**: `children` defaults to the copy of the meta's default story (`Draft` for Badge, `Button` for Button), so an instance placed with no props is recognizable. When the code's content is text, `children` is a `string` prop drawn in a styled `Label` span, because Paper text inherits neither color nor font from a frame (pilot finding); otherwise it is a slot. Named parts that a caller composes in code (icons, a field's helper text) are named slots.
- **Design only props**, always last, in this order, each with a JSDoc that starts with "Design only":
  - `state?: 'rest' | 'hover' | 'active' | 'focus-visible'` (default `rest`) on interactive components: what the pointer or keyboard does in the browser. A state the code ignores keeps doing nothing (Button `disabled` with `state="hover"` draws the disabled look, as `enabled:hover:` does).
  - `mode?: 'light' | 'dark'` (default `light`) on every component: picks the light token or its `-dark` twin. In code the mode comes from `data-mode` and `prefers-color-scheme`.
- **Tokens**: written in full as string literals, one per mode, for example `dark ? 'var(--tq-color-fg-muted-dark)' : 'var(--tq-color-fg-muted)'`, so the binding audit and a search after a token rename find every reference.
- **Structure**: the same elements for every prop value (only styles and conditional parts change), as Paper's guide asks, so overrides and `$id`s survive a variant switch. Keep every `$id` when updating a component.
- **No overrides on documentation artboards**: a cell that props and slots cannot draw means the component is missing a prop or a slot; fix the component (and record it), never the instance.

### Pilot API

**Badge** (from `badge.variants.ts` and `badge.tsx`):

| Prop       | Paper type                                                            | Default   | Source          |
| ---------- | --------------------------------------------------------------------- | --------- | --------------- |
| `tone`     | `'neutral' \| 'positive' \| 'warning' \| 'negative' \| 'informative'` | `neutral` | `tv()` variants |
| `size`     | `'sm' \| 'md'`                                                        | `md`      | `tv()` variants |
| `children` | `string`                                                              | `Draft`   | meta `args`     |
| `mode`     | `'light' \| 'dark'`                                                   | `light`   | design only     |

No `state`: Badge is static (no role, not focusable).

**Button** (from `button.variants.ts` and `button.tsx`):

| Prop        | Paper type                                                       | Default   | Source                                |
| ----------- | ---------------------------------------------------------------- | --------- | ------------------------------------- |
| `variant`   | `'primary' \| 'secondary' \| 'neutral' \| 'negative' \| 'ghost'` | `primary` | `tv()` variants                       |
| `size`      | `'sm' \| 'md' \| 'lg'`                                           | `md`      | `tv()` variants                       |
| `fullWidth` | `boolean`                                                        | `false`   | `tv()` variants                       |
| `loading`   | `boolean`                                                        | `false`   | `ButtonProps`                         |
| `disabled`  | `boolean`                                                        | `false`   | native `button` (`disabled:` classes) |
| `children`  | `string`                                                         | `Button`  | meta `args`                           |
| `state`     | `'rest' \| 'hover' \| 'active' \| 'focus-visible'`               | `rest`    | design only                           |
| `mode`      | `'light' \| 'dark'`                                              | `light`   | design only                           |

Left out: `asChild`, `type`, `onClick` (behavior only). The spinner is drawn static.

### State inventory (instances and parity)

The cells of the current `Badge` and `Button` artboards, now as instances, with the copy of the stories:

- **Badge**: the five tones at `md` (`Default` "Draft", `Positive` "Active", `Warning` "Pending", `Negative` "Failed", `Informative` "New"); `Sizes` (sm and md for each tone, as the story renders them); `Count` (as the story renders it, the hidden context left out of the drawing as today).
- **Button**: variant × state, five variants (`primary`, `secondary`, `neutral`, `negative` with "Delete", `ghost`) by six columns (rest, hover, active, focus visible, disabled, loading with "Saving"); `Sizes` (as the `Matrix` render); `FullWidth`.

### Artboard content and placement

- **Page**: `Library`, created by the run (planned after the `Components` page; `create_page` adds it after the active page, and its order is the maintainer's to set, see the rationale's _Pilot findings_). Its four artboards sit in a row, light at y 0 and dark below, as on the Components page.
- **Template**: the existing `Badge` and `Button` artboards (header with eyebrow, title, description and import snippet; sections; props table), with the chrome as `DocHeader`, `DocSection` and `DocPropsRow` instances. The eyebrow numbers and copy are those of the current artboards.
- **Doc components**: each takes `mode` and the text it shows as props or slots; their values come from the current artboards' `get_computed_styles`, bound to tokens.

### Procedure

Spec 0002's _How_ steps (as `AGENTS.md` _Paper artboards_ has them) with these changes:

1. **Baseline**: `main` pinned; `tokens:paper:diff` exits 0; `get_basic_info` of every page, and a `get_jsx` text hash (or 1x PNG hash where the JSX is inline) of every artboard on `p-4-0`; `get_basic_info` shows no components. **Storybook measurement**: Badge and Button stories at the pinned SHA, light and dark.
2. **Write plan**: the components' code, the links, the page, the artboards, the cells and the expected calls, shown in full before any write.
3. **Pilot**: `DocHeader`, `DocSection`, `DocPropsRow` and `Badge` (components), the `Library` page, the `Badge` light artboard; binding audit, API table, parity for the light cells; the maintainer's review (AC-10). Recheck the baseline plus exactly the pilot's nodes and components.
4. **Rest**: `Badge · Dark`, then `Button` (component, link, both artboards), parity in both modes.
5. **Close**: the maintainer's review, scope audit (AC-11), the sync rehearsal (AC-12), `finish_working_on_nodes` with the four artboard IDs, then a docs PR with the ledger summary, the parity tables, the API tables and `registry.md`.

**Tools** in this run: those of spec 0002, plus `create_page` (once, for `Library`), `write_jsx_component`, `set_component_link`, `write_jsx` (instances and chrome, into the page or a ledger node), `update_props` and `reset_overrides` (only on ledger instances). Reads as needed (`get_jsx_component`, `export_jsx_component`, `get_tree_summary`, `find_nodes`, `get_computed_styles`, `get_screenshot`). A component's ID enters the ledger when the run creates it; the run edits only components in its ledger.

### Paper component sync

After this spec, a component listed in `registry.md` is kept in step with the last published release the way the token sync keeps tokens (the steps are in `AGENTS.md`). Both syncs run together at each release, when the `chore: release` PR merges; a Paper run that needs something merged but not yet released first runs them on demand, and its gate (Paper equals its pinned base) does not change. In short: on the release SHA, for each registry row, `git diff <commit> -- packages/react/src/components/<name>/` (stories and tests excluded; the folder, not only the linked file, because styles live in `<name>.variants.ts`); an empty diff means nothing to do. Otherwise the agent shows the maintainer the planned component edit (Paper's breaking change steps when a prop is renamed, removed or retyped: add, move the uses, remove), applies it with `write_jsx_component` keeping every `$id`, sends the full link back with the new commit and `version`, measures again the parity rows the change touches, updates `registry.md` and saves the component's export to `components/`. After a token sync that renames or deletes a token, the same run searches every registry component's code for the old names.

### Parity

As spec 0002 (rows per story, checkpoint, mode, part and property; normalization; results), measured on the instances of the `Library` artboards. Negative control: in the comparison input only, replace the Paper background of the `primary` rest Button with the value of `color.bg.surface`; it must report a DIFF in both modes.

**Value sourcing**:

| Action | Value produced or displayed         | Source                                                              |
| ------ | ----------------------------------- | ------------------------------------------------------------------- |
| Write  | prop names, values, order, defaults | `<name>.variants.ts`, `<name>.tsx`, meta `args`                     |
| Write  | styles per prop value               | the `tv()` classes mapped to tokens through `theme.css` at the SHA  |
| Write  | design only `state` styles          | the `hover:`, `active:`, `focus-visible:` classes of the variants   |
| Write  | dark token per reference            | the light name plus `-dark` (spec 0001)                             |
| Write  | link fields                         | `git rev-parse --short=8`, `git remote get-url origin`, the export  |
| Draw   | cells and copy                      | _State inventory_, the stories                                      |
| Draw   | chrome copy, eyebrows, Props copy   | the current `Badge` (`3OS-0`) and `Button` (`IB-0`) artboards       |
| Parity | code value and Paper value          | Storybook at the pinned SHA, `get_computed_styles` of the instances |

**Key invariants**:

- Paper is a mirror, never a source. Code and the DTCG tokens are the source of truth; nothing in `packages/`, `apps/` or CI depends on Paper, and no code is generated from it. The one existing exception, spec 0001's token payload and diff, is isolated in `scripts/paper-tokens*.ts` and can be removed.
- Each registry component's `export_jsx_component` is saved, unformatted, in `components/<name>.tsx` at the end of every run and component sync, so the design is versioned in git and a change made in Paper shows as a diff.
- An API drift check, if one is ever built, reads the Paper export through an adapter into a neutral JSON and is never a required CI check.
- Storybook is the canonical documentation; the `Library` page is the design view, not the reference.
- Tokens are defined only in code and reach Paper only through the token sync; components reference them, never define them.
- A Paper component that mirrors a DS component never has a prop the code lacks, except `state` and `mode` (and, on a part component, the design only props of spec 0013 _Part components_).
- Every token reference in component code is a full literal name.
- Documentation artboards on `Library` carry no overrides.
- The drawn artboards, the other pages and the tokens are not written by this run.
- The registry, the links and Paper agree on each component's commit.

**Security model**: no data and no secrets; the Paper MCP runs with the maintainer's account. Writes are limited by AC-2, the tool list and the ledger. The link carries only the public repo URL and paths.

**Configuration required**: none.

## Build plan

1. Docs PR (this spec, `AGENTS.md`, spec 0001, scope), merged, satisfies **AC-1** and gate (1) of **AC-2**
2. Paper run: baseline, Storybook measurement, write plan approval, satisfies **AC-2**
3. Pilot: doc components, `Badge` with its link, `Library`, `Badge` light, audit, API table, light parity, review, satisfies **AC-3** to **AC-6**, **AC-9**, **AC-10** for Badge
4. `Badge · Dark`, then `Button` and its two artboards, parity in both modes, satisfies **AC-3** to **AC-9** for both
5. Review, scope audit, sync rehearsal, close, satisfies **AC-10** to **AC-12**
6. Docs PR: ledger summary, `registry.md`, parity and API tables, scope ticks

## Consequences

**Positive**:

- One definition per component: a design change is made once, every cell follows.
- Paper's props are the code's props, so a design reads as code (`variant="ghost" size="sm"`).
- The link and its commit turn "did the code change since Paper?" into a `git diff`.
- Light and dark, and every interactive state, come from one definition, which ends the duplicate drawings of spec 0002.
- The doc chrome becomes components, so every later artboard has the same header, sections and props table.

**Negative / tradeoffs**:

- Paper components are in public beta; tools and behavior can change. The registry and the ledger keep a run recoverable.
- The link does not sync anything by itself; the component sync depends on discipline at each release.
- `state` and `mode` exist only in Paper; a reader must know they are design only (their JSDoc says so).
- A component's code is a hand translation of the `tv()` classes into inline styles; the parity tables, not the link, prove they match.
- Overlays and other stateful parts can be drawn only in a fixed state.
- Two copies of Badge and Button docs (drawn and instances) coexist until the retirement.

**Neutral**:

- The drawn artboards stay as they are until the retirement feature; spec 0011's Paper run still draws on `p-4-0` under spec 0002.
- Spec 0011 changes Badge (`emphasis`, `dot`); after its code PR merges, those props reach the Paper component through the component sync, which is that procedure's first real use.

## Follow-up

- [ ] Rollout: the rest of the catalog as components (controls, then compositions with slots, then overlays in a fixed open state), with the decision on compound parts and their links (scope feature 14)
- [ ] Retirement: once every DS component has its `Library` artboards, rename the `Components` page to `Archive · Drawn artboards` and move it after a divider, with the maintainer's approval; nothing is deleted (scope feature 14)
- [ ] API drift check (deferred on 2026-12-18, see the scope's _Deferred_): a `components:paper:diff` script that compares each registry component's props, read from the saved export through an adapter into a neutral JSON, with the `tv()` variants and props interface at a SHA, exit 0 equal, 1 drift, 2 error; never a required CI check. Comes back when the Paper catalog passes about 8 components, or when someone besides the maintainer edits components in Paper

## Rationale

Reasoning and options: see [rationale.md](rationale.md).
