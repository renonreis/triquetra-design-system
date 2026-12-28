# 0015. Text and Heading

**Date**: 2026-12-28
**Status**: Accepted (the maintainer confirmed the API and the changes to the `aesquina` theme on 2026-12-28)

## Why a component

`Text` is a text of the page, and `Heading` is the title of the page or of one of its parts.

1. **Is it a variation of one we have?** No. Each component takes care only of its own text, as `Card.Title` does, and none takes care of the text of the page.
2. **Is it a difference of brand or theme?** In part. The weight of a title, the height of a line and the space between the letters belong to the brand, so they are tokens. The components only apply them.
3. **Can the ones we have compose it?** No. Today each screen writes the size, the line, the weight and the color by hand, and a site without Tailwind does not have those classes.
4. **Which product needs it, and in which screen?** The public site of spec 0014, in its list page and its detail page, on a phone and on a computer. The need was measured on 35 of its screens, with 1,273 texts: 666 have the normal color and 512 the muted one. Almost all the others are on the background of an action, where a text only has to keep the color around it. The letters are closer than normal only from 24 px up.

## Summary

Two components write the text of a page with the tokens of the theme. `Heading` asks for the level, and takes the font, the weight and the height of the lines from the theme. `Text` keeps from what is around it all that it does not get, so it works inside a title, a button or a background with a color. The size of both may change with the width of the screen.

Each size also brings the space between its letters, a new token. It is zero in the default theme, and closes the large titles of `aesquina`. That theme also gets bolder titles and closer lines, which the older components follow.

## Requirements

**User stories**:

- As a product developer, I want to write the titles and the texts of a page with components, so that a site without Tailwind gets the same ones as the others.
- As a screen reader user, I want the level of a title to say where I am in the page, not how large it looks.
- As the designer of a brand, I want the weight, the lines and the space between the letters to come from the theme, so that I change them in one place.
- As a person who reads a button or a colored notice, I want the text inside it to keep its color, so that I can read it.
- As the DS maintainer, I want a wrong size, line or space to fail a test, also where no image shows it.

**Acceptance criteria**:

- **AC-1**: The package exports `Text` and `Heading` with the props, values and defaults of _API_, and their prop types. A value outside the table is a type error, and so is a `Heading` with no `as`.
- **AC-2**: A `Text` with no props has no class. With some of them, it changes only those. The height of its lines comes with a size, from the first width that has one.
- **AC-3**: A `Heading` has the font, the weight and the lines of the theme at every size, and the level does not change its look. Where it has no size, it has `xl`.
- **AC-4**: In a browser, in the `default` theme and in `aesquina`, the size, the height of the lines and the space between the letters are the ones of the tokens. This holds for every size, on the last pixel before each width and on the first one from it: 639 and 640, 767 and 768, 1023 and 1024, 1279 and 1280.
- **AC-5**: `truncate` keeps one line and cuts what does not fit. In a row, inside a `Box` with `grow`, it does not make the page wider than the screen.
- **AC-6**: In every prop, a value that is missing, `null`, empty or unknown gives the same HTML as a component without that prop. A `Heading` with no level is an `h2`.
- **AC-7**: No value of any prop writes a `style` in the HTML of the server, and AC-4 and AC-5 hold in a page with `style-src 'self'` and no JavaScript.
- **AC-8**: A class of the app replaces the one of the component, such as `text-lg` or `leading-tight`.
- **AC-9**: `size` takes exactly the steps of `font.size.*`, and each class of the table is the one of its value at its width.
- **AC-10**: Every step of `font.size.*` has one in `font.letter-spacing.*`, and a `text-<size>` applies both. In the `default` theme they are all zero. They have their place in the Paper payload.
- **AC-11**: In `aesquina`, the tokens have the values of _Tokens_, and no older component gets out of line or loses a part of its text.
- **AC-12**: With `styles.css`, a text with no component has the lines of the theme too.
- **AC-13**: Both say when to use them, and have stories in light and dark with no violation of axe. No image of another component changes.
- **AC-14**: `apps/sample` writes its titles and texts with them, and its tests pass.
- **AC-15**: The PR adds a `minor` changeset, with what changes for who uses `aesquina` and what the components weigh.

## Decision

**Chosen option**: two components, with the look of the brand in tokens ([Option 1](rationale.md#options-considered)).

- **`Heading` asks for the level.** The level is the structure of the page, and the size is the look. A level picked by its size breaks the way a screen reader goes from title to title.
- **`Text` keeps what it does not get.** So it works inside a `Heading`, a `Button` or a background with a color. The height of the lines comes only with a size: a taller line inside a title would push the lines of the title apart.
- **The space between the letters comes with the size**, not in a prop. A `tracking-*` of the app still wins.
- **Every size has that space, also when it is zero.** Without its own, a small text inside a large title would take the one of the title.
- **A title has no `weight` and no `tone`.** The weight comes from the theme. A part in another color is a `Text` inside.
- **`text-balance` in every `Heading`**, so that a title in two lines has no word alone in the last one. With `truncate` there is only one line, so it leaves.
- **`as` in both, and `asChild` only in `Text`.** In an `.astro` file, `asChild` loses its classes ([spec 0014](../0014-layout-components/rationale.md#context)). A `Heading` does not need it, because every level has its own element.
- **The line of the page is a token too.** The `body` of `styles.css` now has `font.line-height.normal`. In the `default` theme it is the 1.5 that the page already had.

## Feature design

### API

_Per width_ is one value, or one for some of the widths, as in [spec 0014](../0014-layout-components/index.md#api).

| Component | Prop       | Values                       | Per width | Default              |
| --------- | ---------- | ---------------------------- | --------- | -------------------- |
| `Text`    | `as`       | `span`, `p`, `div`, `strong` | no        | `span`               |
|           | `size`     | the steps of `font.size.*`   | yes       | the one around it    |
|           | `weight`   | `regular`, `medium`, `bold`  | no        | the one around it    |
|           | `tone`     | `default`, `muted`           | no        | the one around it    |
|           | `truncate` | `true`, `false`              | no        | `false`              |
|           | `asChild`  | `true`, `false`              | no        | `false`              |
| `Heading` | `as`       | `h1` to `h6`                 | no        | none, it is required |
|           | `size`     | as in `Text`                 | yes       | `xl`                 |
|           | `truncate` | as in `Text`                 | no        | `false`              |

Both take a `ref`, a `className` and the attributes of HTML.

A value that is not in the table gives no class and no error, because a template with no type checking may pass one. So does `null`, which such a template passes for data that is missing. `as` follows the same rule: with nothing, or with an element that is not in the table, a `Text` is a `span` and a `Heading` is an `h2`. React alone would write `<undefined>` or `<h7>` in the HTML with no error, and stop the whole page with an empty text.

The browser writes `strong` in bold, and `weight` changes that.

### What a size brings

| What                      | `Text`                                      | `Heading`                               |
| ------------------------- | ------------------------------------------- | --------------------------------------- |
| Size                      | `font.size.<size>`                          | the same                                |
| Space between the letters | `font.letter-spacing.<size>`                | the same                                |
| Height of the lines       | `font.line-height.normal`, only with a size | `font.line-height.tight`, at every size |

### Tokens

`font.letter-spacing` is a new group, with one token for each step of `font.size`. Tailwind reads each one as `--text-<size>--letter-spacing`, so it comes with the class of the size and has no utility of its own. Each one aliases a new primitive, in `primitive.font.letter-spacing`.

The `aesquina` theme changes these:

| Token                     | `default` | `aesquina`, before | `aesquina`, now         |
| ------------------------- | --------- | ------------------ | ----------------------- |
| `font.weight.semibold`    | 600       | 600                | 700                     |
| `font.line-height.normal` | 1.5       | 1.5                | 1.375                   |
| `font.letter-spacing.2xl` | 0         | none               | -0.0125rem (-0.2 px)    |
| `font.letter-spacing.3xl` | 0         | none               | -0.028125rem (-0.45 px) |
| `font.letter-spacing.4xl` | 0         | none               | -0.055rem (-0.88 px)    |

The other sizes keep the zero of the `default` theme. Paper gets the eight tokens at the next token sync, as `letterSpacing`.

### Tests

| What                                                               | Where                                            |
| ------------------------------------------------------------------ | ------------------------------------------------ |
| Behavior, missing values, merge of classes, types, axe             | `text.test.tsx` and `heading.test.tsx`           |
| The table of sizes by rule, and the HTML with no `style`           | `packages/react/src/responsive.test.tsx`         |
| Every size has its space, and its utility applies it               | `packages/react/tokens/utilities.test.ts`        |
| Size, lines and letters on both sides of each width, in two themes | `apps/storybook/tests/widths/typography.spec.ts` |
| No sideways scroll in the stories, from 320 to 1920 px             | `apps/storybook/tests/widths/stories.spec.ts`    |
| Four stories, in light and dark, at 1024 px                        | `apps/storybook/tests/visual`                    |

**Key invariants**:

- Every step of `font.size` has its `font.letter-spacing`, so no text takes the space of what is around it.
- A `Text` sets only what it gets.
- The level of a title never changes its look, and its size never changes its level.

## Build plan

Two PRs, one on top of the other.

1. A fix alone, as a `patch`: when two classes are merged, a size does not take the height of the lines away. Without it, a `leading-*` before a `text-*` was lost, and the title of `Card` had the lines of a text in two of its three sizes.
2. The components, in this order:
   1. The tokens, the two components and the table of sizes (AC-1 to AC-3, AC-9 to AC-12).
   2. Unit tests, and the test of the table by rule (AC-1 to AC-3, AC-6 to AC-10).
   3. Stories and usage text (AC-13).
   4. The test in the browser at each width, in the two themes (AC-4, AC-5, AC-7).
   5. The older components in `aesquina`, before and after (AC-11).
   6. `apps/sample`, docs, scope, changeset and images (AC-13 to AC-15).

## Consequences

**Positive**:

- A site without Tailwind writes a whole page with our components, and the brand sets how its titles look.
- A theme changes the space between the letters of a size in one place, and every component follows.
- A page has the outline that its author chose, whatever the size of the titles.

**Negative / tradeoffs**:

- In `aesquina`, the older components change: their titles get bolder, and each line of small text gets about 2 px shorter, so what holds it gets shorter too. The numbers are in [verify.md](verify.md).
- A size now sets the space between its letters. A `letter-spacing` that the app writes on the page, or around a component, no longer reaches the components. It has to be on the element itself.
- An app that writes `line-height` on `html` has to move it to `body`, because the `body` of `styles.css` has one now.
- A new step in `font.size.*` also goes into the table and into `font.letter-spacing.*`. A test fails without them.
- `styles.css` grows from 74.7 to 80.1 KiB (gzip, from 11.2 to 11.6) and `index.js` from 57.4 to 59.3 KiB (gzip, from 12.2 to 12.7), for everyone who loads them.

**Neutral**:

- In `aesquina`, `semibold` and `bold` are the same weight, 700.
- `text-balance` stops at 6 lines in Chrome and at 10 in Firefox ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap-style)). A title rarely has that many.

## Follow-up

- [ ] A weight between `regular` and `medium`: in `aesquina`, `medium` is already 600, so a text has nothing between 400 and 600
- [ ] What none of the 35 screens needed: `align`, `wrap`, `trim`, a stronger contrast, other colors and the weight `light`. Each one waits for a screen

## Rationale

Reasoning and options: see [rationale.md](rationale.md). What was checked: [verify.md](verify.md).
