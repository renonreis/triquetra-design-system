---
'@renonreis/triquetra': patch
---

A class you pass to a component replaces the one of the component for every token. Before, the merge did not know the names of our tokens: a `Card` with `className="rounded-none"` stayed rounded, and `font-regular` took the brand font away. The text of a `Tooltip` had this problem on its own: it used the font of the page, and now it uses the brand font.
