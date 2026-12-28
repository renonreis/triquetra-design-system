---
'@renonreis/triquetra': minor
---

In the `aesquina` theme, the focus ring around the panel of `Tabs` no longer cuts the first letters of its text. Its corners are now 6 px, not 14. The `default` theme does not change.

A theme can now change these corners alone, with the new token `component.tabs.radius`. It comes with its CSS variable (`--tq-component-tabs-radius`) and Tailwind utility (`rounded-tabs`), and points at `radius.control`. A theme with large corners there has to change this one too.

If your own CSS sets `--tq-radius-control` on a part of the page (any element other than `<html>`, `body` too), add `--tq-component-tabs-radius: var(--tq-radius-control)` next to it. Without it, the ring of the panels inside keeps the corners of the page.
