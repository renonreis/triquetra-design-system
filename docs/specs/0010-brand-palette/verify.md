# Verify: Brand palette · spec 0010 · updated 2026-12-16

_Steps derived from the acceptance criteria of spec 0010. Tick each one on the tokens PR, then after the token sync. Commands checked on PR #95 (2026-12-16). Token sync run on 2026-12-16 against `main` 0e37ef1: 72 `set_tokens` updates (pilot of 2, then 70), final diff exit 0._

## Commands

- [x] `node docs/studies/palette-brand-ref/contrast.mjs --selftest` and `--validate` → both pass, 36 of 36 five step pairs → AC-1, AC-2 (the source scale)
- [x] `pnpm --filter @renonreis/triquetra tokens:build` → the build passes (light and dark define the same paths, every brand defines the same roles, no semantic points at a primitive) → AC-4, AC-5, AC-6
- [x] In `src/styles/generated/tokens.json` (semantic tokens, resolved): light `action.primary.bg` and `fg.link` are `#0966d9`, `border.focus` `#2c84ff`, `action.secondary.bg` `#a85000`; dark `action.primary.bg` and `border.focus` are `#6ea8ff`, `action.secondary.bg` `#fd801a`, `fg.muted` `#d0d4db` → AC-1, AC-4, AC-5, AC-6
- [x] The primitive round trip test → every primitive's OKLCH components convert back to its `hex` → AC-3
- [x] `pnpm --filter @renonreis/triquetra exec vitest run tokens/contrast.test.ts` → every pair passes in light and dark; light `action.primary.fg` / `action.primary.bg` is about 5.37 and dark about 7.01; dark `fg.muted` / `bg.subtle` is about 5.90 → AC-7
- [x] `git diff main -- packages/react/tokens/contrast.test.ts` → no pair removed and no threshold changed → AC-7
- [x] `git diff main -- assets/ apps/storybook/src/brand/` → empty → AC-8
- [x] `pnpm lint && pnpm typecheck && pnpm test && pnpm build-storybook` → green
- [x] CI `Visual regression` → green on the regenerated baselines; each changed PNG reviewed, only colors changed → AC-9
- [x] `.changeset/*.md` → `minor` for `@renonreis/triquetra`, describing the primary, link, focus and secondary color change → AC-10

## Token sync (after the merge to `main`, with approval)

- [x] Before export saved (`paper-before-sync.json` beside this file), `tokens:paper:diff` run, plan shown and approved before any write → AC-11
- [x] Final export: the diff exits 0; `--tq-brand-color-primary-500` is the blue and `--tq-color-action-primary-bg` aliases `primary-600` → AC-11
- [x] The maintainer's decision on the two proposal artboards is recorded in the spec's _Follow-up_ → AC-11
