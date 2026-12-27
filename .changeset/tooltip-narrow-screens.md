---
'@renonreis/triquetra': patch
---

A `Tooltip` with a long text wraps to fit a narrow screen, with 8 px free on each side. Before, at 320 px wide, it went past the edge and the page scrolled sideways. Tooltips that fit look the same as before. To turn it off, pass `positioning={{ fitViewport: false }}`.
