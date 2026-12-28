# Verify: Toast · spec 0014 · updated 2026-12-28

## Real browser (Chromium on the built Storybook, real pointer and keyboard)

- [x] `Success`, `Failure`, `WithAction` and `Several` in light and dark, and `Failure` at 320 × 568 → icon, colors, 16 px to the edges and between toasts, whole width on the narrow screen → AC-1, AC-5, AC-9
- [x] `Success` without the pointer on it → leaves after about 5 seconds → AC-3
- [x] `PressOutside`: Alt+T, then a click on the field and typing → the field keeps the focus and gets the text → AC-6
- [x] `PressOutside`: typing in the field, then a click on "×" → the toast closes and the focus goes back to the field → AC-6
- [ ] The images of the five `visual` stories and of `Foundations/Icons`, from CI → a person approves them
- [ ] A screen reader reads a toast when it appears → not tried: the automated checks cover only the roles, the names and the live region → AC-7

## Commands

- [x] `pnpm --filter @renonreis/triquetra exec vitest run src/components/toast` → types, action, 5 seconds, pause, queue, focus, names, axe → AC-1 to AC-8
- [x] `pnpm --filter @triquetra/storybook exec vitest run toast` → the nine stories in light and dark, with the a11y addon in `error` → AC-5 to AC-7, AC-9, AC-10
- [x] `pnpm --filter @renonreis/triquetra exec vitest run scripts` → the comment of `Toast`, its classes and its status → AC-11
- [x] `playwright test tests/docs tests/preferences -g Toast` → the docs page, its examples and high contrast → AC-9, AC-11
- [x] `.changeset/add-toast.md` → a `minor` entry, and no change in `packages/react/tokens` → AC-12

Each behavior was broken on purpose and its test failed for that reason.
