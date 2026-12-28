---
'@renonreis/triquetra': minor
---

`Link`: a link in a text, with the size and the weight of what is around it, or on its own. The line under the words is always there and gets thicker under the pointer, and the ring of the keyboard does not cover the words next to it. `tone="muted"` is for a link that supports the main text. `underline="hover"` is for one on its own, such as in a footer: it shows the line only under the pointer, and it is at least 24 px tall, to be easy to touch. With no `href` it is only text. For the link of Next.js or of another router, use `asChild`.

In the `aesquina` theme, the color of a link (`color.fg.link`) is no longer the lime of the brand: it is the color of the text. So the line is what tells a link there. If your app writes `text-fg-link` by hand, use `Link`, or add an `underline` where there is none. In the `default` theme, nothing changes.

The CSS grows by 0.4 kB (0.1 with gzip). An app that uses `Link` gets 0.6 kB of JavaScript (gzip) for it.
