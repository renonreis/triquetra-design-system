# Verify: Layout components · spec 0014 · updated 2026-12-28 · verified on `c30a35d` (local builds; the later commit is docs)

_Steps derived from spec 0014 acceptance criteria._

## In the browser (Chromium)

- [x] In `apps/storybook`, `pnpm exec playwright test tests/widths` → 31 tests pass. `layout.spec.ts` opens the built package in a page with `style-src 'self'` and no JavaScript, and measures:
  - every value of every prop that may change with the width, on the last pixel before 640, 768, 1024 and 1280 px and on the first one from it → AC-2, AC-6
  - `hideBelow` and `hideFrom` on each of the four, at the same places → AC-3
  - the place and the width of `Container` from 390 to 1920 px, and `pt` over `py` from its width up → AC-4
  - a long text in each kind of column, and a short and a long one in `grow` → AC-5
- [x] In the same folder, `stories.spec.ts` → none of the ten stories scrolls sideways, at seven widths from 320 to 1920 px → AC-5, AC-12
- [x] Look at each story at 320, 390, 768, 1024 and 1440 px, and in dark at 1024 px → it does what its text says → AC-12
- [x] Open the docs page of each component → the table of props names the values, and the code of each example has the widths from the narrowest up → AC-12
- [x] Build a page of Astro 7.5.3 (`@astrojs/react` 7.1.11) with the packed package and no client script → AC-6, AC-9:
  - the HTML has no `style=` and no `<script>`;
  - `as` keeps the classes, the `id` and `role="list"`;
  - `gap="7"` and `null` give no class and no error;
  - `asChild` loses its classes and its `id`, as the text of `Box` says.

## Commands

- [x] `pnpm test` → 1,527 tests of the package and 424 story tests (light and dark, with axe) pass → AC-1, AC-4, AC-6 to AC-10, AC-12
- [x] `pnpm lint`, `pnpm typecheck`, `pnpm build-storybook` → pass → AC-1
- [x] In `apps/storybook`, `pnpm exec playwright test tests/docs tests/preferences tests/tokens tests/widths` → 140 tests pass, with the new stories in high contrast too → AC-12
- [x] `pnpm test:e2e` → 20 tests pass, with `apps/sample` laid out only with the components → AC-11
- [x] `pnpm test:package` → passes. The Vite app, which has its own Tailwind, gets `lg:grid-cols-2-1` and `max-w-page` → AC-1, AC-10
- [x] CI `Visual regression`, on `35adc08` → 486 tests pass, so no image that was there changes. The other 12 are the new images: `Flex` (`Default`, `List`), `Grid` (`Default`, `Proportion`), `Container` and `Box` (`Default`), in light and dark. They come from the `visual-report` of that run, each one looked at → AC-12
- [x] Break the code in 57 ways, one at a time, in a copy → each one makes a check fail, and the copy with nothing broken passes → AC-1 to AC-10, AC-12:
  - 17 in the tables and the widths, such as a class in the wrong place, a step missing, two widths swapped or another breakpoint;
  - 11 in how `Flex`, `Grid` and `Box` behave, such as a column that grows with its content;
  - 8 in the width, the sides and the spaces of `Container`;
  - 7 in the element of `Box`: the role of a list, `as`, the `ref`, the props and the classes of the app;
  - 4 in the types and the exports, 3 in a value that is unknown or `null`, 2 in a `style` and 2 in the merge of classes;
  - 3 in Storybook: a story that scrolls sideways, the order of the widths in an example and the table of props.

  The first tests missed two: a `style` written by `grow`, and `2fr 1fr` growing with its content. Both have a test now.

- [x] Size with `gzip -9`, from `main` at `cc7f152` → `styles.css` goes from 63,375 to 76,505 bytes (gzip, from 9,767 to 11,490) and `index.js` from 51,011 to 58,660 (gzip, from 10,525 to 12,460) → AC-13

## Acceptance criteria coverage

- AC-1: the types in `<name>.test.tsx`, `pnpm typecheck` and `pnpm test:package`.
- AC-2 to AC-6: `tests/widths`, `responsive.test.tsx` and the page of Astro.
- AC-7 to AC-9: `<name>.test.tsx` and `responsive.test.tsx`.
- AC-10: `tokens/utilities.test.ts` and `scripts/paper-tokens.test.ts`.
- AC-11: `pnpm test:e2e`.
- AC-12: `scripts/component-docs.test.ts`, `scripts/component-status.test.ts`, the story tests and the images.
- AC-13: `.changeset/layout-components.md`.

## Not checked

- Safari and Firefox. The tests run in Chromium. For Safari, they check that a list has `role="list"`, not what VoiceOver says.
