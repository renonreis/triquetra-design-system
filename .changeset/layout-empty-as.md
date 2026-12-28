---
'@renonreis/triquetra': patch
---

An empty `as` on `Box`, `Flex`, `Grid` or `Container` gives a `div`, as without it. Before, `as=""` stopped the page with an error, and `null` or `false` wrote `<null>` or `<false>` in the HTML. A template with no type checking passes one of them for data that is missing.
