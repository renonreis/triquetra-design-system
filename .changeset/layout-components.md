---
'@renonreis/triquetra': minor
---

Four components put the others in place, with the spaces of the design system. Your app needs no Tailwind for them:

- `Flex`: a row or a column, with `direction`, `align`, `justify`, `wrap` and `gap`.
- `Grid`: up to four equal columns, or two in a proportion, `2fr 1fr` or `5fr 4fr`.
- `Container`: the width of a page and the space at its sides. `size="sm"` is for a text or a form alone in the page.
- `Box`: one block inside the others. `grow` takes the space left, `span` takes more than one column, and `hideBelow` and `hideFrom` show it only on some screens. `Flex` and `Grid` take these props too.

Almost every value may change with the width of the screen, such as `columns={{ initial: '1', lg: '2' }}`. `Responsive` is the type of such a value.

They only write classes, never a `style`, so they work in the HTML of the server under a strict Content Security Policy. In a template that passes the children as HTML, such as `.astro`, use `as` and not `asChild`.

The width of a page is a new token, `size.container.page` (1440 px), with its CSS variable (`--tq-size-container-page`) and Tailwind utility (`max-w-page`). `theme.css` also has the utilities `grid-cols-2-1` and `grid-cols-5-4`.

`styles.css` grows by 13 kB (1.7 kB in gzip) and the JavaScript by 8 kB (1.9 kB in gzip). The other components do not change.
