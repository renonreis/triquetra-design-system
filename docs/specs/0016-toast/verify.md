# Verify: Toast · spec 0016 · updated 2026-12-28

## Acceptance criteria coverage

- [x] AC-1 to AC-3 → `toast.test.tsx`: a call outside React, one before the component is on the page, the three types, the action, the focus that stays
- [x] AC-4 → `toast.test.tsx` with fake timers: 8 seconds, one hour for an error and for each type with an action, and the three pauses (pointer, focus, hidden tab)
- [x] AC-5 → story `Overflow`: six errors on a 320 by 256 px screen, all reachable
- [x] AC-6 → story `Keyboard`, in Chromium, light and dark: also Alt+T with no toast, before the first one and after the last one closes
- [x] AC-7 → `toast.test.tsx` (region, name, roles) and story `OverDialog` (above the backdrop, not hidden, closing a toast leaves the dialog open, Alt+T works after the dialog closes)
- [ ] AC-7, by ear → VoiceOver or NVDA announces a toast once, and an error that comes while something else is being read
- [x] AC-8 → story `Narrow` at 320 px
- [x] AC-9 → every story in light and dark with axe, `contrast.test.ts` for both brands, `tests/preferences` for high contrast
- [x] AC-9, images → made by CI and approved by the maintainer on 2026-12-28: 10 new ones, from the stories `Success`, `Failure`, `Info`, `Action` and `Several`, and 4 that change only in their text: two of `Foundations/Icons` (its list says where `Toast` uses each icon) and two of `Semantic Colors` (the descriptions of `status.positive.fg` and `status.informative.fg`)
- [x] AC-10 → `apps/sample`: the root layout renders the toasts, and deleting the workspace shows one with "Undo"
- [x] AC-11 → `component-status.test.ts`, `tests/docs` and `.changeset/toast.md`
