# 0013. Paper catalog rollout

**Date**: 2026-12-19
**Status**: Retired
**Amended**: 2026-12-26, retired with [spec 0012](../0012-paper-components/index.md). Every run in the rollout list is done; AC-7 is dropped, so the `Components` page stays as it is.
**Amended**: 2026-12-19, the RadioGroup run's three rule proposals, approved by the maintainer (context props on part components, placing a new artboard, story markup in cells)

## Summary

Spec 0012 set the rules for Paper components and ran the pilot (Badge and Button). This spec covers the rest of the catalog (scope feature 14). Every other exported DS component becomes a linked Paper component with `Library` artboards in light and dark: Input, Textarea, Checkbox, Switch, Radio Group, Field, Card, Alert, Tabs, Tooltip, Popover, Select, Dialog and Menu. Badge also gets cells for what 0.9.0 added (`emphasis`, `dot`, icon). Spec 0012 left three questions open, and this spec decides them:

- **Compound parts:** how compound parts are named and linked.
- **Composed content:** how slots carry it.
- **Overlays:** how overlays are drawn.

The maintainer asked for one component per thread, so each run is one component, and runs go in parallel. That parallelism needs new rules for a shared file: a fixed place on the page for each component, a baseline and scope audit that ignore the other runs' new nodes, and per-component files in the repo. Retiring the drawn `Components` page stays the last step and needs the maintainer's approval.

## Requirements

**User stories**:

- As the DS maintainer, I want every exported component in Paper as a linked component, so that the design file mirrors the whole catalog and no longer depends on drawn copies.
- As the designer, I want compound components (Card, Menu, Tabs…) to expose their parts as props, slots and part components, so that I can build a screen from them the way a developer composes them in code.
- As an agent running one component, I want a fixed place, a fixed set of files and an audit limited to my own run, so that I can work in parallel with the other runs without conflicts and without restarting when another run writes.

**Acceptance criteria**:

- **AC-1**: This docs PR (this spec, the `AGENTS.md` pointer and the 0012 naming rule) is merged before any rollout write.
- **AC-2**: Each run follows `AGENTS.md` _Paper components_ (run) and spec 0012's _Component rules_, with the changes in _Parallel runs_ below. Its gates are: this spec merged; `tokens:paper:diff` on a fresh `get_tokens` export exits 0 at the run's pinned `main` SHA; the standing approval below.
- **AC-3**: For each component in _Rollout list_: one Paper component named after the namespace export, linked as _Compound parts_ says, plus its part components. Each has a row in [0012's registry](../0012-paper-components/registry.md), and its export is saved in `../0012-paper-components/components/<name>.tsx` (part components in `<name>-<part>.tsx`).
- **AC-4**: For each component: `Library` artboards `<Component>` and `<Component> · Dark` at the column _Placement_ gives. Every cell is an instance whose look comes only from props and slots, and `get_tree_summary` shows no `[override]` inside an instance.
- **AC-5**: For each component: a binding audit (spec 0012 AC-5), an API table and a list of its part components in `runs/<name>.md`. A parity table ([`<name>.md`](https://github.com/renonreis/triquetra-design-system/tree/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity)) covers every story cell in both modes against Storybook at the pinned SHA, with a negative control that reports a DIFF.
- **AC-6**: For each run: the scope audit of _Parallel runs_ passes, and `finish_working_on_nodes` is called with the run's artboard IDs only.
- **AC-7**: When every component has its row and artboards, the `Components` page is renamed `Archive · Drawn artboards` and moved after a divider, but only with the maintainer's explicit approval. Nothing is deleted.

## Decision

**Chosen option**: one run per component, in parallel. Each run creates one linked Paper component per namespace export, part components for the parts callers repeat, and overlays drawn from the Root's `open` prop.

| Question         | Pick                                                                                                                                                                  | Runner up                                                                                                 | Why the pick                                                                                                                                                                                                                                                    |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Compound parts   | One component per namespace (`Card`), linked to the namespace export. Parts a caller repeats (`Menu.Item`) become unlinked part components named `<Namespace><Part>`. | One Paper component per part (`CardRoot`, `CardHeader`…), each unlinked or all linked to `Card`.          | Paper links one export name, and `Card` is that export. A per-part split would add about 60 components for parts used once. A dot can't be part of a Paper component name (Paper takes the name from the function), so `<Namespace><Part>` is the closest form. |
| Composed content | Text parts become `string` props. Free content parts become named slots. Repeated parts become slots filled with part instances.                                      | All parts as slots.                                                                                       | It matches the pilot finding (text needs styled props) and keeps a placed instance recognizable.                                                                                                                                                                |
| Overlays         | The Root's `open` prop (code default `false`) draws the content in flow, at the default placement. The trigger is a named slot.                                       | A component that draws only the open content surface, with the trigger as a separate instance next to it. | `open` is a real Root prop, so nothing is added to the API, and one instance shows both states.                                                                                                                                                                 |
| Execution        | One thread per component, run in parallel, in two waves.                                                                                                              | One sequential run.                                                                                       | The maintainer asked for it (2026-12-19). Field waits for Input and Textarea, because `Field.Input` is `Input`.                                                                                                                                                 |

## Feature design

### Rollout list

The wave decides when a run starts; the column is its place on `Library`. Badge (column 0) and Button (column 1) are already done.

| Wave | Component  | Namespace export | Column |
| ---- | ---------- | ---------------- | ------ |
| 1    | Input      | `Input`          | 2      |
| 1    | Textarea   | `Textarea`       | 3      |
| 1    | Checkbox   | `Checkbox`       | 4      |
| 1    | Switch     | `Switch`         | 5      |
| 1    | RadioGroup | `RadioGroup`     | 6      |
| 2    | Field      | `Field`          | 7      |
| 1    | Card       | `Card`           | 8      |
| 1    | Alert      | `Alert`          | 9      |
| 1    | Tabs       | `Tabs`           | 10     |
| 1    | Tooltip    | `Tooltip`        | 11     |
| 1    | Popover    | `Popover`        | 12     |
| 1    | Select     | `Select`         | 13     |
| 1    | Dialog     | `Dialog`         | 14     |
| 1    | Menu       | `Menu`           | 15     |
| 2    | Badge      | (existing `Ca4`) | 0      |

Wave 2 starts when its inputs are merged:

- **Field:** starts when the Input and Textarea rows are on `main`.
- **Badge:** starts when the 0.9.0 component sync (another thread) is on `main`. The Badge run only adds the missing cells (Strong, Dot, With icon) to its two existing artboards; `Ca4` itself changes only through a component sync.

### Compound parts

- **Root component:**
  - One Paper component per namespace export, named after it (`Card`, `Menu`, `RadioGroup`).
  - It is linked with `exportName` set to the namespace (`Card`) and `filePath` set to `<name>.tsx`; the other link fields are as in `AGENTS.md`.
  - It draws every part that appears once (the root, header, title, description, indicator, label, control, trigger, positioner surface).
- **Props, in this order:**
  1. The Root's props that change the drawing, in `tv()` order.
  2. The props of parts a caller sets once (for example Dialog `size`).
  3. Text parts, as `string` props named after the part (`title`, `description`, `label`, `helperText`). An empty string hides an optional part, as leaving it out does in code.
  4. `state`, then `mode`.
- **Slots:**
  - Free content parts (`Card.Body`, `Card.Footer`, `Dialog.Body`, `Popover.Footer`) are named slots, filled by default with the default story's content.
  - Other DS components go into slots as instances of registry components (Button, Badge, Input…), never as drawings.
  - When code passes the root's state to a slotted component through context (Ark Field gives `invalid`, `disabled` and `readOnly` to its control), the slot's default instance takes those props from the root's own props, so the root's cells follow code with no override. An instance the caller puts in the slot sets them itself.
- **Part components:**
  - **What gets one:** a part that callers repeat with their own props, such as `Menu.Item`, `Menu.ItemGroupLabel`, `Menu.Separator`, `Select.Item`, `Tabs.Trigger`, `RadioGroup.Item` and `Checkbox` inside `Checkbox.Group`.
  - **Name and link:** `<Namespace><Part>` (`MenuItem`, `TabsTrigger`), unlinked, because Paper can't link `Menu.Item`. The registry lists each one with `part of <Namespace>`.
  - **Where it goes:** the root has a slot (`children` or a named one) whose default holds part instances built from the default story.
  - **Props:** the part's own code props, in `tv()` order (`disabled`, `value` when it changes the drawing). Then the design only props, for what code gives the part through context instead of props:
    1. One boolean, when code derives the part's look from the root's value through Ark context: `selected` (Tabs, Select) or `checked` (RadioGroup).
    2. The root props the part reads through context (RadioGroup's `size` and `readOnly`, Tabs' `variant`, `size` and `orientation`, Select's `size`, Menu's `open`), with the root's names, values and defaults. The root's default slot passes its own values to the part instances it holds.

    Then `state` and `mode`. A highlighted item is `state="hover"`. These are the only exceptions to "no prop the code lacks" besides `state` and `mode`. Each one's JSDoc starts with "Design only" and names the context code takes it from.

### Overlays

Tooltip, Popover, Menu, Select and Dialog follow these rules:

- **Open state:**
  - `open?: boolean` mirrors the Root prop, with the code default `false`.
  - When `open` is true, the component draws the content in flow, at the code's default placement and offset (Tooltip above the trigger, the others below it). Dialog is the exception: it draws its backdrop as the instance's own box, with the content centered.
  - Positioner and Portal are not drawn. Positioning props are behavior: they go in the API table, not in Paper.
- **Trigger:**
  - Where code takes the trigger from the caller (`Tooltip.Trigger`, `Popover.Trigger`, `Menu.Trigger`, `Dialog.Trigger`), the trigger is a named slot, `trigger`, filled by default with the default story's trigger as a Button instance.
  - Select draws its own trigger, because the trigger is a Select part.
- **Library cells:** cells set `open` to true wherever the story shows the content. A Dialog cell is sized to the backdrop.

### Placement

- **Columns:** component column `k` sits at x = 1520 × k on `Library` (page `Pa9`). The light artboard is at y 0. The dark artboard is at y 3000, or at the first multiple of 1000 that leaves at least 80 px below the light artboard when the light one is taller than 2920 px.
- **Artboards:** 1440 px wide, height `fit-content`, built from the same `DocHeader`, `DocSection` and `DocPropsRow` instances as the pilot.
- **Creating an artboard:** `create_artboard` ignores `left` and `top` and picks its own empty spot, which can be in another run's column. In the next call, before its first `write_jsx`, the run moves the new artboard to its column with `update_styles` (`left`, `top`).
- **Story markup:** markup a story adds around the component, not part of it (such as an error paragraph under a RadioGroup in a form), is drawn in the cell as a plain doc text layer named `… (story markup)`, bound to tokens like a component. The parity measures it like a part.
- **Doc components:** no run edits them, and no run creates new ones. A doc layout the three can't draw is reported as a rule proposal.

### Parallel runs

These rules change spec 0012's _Procedure_ and `AGENTS.md` (run), and only in the places below:

- **Approval:** the maintainer approved every rollout run in advance, with no per-run review: "pode fazer em todos que temos, um componente por thread" (2026-12-19), on top of the standing "não precisa esperar o meu ok, se a CI ficou verde, só vai". A run shows its write plan to the maintainer and goes on. The maintainer reviews the artboards whenever they choose; a change goes in the component, never in an override, under a later sync or run.
- **Pin:** a run pins `main` at its start. Before the first write it checks again only what it depends on:
  - its component folder: `git diff <pin> origin/main -- packages/react/src/components/<name>/` is empty;
  - the tokens: `contentHash.tokens` is unchanged and the token diff exits 0;
  - the Doc components and registry components it uses: `get_jsx_component` text is unchanged;
  - its column on `Library`: empty.

  Other runs' commits, components and artboards are not drift.

- **Baseline and scope audit:** the baseline covers the `Components` page (the pilot's inventory and hashes method), the other pages' inventories, `contentHash.tokens`, the code of the Doc components and every registry component the run doesn't own, and the run's column. At the close, all of these are unchanged, and the run's only new things are its components and its two artboards. Nodes and components that other rollout runs create are listed in the audit, but they are not a failure. Text compared byte for byte (`get_jsx_component`, `get_tokens`, `export_jsx_component`) is saved from the tool result the session recorded (in Claude Code, the `tool_result` text in the session's `.jsonl` transcript), never retyped.
- **Ledger:** each run keeps its own ledger and writes only to nodes and components in it. It never moves, renames or edits a node outside its column, and never calls `finish_working_on_nodes` without IDs.
- **Errors:** after a write that times out or errors, the run reconciles read only against its ledger. If the call fully applied, or fully didn't, the run records that and goes on. A partial or unclear result stops the run, and the run reports it.
- **Measurement:** Storybook at the pinned SHA, from one of two sources:
  - **Published Storybook:** `triquetra.renon.dev`, when the newest successful `CI` run on `main` (`gh run list --branch main --workflow CI`) has a head SHA whose `git diff` to the pin is empty for the component folder and `packages/react/tokens/`.
  - **Local build:** otherwise, a `pnpm build-storybook` in the run's worktree, served statically on port 6100 + column. No run starts `pnpm dev` or Docker.
- **Code:** a run never changes `packages/` or `apps/`. Paper draws what the code renders. A code bug seen on the way is recorded in `runs/<name>.md` as a follow up.
- **Repo files:** each run opens its own docs PR (branch `feat/paper-<name>`) with only these files:
  - `docs/specs/0012-paper-components/components/<name>*.tsx` (the exports, unformatted);
  - the parity table, `<name>.md` in [spec 0012's parity folder](https://github.com/renonreis/triquetra-design-system/tree/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity);
  - `docs/specs/0013-paper-catalog-rollout/runs/<name>.md` (the API table, part components, binding audit, overlay or slot notes, findings, rule proposals and ledger summary);
  - its rows in `docs/specs/0012-paper-components/registry.md`.

  A conflict in `registry.md` is resolved by keeping every row, sorted by component. A run doesn't edit `AGENTS.md`, `docs/scope/` or any spec text. Rule proposals are folded in by a later docs PR.

### Parity

As spec 0012 (spec 0002's rows, normalization and results), measured on the instances. The negative control is the run's choice, recorded in its parity file: one value changed in the comparison input only, which must report a DIFF in both modes. Part components are measured through the root's cells.

- **Interaction stories:** a story whose `play` function changes the state is drawn in the state the story asserts at its end. The parity file says how the measurement reached that state (for example, the DOM steps run after `play`).
- **Positions next to text:** normalization compares the gap between parts, not glyph advance widths, which Paper rounds.

**Value sourcing**:

| Action | Value produced or displayed       | Source                                                              |
| ------ | --------------------------------- | ------------------------------------------------------------------- |
| Write  | props, part components, slots     | `<name>.tsx`, `<name>.variants.ts`, the meta `args`, the stories    |
| Write  | styles per prop value             | the `tv()` classes mapped to tokens through `theme.css` at the pin  |
| Write  | link fields                       | `git rev-parse --short=8 <pin>`, the namespace export in `index.ts` |
| Draw   | cells, copy, eyebrow, Props table | the stories, and the component's drawn artboard on `Components`     |
| Parity | code value and Paper value        | Storybook at the pin, and `get_computed_styles` of the instances    |

**Key invariants**:

- Everything in spec 0012's key invariants still holds.
- A run writes only to its own ledger and its own column.
- Part components are never linked, and they have no prop the code lacks except `selected` or `checked` (when Ark derives it), the root props they read through context, `state` and `mode`.
- Nothing in `packages/` or `apps/` changes in a rollout run.

**Security model**: as spec 0012.

**Configuration required**: none.

## Build plan

1. **This docs PR** (this spec, the `AGENTS.md` pointer, the 0012 name rule), merged. Satisfies **AC-1**.
2. **Wave 1:** one thread per component, in parallel. Each run creates its components and artboards and opens a docs PR, merged when CI is green. Together they satisfy **AC-2** to **AC-6** for those components.
3. **Wave 2:** Field and Badge, under the same ACs.
4. **Close:** `verify.md`, the scope ticks, the rule proposals folded in, and the retirement proposal, applied only with the maintainer's approval (**AC-7**).

## Follow ups

- [ ] Retirement of the `Components` page (AC-7), with the maintainer's approval
- [ ] Fold the runs' rule proposals into spec 0012's _Component rules_ and `AGENTS.md` (the RadioGroup run's three are folded into this spec)
