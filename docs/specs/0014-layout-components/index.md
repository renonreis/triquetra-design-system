# 0014. Layout components

**Date**: 2026-12-28
**Status**: Accepted (the maintainer confirmed the proposal and its API on 2026-12-28)

## Why a component

`Flex` puts things in a row or in a column, `Grid` in columns, `Container` sets the width of a page and the space at its sides, and `Box` is one block inside the others.

1. **Is it a variation of one we have?** No. The 16 components arrange only their own parts, and Ark UI 5.40 has no layout component.
2. **Is it a difference of brand or theme?** No. Only the width of a page is one, so it is a token: `size.container.page`.
3. **Can the ones we have compose it?** No. Today each screen writes `flex` and `gap` by hand, and a site without Tailwind does not have those classes: `styles.css` brings only the ones the components use.
4. **Which product needs it, and in which screen?** The public site of a private product, in its list page and its detail page, on a phone and on a computer. The site is rendered on the server with Astro and has a strict Content Security Policy. The need was measured on 35 of its screens: all have the same space at the sides (20 px on a phone, 64 px on a computer), 34 have a text that takes the space left in a row, and the 16 for a computer have two columns side by side, 2 to 1 or 5 to 4.

## Summary

Four components, `Flex`, `Grid`, `Container` and `Box`, arrange the others with the spaces of our scale. Almost every value may change with the width of the screen: `columns={{ initial: '1', lg: '2' }}`. They only write classes, never a `style`, so they work on a page that comes ready from the server under a strict policy. They need no Tailwind in the app. One token is new, the width of a page.

## Requirements

**User stories**:

- As a product developer, I want to build a page only with components, so that a site without Tailwind gets the same spaces as the others.
- As a product developer with a strict policy, I want the layout to come in classes, so that the browser does not ignore it.
- As a person on a phone, I want to read a page without scrolling sideways.
- As a screen reader user, I want a list to stay a list, and the order I hear to be the one on the screen.
- As the DS maintainer, I want a wrong space to fail a test, so that the scale stays the only source.

**Acceptance criteria**:

- **AC-1**: The package exports the four components with the props, values and defaults of _API_, their prop types and `Responsive`, the type of a value that may change with the width. A value outside the table is a type error.
- **AC-2**: A value given for a width holds from that width up. In a browser, the computed CSS of every such value is right on the last pixel before each width and on the first one from it: 639 and 640, 767 and 768, 1023 and 1024, 1279 and 1280.
- **AC-3**: `hideBelow` and `hideFrom` hide each of the four at the right width, also over `flex` and `grid`.
- **AC-4**: `Container` has the widths and the sides of _Container_. With `pt` or `pb` only from a width up, `py` still holds below it.
- **AC-5**: A long text inside `grow`, or inside a column, does not make the page wider than the screen.
- **AC-6**: No value of any prop writes a `style` in the HTML of the server, and AC-2 to AC-5 hold in a page with `style-src 'self'` and no JavaScript.
- **AC-7**: A class of the app replaces the one of the component: `max-w-md` over the width of a page, `grid-cols-3` over `2fr 1fr`.
- **AC-8**: `gap`, `py`, `pt` and `pb` take exactly the steps of `space.*`, and each class of the tables is the one of its value at its width.
- **AC-9**: `as="ul"` and `as="ol"` stay lists in every browser. `asChild` gives its classes to the child, which keeps its element, its `id` and its own classes. Axe finds no violation.
- **AC-10**: The token `size.container.page` exists, with its utility (`max-w-page`) and its place in the Paper payload.
- **AC-11**: `apps/sample` is laid out only with these components, and its tests pass.
- **AC-12**: Each component says when to use it and has stories in light and dark. No image of another component changes.
- **AC-13**: The PR adds a `minor` changeset, with what the components weigh.

## Decision

**Chosen option**: four components with fixed values, and one whole class for each value at each width ([Option 1](rationale.md#options-considered)).

- **Only values of the scale, never `style=""`.** Under `style-src 'self'`, the browser ignores a `style` attribute in the HTML that comes from the server.
- **`as`, besides `asChild`.** In an `.astro` file the children arrive as HTML, not as React elements, so `asChild` loses its classes and its `id` with no warning. `as` takes only the elements that group content. A form, a link or a button stays in `asChild`.
- **One whole class per value and width**, in the `*.variants.ts` files. Tailwind finds a class only when it is written whole, and an app with its own Tailwind reads ours from `dist`.
- **Names with no dot**: `Box`, not `Flex.Item`. A name with a dot does not work in a Server Component.
- **No margin, no `Section` and no `reverse`.** The space comes from the `gap` of what is around. No screen needed a `Section`. A reversed order changes what people see, and not the order of the keyboard and of the screen reader.
- **`role="list"` on `ul` and `ol`.** Our lists have no markers, and Safari does not announce a list without them.
- **The space at the sides stays in the component**, not in a token. It becomes one when a theme needs another.

## Feature design

### API

_Per width_ is one value, or one for some of the widths: `initial` (from 0), `sm` (from 640 px), `md` (768), `lg` (1024) and `xl` (1280). These are the breakpoints of `theme.css`.

| Component   | Prop        | Values                                                                                            | Per width | Default                   |
| ----------- | ----------- | ------------------------------------------------------------------------------------------------- | --------- | ------------------------- |
| `Flex`      | `direction` | `row`, `column`                                                                                   | yes       | `row`                     |
|             | `align`     | `start`, `center`, `end`, `baseline`, `stretch`                                                   | yes       | `stretch`, the one of CSS |
|             | `justify`   | `start`, `center`, `end`, `between`                                                               | yes       | `start`, the one of CSS   |
|             | `wrap`      | `nowrap`, `wrap`                                                                                  | yes       | `nowrap`, the one of CSS  |
|             | `gap`       | the steps of `space.*`                                                                            | yes       | none                      |
| `Grid`      | `columns`   | `1` to `4`, `2fr 1fr`, `5fr 4fr`                                                                  | yes       | `1`                       |
|             | `align`     | as in `Flex`                                                                                      | yes       | `stretch`, the one of CSS |
|             | `gap`       | as in `Flex`                                                                                      | yes       | none                      |
| `Container` | `size`      | `sm`, `lg`                                                                                        | no        | `lg`                      |
|             | `py`        | the steps of `space.*`                                                                            | yes       | none                      |
|             | `pt`, `pb`  | the steps of `space.*`. From its first width up, it wins over `py`                                | yes       | none                      |
| `Box`       | `as`        | `div`, `span`, `main`, `header`, `footer`, `nav`, `section`, `article`, `aside`, `ul`, `ol`, `li` | no        | `div`                     |
|             | `grow`      | `true`, `false`                                                                                   | no        | `false`                   |
|             | `span`      | `1` to `3`, `full`                                                                                | yes       | none                      |
|             | `hideBelow` | `sm`, `md`, `lg`, `xl`                                                                            | no        | none                      |
|             | `hideFrom`  | `sm`, `md`, `lg`, `xl`                                                                            | no        | none                      |

`Flex` and `Grid` take the props of `Box` too. `Container` takes `as`, `hideBelow` and `hideFrom`. All of them take `asChild`, a `ref`, a `className` and the attributes of HTML.

A value that is not in the table gives no class and no error, because a template with no type checking may pass one. So does `null`, which such a template passes for data that is missing. An empty `as` gives a `div`, as without it.

### Container

| `size` | Gets up to                                    | Space at each side                                                           |
| ------ | --------------------------------------------- | ---------------------------------------------------------------------------- |
| `lg`   | 1440 px, `size.container.page` (`max-w-page`) | 20 px (`space.5`), 32 px (`space.8`) from `md`, 64 px (`space.16`) from `lg` |
| `sm`   | 640 px, `size.container.xl` (`max-w-xl`)      | 20 px (`space.5`)                                                            |

The space at the sides is inside those widths, so the content of `lg` gets up to 1312 px.

### Token

`size.container.page` is 90rem. It aliases a new primitive, `primitive.size.container.page`, as the other widths do. Paper gets it at the next token sync, as 1440 px.

`theme.css` also gets two utilities, `grid-cols-2-1` and `grid-cols-5-4`. They are not tokens: a proportion is a choice of the screen, not of the brand.

### Tests

| What                                                           | Where                                         |
| -------------------------------------------------------------- | --------------------------------------------- |
| Behavior, merge of classes, `asChild`, types, axe              | `<name>.test.tsx` of each component           |
| The tables by rule, and the HTML of the server with no `style` | `packages/react/src/responsive.test.tsx`      |
| Computed CSS on both sides of each width, with no image        | `apps/storybook/tests/widths/layout.spec.ts`  |
| No sideways scroll in the stories, from 320 to 1920 px         | `apps/storybook/tests/widths/stories.spec.ts` |
| Six stories, in light and dark, at 1024 px                     | `apps/storybook/tests/visual`                 |

**Key invariants**:

- No layout component writes a `style`.
- No class is built from parts. Each one is whole in a table, in the order of `widths` (`responsive.ts`).
- The order on the screen is the order of the HTML.

## Build plan

One PR, in this order:

1. The token, the two utilities and the four components, with the tables (AC-1, AC-4, AC-8, AC-10).
2. Unit tests, and the test of the tables by rule (AC-1, AC-6 to AC-9).
3. Stories and usage text (AC-12).
4. The test in the browser at each width (AC-2 to AC-6).
5. `apps/sample` rebuilt with the components (AC-11).
6. Docs, scope, changeset and images (AC-12, AC-13).

## Consequences

**Positive**:

- A site without Tailwind builds a whole page with our components, and an app with Tailwind stops writing `flex` and `gap` by hand.
- A page has the same sides everywhere, and a change of scale reaches the layouts.
- The layout works before any JavaScript, and under a strict policy.

**Negative / tradeoffs**:

- `styles.css` grows from 61.9 to 74.7 KiB (gzip, from 9.5 to 11.2) and `index.js` from 49.8 to 57.3 KiB (gzip, from 10.3 to 12.2), for everyone who loads them. For comparison, the layout CSS of Radix Themes 3.3.0 has 240 KiB (gzip 19.2).
- A new step in `space.*` also goes into three tables. A test fails without it.
- A value outside the tables needs a class of the app, or a new value here.
- A class of the app replaces only what it names: `className="px-0"` on a `Container` leaves the sides of the wider screens.

**Neutral**:

- `asChild` still gives no `role` to a list, because the component does not know what the child is.
- The space at the sides on a tablet, 32 px, is our choice. No screen was designed for that width.

## Follow-up

- [x] `Text` and `Heading`: the next thing those screens write by hand ([spec 0015](../0015-text-heading/index.md))
- [ ] Ready-made blocks (a form, a list with filters, the header of a page): they stay in the product until a second one needs them
- [ ] A token for the space at the sides, when a theme needs another
- [ ] Another proportion of columns, when a screen needs it

## Rationale

Reasoning and options: see [rationale.md](rationale.md). What was checked: [verify.md](verify.md).
