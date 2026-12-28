---
'@renonreis/triquetra': minor
---

In the `aesquina` theme, errors and destructive actions are red. Before, they had the grays of the brand, and a `negative` `Button` looked like a `secondary` one. The red is the one of the `triquetra` brand. It is not a color of `aesquina`: it only marks what goes wrong or cannot be undone.

It reaches everything that uses the `negative` tokens, in light and in dark:

- `Button` with `variant="negative"`, with a color of its own on hover again.
- The `negative` items of a `Menu`.
- `Alert` and `Badge` with `tone="negative"`, and the error of a `Toast`.
- The border and the message of a field with an error, and the mark of a required one.

No name changes, and the `triquetra` brand does not change. If your app has a color of its own in place of these grays, check whether it still needs it.
