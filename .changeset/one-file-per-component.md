---
'@renonreis/triquetra': patch
---

An app gets only the code of the components it uses, because each one now has its own file in the package. Before, any of them brought all the others. With Vite, the JavaScript of a page with only a `Button` goes from 162 to 84 kB (gzip), 68 of them from React. With the App Router of Next.js, a small page goes from 276 to 197 kB. Imports do not change.
