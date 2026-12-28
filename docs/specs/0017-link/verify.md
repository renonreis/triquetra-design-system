# Verify: Link · spec 0017 · updated 2026-12-28 · verified on `0c1246c` (the later commit is docs)

_Steps derived from spec 0017 acceptance criteria._

## In the browser (Chromium)

- [x] In `apps/storybook`, `pnpm exec playwright test tests/widths` → 66 tests pass. `link.spec.ts` opens the built package in a page with `style-src 'self'` and no JavaScript, in the `default` theme and in `aesquina`, and measures:
  - the thickness of the line and its distance from the letters, at rest and under the pointer, in the eight sizes of a text → AC-2
  - a link with `underline="hover"`, at rest and under the pointer → AC-2
  - the color of both tones, in light and in dark, at rest and under the pointer → AC-2, AC-13
  - a link on its own: with `underline="hover"` in a `p`, and right inside a row, a column and a `Grid`, also next to something taller → AC-3
  - the same sentence with a link and without it, at 320 px → AC-4
  - a long link that is cut: alone, in a row, in a column and inside `Box` with `grow` → AC-11
- [x] The same file opens a story, with the font of each brand: the ring at `xs`, `sm` and `md`, around a link in one line and in more → it touches no other word → AC-5
- [x] In the same folder, `stories.spec.ts` → none of the five stories scrolls sideways, at seven widths from 320 to 1920 px → AC-14
- [x] `tests/preferences` → in high contrast, the pointer changes a link that has the line and one that does not → AC-12
- [x] Measure the space between two words in the font of each brand → from 2.95 to 3.36 px in Archivo and from 3.02 to 4.02 px in Geist, from `xs` to `md`. The ring of the other components takes 4 px → AC-5
- [x] Look at each story on a phone and on a computer, in both themes, light and dark → it does what its text says → AC-14
- [x] Build a page of Astro 7.5.3 (`@astrojs/react` 7.1.11) with the packed package and no client script → AC-6, AC-7, AC-9:
  - the HTML has no `style=` and no `<script>`;
  - nothing, `null`, an empty text, `false` or a typo gives the same HTML, in `tone` and in `underline`;
  - with no `href`, the HTML is `<a>Guide</a>`;
  - a link on its own is 24 px tall, and its line goes from 1 to 2 px under the pointer;
  - `asChild` loses its classes, as the text of `Link` says.

## Commands

The first five ran in CI, on this PR.

- [x] `pnpm test` → 1,771 tests of the package and 466 story tests (light and dark, with axe) pass → AC-1, AC-6 to AC-10, AC-13, AC-14
- [x] `pnpm lint`, `pnpm typecheck`, `pnpm build-storybook` → pass → AC-1
- [x] In `apps/storybook`, `pnpm exec playwright test tests/docs tests/preferences tests/tokens tests/widths` → 193 tests pass → AC-14
- [x] `pnpm test:e2e` → 22 tests pass. The link of Next.js, in a Server Component, has the look of `Link` → AC-8, AC-15
- [x] `pnpm test:package` → passes → AC-1
- [x] `tokens:diff`, from `main` → only `color.fg.link` changes, only in the `aesquina` theme. The Paper payload is the same, byte by byte → AC-13
- [x] CI `Visual regression` → 617 tests pass, and no image that was there changes. Five are new: `Default` in light, in dark and in `aesquina`, and `Footer` in light and in dark. They come from the `visual-report` of the first run, each one looked at → AC-14
- [x] Break the code in 91 ways, one at a time, in a copy → each one makes a check fail, and the copy with nothing broken passes → AC-1 to AC-14:
  - 30 in what `Link` gives: its values, a missing `href`, `asChild`, its class and its `ref`;
  - 36 in its classes: the line, the box, the colors and the ring;
  - 10 in the types and the exports;
  - 5 in the tokens;
  - 9 in the usage text, the tests, the stories and the spec that a component has to have;
  - 1 in the link of Next.js, in `apps/sample`.

  The first tests missed seven: two in the distance of the line from the letters, two in how the color of a muted link changes, the ring drawn over the letters of the link, an `href` next to `asChild`, and the type of `asChild={false}` with no `href`. Each one has a check now.

- [x] Size with `gzip -9`, from the commit below this PR → `styles.css` goes from 82,328 to 82,767 bytes (gzip, from 11,947 to 12,045). `link.js` and `link.variants.js` have 1,196 bytes (gzip, 598), only for who uses the component → AC-16

## Acceptance criteria coverage

- AC-1: the types in `link.test.tsx`, `pnpm typecheck` and `pnpm test:package`.
- AC-2 to AC-5 and AC-11: `tests/widths/link.spec.ts`.
- AC-6, AC-7 and AC-10: `link.test.tsx`.
- AC-8: `link.test.tsx`, and `pnpm test:e2e` for the link of Next.js.
- AC-9: `link.test.tsx`, and the page of `tests/widths/link.spec.ts`.
- AC-12: `tests/preferences`.
- AC-13: `tokens/contrast.test.ts` and `tests/widths/link.spec.ts`. The Paper payload was compared by hand, once.
- AC-14: `scripts/component-docs.test.ts`, `scripts/component-status.test.ts`, the story tests, `stories.spec.ts` and the images.
- AC-15: `pnpm test:e2e` for `apps/sample`, and the story tests for `Dialog`. The texts were read.
- AC-16: `.changeset/link.md`.

## Not checked

- Safari and Firefox. The tests run in Chromium. What an older version of them does is in the spec, and comes from the data of MDN.
- What a screen reader says. The tests check the role and the name of a link, not the speech.
- A real phone. The size of what people touch was measured, not tried with a finger.
- `aesquina` in light has no image, as in the other components. What a link does there is measured in `link.spec.ts`.
- What TypeScript says about a missing `href`. The tests check that there is an error, not its text.
