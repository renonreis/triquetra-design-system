# 0014. Rationale

## Context

The catalog had 16 components, and none arranges the others. An app with Tailwind writes the layout with utilities. A site without it loads `styles.css`, which has only the classes our components use, so it would have to write its own CSS, with its own spaces.

The need came from the public site of a product. It is rendered on the server with Astro, and its Content Security Policy has `style-src 'self'`. Three facts about such a site shaped the API:

- **A `style` attribute does not work.** With `style-src 'self'`, the browser ignores the ones that come in the HTML ([MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/style-src)). JavaScript may still set a style, but the page has to be right before it runs, and some pages have none.
- **`asChild` does not work in a template.** In an `.astro` file, the children of a React component arrive as ready HTML, so there is no React element for `asChild` to give the classes to. The classes and the `id` disappear, with no warning. Measured with Astro 7.5.3 and `@astrojs/react` 7.1.11.
- **Nobody checks the types there.** A value with a typo reaches the component, so it has to be harmless.

The values came from 35 screens of the site: the space at the sides, the two proportions of columns and the block that takes the space left are in _Why a component_ of the [spec](index.md).

## Options considered

### Option 1: Four components, fixed values, whole classes in tables

**Pros**: no `style`; works on the server, in a Server Component and in a template; a value outside the scale is a type error; Tailwind finds every class, ours and the one of an app that reads `dist`.
**Cons**: every value is written for every width, so the CSS grows by 13 KiB (1.7 KiB in gzip) even for who uses one of them; the tables are long, and a wrong cell looks right. A test checks each table by its rule.

### Option 2: Any CSS value, through a variable in `style`

What Radix Themes does with a value outside its scale: a class reads a CSS variable, and the variable comes in the `style` attribute.

**Pros**: any value, with little CSS.
**Cons**: under the policy of the site, the browser ignores that `style`, and the layout breaks with no error in the code. It also lets any space in.

### Option 3: Ship the utilities, with no component

Add `flex`, `gap-4` and the others to `styles.css`, and document them.

**Pros**: no JavaScript; nothing to learn for who knows Tailwind.
**Cons**: no type and no list of the values that exist; nothing keeps a page from mixing them in its own way; the widths and the sides of a page stay written by hand on each screen; the names of the utilities would become public API.

### Option 4: One `Stack` with everything

One component with `direction`, `columns` and `width`.

**Pros**: one name.
**Cons**: props that only work with other props (`columns` with `direction`), and a text of use that has to explain all of them.

## Rationale

Option 1 is the only one that works on that site and keeps the scale. Its cost is the size of the CSS, which the gzip takes most of, because the classes repeat.

Each choice, with its runner up:

- **Names and shape of the API**: `Flex`, `Grid`, `Container`, `Box`, `initial` and a value per width come from [Radix Themes](https://www.radix-ui.com/themes/docs/overview/layout), which many people and agents already know. `as` and `grow` are in the [`Stack`](https://primer.style/product/components/stack/) of Primer, and `hideBelow` and `hideFrom` in [Chakra UI](https://chakra-ui.com/docs/styling/style-props/display). They are references of API: no code and no text comes from them. Runner up: our own names.
- **`as` with a short list of elements.** Only what groups content. A `form` or an `a` needs its own attributes and types, which `asChild` keeps. Runner up: any element, which loses the types.
- **`Box`, not `Flex.Item`.** `Grid` needs an item too, and a name with a dot does not work in a Server Component. Runner up: `FlexItem` and `GridItem`, two components with the same props.
- **`hideBelow` and `hideFrom`, not `display` per width.** Two names that say what happens, and one class each. Runner up: `display={{ initial: 'none', md: 'block' }}`, which makes each caller know what the element was before.
- **`columns` as `2fr 1fr`, not `2-1`.** The value is the CSS that people already know. Only the two proportions of the screens exist. The columns have no minimum width (`minmax(0, …)`), so that a long text gets cut instead of making the page wider. Runner up: any list of `fr`, which needs a `style`.
- **Two sizes of `Container`.** A page and a form. Runner up: the whole scale of `size.container.*`, with no screen that needs it.
- **32 px at the sides on a tablet.** There is no drawing for it: it is the step of our scale half way between the other two, and our choice. Runner up: 20 px until 1024 px.
- **Four widths, no `2xl`.** `Container` stops growing at 1440 px, before `2xl` (1536 px), so nothing has to change there.
- **`pt` and `pb` win over `py` only from their first width up.** `py="6" pt={{ lg: '12' }}` reads as "6, and 12 above from `lg`". Runner up: `pt` in place of all of `py`, which takes the space above away on a phone.
- **No margin.** With a margin, the same component takes a different space in each place. The space between two things belongs to what holds them: `gap`.
- **No `reverse`.** The keyboard and the screen reader follow the order of the HTML ([WCAG 1.3.2](https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html)).
- **`role="list"`.** Safari does not announce a list that has no markers, unless it is in a `nav` ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/list-style), [Scott O'Hara](https://www.scottohara.me/blog/2019/01/12/lists-and-safari.html)). Our CSS takes the markers of every list away. Runner up: tell each app to write it.
- **A table per prop, not variants of `tv`.** `tv` has no value per width in version 4. A variant for each prop and width (`gapSm`, `gapMd`…) would need the same classes and more names.
- **The width of the page is a token, the sides are not.** The widths already have a scale (`size.container.*`), and a brand may want another page. Nobody asked for other sides. Runner up: a token for both.

Ask first items: the new public API and the new token were confirmed by the maintainer on 2026-12-28, before the build. No dependency changes, and no existing component changes.

## What the prototype got wrong

A prototype was tested before this spec. The build fixed four things in it:

- `py="6" pt={{ lg: '12' }}` left the page with no space above it below `lg`.
- A value outside the table, such as `gap="7"`, stopped the whole page with an error. So did `null`, which a template passes for data that is missing.
- `role={undefined}`, which a wrapper may pass, took the role of the list away.
- A comment gave the wrong reason for `minmax(0, …)`. A text that wraps never makes a column wider. One that is cut with an ellipsis does: without `minmax(0, …)`, a page 400 px wide got 631 px.
