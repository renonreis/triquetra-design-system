# Verify: Paper components · spec 0012 · updated 2026-12-18 · verified on `8a041d9b`

_Steps derived from spec 0012 acceptance criteria. The run itself is recorded in `rationale.md` (run ledger summary); these are the checks a reader can repeat._

## Paper (read only)

- [x] `get_basic_info` of the file → components `Ca1` DocHeader, `Ca2` DocSection, `Ca3` DocPropsRow, `Ca4` Badge and `Ca5` Button, nothing else; `Badge` and `Button` carry a link → AC-3, AC-6
- [x] `get_jsx_component` `Ca4` and `Ca5` → props in _Pilot API_ order (`state` and `mode` last, with "Design only" JSDoc); link `exportName`, `filePath`, `importSource`, `repoUrl` and `commit` `8a041d9b` equal to the [registry](registry.md) rows, no `version` → AC-3, AC-4, AC-9
- [x] Binding audit of that code → every color a full literal `--tq-color-*` name with its `-dark` twin, no `--tq-brand-*`, no built name, no color literal; literals only as spec 0002 allows (border and outline widths, offsets, `inset: 0`, the 16 px spinner box, `leading-4`/`leading-5` px, the Track's `opacity: 0.25`) → AC-5
- [x] `get_tree_summary` (depth 8) of `Badge`, `Badge · Dark`, `Button`, `Button · Dark` on `Library` → no `[override]` → AC-6
- [x] Dark artboards: every instance has `mode="dark"` on a `--tq-color-bg-canvas-dark` fill; the binding audit finds no light token in dark and no `-dark` token in light → AC-7
- [x] Open the parity tables [`badge.md`](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/badge.md) and [`button.md`](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/button.md) → 308 and 666 rows, all `ok`; each negative control reports one DIFF per mode → AC-8
- [x] Open `rationale.md` → _API parity_ has a table per component, every code prop equal, `state` and `mode` marked design only, left out props listed → AC-9
- [x] Review of the four artboards → the maintainer waived the review stops for this run on 2026-12-18 ("pode seguir, não precisa esperar o meu ok"); the agent reviewed screenshots of all four. A change asked later is made in the component (component sync), never as an override → AC-10
- [x] Scope audit → the 25 `Components` artboards re-exported at 1x have the baseline sha256; `contentHash.tokens` `894f8e09` before and after; the only new things from this run are `Library`, its four artboards and `Ca1` to `Ca5` (spec 0011's own run added `Icons & Emphasis` and its dark sibling on `Components`, outside this run); `finish_working_on_nodes` with the four artboard IDs → AC-11

## Commands

- [x] `git diff 8a041d9b origin/main -- packages/react/src/components/badge/ ':!*.stories.tsx' ':!*.test.tsx'` and the same for `button` → empty → AC-12
- [x] `pnpm --filter @renonreis/triquetra tokens:paper:diff <get_tokens export>` at `8a041d9b` → exit 0 → AC-2
- [x] `grep -n "Paper components" AGENTS.md` → the section with the component rules, the run and the component sync; _Boundaries_ and spec 0001's invariant name it → AC-1

## Acceptance-criteria coverage

- AC-1: docs PR #103 (rules), this PR (rules updated with the pilot findings).
- AC-2: token diff and the waived write plan, in the run ledger summary.
- AC-3 to AC-7, AC-9 to AC-11: Paper reads above.
- AC-8: parity tables.
- AC-12: sync rehearsal command.

## Later decisions (2026-12-18)

- [x] `ls docs/specs/0012-paper-components/components/` → `badge.tsx`, `button.tsx`, `doc-header.tsx`, `doc-section.tsx`, `doc-props-row.tsx`, each the unformatted `export_jsx_component` of its component, read at the close; ignored by ESLint and Prettier so they stay byte for byte
- [x] `grep -n "mirror, never a source" AGENTS.md` and spec 0012 _Key invariants_ → the anti lock in rules; _Paper token sync_ and _Component sync_ run at each release, with the on demand exception; spec 0001's invariant matches
- [x] `registry.md` has a `version` column (`none` until the first release sync); the scope lists the API drift check under _Deferred_
