---
'@renonreis/triquetra': minor
---

A second brand, `aesquina`, with a theme of the same name: lime and charcoal, pill buttons, larger corners and text from 14 px up. To use it, set both on `<html>`: `data-brand="aesquina" data-theme="aesquina"`. The `triquetra` brand does not change.

- Its font, Archivo, is not in the package. Load it in your app; without it, the text takes the font of the system.
- It was designed for dark mode. The light one passes the contrast checks, but nobody designed it.
- It has no red, amber or blue. Only the `positive` and `highlight` tones have a color: the others are grays, and a `negative` `Button` looks like a `secondary` one. The text has to say what it means.
- In an `Alert` with one of those grays, use `variant="secondary"` for the main action, as in a `neutral` one. In dark mode, a `neutral` button there looks like plain text under the pointer.
- The CSS holds both brands, so it grows by about 0.8 kB (gzip).
