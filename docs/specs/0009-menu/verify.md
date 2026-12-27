# Verify: Menu · spec 0009 · updated 2026-12-17 · verified on `0ed21e9` (PR Storybook preview and CI; later commits are baselines and docs)

_Steps derived from spec 0009 acceptance criteria._

## UI (real Chromium, light and dark, the stories as tests)

- [x] Closed → no list in the DOM; the trigger has `aria-haspopup="menu"` and `aria-expanded="false"` → AC-6, AC-7, AC-8
- [x] `Keyboard` → Enter opens on "Edit"; ArrowDown skips "Archive" and stops at "Delete"; Home, End, "d" to "Duplicate"; Tab and Shift+Tab keep focus on the list; Enter runs `onSelect` with `duplicate`, closes, focus on the trigger → AC-7
- [x] `ArrowOpen` → ArrowDown opens on "Edit", ArrowUp on "Delete", Space on "Edit"; Escape returns focus → AC-7
- [x] `Pointer` → a click opens with no highlight; "Archive" does nothing; "Duplicate" runs, closes, focus returns → AC-7
- [x] `KeepOpen`, `OutsideClick` → `closeOnSelect={false}` keeps it open; a press outside closes it → AC-7
- [x] `Nested` → in a Dialog, Escape closes only the menu, focus returns to its trigger, a second Escape closes the dialog → AC-7
- [x] `Overflow` → 40 items stay inside the viewport and scroll; End scrolls "Project 40" into view → AC-9
- [x] `Narrow` at 320 × 568 → `bottom-start`, 304 px wide, 8 px from both sides, no sideways page scroll → AC-9
- [x] Visual stories → `bottom-start`, 7 to 9 px below the trigger, start edges within 1 px; shown as a pointer opens the menu (no list focus ring) → AC-11
- [x] Maintainer approved both Paper artboards on 2026-12-17, before the run closed → AC-5

## Commands

- [x] `pnpm --filter @renonreis/triquetra exec vitest run src/components/menu` → 24 tests pass. Nine mutations of `menu.tsx` (`tabIndex`, disabled link guard, caller `onClick`, `lazyMount`, `unmountOnExit`, `fitViewport`, positioning merge order, portal, default placement): each makes a test fail except the default placement, which equals Ark's own default (`bottom-start`) → AC-6 to AC-9, AC-11
- [x] Menu stories (`vitest run` in `apps/storybook`) → 24 pass (12 stories × light and dark), 3 runs in a row → AC-11
- [x] CI `Visual regression` (Playwright Docker image) → the 8 Menu baselines taken from its `visual-report` and reviewed, then 306 pass in compare mode, no other baseline changed → AC-10, AC-12
- [x] `git diff origin/main -- packages/react/tokens` → empty → AC-10
- [x] Open the parity table [`menu.md`](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0009-menu/parity/menu.md) → 650 of 652 rows `match`, negative control DIFF in both modes; the 2 `groups` start edge rows (0.5 px sub-pixel snap) accepted as a `deviation` by the maintainer on 2026-12-17 → AC-13
- [x] `.changeset/menu.md` → a `minor` entry → AC-14

## Destructive item (2026-12-27)

- [x] `Destructive`, `DestructiveHighlighted` and `DestructiveDisabled` in light and dark → text and icon equal `status.negative.fg` at rest and highlighted, `fg.disabled` when disabled; "Approve" keeps `fg.default` → AC-15
- [x] `vitest run src/components/menu tokens/contrast.test.ts` → pass; `status.negative.fg` on `bg.subtle` measures 7.43:1 in light and 6.02:1 in dark → AC-15
- [x] Menu docs page → "Which tone" says that color alone is not enough and the label must name the action → AC-15
- [ ] CI `Visual regression` → 6 new baselines (3 stories × light and dark) taken from its `visual-report` and reviewed, no other baseline changed → AC-15

## Acceptance criteria coverage

- AC-1 to AC-5: Paper run, recorded in `rationale.md` (run ledger summary).
- AC-6 to AC-14: the steps above.
- AC-15: _Destructive item_.
