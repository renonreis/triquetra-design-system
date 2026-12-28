---
'@renonreis/triquetra': minor
---

A theme can change the corners of `Checkbox` alone, such as to keep it square while the other controls get rounder. The new token `component.checkbox.radius` comes with its CSS variable (`--tq-component-checkbox-radius`) and Tailwind utility (`rounded-checkbox`). It points at `radius.control`, so no component changes its look, and a theme that changes only `radius.control` still changes `Checkbox`.

If your own CSS sets `--tq-radius-control` on a part of the page (any element other than `<html>`, `body` too), add `--tq-component-checkbox-radius: var(--tq-radius-control)` next to it. Without it, the checkboxes inside keep the corners of the page.
