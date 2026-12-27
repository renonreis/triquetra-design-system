# Verify: Icons & Emphasis (PR B) · spec 0011 · updated 2026-12-19 · verified on `72fc800` (local Storybook build and CI; later commits are baselines and docs)

_Steps derived from spec 0011 acceptance criteria. PR A (icon swap, AC-4 to AC-6, AC-14) and the Paper run (AC-1, AC-10) were verified in their own PRs, #105 and #107._

## UI (real Chromium, light and dark, the stories as tests)

- [x] `Badge` · `Strong` → five tones in `md` and `sm` fill with `bg-strong` and `fg-on-strong` (`bg.inverse` and `fg.inverse` for `neutral`), same height as soft → AC-7
- [x] `Badge` · `Dot` → the dot is decorative (`aria-hidden`), before the text, in the text color, soft and strong, both sizes → AC-8
- [x] `Badge` · `WithIcon` → a direct `svg` child is 16 px at `md` and 12 px at `sm` (checked in `play`) → AC-8
- [x] `Alert` · `Strong` → five tones fill; the tone icon follows the text color → AC-7
- [x] `Menu` · `IndicatorClosed` → the chevron sits inside the trigger, `data-state="closed"`, `aria-hidden`; the trigger is named "Actions" → AC-9
- [x] `Menu` · `WithIcons` → opened as a pointer opens it; the chevron turns 180° (`data-state="open"`); item icons are 16 px → AC-9
- [x] a11y addon in `error` mode on every story, light and dark → AC-11

## Commands

- [x] `pnpm --filter @renonreis/triquetra exec vitest run src/components/badge src/components/alert src/components/menu` → 127 tests pass. They cover strong classes per tone (with the soft ones merged away), the dot, icon sizing, and the Indicator (ref, props, `asChild`, children, `data-state`, the trigger's name), plus axe on every new state.
- [x] Twelve mutations, each makes a test fail:
  - strong positive Badge with soft colors;
  - dot not hidden; dot inverted;
  - `sm` icon size dropped; icon `shrink-0` dropped;
  - Alert ignoring `emphasis`; strong neutral Alert soft;
  - the Indicator's `aria-hidden` overridable by the caller;
  - no default chevron; no turn;
  - item icon sizing dropped;
  - the Indicator's `className` not merged.

  → AC-7 to AC-9, AC-11

- [x] `pnpm test` → 473 package tests and 364 story tests pass (light and dark) → AC-11
- [x] `pnpm lint`, `pnpm typecheck`, `pnpm build-storybook` → pass
- [x] CI `Visual regression` (Playwright Docker image) → the 12 new baselines (Badge `Strong`, `Dot`, `WithIcon`; Alert `Strong`; Menu `IndicatorClosed`, `WithIcons`; light and dark) from the `visual-report` of `a8bda91`, each reviewed, with no existing baseline changed by the components; then the `Foundations/Icons` baselines for the caption change; then compare mode passes → AC-11
- [x] Open the parity table [`icons-emphasis.md`](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0011-icons-status-emphasis/parity/icons-emphasis.md) → 1230 of 1230 rows `match`, negative control DIFF in both modes → AC-12
- [x] `.changeset/icons-status-emphasis.md` → a `minor` entry (`emphasis`, `dot`, `Menu.Indicator`, `MenuIndicatorProps`) → AC-13
- [x] `git diff origin/main -- packages/react/tokens` → empty (the tokens shipped in #102)

## Acceptance criteria coverage

- AC-1 to AC-3, AC-10: tokens PR #102, token sync and Paper run (#107, `rationale.md`).
- AC-4 to AC-6, AC-14: PR A (#105).
- AC-7 to AC-9, AC-11 (PR B), AC-12, AC-13: the steps above.
