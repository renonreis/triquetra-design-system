# 0017. Link

**Date**: 2026-12-28
**Status**: Accepted (the maintainer confirmed what the link does and its new color in `aesquina` on 2026-12-28)

## Why a component

`Link` is a link in a text of the page, or on its own.

1. **Is it a variation of one we have?** No. A `Button` has a height of its own and does not fit in a sentence. Its text said to use a plain `a` there.
2. **Is it a difference of brand or theme?** Only the color, which is already a token. The line, what the pointer does and the ring of the keyboard are the same in every brand.
3. **Can the ones we have compose it?** No. `Text` gives the size, the weight and the color, but not the rest. Each screen writes it by hand, as the sample app and a story of `Dialog` did, and a site without Tailwind does not have those classes.
4. **Which product needs it, and in which screen?** The public site of specs 0014 and 0015, in 32 of its 38 screens, on a phone and on a computer. Both colors are there, with the line and without it.

## Summary

One component writes the links of a page: the color, the line under the words, what the pointer does and the ring of the keyboard. The size and the weight come from the text around it. The line is always there, because a color alone does not tell a link from a text. Only a link on its own, such as in a footer, can leave it for when the pointer comes.

In the `aesquina` theme, the color of a link goes from the lime of the brand to the color of the text.

## Requirements

**User stories**:

- As a product developer, I want to write a link with a component, so that a site without Tailwind gets the same one as the others.
- As a person who reads a text, I want to see which words are a link, also when I do not see its color.
- As a person who uses the keyboard, I want to see which link has the focus, and still read the words next to it.
- As a person who uses a phone, I want to touch a link of a footer and not the one next to it.
- As the DS maintainer, I want a link whose address is missing to look like what it is, a text.

**Acceptance criteria**:

- **AC-1**: The package exports `Link` with the props, values and defaults of _API_, and `LinkProps`. A value outside the table is a type error, and so is a `Link` with no `href` and no `asChild`.
- **AC-2**: In a browser, in the `default` theme and in `aesquina`, the line is 1 px thick, and 2 px under the pointer, at every size of a text. With `underline="hover"` there is no line until the pointer comes. A muted link has the color of a muted text, and under the pointer the one of a normal text.
- **AC-3**: On its own, a link is 24 px tall and as wide as its text: with `underline="hover"` anywhere, and with the line right inside a `Flex` or a `Grid`, also next to something taller.
- **AC-4**: Inside a sentence, a link does not move the text, and it goes from one line to the next.
- **AC-5**: With the font of each brand, the ring of the keyboard touches no other word of the sentence, from `xs` to `md`, with the link in one line or in more.
- **AC-6**: In `tone` and `underline`, a value that is missing, `null`, empty or unknown gives the same HTML as a link without that prop.
- **AC-7**: With no `asChild`, and an `href` that is missing, `null`, empty or `false`, it is an `a` with no `href` and no class of ours. The keyboard does not stop at it.
- **AC-8**: With `asChild`, the child gets the look and keeps its `href`. This holds for the link of Next.js in a Server Component.
- **AC-9**: No prop writes a `style` in the HTML of the server, and AC-2 to AC-4 hold in a page with `style-src 'self'` and no JavaScript.
- **AC-10**: A class of the app replaces the one of the component.
- **AC-11**: A `Text` with `asChild` and `truncate` around a long link cuts it, and the page does not get wider.
- **AC-12**: In high contrast, the pointer still changes a link, with the line and without it.
- **AC-13**: In `aesquina`, `color.fg.link` is the color of the text, in light and in dark. No other token changes, and neither does the Paper payload. A link can be read inside a `soft` `Alert` in both brands.
- **AC-14**: It says when to use it, and has stories in light and dark with no violation of axe. No image of another component changes.
- **AC-15**: `apps/sample` and the story of `Dialog` write their links with it, and the texts of `Button`, `Tabs` and `Text` point to it.
- **AC-16**: The PR adds a `minor` changeset, with what changes for who uses `aesquina` and what the component weighs.

## Decision

**Chosen option**: one component, with the line on and the size of the text around it ([Option 1](rationale.md#options-considered)).

- **The line is on.** Not everyone sees the color of a link, and in `aesquina` it is the one of the text. WCAG does not let a color be the only sign ([1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)).
- **No value takes the line out for good.** `underline="hover"` is for a link on its own, where its place already says what it is.
- **The pointer makes the line thicker**, from 1 to 2 px. It is the one sign that works in both themes and in high contrast. The 1 px is ours: left alone, the browser draws 2 px from 20 px of text up, so the pointer would change nothing there.
- **No `size` and no `weight`.** A link is a part of a text, so it takes them from it.
- **Without an address there is no link.** An `a` with no `href` is where a link could have been ([HTML](https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-a-element)): the keyboard does not stop at it. With the look of a link, people would try to open it. So it looks like the text around it, and the types ask for the `href`.
- **24 px only where the link is on its own.** In a sentence, that height would push the lines apart.
- **The ring touches the link, with square corners.** Two pixels further out, as in the other components, it covers the letters next to the link: that ring takes 4 px, and the space between two words has 3 to 4. With the corners of `radius.control`, which are large in `aesquina`, it covers the first and the last letter of the link.

## Feature design

### API

| Prop        | Values                           | Default   |
| ----------- | -------------------------------- | --------- |
| `href`      | an address                       | none      |
| `tone`      | `default`, `muted`               | `default` |
| `underline` | `always`, `hover`                | `always`  |
| `asChild`   | `true`, for the link of a router | `false`   |

`href` is required, except with `asChild`, where the child has it. It also takes a `ref`, a `className` and the attributes of an `a`.

A value that is not in the table gives the default and no error, because a template with no type checking may pass one. So does `null`, which such a template passes for data that is missing. An empty `href` counts as missing too: in HTML it is a link to the page itself, which is not what data that is missing should give.

### The size of what people touch

WCAG asks for 24 by 24 px, or for a circle of 24 px that touches no other target. It leaves out a link in a sentence, or whose height is the one of a line of text ([2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)).

| Where the link is                    | Its height                            |
| ------------------------------------ | ------------------------------------- |
| In a sentence, or in a `p` or a `li` | The one of its letters, from 15 px up |
| The same, with `underline="hover"`   | 24 px, or its text when it is taller  |
| Right inside a `Flex` or a `Grid`    | The same                              |

It is as wide as its text in all of them. CSS cannot tell that a link is alone in its line, so there it counts on the space around it: with a `gap` of `2` between the items of a list, no circle touches the next one.

### Tokens

The `aesquina` theme changes one token:

| Token                  | `default`                 | `aesquina`, before        | `aesquina`, now           |
| ---------------------- | ------------------------- | ------------------------- | ------------------------- |
| `color.fg.link`, light | `brand.color.primary.600` | `brand.color.primary.600` | `brand.color.neutral.900` |
| `color.fg.link`, dark  | `brand.color.primary.300` | `brand.color.primary.400` | `brand.color.neutral.0`   |

Its contrast, where WCAG asks for 4.5:

| Background                           | `default`, light and dark | `aesquina`, light | `aesquina`, dark |
| ------------------------------------ | ------------------------- | ----------------- | ---------------- |
| `bg.canvas`                          | 5.37, 8.88                | 5.12 → 17.51      | 14.87 → 17.51    |
| `bg.surface`                         | 5.37, 6.67                | 5.12 → 17.51      | 13.71 → 16.14    |
| `bg.subtle`                          | 4.78, 4.61                | 4.47 → 15.28      | 11.91 → 14.03    |
| `status.*.bg`, the lowest of the six | 4.89, 7.70                | 3.78 → 12.94      | 8.12 → 9.56      |

No older component reads `color.fg.link`, so the new value changes none of them.

### Tests

| What                                                                         | Where                                         |
| ---------------------------------------------------------------------------- | --------------------------------------------- |
| Behavior, missing values, no `href`, `asChild`, merge of classes, types, axe | `link.test.tsx`                               |
| The contrast inside an `Alert`, in both brands                               | `packages/react/tokens/contrast.test.ts`      |
| The line, the box, the color, the cut and the ring, in both themes           | `apps/storybook/tests/widths/link.spec.ts`    |
| No sideways scroll in the stories, from 320 to 1920 px                       | `apps/storybook/tests/widths/stories.spec.ts` |
| The pointer in high contrast                                                 | `apps/storybook/tests/preferences`            |
| The link of Next.js in a Server Component                                    | `apps/sample/tests/smoke.spec.ts`             |
| Two stories in light and dark, and one of them in `aesquina`                 | `apps/storybook/tests/visual`                 |

**Key invariants**:

- What looks like a link is one: the keyboard gets there and the browser opens it.
- Inside a sentence, a link always has its line.
- Inside a sentence, a link moves nothing.

## Build plan

One PR:

1. The component, its export and the color of `aesquina` (AC-1, AC-6 to AC-8, AC-10, AC-13).
2. Unit tests and the contrast inside an `Alert` (AC-1, AC-6 to AC-10, AC-13).
3. Stories and usage text (AC-14).
4. The tests in the browser, in both themes (AC-2 to AC-5, AC-9, AC-11, AC-12).
5. The links written by hand, in `apps/sample` and in the story of `Dialog`, and the texts that name a link (AC-8, AC-15).
6. Docs, scope, changeset and images (AC-14, AC-16).

## Consequences

**Positive**:

- A site without Tailwind writes its links with our component, and they look the same in every screen.
- In `aesquina`, a link can be read on every background that a text can.
- A link whose data is missing no longer promises something that it does not do.

**Negative / tradeoffs**:

- In `aesquina`, only the line tells a link from the text. An app that writes `text-fg-link` by hand there has to add an `underline`.
- A comma or a period glued to the link is under the ring while the link has the focus. Any ring around the word does that.
- With the line, a link alone in a `p` or in a `li` keeps the height of its letters. To have 24 px, it goes right inside a `Flex` or a `Grid`.
- In a row with other texts and no `align`, a small link sits up to 2 px lower than they do, because its box is taller than a line. With `align="baseline"` or `center` they line up.
- On an `Alert` with the `strong` emphasis, no tone reaches 4.5. Its text says to use a `Button` there.
- Around something larger than a text, such as a `Card`, it would be only as wide as the content.
- `LinkProps` is a union, because it asks for the `href` or for `asChild`. An `interface` cannot extend it, and what `Omit` makes of it does not fit the component.
- `styles.css` grows from 82,328 to 82,767 bytes (gzip, from 11,947 to 12,045), for everyone who loads it. The JavaScript is only for who uses the component: 1,196 bytes in two files (gzip, 598).

**Neutral**:

- In a browser with no `align-content` in a block (before Chrome 123, Firefox 125 and Safari 17.4), the text of a link on its own is at the top of its 24 px.

## Follow-up

- [ ] A link with the color of the text around it, for a `strong` `Alert` or another background with a color. It waits for a screen

## Rationale

Reasoning and options: see [rationale.md](rationale.md). What was checked: [verify.md](verify.md).
