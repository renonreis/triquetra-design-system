# 0015. Rationale

## Context

The layout components (spec 0014) let a site without Tailwind put things in place, but not write a title or a paragraph. `styles.css` has only the classes that our components use, so each screen would write its own CSS for the size, the lines, the weight and the color of its texts.

The need came from the same public site, in 35 of its screens. The numbers are in _Why a component_ of the [spec](index.md). Three facts in them shaped the API:

- **A text has one of two colors, or the one around it.** Of 1,273 texts, 1,178 are normal or muted. Almost all the others are on the background of an action, where the right color is already there.
- **The brand sets how a title looks.** Its titles are bolder than ours, and from 24 px up the letters are closer. No theme could say that: there was no token for the space between the letters.
- **The size changes with the width of the screen**, as the layout does.

## Options considered

### Option 1: Two components, with the look of the brand in tokens

`Heading` for the titles, `Text` for the rest. The font, the weight of a title, the lines and the space between the letters come from the theme.

**Pros**: the level is a choice that nobody can skip; a `Text` has no look of its own, so it works inside any other component; a brand changes its titles in one file.
**Cons**: two names to learn; a theme that changes the weight or the lines also changes the older components that use the same tokens.

### Option 2: One `Text` for everything

One component, with `as="h1"` for the titles.

**Pros**: one name.
**Cons**: a title with no level is easy to write, and nothing warns about it. A title and a text need different defaults, so the font, the weight and the lines would depend on `as`: the level would change the look, which is what we want to avoid.

### Option 3: Named styles, such as `title-large` and `body-small`

One token for each style, with the size, the lines, the weight and the space together.

**Pros**: fewer choices for who writes a page, and a brand can change each style alone.
**Cons**: a second scale of names, besides `font.size`. Each style needs four tokens in every theme, and the older components, which use `font.size` and `font.weight`, would not follow it.

### Option 4: Ship the utilities, with no component

Rejected in spec 0014, for the same reasons: no types, and the names of the utilities would become public API.

## Rationale

Option 1 keeps the level apart from the look, and puts in the theme only what a brand changes.

Each choice, with its runner up:

- **Names and shape of the API**: `Text`, `Heading`, `as`, `size`, `weight` and `truncate` come from Radix Themes ([Text](https://www.radix-ui.com/themes/docs/components/text), [Heading](https://www.radix-ui.com/themes/docs/components/heading)), as the layout components do. They are references of API: no code and no text comes from them. Runner up: our own names.
- **`as` is required in `Heading`.** The W3C asks for an outline that skips no level ([Headings](https://www.w3.org/WAI/tutorials/page-structure/headings/)), and only who writes the page knows it. Runner up: `h1` when it is missing, as in Radix, which gives a page with many `h1` and no warning.
- **An `h2` when the level is missing or unknown anyway.** Only a template with no type checking gets there, such as one that asks for an `h7` in a deep list of data. An `h2` is a part of the page, which is what most titles are. Runner up: an error, which would stop the whole page for a mistake that the reader can live with.
- **`Text` with no default size, weight and color.** With one, a `Text` inside a title or a button would have to undo it. Runner up: `md` in the normal color, which reads well alone and breaks inside everything else.
- **The height of the lines only with a size.** `leading-normal` on a `Text` with no size, inside a title, makes the lines of the title taller. Runner up: always, which is simpler to say.
- **The space between the letters as a token per size.** The letters of a title get closer as the title grows, so each size needs its own value. DTCG has no `em`, so the values are in `rem`, and one value for all the sizes would be wrong in most of them. Runner up: one space for every title, applied by `Heading`. A large price in a `Text` would not get it, and a small text inside a title would.
- **The space comes with the class of the size.** Tailwind has a place for it, `--text-<size>--letter-spacing` ([Tailwind](https://tailwindcss.com/docs/font-size)), and Radix ties the three together too ([typography](https://www.radix-ui.com/themes/docs/theme/typography)). So it reaches the older components and the classes of an app, and nobody has to remember it. Runner up: a `tracking` prop, one more thing to get wrong.
- **The older components follow the theme.** `font.weight.semibold` and `font.line-height.normal` already belong to them, and a card whose title is lighter than the title of the page looks wrong. Runner up: tokens only for `Text` and `Heading`, which would let the two drift apart.
- **`tone` has two values.** A color with a meaning belongs to a component that also says it in words, such as `Alert`. Runner up: every `color.fg.*`.
- **`weight` has three values.** `semibold` is the weight of a title. Runner up: the four weights of the theme, where a text could look like a title and not be one.
- **`strong`, but not `em`, `small` or `label`.** `strong` was in the screens. A label belongs to `Field`, and `asChild` covers the others. Runner up: any element, which loses the types, as in spec 0014.
- **`truncate` makes a `span` a block.** A `span` in a line is never cut. Runner up: ask for `as="div"`, a rule that people find only when the text does not get cut.
- **The `body` gets the line of the theme.** Without it, a paragraph with no component keeps 1.5 in every theme, next to a `Text` with 1.375. Runner up: leave it to each app.

Ask first items: the new public API, the new tokens and the changes to the `aesquina` theme were confirmed by the maintainer on 2026-12-28, before the build. No dependency changes, and no prop of an existing component changes.

## What the prototype got wrong

A prototype was tested before this spec. The build fixed six things in it:

- A `Heading` with no `as` wrote `<undefined class="…">`, with no error. In both components, an empty text in `as` stopped the whole page.
- `size={null}`, or a size with a typo, left a `Text` with only the height of the lines.
- `size={{ lg: '2xl' }}` left a `Heading` with no size below 1024 px. In a `Text`, the same value also changed the lines below 1024 px, where the size was still the one around it.
- `truncate={null}`, or an empty text, took `text-balance` away from a title.
- A comment said that `as` never changes the look of a `Text`. The browser writes `strong` in bold.
- One story of `Tabs` stopped testing what it should. It made the tabs wider with a `letter-spacing` on the block around them, and that no longer reaches a text with a size.
