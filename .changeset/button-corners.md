---
'@renonreis/triquetra': minor
---

A theme can change the corners of `Button` alone, such as for pill buttons, and leave every other component as it is. The new token `component.button.radius` comes with its CSS variable (`--tq-component-button-radius`) and Tailwind utility (`rounded-button`). It points at `radius.control`, so no component changes its look, and a theme that changes only `radius.control` still changes `Button`.

If your own CSS sets `--tq-radius-control` on a part of the page (any element other than `<html>`, `body` too), add `--tq-component-button-radius: var(--tq-radius-control)` next to it. Without it, the buttons inside keep the corners of the page.
