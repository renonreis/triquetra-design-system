# Verify: Alert · spec 0006 · updated 2026-11-24 · verified on `873ec84` (rebased onto `d9e940e` as `a95b2a9`, no code change)

_Steps derived from spec 0006 acceptance criteria. `/check verify` runs these; `/test` locks the durable ones._

## UI / manual

- [x] Open `Components/Alert` → `Default` in Storybook → a `div` 448 × 98 px with the informative colors, an "i" icon (`data-icon="info"`), the title "New version available" in a `p` and a two line description → AC-6, AC-8
- [x] Open `Neutral`, `Positive`, `Warning` and `Negative` → background, border and text equal the tone's tokens; icons `info`, `check`, `warning` and `error` → AC-7, AC-8
- [x] `TitleOnly` → 448 × 54 px, indicator and title only; `WithoutIndicator` → 448 × 78 px, no indicator, content starts 17 px from the left edge → AC-6, AC-8
- [x] Press Tab on every story → focus stays on the body; no alert part has a `tabindex`; the root has no `role` and no `aria-*`; the indicator is `aria-hidden="true"` → AC-7
- [x] Switch every story to dark mode → same geometry; colors equal the dark tokens (neutral border matches its fill, as recorded in the spec) → AC-8, AC-9
- [x] Maintainer reviews the Paper artboards `3UA-0` and `3XM-0` (including the dark neutral border, which matches its fill) → AC-5 (approved as drawn on 2026-11-24; the dark neutral border stays as is)

## Commands

- [x] `pnpm --filter @renonreis/triquetra exec vitest run src/components/alert` → 35 tests pass (defaults, `tone={undefined}`, `alertVariants` slots, block content in the description, tone mapping, icon per tone, custom indicator (stays hidden even with `aria-hidden="false"`), refs and props on every part, `data-part` kept, `className` merge, title `asChild`, no default role, `role="status"` and `role="alert"` passed through, Tab skips it, error outside `Root`, axe for 7 cases) → AC-6, AC-7, AC-9
- [x] `pnpm --filter @triquetra/storybook test` → 278 story tests pass in light and dark, every Alert story included, a11y addon in `error` → AC-9
- [x] `pnpm test:visual:docker` (alone, no other Storybook build running) → 274 pass, 14 Alert baselines, no baseline changed → AC-8, AC-10
- [x] `grep -n "alert" packages/react/src/index.ts` → `export * from './components/alert/index.js'`; `index.ts` of the component exports `Alert`, the five part prop types, `alertVariants` and `AlertVariants` → AC-6
- [x] `git diff origin/main -- packages/react/tokens` → empty: no token and no contrast pair added → AC-8
- [x] `cat .changeset/alert.md` → a `minor` entry for Alert → AC-12
- [x] Open the parity table [`alert.md`](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0006-alert/parity/alert.md) → 504 rows all `match`, negative control DIFF in both modes → AC-11

## Actions area (2026-12-27)

- [x] `pnpm --filter @renonreis/triquetra exec vitest run src/components/alert tokens/contrast.test.ts scripts` → order, props, ring class per tone, axe, the contrast of the ring and of the `ghost` text, and the comments → AC-13, AC-14, AC-15
- [x] `pnpm --filter @triquetra/storybook exec vitest run alert` → `Actions` (12 px), `ActionsNarrow` (320 px), `ActionsTones` (same look as outside) and `ActionsFocus` (ring by keyboard), in light and dark → AC-13, AC-14
- [ ] Visual regression in CI → new images for `Actions` and `ActionsTones`, and no other image changed → AC-15

## Value sourcing

- [x] No `tone` → informative colors and the `info` icon → _Design values_ (`defaultVariants`, `Root` default)
- [x] Every color comes from a semantic token, checked against the token's own computed value in light and dark → `tokens.json`
- [x] No `role` unless the caller passes one → AC-7 (unit tests; Storybook URL args only reach declared controls, so the browser run checked the default only)

## Acceptance-criteria coverage

- AC-1 to AC-4: Paper run, recorded in `rationale.md` (run ledger summary); not repeated here.
- AC-5: met on 2026-11-24. The engineer reviewed both artboards after the close and approved them as drawn, with no change asked. Evidence: HADES review of Paper `3UA-0` and `3XM-0` (JSX, token bindings, icon geometry equal to _Icons_, title and description line counts; neutral text pair 15.04:1 light and 7.76:1 dark; the dark neutral border equals its fill, 1.00:1, accepted as decorative).
- AC-6: Default, TitleOnly, WithoutIndicator, exports, unit tests.
- AC-7: tones and icons, Tab and attribute check, unit tests.
- AC-8: tone checks, dark mode, token diff, Docker suite.
- AC-9: unit and story tests, dark mode.
- AC-10: Docker suite.
- AC-11: parity table.
- AC-12: changeset.
