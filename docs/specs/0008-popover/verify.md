# Verify: Popover · spec 0008 · updated 2026-11-24 · verified on `cd98e46` (Storybook built in Docker; later commits are tests, baselines and docs)

_Steps derived from spec 0008 acceptance criteria. `/check verify` runs these; `/test` locks the durable ones._

## UI / manual (real Chromium, light and dark, no console errors)

- [x] `Interaction` closed → no popover content in the DOM; the trigger has `aria-haspopup="dialog"` and `aria-expanded="false"` → AC-6, AC-7, AC-8
- [x] Tab to the trigger, then Enter, then Space → each opens the panel in a portal, `role="dialog"`, not modal, focus on "Copy link" with a visible ring; Escape removes it and returns focus → AC-6, AC-7
- [x] Click opens, a second click closes; the corner "Close" closes and returns focus; a press on the page closes → AC-7
- [x] The panel is named "Share project" and described by its description → AC-8
- [x] `TabOrder` → real Tab goes "Copy link", "Close", then "Next" after the trigger, and the panel closes → AC-7
- [x] `OutsideClick` → pressing "Elsewhere" closes the panel and keeps focus there → AC-7
- [x] `WithForm` → "Cancel" keeps its name; no repeated popover id → AC-8
- [x] `Nested` → the popover is above the dialog and not hidden from assistive tech; picking in the Select keeps it open; Escape closes only the popover → AC-7
- [x] `Default`, `WithForm`, `Overflow` at 320 × 568 and 320 × 256 → 304 px wide, 8 px from both sides, inside the viewport, no sideways page scroll → AC-9
- [x] Maintainer reviewed both Paper artboards → AC-5 (approved on 2026-11-24; box marked at the maintainer's request on 2026-12-04)

## Commands

- [x] `pnpm --filter @renonreis/triquetra exec vitest run src/components/popover` → 27 tests pass. Eight mutations of `popover.tsx` (asChild label, asChild id, close handler, caller handler, `lazyMount`, `unmountOnExit`, `fitViewport`, positioning merge) each make a test fail → AC-6 to AC-9, AC-11
- [x] `pnpm test` → every story passes in light and dark with the a11y addon in `error` → AC-11
- [x] `pnpm test:visual:docker` (alone) → 292 pass, 8 Popover baselines, no other baseline changed → AC-10, AC-12
- [x] `git diff origin/main -- packages/react/tokens` → empty → AC-10
- [x] Open the parity table [`popover.md`](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0008-popover/parity/popover.md) → every row `match`, negative control DIFF in both modes → AC-13
- [x] `.changeset/popover.md` → a `minor` entry → AC-14

## Anchor (2026-12-27)

- [x] `pnpm --filter @renonreis/triquetra exec vitest run src/components/popover scripts/component-docs.test.ts` → ref, props, `asChild`, axe and the comments → AC-15, AC-17
- [x] `pnpm --filter @triquetra/storybook exec vitest run popover` → `WithAnchor` (8 px from the field, centered on it) and `AnchorInteraction` (focus after Escape and "×", a press on the field closes), in light and dark; the stories without an anchor pass unchanged → AC-15, AC-16
- [x] `pnpm test:package` → the comment on `Popover.Anchor` is in the published types → AC-17
- [ ] Visual regression in CI → new images for `WithAnchor`, and no other image changed → AC-15

## Acceptance criteria coverage

- AC-1 to AC-5: Paper run, recorded in `rationale.md` (run ledger summary).
- AC-6 to AC-14: the steps above. All met.
- AC-15 to AC-17: _Anchor_, above. The images of `WithAnchor` come from CI.
