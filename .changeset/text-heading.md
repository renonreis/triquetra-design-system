---
'@renonreis/triquetra': minor
---

`Heading` and `Text` write the titles and the texts of a page. Your app needs no Tailwind for them:

- `Heading`: the title of the page or of one of its parts. `as` is its level, from `h1` to `h6`, and you always pick it. `size` is only its look.
- `Text`: any other text. `size`, `weight` and `tone` change only what you ask for. The rest stays as in the text around it, so it works inside a title, a button or a background with a color.

The size of both may change with the width of the screen, such as `size={{ initial: '2xl', lg: '4xl' }}`. `truncate` keeps the text on one line.

A size now brings the space between its letters too, from eight new tokens, `font.letter-spacing.xs` to `font.letter-spacing.4xl`, with their CSS variables (such as `--tq-font-letter-spacing-2xl`). The Tailwind utilities are the ones of the sizes, such as `text-2xl`, and a `tracking-*` still wins over them. In the `default` theme the space is zero, so no component changes its look.

In the `aesquina` theme, the other components change too:

- Titles are bolder: `font.weight.semibold` is 700, not 600.
- Lines are closer: `font.line-height.normal` is 1.375, not 1.5. A line of small text is about 2 px shorter, and so is what holds it, such as a `Card`, a `Dialog`, a `Menu` or a `Field`. `Button`, `Input`, `Alert`, `Badge` and `Tooltip` keep their height.
- Letters are closer in the sizes `2xl`, `3xl` and `4xl`.

Check two things in your app:

- A `letter-spacing` on the page, or around a component, no longer reaches a text with one of our sizes. Set it on the text.
- `styles.css` gives `body` the lines of the theme, `font.line-height.normal`. In the `default` theme it is the 1.5 that the page already had. If your CSS sets another one on `html`, move it to `body`. If your app has its own Tailwind, add `line-height: var(--tq-font-line-height-normal)` to your `body` rule, or `leading-normal` to its classes.

`styles.css` grows by 5.5 kB (0.4 kB in gzip) and the JavaScript by 1.8 kB (0.4 kB in gzip).
