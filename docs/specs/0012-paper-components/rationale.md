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

Why the link points at the repo file, not only the package: the sync diffs the folder at a commit, which needs `filePath` and `commit`; `importSource` is kept so an agent building an app knows the import. `version` is left out because Paper follows `main` (spec 0001's rule for tokens), which may be ahead of the last release.

Why the sync diffs the folder, not the linked file: the styles live in `<name>.variants.ts`, so a diff of `<name>.tsx` alone misses most visual changes.

Why token names are full literals: a name built from parts (`` `var(--tq-color-${role}-bg)` ``) cannot be found by a search after a token rename, and the binding audit cannot read it. It is unclear whether Paper's `set_tokens` `newName` rewrites `var()` names inside component code (it keeps layer bindings); the sync searches the code either way.

Why no overrides on documentation artboards: the artboards document the component. A cell that needs an override shows a missing prop or slot, which belongs in the component and, if the code lacks it too, in a code question.

Order with other work: the gate is the token diff (Paper equals `main` at the pinned SHA). A token rename merged after the pilot reaches Paper through the token sync, and the component sync then updates the pilot's token names, which tests that path early.

## API parity

_Filled by the pilot run (AC-9): one table per component, code prop next to Paper prop._

## Run ledger summary

_Filled by the pilot run._
