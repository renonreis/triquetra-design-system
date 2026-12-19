# Parity: Badge · spec 0012

Code side: the Badge stories (`Default`, `Positive`, `Warning`, `Negative`, `Informative`, `Sizes`, `Count`) on the deployed `main` Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)), opened at 1280 × 720 in light and dark after fonts loaded, values read with `getComputedStyle` and `getBoundingClientRect` by a Playwright script. The `badge` folder is the same at the measurement and at the pinned SHA `8a041d9b` (`git diff bfb4cfd 8a041d9b -- packages/react/src/components/badge/` is empty). Paper side: `get_computed_styles` of each `Badge` instance (component `Ca4`) and its `Label` on the `Library` artboards `Badge` (light) and `Badge · Dark`, token references resolved with the `get_tokens` export (`contentHash.tokens` `894f8e09`).

Normalization follows spec 0002: lengths in px within 0.5; colors compared in OKLCH (L within 0.003, C within 0.002, hue within 1° unless chroma is under 0.01); font family by first name. Badge width is excluded, since it follows from padding and text. Paper only chrome (`DocHeader`, `DocSection`, `DocPropsRow`, captions) and the `sr-only` text of `Count` are excluded.

**Result: 308 rows (154 light, 154 dark), all `ok`.**

**Negative control** (read only, in the comparison input only, no Paper write): on `positive`, the Paper border of the badge was swapped from `status.positive.border` to `status.positive.bg`. The comparison reported exactly one DIFF per mode:

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| badge--positive · Active | light | root | border-top-color | oklch(96.9% 0.040 152.2) | oklch(0.7948 0.1361 152.01) | DIFF |
| badge--positive · Active | dark | root | border-top-color | oklch(27.1% 0.071 152.1) | oklch(0.4439 0.1165 152.09) | DIFF |

## Release sync 0.9.0

On 2026-12-19 the `0.9.0` component sync rewrote `Ca4` with `emphasis` and `dot`, keeping every `$id`, and linked it to `6fa64bd0`. The rows below were measured again the same way: the deployed `main` Storybook (badge folder equal to `6fa64bd0`) against `get_computed_styles` of the 22 instances and their labels, tokens `894f8e09`. The new table is byte for byte equal to the one below: 308 rows, all `ok`. The negative control again reported exactly the two DIFFs above.

No `Library` cell draws `emphasis="strong"` or `dot` yet, so those states have no rows here. They get rows when a `Library` run adds their cells.

## Rows

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| badge--default · Draft | light | root | height | 24px | 24 | ok |
| badge--default · Draft | light | root | padding-left | 8px | 8px | ok |
| badge--default · Draft | light | root | padding-right | 8px | 8px | ok |
| badge--default · Draft | light | root | gap | 4px | 4px | ok |
| badge--default · Draft | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--default · Draft | light | root | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| badge--default · Draft | light | root | border-top-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| badge--default · Draft | light | root | border-top-width | 1px | 1px | ok |
| badge--default · Draft | light | root | border-top-style | solid | solid | ok |
| badge--default · Draft | light | label | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| badge--default · Draft | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--default · Draft | light | label | font-size | 14px | 14px | ok |
| badge--default · Draft | light | label | font-weight | 500 | 500 | ok |
| badge--default · Draft | light | label | line-height | 20px | 20px | ok |
| badge--positive · Active | light | root | height | 24px | 24 | ok |
| badge--positive · Active | light | root | padding-left | 8px | 8px | ok |
| badge--positive · Active | light | root | padding-right | 8px | 8px | ok |
| badge--positive · Active | light | root | gap | 4px | 4px | ok |
| badge--positive · Active | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--positive · Active | light | root | background-color | oklch(96.9% 0.040 152.2) | oklch(0.9688 0.0395 152.16) | ok |
| badge--positive · Active | light | root | border-top-color | oklch(79.5% 0.136 152) | oklch(0.7948 0.1361 152.01) | ok |
| badge--positive · Active | light | root | border-top-width | 1px | 1px | ok |
| badge--positive · Active | light | root | border-top-style | solid | solid | ok |
| badge--positive · Active | light | label | color | oklch(44.4% 0.117 152.1) | oklch(0.4439 0.1165 152.09) | ok |
| badge--positive · Active | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--positive · Active | light | label | font-size | 14px | 14px | ok |
| badge--positive · Active | light | label | font-weight | 500 | 500 | ok |
| badge--positive · Active | light | label | line-height | 20px | 20px | ok |
| badge--warning · Pending | light | root | height | 24px | 24 | ok |
| badge--warning · Pending | light | root | padding-left | 8px | 8px | ok |
| badge--warning · Pending | light | root | padding-right | 8px | 8px | ok |
| badge--warning · Pending | light | root | gap | 4px | 4px | ok |
| badge--warning · Pending | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--warning · Pending | light | root | background-color | oklch(97% 0.041 92) | oklch(0.97 0.0418 92.2) | ok |
| badge--warning · Pending | light | root | border-top-color | oklch(79.1% 0.162 92) | oklch(0.7907 0.1617 92.01) | ok |
| badge--warning · Pending | light | root | border-top-width | 1px | 1px | ok |
| badge--warning · Pending | light | root | border-top-style | solid | solid | ok |
| badge--warning · Pending | light | label | color | oklch(35.8% 0.073 92.8) | oklch(0.3581 0.0733 92.75) | ok |
| badge--warning · Pending | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--warning · Pending | light | label | font-size | 14px | 14px | ok |
| badge--warning · Pending | light | label | font-weight | 500 | 500 | ok |
| badge--warning · Pending | light | label | line-height | 20px | 20px | ok |
| badge--negative · Failed | light | root | height | 24px | 24 | ok |
| badge--negative · Failed | light | root | padding-left | 8px | 8px | ok |
| badge--negative · Failed | light | root | padding-right | 8px | 8px | ok |
| badge--negative · Failed | light | root | gap | 4px | 4px | ok |
| badge--negative · Failed | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--negative · Failed | light | root | background-color | oklch(97.1% 0.014 28) | oklch(0.9708 0.0143 28.01) | ok |
| badge--negative · Failed | light | root | border-top-color | oklch(79.4% 0.118 24.5) | oklch(0.7943 0.1183 24.46) | ok |
| badge--negative · Failed | light | root | border-top-width | 1px | 1px | ok |
| badge--negative · Failed | light | root | border-top-style | solid | solid | ok |
| badge--negative · Failed | light | label | color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| badge--negative · Failed | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--negative · Failed | light | label | font-size | 14px | 14px | ok |
| badge--negative · Failed | light | label | font-weight | 500 | 500 | ok |
| badge--negative · Failed | light | label | line-height | 20px | 20px | ok |
| badge--informative · New | light | root | height | 24px | 24 | ok |
| badge--informative · New | light | root | padding-left | 8px | 8px | ok |
| badge--informative · New | light | root | padding-right | 8px | 8px | ok |
| badge--informative · New | light | root | gap | 4px | 4px | ok |
| badge--informative · New | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--informative · New | light | root | background-color | oklch(97% 0.014 254.6) | oklch(0.9705 0.0142 254.6) | ok |
| badge--informative · New | light | root | border-top-color | oklch(79.5% 0.104 258) | oklch(0.7947 0.1043 257.99) | ok |
| badge--informative · New | light | root | border-top-width | 1px | 1px | ok |
| badge--informative · New | light | root | border-top-style | solid | solid | ok |
| badge--informative · New | light | label | color | oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| badge--informative · New | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--informative · New | light | label | font-size | 14px | 14px | ok |
| badge--informative · New | light | label | font-weight | 500 | 500 | ok |
| badge--informative · New | light | label | line-height | 20px | 20px | ok |
| badge--sizes · sm Draft | light | root | height | 20px | 20 | ok |
| badge--sizes · sm Draft | light | root | padding-left | 8px | 8px | ok |
| badge--sizes · sm Draft | light | root | padding-right | 8px | 8px | ok |
| badge--sizes · sm Draft | light | root | gap | 4px | 4px | ok |
| badge--sizes · sm Draft | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--sizes · sm Draft | light | root | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| badge--sizes · sm Draft | light | root | border-top-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| badge--sizes · sm Draft | light | root | border-top-width | 1px | 1px | ok |
| badge--sizes · sm Draft | light | root | border-top-style | solid | solid | ok |
| badge--sizes · sm Draft | light | label | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| badge--sizes · sm Draft | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--sizes · sm Draft | light | label | font-size | 12px | 12px | ok |
| badge--sizes · sm Draft | light | label | font-weight | 500 | 500 | ok |
| badge--sizes · sm Draft | light | label | line-height | 16px | 16px | ok |
| badge--sizes · sm Active | light | root | height | 20px | 20 | ok |
| badge--sizes · sm Active | light | root | padding-left | 8px | 8px | ok |
| badge--sizes · sm Active | light | root | padding-right | 8px | 8px | ok |
| badge--sizes · sm Active | light | root | gap | 4px | 4px | ok |
| badge--sizes · sm Active | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--sizes · sm Active | light | root | background-color | oklch(96.9% 0.040 152.2) | oklch(0.9688 0.0395 152.16) | ok |
| badge--sizes · sm Active | light | root | border-top-color | oklch(79.5% 0.136 152) | oklch(0.7948 0.1361 152.01) | ok |
| badge--sizes · sm Active | light | root | border-top-width | 1px | 1px | ok |
| badge--sizes · sm Active | light | root | border-top-style | solid | solid | ok |
| badge--sizes · sm Active | light | label | color | oklch(44.4% 0.117 152.1) | oklch(0.4439 0.1165 152.09) | ok |
| badge--sizes · sm Active | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--sizes · sm Active | light | label | font-size | 12px | 12px | ok |
| badge--sizes · sm Active | light | label | font-weight | 500 | 500 | ok |
| badge--sizes · sm Active | light | label | line-height | 16px | 16px | ok |
| badge--sizes · sm Pending | light | root | height | 20px | 20 | ok |
| badge--sizes · sm Pending | light | root | padding-left | 8px | 8px | ok |
| badge--sizes · sm Pending | light | root | padding-right | 8px | 8px | ok |
| badge--sizes · sm Pending | light | root | gap | 4px | 4px | ok |
| badge--sizes · sm Pending | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--sizes · sm Pending | light | root | background-color | oklch(97% 0.041 92) | oklch(0.97 0.0418 92.2) | ok |
| badge--sizes · sm Pending | light | root | border-top-color | oklch(79.1% 0.162 92) | oklch(0.7907 0.1617 92.01) | ok |
| badge--sizes · sm Pending | light | root | border-top-width | 1px | 1px | ok |
| badge--sizes · sm Pending | light | root | border-top-style | solid | solid | ok |
| badge--sizes · sm Pending | light | label | color | oklch(35.8% 0.073 92.8) | oklch(0.3581 0.0733 92.75) | ok |
| badge--sizes · sm Pending | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--sizes · sm Pending | light | label | font-size | 12px | 12px | ok |
| badge--sizes · sm Pending | light | label | font-weight | 500 | 500 | ok |
| badge--sizes · sm Pending | light | label | line-height | 16px | 16px | ok |
| badge--sizes · sm Failed | light | root | height | 20px | 20 | ok |
| badge--sizes · sm Failed | light | root | padding-left | 8px | 8px | ok |
| badge--sizes · sm Failed | light | root | padding-right | 8px | 8px | ok |
| badge--sizes · sm Failed | light | root | gap | 4px | 4px | ok |
| badge--sizes · sm Failed | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--sizes · sm Failed | light | root | background-color | oklch(97.1% 0.014 28) | oklch(0.9708 0.0143 28.01) | ok |
| badge--sizes · sm Failed | light | root | border-top-color | oklch(79.4% 0.118 24.5) | oklch(0.7943 0.1183 24.46) | ok |
| badge--sizes · sm Failed | light | root | border-top-width | 1px | 1px | ok |
| badge--sizes · sm Failed | light | root | border-top-style | solid | solid | ok |
| badge--sizes · sm Failed | light | label | color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| badge--sizes · sm Failed | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--sizes · sm Failed | light | label | font-size | 12px | 12px | ok |
| badge--sizes · sm Failed | light | label | font-weight | 500 | 500 | ok |
| badge--sizes · sm Failed | light | label | line-height | 16px | 16px | ok |
| badge--sizes · sm New | light | root | height | 20px | 20 | ok |
| badge--sizes · sm New | light | root | padding-left | 8px | 8px | ok |
| badge--sizes · sm New | light | root | padding-right | 8px | 8px | ok |
| badge--sizes · sm New | light | root | gap | 4px | 4px | ok |
| badge--sizes · sm New | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--sizes · sm New | light | root | background-color | oklch(97% 0.014 254.6) | oklch(0.9705 0.0142 254.6) | ok |
| badge--sizes · sm New | light | root | border-top-color | oklch(79.5% 0.104 258) | oklch(0.7947 0.1043 257.99) | ok |
| badge--sizes · sm New | light | root | border-top-width | 1px | 1px | ok |
| badge--sizes · sm New | light | root | border-top-style | solid | solid | ok |
| badge--sizes · sm New | light | label | color | oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| badge--sizes · sm New | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--sizes · sm New | light | label | font-size | 12px | 12px | ok |
| badge--sizes · sm New | light | label | font-weight | 500 | 500 | ok |
| badge--sizes · sm New | light | label | line-height | 16px | 16px | ok |
| badge--count · 3 | light | root | height | 24px | 24 | ok |
| badge--count · 3 | light | root | padding-left | 8px | 8px | ok |
| badge--count · 3 | light | root | padding-right | 8px | 8px | ok |
| badge--count · 3 | light | root | gap | 4px | 4px | ok |
| badge--count · 3 | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--count · 3 | light | root | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| badge--count · 3 | light | root | border-top-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| badge--count · 3 | light | root | border-top-width | 1px | 1px | ok |
| badge--count · 3 | light | root | border-top-style | solid | solid | ok |
| badge--count · 3 | light | label | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| badge--count · 3 | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--count · 3 | light | label | font-size | 14px | 14px | ok |
| badge--count · 3 | light | label | font-weight | 500 | 500 | ok |
| badge--count · 3 | light | label | line-height | 20px | 20px | ok |
| badge--default · Draft | dark | root | height | 24px | 24 | ok |
| badge--default · Draft | dark | root | padding-left | 8px | 8px | ok |
| badge--default · Draft | dark | root | padding-right | 8px | 8px | ok |
| badge--default · Draft | dark | root | gap | 4px | 4px | ok |
| badge--default · Draft | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--default · Draft | dark | root | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| badge--default · Draft | dark | root | border-top-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| badge--default · Draft | dark | root | border-top-width | 1px | 1px | ok |
| badge--default · Draft | dark | root | border-top-style | solid | solid | ok |
| badge--default · Draft | dark | label | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| badge--default · Draft | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--default · Draft | dark | label | font-size | 14px | 14px | ok |
| badge--default · Draft | dark | label | font-weight | 500 | 500 | ok |
| badge--default · Draft | dark | label | line-height | 20px | 20px | ok |
| badge--positive · Active | dark | root | height | 24px | 24 | ok |
| badge--positive · Active | dark | root | padding-left | 8px | 8px | ok |
| badge--positive · Active | dark | root | padding-right | 8px | 8px | ok |
| badge--positive · Active | dark | root | gap | 4px | 4px | ok |
| badge--positive · Active | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--positive · Active | dark | root | background-color | oklch(27.1% 0.071 152.1) | oklch(0.2708 0.0711 152.12) | ok |
| badge--positive · Active | dark | root | border-top-color | oklch(44.4% 0.117 152.1) | oklch(0.4439 0.1165 152.09) | ok |
| badge--positive · Active | dark | root | border-top-width | 1px | 1px | ok |
| badge--positive · Active | dark | root | border-top-style | solid | solid | ok |
| badge--positive · Active | dark | label | color | oklch(88.1% 0.097 152.3) | oklch(0.8815 0.097 152.31) | ok |
| badge--positive · Active | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--positive · Active | dark | label | font-size | 14px | 14px | ok |
| badge--positive · Active | dark | label | font-weight | 500 | 500 | ok |
| badge--positive · Active | dark | label | line-height | 20px | 20px | ok |
| badge--warning · Pending | dark | root | height | 24px | 24 | ok |
| badge--warning · Pending | dark | root | padding-left | 8px | 8px | ok |
| badge--warning · Pending | dark | root | padding-right | 8px | 8px | ok |
| badge--warning · Pending | dark | root | gap | 4px | 4px | ok |
| badge--warning · Pending | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--warning · Pending | dark | root | background-color | oklch(27% 0.055 91.9) | oklch(0.2695 0.0551 91.9) | ok |
| badge--warning · Pending | dark | root | border-top-color | oklch(44.6% 0.091 92.5) | oklch(0.4461 0.0913 92.51) | ok |
| badge--warning · Pending | dark | root | border-top-width | 1px | 1px | ok |
| badge--warning · Pending | dark | root | border-top-style | solid | solid | ok |
| badge--warning · Pending | dark | label | color | oklch(88.3% 0.090 91.5) | oklch(0.8827 0.09 91.53) | ok |
| badge--warning · Pending | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--warning · Pending | dark | label | font-size | 14px | 14px | ok |
| badge--warning · Pending | dark | label | font-weight | 500 | 500 | ok |
| badge--warning · Pending | dark | label | line-height | 20px | 20px | ok |
| badge--negative · Failed | dark | root | height | 24px | 24 | ok |
| badge--negative · Failed | dark | root | padding-left | 8px | 8px | ok |
| badge--negative · Failed | dark | root | padding-right | 8px | 8px | ok |
| badge--negative · Failed | dark | root | gap | 4px | 4px | ok |
| badge--negative · Failed | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--negative · Failed | dark | root | background-color | oklch(27% 0.090 24.8) | oklch(0.2698 0.0898 24.8) | ok |
| badge--negative · Failed | dark | root | border-top-color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| badge--negative · Failed | dark | root | border-top-width | 1px | 1px | ok |
| badge--negative · Failed | dark | root | border-top-style | solid | solid | ok |
| badge--negative · Failed | dark | label | color | oklch(88.2% 0.062 24.5) | oklch(0.8821 0.0622 24.52) | ok |
| badge--negative · Failed | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--negative · Failed | dark | label | font-size | 14px | 14px | ok |
| badge--negative · Failed | dark | label | font-weight | 500 | 500 | ok |
| badge--negative · Failed | dark | label | line-height | 20px | 20px | ok |
| badge--informative · New | dark | root | height | 24px | 24 | ok |
| badge--informative · New | dark | root | padding-left | 8px | 8px | ok |
| badge--informative · New | dark | root | padding-right | 8px | 8px | ok |
| badge--informative · New | dark | root | gap | 4px | 4px | ok |
| badge--informative · New | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--informative · New | dark | root | background-color | oklch(26.9% 0.090 258.4) | oklch(0.2691 0.0901 258.4) | ok |
| badge--informative · New | dark | root | border-top-color | oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| badge--informative · New | dark | root | border-top-width | 1px | 1px | ok |
| badge--informative · New | dark | root | border-top-style | solid | solid | ok |
| badge--informative · New | dark | label | color | oklch(88.2% 0.058 258.1) | oklch(0.882 0.0579 258.07) | ok |
| badge--informative · New | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--informative · New | dark | label | font-size | 14px | 14px | ok |
| badge--informative · New | dark | label | font-weight | 500 | 500 | ok |
| badge--informative · New | dark | label | line-height | 20px | 20px | ok |
| badge--sizes · sm Draft | dark | root | height | 20px | 20 | ok |
| badge--sizes · sm Draft | dark | root | padding-left | 8px | 8px | ok |
| badge--sizes · sm Draft | dark | root | padding-right | 8px | 8px | ok |
| badge--sizes · sm Draft | dark | root | gap | 4px | 4px | ok |
| badge--sizes · sm Draft | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--sizes · sm Draft | dark | root | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| badge--sizes · sm Draft | dark | root | border-top-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| badge--sizes · sm Draft | dark | root | border-top-width | 1px | 1px | ok |
| badge--sizes · sm Draft | dark | root | border-top-style | solid | solid | ok |
| badge--sizes · sm Draft | dark | label | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| badge--sizes · sm Draft | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--sizes · sm Draft | dark | label | font-size | 12px | 12px | ok |
| badge--sizes · sm Draft | dark | label | font-weight | 500 | 500 | ok |
| badge--sizes · sm Draft | dark | label | line-height | 16px | 16px | ok |
| badge--sizes · sm Active | dark | root | height | 20px | 20 | ok |
| badge--sizes · sm Active | dark | root | padding-left | 8px | 8px | ok |
| badge--sizes · sm Active | dark | root | padding-right | 8px | 8px | ok |
| badge--sizes · sm Active | dark | root | gap | 4px | 4px | ok |
| badge--sizes · sm Active | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--sizes · sm Active | dark | root | background-color | oklch(27.1% 0.071 152.1) | oklch(0.2708 0.0711 152.12) | ok |
| badge--sizes · sm Active | dark | root | border-top-color | oklch(44.4% 0.117 152.1) | oklch(0.4439 0.1165 152.09) | ok |
| badge--sizes · sm Active | dark | root | border-top-width | 1px | 1px | ok |
| badge--sizes · sm Active | dark | root | border-top-style | solid | solid | ok |
| badge--sizes · sm Active | dark | label | color | oklch(88.1% 0.097 152.3) | oklch(0.8815 0.097 152.31) | ok |
| badge--sizes · sm Active | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--sizes · sm Active | dark | label | font-size | 12px | 12px | ok |
| badge--sizes · sm Active | dark | label | font-weight | 500 | 500 | ok |
| badge--sizes · sm Active | dark | label | line-height | 16px | 16px | ok |
| badge--sizes · sm Pending | dark | root | height | 20px | 20 | ok |
| badge--sizes · sm Pending | dark | root | padding-left | 8px | 8px | ok |
| badge--sizes · sm Pending | dark | root | padding-right | 8px | 8px | ok |
| badge--sizes · sm Pending | dark | root | gap | 4px | 4px | ok |
| badge--sizes · sm Pending | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--sizes · sm Pending | dark | root | background-color | oklch(27% 0.055 91.9) | oklch(0.2695 0.0551 91.9) | ok |
| badge--sizes · sm Pending | dark | root | border-top-color | oklch(44.6% 0.091 92.5) | oklch(0.4461 0.0913 92.51) | ok |
| badge--sizes · sm Pending | dark | root | border-top-width | 1px | 1px | ok |
| badge--sizes · sm Pending | dark | root | border-top-style | solid | solid | ok |
| badge--sizes · sm Pending | dark | label | color | oklch(88.3% 0.090 91.5) | oklch(0.8827 0.09 91.53) | ok |
| badge--sizes · sm Pending | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--sizes · sm Pending | dark | label | font-size | 12px | 12px | ok |
| badge--sizes · sm Pending | dark | label | font-weight | 500 | 500 | ok |
| badge--sizes · sm Pending | dark | label | line-height | 16px | 16px | ok |
| badge--sizes · sm Failed | dark | root | height | 20px | 20 | ok |
| badge--sizes · sm Failed | dark | root | padding-left | 8px | 8px | ok |
| badge--sizes · sm Failed | dark | root | padding-right | 8px | 8px | ok |
| badge--sizes · sm Failed | dark | root | gap | 4px | 4px | ok |
| badge--sizes · sm Failed | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--sizes · sm Failed | dark | root | background-color | oklch(27% 0.090 24.8) | oklch(0.2698 0.0898 24.8) | ok |
| badge--sizes · sm Failed | dark | root | border-top-color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| badge--sizes · sm Failed | dark | root | border-top-width | 1px | 1px | ok |
| badge--sizes · sm Failed | dark | root | border-top-style | solid | solid | ok |
| badge--sizes · sm Failed | dark | label | color | oklch(88.2% 0.062 24.5) | oklch(0.8821 0.0622 24.52) | ok |
| badge--sizes · sm Failed | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--sizes · sm Failed | dark | label | font-size | 12px | 12px | ok |
| badge--sizes · sm Failed | dark | label | font-weight | 500 | 500 | ok |
| badge--sizes · sm Failed | dark | label | line-height | 16px | 16px | ok |
| badge--sizes · sm New | dark | root | height | 20px | 20 | ok |
| badge--sizes · sm New | dark | root | padding-left | 8px | 8px | ok |
| badge--sizes · sm New | dark | root | padding-right | 8px | 8px | ok |
| badge--sizes · sm New | dark | root | gap | 4px | 4px | ok |
| badge--sizes · sm New | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--sizes · sm New | dark | root | background-color | oklch(26.9% 0.090 258.4) | oklch(0.2691 0.0901 258.4) | ok |
| badge--sizes · sm New | dark | root | border-top-color | oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| badge--sizes · sm New | dark | root | border-top-width | 1px | 1px | ok |
| badge--sizes · sm New | dark | root | border-top-style | solid | solid | ok |
| badge--sizes · sm New | dark | label | color | oklch(88.2% 0.058 258.1) | oklch(0.882 0.0579 258.07) | ok |
| badge--sizes · sm New | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--sizes · sm New | dark | label | font-size | 12px | 12px | ok |
| badge--sizes · sm New | dark | label | font-weight | 500 | 500 | ok |
| badge--sizes · sm New | dark | label | line-height | 16px | 16px | ok |
| badge--count · 3 | dark | root | height | 24px | 24 | ok |
| badge--count · 3 | dark | root | padding-left | 8px | 8px | ok |
| badge--count · 3 | dark | root | padding-right | 8px | 8px | ok |
| badge--count · 3 | dark | root | gap | 4px | 4px | ok |
| badge--count · 3 | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--count · 3 | dark | root | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| badge--count · 3 | dark | root | border-top-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| badge--count · 3 | dark | root | border-top-width | 1px | 1px | ok |
| badge--count · 3 | dark | root | border-top-style | solid | solid | ok |
| badge--count · 3 | dark | label | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| badge--count · 3 | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--count · 3 | dark | label | font-size | 14px | 14px | ok |
| badge--count · 3 | dark | label | font-weight | 500 | 500 | ok |
| badge--count · 3 | dark | label | line-height | 20px | 20px | ok |
