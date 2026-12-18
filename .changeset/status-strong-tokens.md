---
'@renonreis/triquetra': minor
---

Add the strong status tokens (spec 0011): `color.status.<tone>.bg-strong` and `color.status.<tone>.fg-on-strong` for `positive`, `warning`, `negative` and `informative`, in light and dark, with their CSS variables (`--tq-color-status-<tone>-bg-strong`, `--tq-color-status-<tone>-fg-on-strong`) and Tailwind utilities (`bg-status-<tone>-bg-strong`, `text-status-<tone>-fg-on-strong`). Light uses step 600 of each status hue with white text, dark uses step 400 with `neutral.900` text; every pair passes WCAG AA (4.5:1). No existing token changes.
