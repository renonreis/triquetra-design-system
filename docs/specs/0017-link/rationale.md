# 0017. Rationale

## Context

The layout components (spec 0014) and the texts (spec 0015) let a site without Tailwind write a page, but not a link in it. The browser gives a link its own blue and its own line, and our `styles.css` takes both away, so a plain `a` looks like the text around it. Each screen wrote the classes by hand.

The need came from the same public site, in 32 of its 38 screens. Two facts in it shaped the API:

- **A link has one of two colors**: its own, or the muted one, in a link that supports the main text.
- **Some links have no line**, and those are on their own, such as in a footer.

## Options considered

### Option 1: One component, with the line on

`Link`, with a `tone` and an `underline`. The size and the weight come from the text around it.

**Pros**: one name; a link in a sentence is right with no prop; no size to keep in step with the text.
**Cons**: a link on its own needs a text around it to change its size.

### Option 2: A variant of `Button`

`<Button variant="link">`.

**Pros**: no new name, and the ring and `asChild` are there.
**Cons**: a `Button` is a box with a height that does not break in two lines, so it does not fit in a sentence. It is a `button` in the HTML, and a link is not. Its text would have to explain when it is one.

### Option 3: A prop of `Text`

`<Text href="…">`, or `asChild` around an `a` with an `underline`.

**Pros**: the size, the weight and the color are there.
**Cons**: a `Text` has nothing for the pointer and for the keyboard, and most of its props would mean something else in a link. With `asChild`, each screen still has to remember the ring.

### Option 4: A style for every `a` of the page, in `styles.css`

**Pros**: nothing to import.
**Cons**: it would reach the links that already look like something else, such as a `Button` or an item of a `Menu`, and the ones of the app. It has no place for the muted color or for a link with no line.

## Rationale

Option 1 is the only one that is right inside a sentence with nothing to remember.

Each choice, with its runner up:

- **Names**: `Link` and `underline` come from Radix Themes ([Link](https://www.radix-ui.com/themes/docs/components/link)), a reference of API: no code and no text comes from it. `tone` is the name in our `Text`, with the same two values. Runner up: `color`, as in Radix, a second name for the same thing.
- **`always` is the default.** Runner up: `auto`, the default of Radix. What it does depends on other props, and a link in a sentence has to be right without them.
- **Two values for the line.** Runner up: a third one, `none`, as in Radix. With it, nothing ever says that it is a link.
- **The pointer changes the thickness of the line.** A change of color does not work in `aesquina`, where the link already has the strongest color, and in high contrast there is none. Runner up: the line leaves under the pointer. It would be the opposite of what a link with no line does.
- **1 px, and not the thickness of the browser.** Chrome draws a tenth of the size of the text: 2 px from 20 px up, and 3 px from 30 px up. There the pointer changed nothing, or made the line thinner. Runner up: a line that grows with the text, which needs a value for each size, at rest and under the pointer.
- **A muted link also gets the normal color under the pointer.** With no line, it is what people see first. Runner up: only the line.
- **With no `href`, an `a` with no look.** Runner up: a `span`. It would change the type of the `ref` and the rules that an app writes for `a`, and HTML already has a meaning for an `a` with no address. Another one was to stop with an error, which would take the whole page down for a mistake that the reader can live with.
- **The look comes from our `href`, not from `:any-link`.** That selector would work with `asChild` too, but it wins over a class of the app. Runner up: that one.
- **The 24 px are a box that only counts when the link is on its own.** In a line of text, the browser ignores the height and the width of an `a`, so the same classes do nothing there. Runners up: a padding, which moves the text out of line with what is above it; an invisible area around the link, which in a list covers the next link; a prop, such as `standalone`, one more thing to forget.
- **`underline="hover"` brings the box anywhere.** It already says that the link is on its own. Runner up: only inside a `Flex` or a `Grid`, as with the line, which leaves out the most common footer, a list with one link in each `li`.
- **The box is as wide and as tall as its text.** Without this, in a column a link got as wide as the page, and next to something taller it got as tall. People would open it by touching an empty place, and the ring would go around all of it.
- **The ring at the edge of the link, with square corners.** Five rings were drawn in both themes: the one of the other components, which reaches 4 px, one that reaches 3, and three at the edge, with the corners of a control, with square ones and with corners of 4 px. Only the last two touch no letter. Runner up: the one with corners of 4 px, which needs a token that nothing else would read.
- **The color of `aesquina`.** The maintainer chose it, with the two versions on the screen. The lime was also below 4.5 on `bg.subtle` and on the background of an `Alert`, in light mode. Runner up: the lime, as before.
- **The contrast inside an `Alert` has its own test.** A token declares where its color is read, and that holds for each brand in each theme. The brand `aesquina` with the `default` theme still has the lime there, so the token cannot ask for it.

Ask first items: the new public API and the token of `aesquina` were confirmed by the maintainer on 2026-12-28, before the build. No dependency changes, and no prop of an existing component changes.

## What the prototype got wrong

A prototype was tested before this spec. The build fixed eight things in it:

- `underline` with `null`, an empty text or `false` took the line out. In `aesquina`, the link was lost in the text.
- `tone` with `null` or a typo took the color out.
- With no `href`, it looked like a link and the keyboard did not stop at it.
- On its own, a link was 16 to 18 px tall.
- The ring touched the letters next to the link.
- From 20 px of text up, the line did not change under the pointer, and from 30 px up it got thinner.
- In a column, a link was as wide as the page, and so was the place that opened it.
- The types let a link have no `href`.
