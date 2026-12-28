---
'@renonreis/triquetra': patch
---

The title of a `Card` in `sm` or `lg` has its lines as close as in `md`: 1.25 times the size of the text, not 1.5. One line takes 20 px instead of 24 in `sm`, and 25 instead of 30 in `lg`, so the card gets that much shorter.

The cause was in how we merge classes: a font size took the line height of the component away. Two other things change with it:

- A size you pass to a component, such as `className="text-2xl"` on a `Card.Title`, keeps the line height of the component. For another one, pass both (`text-2xl leading-normal`, or `text-2xl/normal`).
- `Textarea` keeps its own line height, `font.line-height.normal`. Before, it took the one of your page, so it changes only in a page with another one.
