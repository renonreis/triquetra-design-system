# Verify: Text and Heading · spec 0015 · updated 2026-12-28 · verified on `505b6e4` (local builds; the later commit is docs)

_Steps derived from spec 0015 acceptance criteria._

## In the browser (Chromium)

- [x] In `apps/storybook`, `pnpm exec playwright test tests/widths` → 48 tests pass. `typography.spec.ts` opens the built package in a page with `style-src 'self'` and no JavaScript, in the `default` theme and in `aesquina`, and measures:
  - the size, the height of the lines and the space between the letters of each size, in `Text` and in `Heading`, on the last pixel before 640, 768, 1024 and 1280 px and on the first one from it → AC-3, AC-4, AC-7
  - a `Text` inside a title, with no size, with one, and with one only from 1024 px → AC-2
  - the weight of a title, and of a text with each `weight` → AC-3, AC-11
  - a paragraph with no component → AC-12
  - a cut text and a cut title at 320 px: alone, in a column, in a row and inside `Box` with `grow` → AC-5
- [x] In the same folder, `stories.spec.ts` → none of the seven stories scrolls sideways, at seven widths from 320 to 1920 px → AC-13
- [x] Look at each story on a phone and on a computer, in the `default` theme and in `aesquina` → it does what its text says → AC-13
- [x] Compare a cut text with the same text uncut, pixel by pixel, in the eight sizes, the two components and the two themes → no accent of `ÁÀÂÃÄÉÊÍÓÔÕÖÚÜÇÑ` and no part of `gjpqyç` is lost. Only the ring of an `Å` loses half a pixel, in the titles up to `xl` → AC-5
- [x] Build a page of Astro 7.5.3 (`@astrojs/react` 7.1.11) with the packed package and no client script → AC-6, AC-7:
  - the HTML has no `style=` and no `<script>`;
  - nothing, `null`, an empty text, `false` or a typo gives the same HTML, in every prop;
  - a title with one of those as its level, or with `h7`, is an `h2`;
  - `asChild` loses its classes and its `id`, as the text of `Text` says.

## The older components in `aesquina`

Every element of the 212 older stories was measured before and after, in light and in dark. The heights are the same in both modes, in px:

| Component                                | Before             | After                 |
| ---------------------------------------- | ------------------ | --------------------- |
| `Card`, `sm`, `md` and `lg`              | 181.5, 206.75, 265 | 175.88, 201.13, 257.5 |
| `Dialog`, with two lines of description  | 174.25             | 170.5                 |
| `Popover`, with two lines of description | 151                | 147.25                |
| `Menu`, with two groups                  | 221                | 217.5                 |
| `Menu`, an item with two lines           | 53                 | 49.25                 |
| `Field`, and with an error               | 99.5, 128.5        | 95.88, 123.13         |
| `Select`, with its label                 | 70.5               | 68.63                 |
| `Select`, a list with two groups         | 216                | 212.5                 |
| `Textarea`, alone and in a field         | 85.5, 145          | 79.88, 135.75         |
| `RadioGroup`                             | 118.5              | 116.63                |
| `Checkbox` and `Switch` in a field       | 78, 82             | 74.5, 78.5            |
| `Tabs`, a panel with nine lines          | 202.5              | 185.63                |

- [x] The difference is always in the lines: one of `sm` text goes from 22.5 to 20.63 px, and one of `xs` from 21 to 19.25 → AC-11
- [x] The titles of `Alert`, `Card`, `Dialog` and `Popover` go from 600 to 700 → AC-11
- [x] These keep their height: `Alert`, `Badge`, `Button`, `Input`, `Tooltip`, a `Menu` item with one line, the list of `Tabs`, and `Checkbox` and `Switch` alone → AC-11
- [x] No text is cut that was not cut before, and nothing is out of line in the images, looked at side by side → AC-11

In the `default` theme, the same measure finds no change in those stories, other than the one of `Tabs` that this PR edits → AC-10, AC-13

## Commands

- [x] `pnpm test` → 1,657 tests of the package and 438 story tests (light and dark, with axe) pass → AC-1 to AC-3, AC-6 to AC-10, AC-13
- [x] `pnpm lint`, `pnpm typecheck`, `pnpm build-storybook` → pass → AC-1
- [x] In `apps/storybook`, `pnpm exec playwright test tests/docs tests/preferences tests/tokens tests/widths` → 165 tests pass, with the new stories in high contrast too → AC-13
- [x] `pnpm test:e2e` → 20 tests pass, with the titles and the texts of `apps/sample` written with the components → AC-14
- [x] `pnpm test:package` → passes. The Vite app, which has its own Tailwind, gets the space between the letters with `text-2xl` → AC-1, AC-10
- [x] CI `Visual regression`, on `7a48127` → 533 tests pass, and no image that was there changed. 8 are new: `Default` and `Article` of `Heading`, `Default` and `List` of `Text`, in light and dark. They come from the `visual-report` of the two runs before it, each one looked at → AC-13
- [x] Break the code in 93 ways, one at a time, in a copy → each one makes a check fail, and the copy with nothing broken passes → AC-1 to AC-13:
  - 24 in what `Text` gives: its element, its classes, what it leaves out, and the line that comes with the size;
  - 24 in what `Heading` gives: its level, its look, and the size below the first width;
  - 13 in the tokens: their rules, the Paper payload and the values of `aesquina`;
  - 10 in the types and the exports;
  - 9 in the tables of the classes and in how two classes are merged;
  - 6 in the usage text, the tests, the stories and the spec that a component has to have;
  - 4 in the line of the page;
  - 2 in Storybook, and 1 in a cut text in a row.

  The first tests missed two: another Paper type for the new tokens, and `HeadingProps` not exported. Both have a check now. A reading found one more, which no test asked for: an empty text in `as` stopped the page. Now each prop is tested with nothing, `null`, an empty text, `false` and a typo.

- [x] Size with `gzip -9`, from the fix below this PR → `styles.css` goes from 76,505 to 82,000 bytes (gzip, from 11,490 to 11,901) and `index.js` from 58,749 to 60,702 (gzip, from 12,503 to 13,007) → AC-15

## Acceptance criteria coverage

- AC-1: the types in `text.test.tsx` and `heading.test.tsx`, `pnpm typecheck` and `pnpm test:package`.
- AC-2, AC-3 and AC-6 to AC-8: `text.test.tsx`, `heading.test.tsx` and `responsive.test.tsx`.
- AC-4, AC-5 and AC-12: `tests/widths/typography.spec.ts`.
- AC-9: `responsive.test.tsx`.
- AC-10: `tokens/utilities.test.ts`, `scripts/token-rules.test.ts` and `scripts/paper-tokens.test.ts`.
- AC-11: `tests/widths/typography.spec.ts` for the values. The older components were measured by hand, once.
- AC-13: `scripts/component-docs.test.ts`, `scripts/component-status.test.ts`, the story tests, `stories.spec.ts` and the images.
- AC-14: `pnpm test:e2e`.
- AC-15: `.changeset/text-heading.md`.

## Not checked

- Safari and Firefox. The tests run in Chromium.
- What a screen reader says. The tests check the level and the name of each title, not the speech.
- `aesquina` keeps no image, as before. A change in how the older components look there is found by looking, or by measuring again.
