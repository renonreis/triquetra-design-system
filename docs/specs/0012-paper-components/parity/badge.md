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

## Library cells, wave 2 (2026-12-19)

Spec 0013's Badge run added the `Strong` and `Dot` cells to the `Library` artboards `Badge` and `Badge · Dark`, so the states that 0.9.0 added now have rows. Code side: the `Strong` and `Dot` stories on the deployed `main` Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)). Its newest successful `CI` run on `main` is the pin `5f848de5`. The page was opened at 1280 × 720 with `globals=mode:light` and `mode:dark`, after fonts loaded, and values were read with `getComputedStyle` and `getBoundingClientRect` by a Playwright script. Paper side: `get_computed_styles` of the 60 new `Badge` instances (component `Ca4`), with their `Label` and `Dot` layers. Token references were resolved with the `get_tokens` export (`contentHash.tokens` `894f8e09`). Normalization is the same as above. The `Dot` part adds width, height, radius and fill.

**Result: 1000 rows (500 light, 500 dark), all `ok`.** `Strong` has 10 cells per mode and `Dot` has 20, in story order.

`WithIcon` has no rows. `Ca4` has no slot for an `svg` child (`children` is a string), so its cells are not drawn. The code values, for the follow up: the icon is 16 × 16 at `md` and 12 × 12 at `sm`, in the text color, inside badges 24 and 20 px high (light and dark).

**Negative control** (read only, in the comparison input only, no Paper write): on `Dot` · md strong · Failed, the Paper dot fill was swapped from `status.negative.fg-on-strong` to `status.negative.bg-strong`. The comparison reported exactly one DIFF per mode:

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| badge--dot · md strong · Failed | light | dot | background-color | oklch(53.2% 0.200 25.1) | oklch(1 0 260) | DIFF |
| badge--dot · md strong · Failed | dark | dot | background-color | oklch(70.8% 0.184 25.2) | oklch(0.2293 0.009 255.6) | DIFF |

### Rows

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| badge--strong · sm · Draft | light | root | height | 20px | 20 | ok |
| badge--strong · sm · Draft | light | root | padding-left | 8px | 8px | ok |
| badge--strong · sm · Draft | light | root | padding-right | 8px | 8px | ok |
| badge--strong · sm · Draft | light | root | gap | 4px | 4px | ok |
| badge--strong · sm · Draft | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--strong · sm · Draft | light | root | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--strong · sm · Draft | light | root | border-top-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--strong · sm · Draft | light | root | border-top-width | 1px | 1px | ok |
| badge--strong · sm · Draft | light | root | border-top-style | solid | solid | ok |
| badge--strong · sm · Draft | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--strong · sm · Draft | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--strong · sm · Draft | light | label | font-size | 12px | 12px | ok |
| badge--strong · sm · Draft | light | label | font-weight | 500 | 500 | ok |
| badge--strong · sm · Draft | light | label | line-height | 16px | 16px | ok |
| badge--strong · sm · Active | light | root | height | 20px | 20 | ok |
| badge--strong · sm · Active | light | root | padding-left | 8px | 8px | ok |
| badge--strong · sm · Active | light | root | padding-right | 8px | 8px | ok |
| badge--strong · sm · Active | light | root | gap | 4px | 4px | ok |
| badge--strong · sm · Active | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--strong · sm · Active | light | root | background-color | oklch(53.1% 0.139 152.1) | oklch(0.5313 0.1394 152.12) | ok |
| badge--strong · sm · Active | light | root | border-top-color | oklch(53.1% 0.139 152.1) | oklch(0.5313 0.1394 152.12) | ok |
| badge--strong · sm · Active | light | root | border-top-width | 1px | 1px | ok |
| badge--strong · sm · Active | light | root | border-top-style | solid | solid | ok |
| badge--strong · sm · Active | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--strong · sm · Active | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--strong · sm · Active | light | label | font-size | 12px | 12px | ok |
| badge--strong · sm · Active | light | label | font-weight | 500 | 500 | ok |
| badge--strong · sm · Active | light | label | line-height | 16px | 16px | ok |
| badge--strong · sm · Pending | light | root | height | 20px | 20 | ok |
| badge--strong · sm · Pending | light | root | padding-left | 8px | 8px | ok |
| badge--strong · sm · Pending | light | root | padding-right | 8px | 8px | ok |
| badge--strong · sm · Pending | light | root | gap | 4px | 4px | ok |
| badge--strong · sm · Pending | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--strong · sm · Pending | light | root | background-color | oklch(53.3% 0.109 92.5) | oklch(0.5333 0.1091 92.51) | ok |
| badge--strong · sm · Pending | light | root | border-top-color | oklch(53.3% 0.109 92.5) | oklch(0.5333 0.1091 92.51) | ok |
| badge--strong · sm · Pending | light | root | border-top-width | 1px | 1px | ok |
| badge--strong · sm · Pending | light | root | border-top-style | solid | solid | ok |
| badge--strong · sm · Pending | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--strong · sm · Pending | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--strong · sm · Pending | light | label | font-size | 12px | 12px | ok |
| badge--strong · sm · Pending | light | label | font-weight | 500 | 500 | ok |
| badge--strong · sm · Pending | light | label | line-height | 16px | 16px | ok |
| badge--strong · sm · Failed | light | root | height | 20px | 20 | ok |
| badge--strong · sm · Failed | light | root | padding-left | 8px | 8px | ok |
| badge--strong · sm · Failed | light | root | padding-right | 8px | 8px | ok |
| badge--strong · sm · Failed | light | root | gap | 4px | 4px | ok |
| badge--strong · sm · Failed | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--strong · sm · Failed | light | root | background-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| badge--strong · sm · Failed | light | root | border-top-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| badge--strong · sm · Failed | light | root | border-top-width | 1px | 1px | ok |
| badge--strong · sm · Failed | light | root | border-top-style | solid | solid | ok |
| badge--strong · sm · Failed | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--strong · sm · Failed | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--strong · sm · Failed | light | label | font-size | 12px | 12px | ok |
| badge--strong · sm · Failed | light | label | font-weight | 500 | 500 | ok |
| badge--strong · sm · Failed | light | label | line-height | 16px | 16px | ok |
| badge--strong · sm · New | light | root | height | 20px | 20 | ok |
| badge--strong · sm · New | light | root | padding-left | 8px | 8px | ok |
| badge--strong · sm · New | light | root | padding-right | 8px | 8px | ok |
| badge--strong · sm · New | light | root | gap | 4px | 4px | ok |
| badge--strong · sm · New | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--strong · sm · New | light | root | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| badge--strong · sm · New | light | root | border-top-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| badge--strong · sm · New | light | root | border-top-width | 1px | 1px | ok |
| badge--strong · sm · New | light | root | border-top-style | solid | solid | ok |
| badge--strong · sm · New | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--strong · sm · New | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--strong · sm · New | light | label | font-size | 12px | 12px | ok |
| badge--strong · sm · New | light | label | font-weight | 500 | 500 | ok |
| badge--strong · sm · New | light | label | line-height | 16px | 16px | ok |
| badge--strong · md · Draft | light | root | height | 24px | 24 | ok |
| badge--strong · md · Draft | light | root | padding-left | 8px | 8px | ok |
| badge--strong · md · Draft | light | root | padding-right | 8px | 8px | ok |
| badge--strong · md · Draft | light | root | gap | 4px | 4px | ok |
| badge--strong · md · Draft | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--strong · md · Draft | light | root | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--strong · md · Draft | light | root | border-top-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--strong · md · Draft | light | root | border-top-width | 1px | 1px | ok |
| badge--strong · md · Draft | light | root | border-top-style | solid | solid | ok |
| badge--strong · md · Draft | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--strong · md · Draft | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--strong · md · Draft | light | label | font-size | 14px | 14px | ok |
| badge--strong · md · Draft | light | label | font-weight | 500 | 500 | ok |
| badge--strong · md · Draft | light | label | line-height | 20px | 20px | ok |
| badge--strong · md · Active | light | root | height | 24px | 24 | ok |
| badge--strong · md · Active | light | root | padding-left | 8px | 8px | ok |
| badge--strong · md · Active | light | root | padding-right | 8px | 8px | ok |
| badge--strong · md · Active | light | root | gap | 4px | 4px | ok |
| badge--strong · md · Active | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--strong · md · Active | light | root | background-color | oklch(53.1% 0.139 152.1) | oklch(0.5313 0.1394 152.12) | ok |
| badge--strong · md · Active | light | root | border-top-color | oklch(53.1% 0.139 152.1) | oklch(0.5313 0.1394 152.12) | ok |
| badge--strong · md · Active | light | root | border-top-width | 1px | 1px | ok |
| badge--strong · md · Active | light | root | border-top-style | solid | solid | ok |
| badge--strong · md · Active | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--strong · md · Active | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--strong · md · Active | light | label | font-size | 14px | 14px | ok |
| badge--strong · md · Active | light | label | font-weight | 500 | 500 | ok |
| badge--strong · md · Active | light | label | line-height | 20px | 20px | ok |
| badge--strong · md · Pending | light | root | height | 24px | 24 | ok |
| badge--strong · md · Pending | light | root | padding-left | 8px | 8px | ok |
| badge--strong · md · Pending | light | root | padding-right | 8px | 8px | ok |
| badge--strong · md · Pending | light | root | gap | 4px | 4px | ok |
| badge--strong · md · Pending | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--strong · md · Pending | light | root | background-color | oklch(53.3% 0.109 92.5) | oklch(0.5333 0.1091 92.51) | ok |
| badge--strong · md · Pending | light | root | border-top-color | oklch(53.3% 0.109 92.5) | oklch(0.5333 0.1091 92.51) | ok |
| badge--strong · md · Pending | light | root | border-top-width | 1px | 1px | ok |
| badge--strong · md · Pending | light | root | border-top-style | solid | solid | ok |
| badge--strong · md · Pending | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--strong · md · Pending | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--strong · md · Pending | light | label | font-size | 14px | 14px | ok |
| badge--strong · md · Pending | light | label | font-weight | 500 | 500 | ok |
| badge--strong · md · Pending | light | label | line-height | 20px | 20px | ok |
| badge--strong · md · Failed | light | root | height | 24px | 24 | ok |
| badge--strong · md · Failed | light | root | padding-left | 8px | 8px | ok |
| badge--strong · md · Failed | light | root | padding-right | 8px | 8px | ok |
| badge--strong · md · Failed | light | root | gap | 4px | 4px | ok |
| badge--strong · md · Failed | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--strong · md · Failed | light | root | background-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| badge--strong · md · Failed | light | root | border-top-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| badge--strong · md · Failed | light | root | border-top-width | 1px | 1px | ok |
| badge--strong · md · Failed | light | root | border-top-style | solid | solid | ok |
| badge--strong · md · Failed | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--strong · md · Failed | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--strong · md · Failed | light | label | font-size | 14px | 14px | ok |
| badge--strong · md · Failed | light | label | font-weight | 500 | 500 | ok |
| badge--strong · md · Failed | light | label | line-height | 20px | 20px | ok |
| badge--strong · md · New | light | root | height | 24px | 24 | ok |
| badge--strong · md · New | light | root | padding-left | 8px | 8px | ok |
| badge--strong · md · New | light | root | padding-right | 8px | 8px | ok |
| badge--strong · md · New | light | root | gap | 4px | 4px | ok |
| badge--strong · md · New | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--strong · md · New | light | root | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| badge--strong · md · New | light | root | border-top-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| badge--strong · md · New | light | root | border-top-width | 1px | 1px | ok |
| badge--strong · md · New | light | root | border-top-style | solid | solid | ok |
| badge--strong · md · New | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--strong · md · New | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--strong · md · New | light | label | font-size | 14px | 14px | ok |
| badge--strong · md · New | light | label | font-weight | 500 | 500 | ok |
| badge--strong · md · New | light | label | line-height | 20px | 20px | ok |
| badge--dot · md soft · Draft | light | root | height | 24px | 24 | ok |
| badge--dot · md soft · Draft | light | root | padding-left | 8px | 8px | ok |
| badge--dot · md soft · Draft | light | root | padding-right | 8px | 8px | ok |
| badge--dot · md soft · Draft | light | root | gap | 4px | 4px | ok |
| badge--dot · md soft · Draft | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md soft · Draft | light | root | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| badge--dot · md soft · Draft | light | root | border-top-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| badge--dot · md soft · Draft | light | root | border-top-width | 1px | 1px | ok |
| badge--dot · md soft · Draft | light | root | border-top-style | solid | solid | ok |
| badge--dot · md soft · Draft | light | label | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| badge--dot · md soft · Draft | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · md soft · Draft | light | label | font-size | 14px | 14px | ok |
| badge--dot · md soft · Draft | light | label | font-weight | 500 | 500 | ok |
| badge--dot · md soft · Draft | light | label | line-height | 20px | 20px | ok |
| badge--dot · md soft · Draft | light | dot | width | 8px | 8 | ok |
| badge--dot · md soft · Draft | light | dot | height | 8px | 8 | ok |
| badge--dot · md soft · Draft | light | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md soft · Draft | light | dot | background-color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| badge--dot · md soft · Active | light | root | height | 24px | 24 | ok |
| badge--dot · md soft · Active | light | root | padding-left | 8px | 8px | ok |
| badge--dot · md soft · Active | light | root | padding-right | 8px | 8px | ok |
| badge--dot · md soft · Active | light | root | gap | 4px | 4px | ok |
| badge--dot · md soft · Active | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md soft · Active | light | root | background-color | oklch(96.9% 0.040 152.2) | oklch(0.9688 0.0395 152.16) | ok |
| badge--dot · md soft · Active | light | root | border-top-color | oklch(79.5% 0.136 152) | oklch(0.7948 0.1361 152.01) | ok |
| badge--dot · md soft · Active | light | root | border-top-width | 1px | 1px | ok |
| badge--dot · md soft · Active | light | root | border-top-style | solid | solid | ok |
| badge--dot · md soft · Active | light | label | color | oklch(44.4% 0.117 152.1) | oklch(0.4439 0.1165 152.09) | ok |
| badge--dot · md soft · Active | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · md soft · Active | light | label | font-size | 14px | 14px | ok |
| badge--dot · md soft · Active | light | label | font-weight | 500 | 500 | ok |
| badge--dot · md soft · Active | light | label | line-height | 20px | 20px | ok |
| badge--dot · md soft · Active | light | dot | width | 8px | 8 | ok |
| badge--dot · md soft · Active | light | dot | height | 8px | 8 | ok |
| badge--dot · md soft · Active | light | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md soft · Active | light | dot | background-color | oklch(44.4% 0.117 152.1) | oklch(0.4439 0.1165 152.09) | ok |
| badge--dot · md soft · Pending | light | root | height | 24px | 24 | ok |
| badge--dot · md soft · Pending | light | root | padding-left | 8px | 8px | ok |
| badge--dot · md soft · Pending | light | root | padding-right | 8px | 8px | ok |
| badge--dot · md soft · Pending | light | root | gap | 4px | 4px | ok |
| badge--dot · md soft · Pending | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md soft · Pending | light | root | background-color | oklch(97% 0.041 92) | oklch(0.97 0.0418 92.2) | ok |
| badge--dot · md soft · Pending | light | root | border-top-color | oklch(79.1% 0.162 92) | oklch(0.7907 0.1617 92.01) | ok |
| badge--dot · md soft · Pending | light | root | border-top-width | 1px | 1px | ok |
| badge--dot · md soft · Pending | light | root | border-top-style | solid | solid | ok |
| badge--dot · md soft · Pending | light | label | color | oklch(35.8% 0.073 92.8) | oklch(0.3581 0.0733 92.75) | ok |
| badge--dot · md soft · Pending | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · md soft · Pending | light | label | font-size | 14px | 14px | ok |
| badge--dot · md soft · Pending | light | label | font-weight | 500 | 500 | ok |
| badge--dot · md soft · Pending | light | label | line-height | 20px | 20px | ok |
| badge--dot · md soft · Pending | light | dot | width | 8px | 8 | ok |
| badge--dot · md soft · Pending | light | dot | height | 8px | 8 | ok |
| badge--dot · md soft · Pending | light | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md soft · Pending | light | dot | background-color | oklch(35.8% 0.073 92.8) | oklch(0.3581 0.0733 92.75) | ok |
| badge--dot · md soft · Failed | light | root | height | 24px | 24 | ok |
| badge--dot · md soft · Failed | light | root | padding-left | 8px | 8px | ok |
| badge--dot · md soft · Failed | light | root | padding-right | 8px | 8px | ok |
| badge--dot · md soft · Failed | light | root | gap | 4px | 4px | ok |
| badge--dot · md soft · Failed | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md soft · Failed | light | root | background-color | oklch(97.1% 0.014 28) | oklch(0.9708 0.0143 28.01) | ok |
| badge--dot · md soft · Failed | light | root | border-top-color | oklch(79.4% 0.118 24.5) | oklch(0.7943 0.1183 24.46) | ok |
| badge--dot · md soft · Failed | light | root | border-top-width | 1px | 1px | ok |
| badge--dot · md soft · Failed | light | root | border-top-style | solid | solid | ok |
| badge--dot · md soft · Failed | light | label | color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| badge--dot · md soft · Failed | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · md soft · Failed | light | label | font-size | 14px | 14px | ok |
| badge--dot · md soft · Failed | light | label | font-weight | 500 | 500 | ok |
| badge--dot · md soft · Failed | light | label | line-height | 20px | 20px | ok |
| badge--dot · md soft · Failed | light | dot | width | 8px | 8 | ok |
| badge--dot · md soft · Failed | light | dot | height | 8px | 8 | ok |
| badge--dot · md soft · Failed | light | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md soft · Failed | light | dot | background-color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| badge--dot · md soft · New | light | root | height | 24px | 24 | ok |
| badge--dot · md soft · New | light | root | padding-left | 8px | 8px | ok |
| badge--dot · md soft · New | light | root | padding-right | 8px | 8px | ok |
| badge--dot · md soft · New | light | root | gap | 4px | 4px | ok |
| badge--dot · md soft · New | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md soft · New | light | root | background-color | oklch(97% 0.014 254.6) | oklch(0.9705 0.0142 254.6) | ok |
| badge--dot · md soft · New | light | root | border-top-color | oklch(79.5% 0.104 258) | oklch(0.7947 0.1043 257.99) | ok |
| badge--dot · md soft · New | light | root | border-top-width | 1px | 1px | ok |
| badge--dot · md soft · New | light | root | border-top-style | solid | solid | ok |
| badge--dot · md soft · New | light | label | color | oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| badge--dot · md soft · New | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · md soft · New | light | label | font-size | 14px | 14px | ok |
| badge--dot · md soft · New | light | label | font-weight | 500 | 500 | ok |
| badge--dot · md soft · New | light | label | line-height | 20px | 20px | ok |
| badge--dot · md soft · New | light | dot | width | 8px | 8 | ok |
| badge--dot · md soft · New | light | dot | height | 8px | 8 | ok |
| badge--dot · md soft · New | light | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md soft · New | light | dot | background-color | oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| badge--dot · md strong · Draft | light | root | height | 24px | 24 | ok |
| badge--dot · md strong · Draft | light | root | padding-left | 8px | 8px | ok |
| badge--dot · md strong · Draft | light | root | padding-right | 8px | 8px | ok |
| badge--dot · md strong · Draft | light | root | gap | 4px | 4px | ok |
| badge--dot · md strong · Draft | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md strong · Draft | light | root | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--dot · md strong · Draft | light | root | border-top-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--dot · md strong · Draft | light | root | border-top-width | 1px | 1px | ok |
| badge--dot · md strong · Draft | light | root | border-top-style | solid | solid | ok |
| badge--dot · md strong · Draft | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--dot · md strong · Draft | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · md strong · Draft | light | label | font-size | 14px | 14px | ok |
| badge--dot · md strong · Draft | light | label | font-weight | 500 | 500 | ok |
| badge--dot · md strong · Draft | light | label | line-height | 20px | 20px | ok |
| badge--dot · md strong · Draft | light | dot | width | 8px | 8 | ok |
| badge--dot · md strong · Draft | light | dot | height | 8px | 8 | ok |
| badge--dot · md strong · Draft | light | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md strong · Draft | light | dot | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--dot · md strong · Active | light | root | height | 24px | 24 | ok |
| badge--dot · md strong · Active | light | root | padding-left | 8px | 8px | ok |
| badge--dot · md strong · Active | light | root | padding-right | 8px | 8px | ok |
| badge--dot · md strong · Active | light | root | gap | 4px | 4px | ok |
| badge--dot · md strong · Active | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md strong · Active | light | root | background-color | oklch(53.1% 0.139 152.1) | oklch(0.5313 0.1394 152.12) | ok |
| badge--dot · md strong · Active | light | root | border-top-color | oklch(53.1% 0.139 152.1) | oklch(0.5313 0.1394 152.12) | ok |
| badge--dot · md strong · Active | light | root | border-top-width | 1px | 1px | ok |
| badge--dot · md strong · Active | light | root | border-top-style | solid | solid | ok |
| badge--dot · md strong · Active | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--dot · md strong · Active | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · md strong · Active | light | label | font-size | 14px | 14px | ok |
| badge--dot · md strong · Active | light | label | font-weight | 500 | 500 | ok |
| badge--dot · md strong · Active | light | label | line-height | 20px | 20px | ok |
| badge--dot · md strong · Active | light | dot | width | 8px | 8 | ok |
| badge--dot · md strong · Active | light | dot | height | 8px | 8 | ok |
| badge--dot · md strong · Active | light | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md strong · Active | light | dot | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--dot · md strong · Pending | light | root | height | 24px | 24 | ok |
| badge--dot · md strong · Pending | light | root | padding-left | 8px | 8px | ok |
| badge--dot · md strong · Pending | light | root | padding-right | 8px | 8px | ok |
| badge--dot · md strong · Pending | light | root | gap | 4px | 4px | ok |
| badge--dot · md strong · Pending | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md strong · Pending | light | root | background-color | oklch(53.3% 0.109 92.5) | oklch(0.5333 0.1091 92.51) | ok |
| badge--dot · md strong · Pending | light | root | border-top-color | oklch(53.3% 0.109 92.5) | oklch(0.5333 0.1091 92.51) | ok |
| badge--dot · md strong · Pending | light | root | border-top-width | 1px | 1px | ok |
| badge--dot · md strong · Pending | light | root | border-top-style | solid | solid | ok |
| badge--dot · md strong · Pending | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--dot · md strong · Pending | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · md strong · Pending | light | label | font-size | 14px | 14px | ok |
| badge--dot · md strong · Pending | light | label | font-weight | 500 | 500 | ok |
| badge--dot · md strong · Pending | light | label | line-height | 20px | 20px | ok |
| badge--dot · md strong · Pending | light | dot | width | 8px | 8 | ok |
| badge--dot · md strong · Pending | light | dot | height | 8px | 8 | ok |
| badge--dot · md strong · Pending | light | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md strong · Pending | light | dot | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--dot · md strong · Failed | light | root | height | 24px | 24 | ok |
| badge--dot · md strong · Failed | light | root | padding-left | 8px | 8px | ok |
| badge--dot · md strong · Failed | light | root | padding-right | 8px | 8px | ok |
| badge--dot · md strong · Failed | light | root | gap | 4px | 4px | ok |
| badge--dot · md strong · Failed | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md strong · Failed | light | root | background-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| badge--dot · md strong · Failed | light | root | border-top-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| badge--dot · md strong · Failed | light | root | border-top-width | 1px | 1px | ok |
| badge--dot · md strong · Failed | light | root | border-top-style | solid | solid | ok |
| badge--dot · md strong · Failed | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--dot · md strong · Failed | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · md strong · Failed | light | label | font-size | 14px | 14px | ok |
| badge--dot · md strong · Failed | light | label | font-weight | 500 | 500 | ok |
| badge--dot · md strong · Failed | light | label | line-height | 20px | 20px | ok |
| badge--dot · md strong · Failed | light | dot | width | 8px | 8 | ok |
| badge--dot · md strong · Failed | light | dot | height | 8px | 8 | ok |
| badge--dot · md strong · Failed | light | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md strong · Failed | light | dot | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--dot · md strong · New | light | root | height | 24px | 24 | ok |
| badge--dot · md strong · New | light | root | padding-left | 8px | 8px | ok |
| badge--dot · md strong · New | light | root | padding-right | 8px | 8px | ok |
| badge--dot · md strong · New | light | root | gap | 4px | 4px | ok |
| badge--dot · md strong · New | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md strong · New | light | root | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| badge--dot · md strong · New | light | root | border-top-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| badge--dot · md strong · New | light | root | border-top-width | 1px | 1px | ok |
| badge--dot · md strong · New | light | root | border-top-style | solid | solid | ok |
| badge--dot · md strong · New | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--dot · md strong · New | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · md strong · New | light | label | font-size | 14px | 14px | ok |
| badge--dot · md strong · New | light | label | font-weight | 500 | 500 | ok |
| badge--dot · md strong · New | light | label | line-height | 20px | 20px | ok |
| badge--dot · md strong · New | light | dot | width | 8px | 8 | ok |
| badge--dot · md strong · New | light | dot | height | 8px | 8 | ok |
| badge--dot · md strong · New | light | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md strong · New | light | dot | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--dot · sm soft · Draft | light | root | height | 20px | 20 | ok |
| badge--dot · sm soft · Draft | light | root | padding-left | 8px | 8px | ok |
| badge--dot · sm soft · Draft | light | root | padding-right | 8px | 8px | ok |
| badge--dot · sm soft · Draft | light | root | gap | 4px | 4px | ok |
| badge--dot · sm soft · Draft | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm soft · Draft | light | root | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| badge--dot · sm soft · Draft | light | root | border-top-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| badge--dot · sm soft · Draft | light | root | border-top-width | 1px | 1px | ok |
| badge--dot · sm soft · Draft | light | root | border-top-style | solid | solid | ok |
| badge--dot · sm soft · Draft | light | label | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| badge--dot · sm soft · Draft | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · sm soft · Draft | light | label | font-size | 12px | 12px | ok |
| badge--dot · sm soft · Draft | light | label | font-weight | 500 | 500 | ok |
| badge--dot · sm soft · Draft | light | label | line-height | 16px | 16px | ok |
| badge--dot · sm soft · Draft | light | dot | width | 8px | 8 | ok |
| badge--dot · sm soft · Draft | light | dot | height | 8px | 8 | ok |
| badge--dot · sm soft · Draft | light | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm soft · Draft | light | dot | background-color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| badge--dot · sm soft · Active | light | root | height | 20px | 20 | ok |
| badge--dot · sm soft · Active | light | root | padding-left | 8px | 8px | ok |
| badge--dot · sm soft · Active | light | root | padding-right | 8px | 8px | ok |
| badge--dot · sm soft · Active | light | root | gap | 4px | 4px | ok |
| badge--dot · sm soft · Active | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm soft · Active | light | root | background-color | oklch(96.9% 0.040 152.2) | oklch(0.9688 0.0395 152.16) | ok |
| badge--dot · sm soft · Active | light | root | border-top-color | oklch(79.5% 0.136 152) | oklch(0.7948 0.1361 152.01) | ok |
| badge--dot · sm soft · Active | light | root | border-top-width | 1px | 1px | ok |
| badge--dot · sm soft · Active | light | root | border-top-style | solid | solid | ok |
| badge--dot · sm soft · Active | light | label | color | oklch(44.4% 0.117 152.1) | oklch(0.4439 0.1165 152.09) | ok |
| badge--dot · sm soft · Active | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · sm soft · Active | light | label | font-size | 12px | 12px | ok |
| badge--dot · sm soft · Active | light | label | font-weight | 500 | 500 | ok |
| badge--dot · sm soft · Active | light | label | line-height | 16px | 16px | ok |
| badge--dot · sm soft · Active | light | dot | width | 8px | 8 | ok |
| badge--dot · sm soft · Active | light | dot | height | 8px | 8 | ok |
| badge--dot · sm soft · Active | light | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm soft · Active | light | dot | background-color | oklch(44.4% 0.117 152.1) | oklch(0.4439 0.1165 152.09) | ok |
| badge--dot · sm soft · Pending | light | root | height | 20px | 20 | ok |
| badge--dot · sm soft · Pending | light | root | padding-left | 8px | 8px | ok |
| badge--dot · sm soft · Pending | light | root | padding-right | 8px | 8px | ok |
| badge--dot · sm soft · Pending | light | root | gap | 4px | 4px | ok |
| badge--dot · sm soft · Pending | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm soft · Pending | light | root | background-color | oklch(97% 0.041 92) | oklch(0.97 0.0418 92.2) | ok |
| badge--dot · sm soft · Pending | light | root | border-top-color | oklch(79.1% 0.162 92) | oklch(0.7907 0.1617 92.01) | ok |
| badge--dot · sm soft · Pending | light | root | border-top-width | 1px | 1px | ok |
| badge--dot · sm soft · Pending | light | root | border-top-style | solid | solid | ok |
| badge--dot · sm soft · Pending | light | label | color | oklch(35.8% 0.073 92.8) | oklch(0.3581 0.0733 92.75) | ok |
| badge--dot · sm soft · Pending | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · sm soft · Pending | light | label | font-size | 12px | 12px | ok |
| badge--dot · sm soft · Pending | light | label | font-weight | 500 | 500 | ok |
| badge--dot · sm soft · Pending | light | label | line-height | 16px | 16px | ok |
| badge--dot · sm soft · Pending | light | dot | width | 8px | 8 | ok |
| badge--dot · sm soft · Pending | light | dot | height | 8px | 8 | ok |
| badge--dot · sm soft · Pending | light | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm soft · Pending | light | dot | background-color | oklch(35.8% 0.073 92.8) | oklch(0.3581 0.0733 92.75) | ok |
| badge--dot · sm soft · Failed | light | root | height | 20px | 20 | ok |
| badge--dot · sm soft · Failed | light | root | padding-left | 8px | 8px | ok |
| badge--dot · sm soft · Failed | light | root | padding-right | 8px | 8px | ok |
| badge--dot · sm soft · Failed | light | root | gap | 4px | 4px | ok |
| badge--dot · sm soft · Failed | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm soft · Failed | light | root | background-color | oklch(97.1% 0.014 28) | oklch(0.9708 0.0143 28.01) | ok |
| badge--dot · sm soft · Failed | light | root | border-top-color | oklch(79.4% 0.118 24.5) | oklch(0.7943 0.1183 24.46) | ok |
| badge--dot · sm soft · Failed | light | root | border-top-width | 1px | 1px | ok |
| badge--dot · sm soft · Failed | light | root | border-top-style | solid | solid | ok |
| badge--dot · sm soft · Failed | light | label | color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| badge--dot · sm soft · Failed | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · sm soft · Failed | light | label | font-size | 12px | 12px | ok |
| badge--dot · sm soft · Failed | light | label | font-weight | 500 | 500 | ok |
| badge--dot · sm soft · Failed | light | label | line-height | 16px | 16px | ok |
| badge--dot · sm soft · Failed | light | dot | width | 8px | 8 | ok |
| badge--dot · sm soft · Failed | light | dot | height | 8px | 8 | ok |
| badge--dot · sm soft · Failed | light | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm soft · Failed | light | dot | background-color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| badge--dot · sm soft · New | light | root | height | 20px | 20 | ok |
| badge--dot · sm soft · New | light | root | padding-left | 8px | 8px | ok |
| badge--dot · sm soft · New | light | root | padding-right | 8px | 8px | ok |
| badge--dot · sm soft · New | light | root | gap | 4px | 4px | ok |
| badge--dot · sm soft · New | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm soft · New | light | root | background-color | oklch(97% 0.014 254.6) | oklch(0.9705 0.0142 254.6) | ok |
| badge--dot · sm soft · New | light | root | border-top-color | oklch(79.5% 0.104 258) | oklch(0.7947 0.1043 257.99) | ok |
| badge--dot · sm soft · New | light | root | border-top-width | 1px | 1px | ok |
| badge--dot · sm soft · New | light | root | border-top-style | solid | solid | ok |
| badge--dot · sm soft · New | light | label | color | oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| badge--dot · sm soft · New | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · sm soft · New | light | label | font-size | 12px | 12px | ok |
| badge--dot · sm soft · New | light | label | font-weight | 500 | 500 | ok |
| badge--dot · sm soft · New | light | label | line-height | 16px | 16px | ok |
| badge--dot · sm soft · New | light | dot | width | 8px | 8 | ok |
| badge--dot · sm soft · New | light | dot | height | 8px | 8 | ok |
| badge--dot · sm soft · New | light | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm soft · New | light | dot | background-color | oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| badge--dot · sm strong · Draft | light | root | height | 20px | 20 | ok |
| badge--dot · sm strong · Draft | light | root | padding-left | 8px | 8px | ok |
| badge--dot · sm strong · Draft | light | root | padding-right | 8px | 8px | ok |
| badge--dot · sm strong · Draft | light | root | gap | 4px | 4px | ok |
| badge--dot · sm strong · Draft | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm strong · Draft | light | root | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--dot · sm strong · Draft | light | root | border-top-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--dot · sm strong · Draft | light | root | border-top-width | 1px | 1px | ok |
| badge--dot · sm strong · Draft | light | root | border-top-style | solid | solid | ok |
| badge--dot · sm strong · Draft | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--dot · sm strong · Draft | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · sm strong · Draft | light | label | font-size | 12px | 12px | ok |
| badge--dot · sm strong · Draft | light | label | font-weight | 500 | 500 | ok |
| badge--dot · sm strong · Draft | light | label | line-height | 16px | 16px | ok |
| badge--dot · sm strong · Draft | light | dot | width | 8px | 8 | ok |
| badge--dot · sm strong · Draft | light | dot | height | 8px | 8 | ok |
| badge--dot · sm strong · Draft | light | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm strong · Draft | light | dot | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--dot · sm strong · Active | light | root | height | 20px | 20 | ok |
| badge--dot · sm strong · Active | light | root | padding-left | 8px | 8px | ok |
| badge--dot · sm strong · Active | light | root | padding-right | 8px | 8px | ok |
| badge--dot · sm strong · Active | light | root | gap | 4px | 4px | ok |
| badge--dot · sm strong · Active | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm strong · Active | light | root | background-color | oklch(53.1% 0.139 152.1) | oklch(0.5313 0.1394 152.12) | ok |
| badge--dot · sm strong · Active | light | root | border-top-color | oklch(53.1% 0.139 152.1) | oklch(0.5313 0.1394 152.12) | ok |
| badge--dot · sm strong · Active | light | root | border-top-width | 1px | 1px | ok |
| badge--dot · sm strong · Active | light | root | border-top-style | solid | solid | ok |
| badge--dot · sm strong · Active | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--dot · sm strong · Active | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · sm strong · Active | light | label | font-size | 12px | 12px | ok |
| badge--dot · sm strong · Active | light | label | font-weight | 500 | 500 | ok |
| badge--dot · sm strong · Active | light | label | line-height | 16px | 16px | ok |
| badge--dot · sm strong · Active | light | dot | width | 8px | 8 | ok |
| badge--dot · sm strong · Active | light | dot | height | 8px | 8 | ok |
| badge--dot · sm strong · Active | light | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm strong · Active | light | dot | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--dot · sm strong · Pending | light | root | height | 20px | 20 | ok |
| badge--dot · sm strong · Pending | light | root | padding-left | 8px | 8px | ok |
| badge--dot · sm strong · Pending | light | root | padding-right | 8px | 8px | ok |
| badge--dot · sm strong · Pending | light | root | gap | 4px | 4px | ok |
| badge--dot · sm strong · Pending | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm strong · Pending | light | root | background-color | oklch(53.3% 0.109 92.5) | oklch(0.5333 0.1091 92.51) | ok |
| badge--dot · sm strong · Pending | light | root | border-top-color | oklch(53.3% 0.109 92.5) | oklch(0.5333 0.1091 92.51) | ok |
| badge--dot · sm strong · Pending | light | root | border-top-width | 1px | 1px | ok |
| badge--dot · sm strong · Pending | light | root | border-top-style | solid | solid | ok |
| badge--dot · sm strong · Pending | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--dot · sm strong · Pending | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · sm strong · Pending | light | label | font-size | 12px | 12px | ok |
| badge--dot · sm strong · Pending | light | label | font-weight | 500 | 500 | ok |
| badge--dot · sm strong · Pending | light | label | line-height | 16px | 16px | ok |
| badge--dot · sm strong · Pending | light | dot | width | 8px | 8 | ok |
| badge--dot · sm strong · Pending | light | dot | height | 8px | 8 | ok |
| badge--dot · sm strong · Pending | light | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm strong · Pending | light | dot | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--dot · sm strong · Failed | light | root | height | 20px | 20 | ok |
| badge--dot · sm strong · Failed | light | root | padding-left | 8px | 8px | ok |
| badge--dot · sm strong · Failed | light | root | padding-right | 8px | 8px | ok |
| badge--dot · sm strong · Failed | light | root | gap | 4px | 4px | ok |
| badge--dot · sm strong · Failed | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm strong · Failed | light | root | background-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| badge--dot · sm strong · Failed | light | root | border-top-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| badge--dot · sm strong · Failed | light | root | border-top-width | 1px | 1px | ok |
| badge--dot · sm strong · Failed | light | root | border-top-style | solid | solid | ok |
| badge--dot · sm strong · Failed | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--dot · sm strong · Failed | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · sm strong · Failed | light | label | font-size | 12px | 12px | ok |
| badge--dot · sm strong · Failed | light | label | font-weight | 500 | 500 | ok |
| badge--dot · sm strong · Failed | light | label | line-height | 16px | 16px | ok |
| badge--dot · sm strong · Failed | light | dot | width | 8px | 8 | ok |
| badge--dot · sm strong · Failed | light | dot | height | 8px | 8 | ok |
| badge--dot · sm strong · Failed | light | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm strong · Failed | light | dot | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--dot · sm strong · New | light | root | height | 20px | 20 | ok |
| badge--dot · sm strong · New | light | root | padding-left | 8px | 8px | ok |
| badge--dot · sm strong · New | light | root | padding-right | 8px | 8px | ok |
| badge--dot · sm strong · New | light | root | gap | 4px | 4px | ok |
| badge--dot · sm strong · New | light | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm strong · New | light | root | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| badge--dot · sm strong · New | light | root | border-top-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| badge--dot · sm strong · New | light | root | border-top-width | 1px | 1px | ok |
| badge--dot · sm strong · New | light | root | border-top-style | solid | solid | ok |
| badge--dot · sm strong · New | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--dot · sm strong · New | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · sm strong · New | light | label | font-size | 12px | 12px | ok |
| badge--dot · sm strong · New | light | label | font-weight | 500 | 500 | ok |
| badge--dot · sm strong · New | light | label | line-height | 16px | 16px | ok |
| badge--dot · sm strong · New | light | dot | width | 8px | 8 | ok |
| badge--dot · sm strong · New | light | dot | height | 8px | 8 | ok |
| badge--dot · sm strong · New | light | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm strong · New | light | dot | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--strong · sm · Draft | dark | root | height | 20px | 20 | ok |
| badge--strong · sm · Draft | dark | root | padding-left | 8px | 8px | ok |
| badge--strong · sm · Draft | dark | root | padding-right | 8px | 8px | ok |
| badge--strong · sm · Draft | dark | root | gap | 4px | 4px | ok |
| badge--strong · sm · Draft | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--strong · sm · Draft | dark | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--strong · sm · Draft | dark | root | border-top-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--strong · sm · Draft | dark | root | border-top-width | 1px | 1px | ok |
| badge--strong · sm · Draft | dark | root | border-top-style | solid | solid | ok |
| badge--strong · sm · Draft | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--strong · sm · Draft | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--strong · sm · Draft | dark | label | font-size | 12px | 12px | ok |
| badge--strong · sm · Draft | dark | label | font-weight | 500 | 500 | ok |
| badge--strong · sm · Draft | dark | label | line-height | 16px | 16px | ok |
| badge--strong · sm · Active | dark | root | height | 20px | 20 | ok |
| badge--strong · sm · Active | dark | root | padding-left | 8px | 8px | ok |
| badge--strong · sm · Active | dark | root | padding-right | 8px | 8px | ok |
| badge--strong · sm · Active | dark | root | gap | 4px | 4px | ok |
| badge--strong · sm · Active | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--strong · sm · Active | dark | root | background-color | oklch(73.1% 0.162 151.9) | oklch(0.731 0.162 151.9) | ok |
| badge--strong · sm · Active | dark | root | border-top-color | oklch(73.1% 0.162 151.9) | oklch(0.731 0.162 151.9) | ok |
| badge--strong · sm · Active | dark | root | border-top-width | 1px | 1px | ok |
| badge--strong · sm · Active | dark | root | border-top-style | solid | solid | ok |
| badge--strong · sm · Active | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--strong · sm · Active | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--strong · sm · Active | dark | label | font-size | 12px | 12px | ok |
| badge--strong · sm · Active | dark | label | font-weight | 500 | 500 | ok |
| badge--strong · sm · Active | dark | label | line-height | 16px | 16px | ok |
| badge--strong · sm · Pending | dark | root | height | 20px | 20 | ok |
| badge--strong · sm · Pending | dark | root | padding-left | 8px | 8px | ok |
| badge--strong · sm · Pending | dark | root | padding-right | 8px | 8px | ok |
| badge--strong · sm · Pending | dark | root | gap | 4px | 4px | ok |
| badge--strong · sm · Pending | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--strong · sm · Pending | dark | root | background-color | oklch(70.8% 0.139 92) | oklch(0.7079 0.1393 92.01) | ok |
| badge--strong · sm · Pending | dark | root | border-top-color | oklch(70.8% 0.139 92) | oklch(0.7079 0.1393 92.01) | ok |
| badge--strong · sm · Pending | dark | root | border-top-width | 1px | 1px | ok |
| badge--strong · sm · Pending | dark | root | border-top-style | solid | solid | ok |
| badge--strong · sm · Pending | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--strong · sm · Pending | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--strong · sm · Pending | dark | label | font-size | 12px | 12px | ok |
| badge--strong · sm · Pending | dark | label | font-weight | 500 | 500 | ok |
| badge--strong · sm · Pending | dark | label | line-height | 16px | 16px | ok |
| badge--strong · sm · Failed | dark | root | height | 20px | 20 | ok |
| badge--strong · sm · Failed | dark | root | padding-left | 8px | 8px | ok |
| badge--strong · sm · Failed | dark | root | padding-right | 8px | 8px | ok |
| badge--strong · sm · Failed | dark | root | gap | 4px | 4px | ok |
| badge--strong · sm · Failed | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--strong · sm · Failed | dark | root | background-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| badge--strong · sm · Failed | dark | root | border-top-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| badge--strong · sm · Failed | dark | root | border-top-width | 1px | 1px | ok |
| badge--strong · sm · Failed | dark | root | border-top-style | solid | solid | ok |
| badge--strong · sm · Failed | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--strong · sm · Failed | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--strong · sm · Failed | dark | label | font-size | 12px | 12px | ok |
| badge--strong · sm · Failed | dark | label | font-weight | 500 | 500 | ok |
| badge--strong · sm · Failed | dark | label | line-height | 16px | 16px | ok |
| badge--strong · sm · New | dark | root | height | 20px | 20 | ok |
| badge--strong · sm · New | dark | root | padding-left | 8px | 8px | ok |
| badge--strong · sm · New | dark | root | padding-right | 8px | 8px | ok |
| badge--strong · sm · New | dark | root | gap | 4px | 4px | ok |
| badge--strong · sm · New | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--strong · sm · New | dark | root | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| badge--strong · sm · New | dark | root | border-top-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| badge--strong · sm · New | dark | root | border-top-width | 1px | 1px | ok |
| badge--strong · sm · New | dark | root | border-top-style | solid | solid | ok |
| badge--strong · sm · New | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--strong · sm · New | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--strong · sm · New | dark | label | font-size | 12px | 12px | ok |
| badge--strong · sm · New | dark | label | font-weight | 500 | 500 | ok |
| badge--strong · sm · New | dark | label | line-height | 16px | 16px | ok |
| badge--strong · md · Draft | dark | root | height | 24px | 24 | ok |
| badge--strong · md · Draft | dark | root | padding-left | 8px | 8px | ok |
| badge--strong · md · Draft | dark | root | padding-right | 8px | 8px | ok |
| badge--strong · md · Draft | dark | root | gap | 4px | 4px | ok |
| badge--strong · md · Draft | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--strong · md · Draft | dark | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--strong · md · Draft | dark | root | border-top-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--strong · md · Draft | dark | root | border-top-width | 1px | 1px | ok |
| badge--strong · md · Draft | dark | root | border-top-style | solid | solid | ok |
| badge--strong · md · Draft | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--strong · md · Draft | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--strong · md · Draft | dark | label | font-size | 14px | 14px | ok |
| badge--strong · md · Draft | dark | label | font-weight | 500 | 500 | ok |
| badge--strong · md · Draft | dark | label | line-height | 20px | 20px | ok |
| badge--strong · md · Active | dark | root | height | 24px | 24 | ok |
| badge--strong · md · Active | dark | root | padding-left | 8px | 8px | ok |
| badge--strong · md · Active | dark | root | padding-right | 8px | 8px | ok |
| badge--strong · md · Active | dark | root | gap | 4px | 4px | ok |
| badge--strong · md · Active | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--strong · md · Active | dark | root | background-color | oklch(73.1% 0.162 151.9) | oklch(0.731 0.162 151.9) | ok |
| badge--strong · md · Active | dark | root | border-top-color | oklch(73.1% 0.162 151.9) | oklch(0.731 0.162 151.9) | ok |
| badge--strong · md · Active | dark | root | border-top-width | 1px | 1px | ok |
| badge--strong · md · Active | dark | root | border-top-style | solid | solid | ok |
| badge--strong · md · Active | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--strong · md · Active | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--strong · md · Active | dark | label | font-size | 14px | 14px | ok |
| badge--strong · md · Active | dark | label | font-weight | 500 | 500 | ok |
| badge--strong · md · Active | dark | label | line-height | 20px | 20px | ok |
| badge--strong · md · Pending | dark | root | height | 24px | 24 | ok |
| badge--strong · md · Pending | dark | root | padding-left | 8px | 8px | ok |
| badge--strong · md · Pending | dark | root | padding-right | 8px | 8px | ok |
| badge--strong · md · Pending | dark | root | gap | 4px | 4px | ok |
| badge--strong · md · Pending | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--strong · md · Pending | dark | root | background-color | oklch(70.8% 0.139 92) | oklch(0.7079 0.1393 92.01) | ok |
| badge--strong · md · Pending | dark | root | border-top-color | oklch(70.8% 0.139 92) | oklch(0.7079 0.1393 92.01) | ok |
| badge--strong · md · Pending | dark | root | border-top-width | 1px | 1px | ok |
| badge--strong · md · Pending | dark | root | border-top-style | solid | solid | ok |
| badge--strong · md · Pending | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--strong · md · Pending | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--strong · md · Pending | dark | label | font-size | 14px | 14px | ok |
| badge--strong · md · Pending | dark | label | font-weight | 500 | 500 | ok |
| badge--strong · md · Pending | dark | label | line-height | 20px | 20px | ok |
| badge--strong · md · Failed | dark | root | height | 24px | 24 | ok |
| badge--strong · md · Failed | dark | root | padding-left | 8px | 8px | ok |
| badge--strong · md · Failed | dark | root | padding-right | 8px | 8px | ok |
| badge--strong · md · Failed | dark | root | gap | 4px | 4px | ok |
| badge--strong · md · Failed | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--strong · md · Failed | dark | root | background-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| badge--strong · md · Failed | dark | root | border-top-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| badge--strong · md · Failed | dark | root | border-top-width | 1px | 1px | ok |
| badge--strong · md · Failed | dark | root | border-top-style | solid | solid | ok |
| badge--strong · md · Failed | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--strong · md · Failed | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--strong · md · Failed | dark | label | font-size | 14px | 14px | ok |
| badge--strong · md · Failed | dark | label | font-weight | 500 | 500 | ok |
| badge--strong · md · Failed | dark | label | line-height | 20px | 20px | ok |
| badge--strong · md · New | dark | root | height | 24px | 24 | ok |
| badge--strong · md · New | dark | root | padding-left | 8px | 8px | ok |
| badge--strong · md · New | dark | root | padding-right | 8px | 8px | ok |
| badge--strong · md · New | dark | root | gap | 4px | 4px | ok |
| badge--strong · md · New | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--strong · md · New | dark | root | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| badge--strong · md · New | dark | root | border-top-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| badge--strong · md · New | dark | root | border-top-width | 1px | 1px | ok |
| badge--strong · md · New | dark | root | border-top-style | solid | solid | ok |
| badge--strong · md · New | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--strong · md · New | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--strong · md · New | dark | label | font-size | 14px | 14px | ok |
| badge--strong · md · New | dark | label | font-weight | 500 | 500 | ok |
| badge--strong · md · New | dark | label | line-height | 20px | 20px | ok |
| badge--dot · md soft · Draft | dark | root | height | 24px | 24 | ok |
| badge--dot · md soft · Draft | dark | root | padding-left | 8px | 8px | ok |
| badge--dot · md soft · Draft | dark | root | padding-right | 8px | 8px | ok |
| badge--dot · md soft · Draft | dark | root | gap | 4px | 4px | ok |
| badge--dot · md soft · Draft | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md soft · Draft | dark | root | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| badge--dot · md soft · Draft | dark | root | border-top-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| badge--dot · md soft · Draft | dark | root | border-top-width | 1px | 1px | ok |
| badge--dot · md soft · Draft | dark | root | border-top-style | solid | solid | ok |
| badge--dot · md soft · Draft | dark | label | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| badge--dot · md soft · Draft | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · md soft · Draft | dark | label | font-size | 14px | 14px | ok |
| badge--dot · md soft · Draft | dark | label | font-weight | 500 | 500 | ok |
| badge--dot · md soft · Draft | dark | label | line-height | 20px | 20px | ok |
| badge--dot · md soft · Draft | dark | dot | width | 8px | 8 | ok |
| badge--dot · md soft · Draft | dark | dot | height | 8px | 8 | ok |
| badge--dot · md soft · Draft | dark | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md soft · Draft | dark | dot | background-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| badge--dot · md soft · Active | dark | root | height | 24px | 24 | ok |
| badge--dot · md soft · Active | dark | root | padding-left | 8px | 8px | ok |
| badge--dot · md soft · Active | dark | root | padding-right | 8px | 8px | ok |
| badge--dot · md soft · Active | dark | root | gap | 4px | 4px | ok |
| badge--dot · md soft · Active | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md soft · Active | dark | root | background-color | oklch(27.1% 0.071 152.1) | oklch(0.2708 0.0711 152.12) | ok |
| badge--dot · md soft · Active | dark | root | border-top-color | oklch(44.4% 0.117 152.1) | oklch(0.4439 0.1165 152.09) | ok |
| badge--dot · md soft · Active | dark | root | border-top-width | 1px | 1px | ok |
| badge--dot · md soft · Active | dark | root | border-top-style | solid | solid | ok |
| badge--dot · md soft · Active | dark | label | color | oklch(88.1% 0.097 152.3) | oklch(0.8815 0.097 152.31) | ok |
| badge--dot · md soft · Active | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · md soft · Active | dark | label | font-size | 14px | 14px | ok |
| badge--dot · md soft · Active | dark | label | font-weight | 500 | 500 | ok |
| badge--dot · md soft · Active | dark | label | line-height | 20px | 20px | ok |
| badge--dot · md soft · Active | dark | dot | width | 8px | 8 | ok |
| badge--dot · md soft · Active | dark | dot | height | 8px | 8 | ok |
| badge--dot · md soft · Active | dark | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md soft · Active | dark | dot | background-color | oklch(88.1% 0.097 152.3) | oklch(0.8815 0.097 152.31) | ok |
| badge--dot · md soft · Pending | dark | root | height | 24px | 24 | ok |
| badge--dot · md soft · Pending | dark | root | padding-left | 8px | 8px | ok |
| badge--dot · md soft · Pending | dark | root | padding-right | 8px | 8px | ok |
| badge--dot · md soft · Pending | dark | root | gap | 4px | 4px | ok |
| badge--dot · md soft · Pending | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md soft · Pending | dark | root | background-color | oklch(27% 0.055 91.9) | oklch(0.2695 0.0551 91.9) | ok |
| badge--dot · md soft · Pending | dark | root | border-top-color | oklch(44.6% 0.091 92.5) | oklch(0.4461 0.0913 92.51) | ok |
| badge--dot · md soft · Pending | dark | root | border-top-width | 1px | 1px | ok |
| badge--dot · md soft · Pending | dark | root | border-top-style | solid | solid | ok |
| badge--dot · md soft · Pending | dark | label | color | oklch(88.3% 0.090 91.5) | oklch(0.8827 0.09 91.53) | ok |
| badge--dot · md soft · Pending | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · md soft · Pending | dark | label | font-size | 14px | 14px | ok |
| badge--dot · md soft · Pending | dark | label | font-weight | 500 | 500 | ok |
| badge--dot · md soft · Pending | dark | label | line-height | 20px | 20px | ok |
| badge--dot · md soft · Pending | dark | dot | width | 8px | 8 | ok |
| badge--dot · md soft · Pending | dark | dot | height | 8px | 8 | ok |
| badge--dot · md soft · Pending | dark | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md soft · Pending | dark | dot | background-color | oklch(88.3% 0.090 91.5) | oklch(0.8827 0.09 91.53) | ok |
| badge--dot · md soft · Failed | dark | root | height | 24px | 24 | ok |
| badge--dot · md soft · Failed | dark | root | padding-left | 8px | 8px | ok |
| badge--dot · md soft · Failed | dark | root | padding-right | 8px | 8px | ok |
| badge--dot · md soft · Failed | dark | root | gap | 4px | 4px | ok |
| badge--dot · md soft · Failed | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md soft · Failed | dark | root | background-color | oklch(27% 0.090 24.8) | oklch(0.2698 0.0898 24.8) | ok |
| badge--dot · md soft · Failed | dark | root | border-top-color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| badge--dot · md soft · Failed | dark | root | border-top-width | 1px | 1px | ok |
| badge--dot · md soft · Failed | dark | root | border-top-style | solid | solid | ok |
| badge--dot · md soft · Failed | dark | label | color | oklch(88.2% 0.062 24.5) | oklch(0.8821 0.0622 24.52) | ok |
| badge--dot · md soft · Failed | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · md soft · Failed | dark | label | font-size | 14px | 14px | ok |
| badge--dot · md soft · Failed | dark | label | font-weight | 500 | 500 | ok |
| badge--dot · md soft · Failed | dark | label | line-height | 20px | 20px | ok |
| badge--dot · md soft · Failed | dark | dot | width | 8px | 8 | ok |
| badge--dot · md soft · Failed | dark | dot | height | 8px | 8 | ok |
| badge--dot · md soft · Failed | dark | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md soft · Failed | dark | dot | background-color | oklch(88.2% 0.062 24.5) | oklch(0.8821 0.0622 24.52) | ok |
| badge--dot · md soft · New | dark | root | height | 24px | 24 | ok |
| badge--dot · md soft · New | dark | root | padding-left | 8px | 8px | ok |
| badge--dot · md soft · New | dark | root | padding-right | 8px | 8px | ok |
| badge--dot · md soft · New | dark | root | gap | 4px | 4px | ok |
| badge--dot · md soft · New | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md soft · New | dark | root | background-color | oklch(26.9% 0.090 258.4) | oklch(0.2691 0.0901 258.4) | ok |
| badge--dot · md soft · New | dark | root | border-top-color | oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| badge--dot · md soft · New | dark | root | border-top-width | 1px | 1px | ok |
| badge--dot · md soft · New | dark | root | border-top-style | solid | solid | ok |
| badge--dot · md soft · New | dark | label | color | oklch(88.2% 0.058 258.1) | oklch(0.882 0.0579 258.07) | ok |
| badge--dot · md soft · New | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · md soft · New | dark | label | font-size | 14px | 14px | ok |
| badge--dot · md soft · New | dark | label | font-weight | 500 | 500 | ok |
| badge--dot · md soft · New | dark | label | line-height | 20px | 20px | ok |
| badge--dot · md soft · New | dark | dot | width | 8px | 8 | ok |
| badge--dot · md soft · New | dark | dot | height | 8px | 8 | ok |
| badge--dot · md soft · New | dark | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md soft · New | dark | dot | background-color | oklch(88.2% 0.058 258.1) | oklch(0.882 0.0579 258.07) | ok |
| badge--dot · md strong · Draft | dark | root | height | 24px | 24 | ok |
| badge--dot · md strong · Draft | dark | root | padding-left | 8px | 8px | ok |
| badge--dot · md strong · Draft | dark | root | padding-right | 8px | 8px | ok |
| badge--dot · md strong · Draft | dark | root | gap | 4px | 4px | ok |
| badge--dot · md strong · Draft | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md strong · Draft | dark | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--dot · md strong · Draft | dark | root | border-top-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--dot · md strong · Draft | dark | root | border-top-width | 1px | 1px | ok |
| badge--dot · md strong · Draft | dark | root | border-top-style | solid | solid | ok |
| badge--dot · md strong · Draft | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--dot · md strong · Draft | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · md strong · Draft | dark | label | font-size | 14px | 14px | ok |
| badge--dot · md strong · Draft | dark | label | font-weight | 500 | 500 | ok |
| badge--dot · md strong · Draft | dark | label | line-height | 20px | 20px | ok |
| badge--dot · md strong · Draft | dark | dot | width | 8px | 8 | ok |
| badge--dot · md strong · Draft | dark | dot | height | 8px | 8 | ok |
| badge--dot · md strong · Draft | dark | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md strong · Draft | dark | dot | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--dot · md strong · Active | dark | root | height | 24px | 24 | ok |
| badge--dot · md strong · Active | dark | root | padding-left | 8px | 8px | ok |
| badge--dot · md strong · Active | dark | root | padding-right | 8px | 8px | ok |
| badge--dot · md strong · Active | dark | root | gap | 4px | 4px | ok |
| badge--dot · md strong · Active | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md strong · Active | dark | root | background-color | oklch(73.1% 0.162 151.9) | oklch(0.731 0.162 151.9) | ok |
| badge--dot · md strong · Active | dark | root | border-top-color | oklch(73.1% 0.162 151.9) | oklch(0.731 0.162 151.9) | ok |
| badge--dot · md strong · Active | dark | root | border-top-width | 1px | 1px | ok |
| badge--dot · md strong · Active | dark | root | border-top-style | solid | solid | ok |
| badge--dot · md strong · Active | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--dot · md strong · Active | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · md strong · Active | dark | label | font-size | 14px | 14px | ok |
| badge--dot · md strong · Active | dark | label | font-weight | 500 | 500 | ok |
| badge--dot · md strong · Active | dark | label | line-height | 20px | 20px | ok |
| badge--dot · md strong · Active | dark | dot | width | 8px | 8 | ok |
| badge--dot · md strong · Active | dark | dot | height | 8px | 8 | ok |
| badge--dot · md strong · Active | dark | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md strong · Active | dark | dot | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--dot · md strong · Pending | dark | root | height | 24px | 24 | ok |
| badge--dot · md strong · Pending | dark | root | padding-left | 8px | 8px | ok |
| badge--dot · md strong · Pending | dark | root | padding-right | 8px | 8px | ok |
| badge--dot · md strong · Pending | dark | root | gap | 4px | 4px | ok |
| badge--dot · md strong · Pending | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md strong · Pending | dark | root | background-color | oklch(70.8% 0.139 92) | oklch(0.7079 0.1393 92.01) | ok |
| badge--dot · md strong · Pending | dark | root | border-top-color | oklch(70.8% 0.139 92) | oklch(0.7079 0.1393 92.01) | ok |
| badge--dot · md strong · Pending | dark | root | border-top-width | 1px | 1px | ok |
| badge--dot · md strong · Pending | dark | root | border-top-style | solid | solid | ok |
| badge--dot · md strong · Pending | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--dot · md strong · Pending | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · md strong · Pending | dark | label | font-size | 14px | 14px | ok |
| badge--dot · md strong · Pending | dark | label | font-weight | 500 | 500 | ok |
| badge--dot · md strong · Pending | dark | label | line-height | 20px | 20px | ok |
| badge--dot · md strong · Pending | dark | dot | width | 8px | 8 | ok |
| badge--dot · md strong · Pending | dark | dot | height | 8px | 8 | ok |
| badge--dot · md strong · Pending | dark | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md strong · Pending | dark | dot | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--dot · md strong · Failed | dark | root | height | 24px | 24 | ok |
| badge--dot · md strong · Failed | dark | root | padding-left | 8px | 8px | ok |
| badge--dot · md strong · Failed | dark | root | padding-right | 8px | 8px | ok |
| badge--dot · md strong · Failed | dark | root | gap | 4px | 4px | ok |
| badge--dot · md strong · Failed | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md strong · Failed | dark | root | background-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| badge--dot · md strong · Failed | dark | root | border-top-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| badge--dot · md strong · Failed | dark | root | border-top-width | 1px | 1px | ok |
| badge--dot · md strong · Failed | dark | root | border-top-style | solid | solid | ok |
| badge--dot · md strong · Failed | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--dot · md strong · Failed | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · md strong · Failed | dark | label | font-size | 14px | 14px | ok |
| badge--dot · md strong · Failed | dark | label | font-weight | 500 | 500 | ok |
| badge--dot · md strong · Failed | dark | label | line-height | 20px | 20px | ok |
| badge--dot · md strong · Failed | dark | dot | width | 8px | 8 | ok |
| badge--dot · md strong · Failed | dark | dot | height | 8px | 8 | ok |
| badge--dot · md strong · Failed | dark | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md strong · Failed | dark | dot | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--dot · md strong · New | dark | root | height | 24px | 24 | ok |
| badge--dot · md strong · New | dark | root | padding-left | 8px | 8px | ok |
| badge--dot · md strong · New | dark | root | padding-right | 8px | 8px | ok |
| badge--dot · md strong · New | dark | root | gap | 4px | 4px | ok |
| badge--dot · md strong · New | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md strong · New | dark | root | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| badge--dot · md strong · New | dark | root | border-top-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| badge--dot · md strong · New | dark | root | border-top-width | 1px | 1px | ok |
| badge--dot · md strong · New | dark | root | border-top-style | solid | solid | ok |
| badge--dot · md strong · New | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--dot · md strong · New | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · md strong · New | dark | label | font-size | 14px | 14px | ok |
| badge--dot · md strong · New | dark | label | font-weight | 500 | 500 | ok |
| badge--dot · md strong · New | dark | label | line-height | 20px | 20px | ok |
| badge--dot · md strong · New | dark | dot | width | 8px | 8 | ok |
| badge--dot · md strong · New | dark | dot | height | 8px | 8 | ok |
| badge--dot · md strong · New | dark | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · md strong · New | dark | dot | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--dot · sm soft · Draft | dark | root | height | 20px | 20 | ok |
| badge--dot · sm soft · Draft | dark | root | padding-left | 8px | 8px | ok |
| badge--dot · sm soft · Draft | dark | root | padding-right | 8px | 8px | ok |
| badge--dot · sm soft · Draft | dark | root | gap | 4px | 4px | ok |
| badge--dot · sm soft · Draft | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm soft · Draft | dark | root | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| badge--dot · sm soft · Draft | dark | root | border-top-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| badge--dot · sm soft · Draft | dark | root | border-top-width | 1px | 1px | ok |
| badge--dot · sm soft · Draft | dark | root | border-top-style | solid | solid | ok |
| badge--dot · sm soft · Draft | dark | label | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| badge--dot · sm soft · Draft | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · sm soft · Draft | dark | label | font-size | 12px | 12px | ok |
| badge--dot · sm soft · Draft | dark | label | font-weight | 500 | 500 | ok |
| badge--dot · sm soft · Draft | dark | label | line-height | 16px | 16px | ok |
| badge--dot · sm soft · Draft | dark | dot | width | 8px | 8 | ok |
| badge--dot · sm soft · Draft | dark | dot | height | 8px | 8 | ok |
| badge--dot · sm soft · Draft | dark | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm soft · Draft | dark | dot | background-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| badge--dot · sm soft · Active | dark | root | height | 20px | 20 | ok |
| badge--dot · sm soft · Active | dark | root | padding-left | 8px | 8px | ok |
| badge--dot · sm soft · Active | dark | root | padding-right | 8px | 8px | ok |
| badge--dot · sm soft · Active | dark | root | gap | 4px | 4px | ok |
| badge--dot · sm soft · Active | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm soft · Active | dark | root | background-color | oklch(27.1% 0.071 152.1) | oklch(0.2708 0.0711 152.12) | ok |
| badge--dot · sm soft · Active | dark | root | border-top-color | oklch(44.4% 0.117 152.1) | oklch(0.4439 0.1165 152.09) | ok |
| badge--dot · sm soft · Active | dark | root | border-top-width | 1px | 1px | ok |
| badge--dot · sm soft · Active | dark | root | border-top-style | solid | solid | ok |
| badge--dot · sm soft · Active | dark | label | color | oklch(88.1% 0.097 152.3) | oklch(0.8815 0.097 152.31) | ok |
| badge--dot · sm soft · Active | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · sm soft · Active | dark | label | font-size | 12px | 12px | ok |
| badge--dot · sm soft · Active | dark | label | font-weight | 500 | 500 | ok |
| badge--dot · sm soft · Active | dark | label | line-height | 16px | 16px | ok |
| badge--dot · sm soft · Active | dark | dot | width | 8px | 8 | ok |
| badge--dot · sm soft · Active | dark | dot | height | 8px | 8 | ok |
| badge--dot · sm soft · Active | dark | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm soft · Active | dark | dot | background-color | oklch(88.1% 0.097 152.3) | oklch(0.8815 0.097 152.31) | ok |
| badge--dot · sm soft · Pending | dark | root | height | 20px | 20 | ok |
| badge--dot · sm soft · Pending | dark | root | padding-left | 8px | 8px | ok |
| badge--dot · sm soft · Pending | dark | root | padding-right | 8px | 8px | ok |
| badge--dot · sm soft · Pending | dark | root | gap | 4px | 4px | ok |
| badge--dot · sm soft · Pending | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm soft · Pending | dark | root | background-color | oklch(27% 0.055 91.9) | oklch(0.2695 0.0551 91.9) | ok |
| badge--dot · sm soft · Pending | dark | root | border-top-color | oklch(44.6% 0.091 92.5) | oklch(0.4461 0.0913 92.51) | ok |
| badge--dot · sm soft · Pending | dark | root | border-top-width | 1px | 1px | ok |
| badge--dot · sm soft · Pending | dark | root | border-top-style | solid | solid | ok |
| badge--dot · sm soft · Pending | dark | label | color | oklch(88.3% 0.090 91.5) | oklch(0.8827 0.09 91.53) | ok |
| badge--dot · sm soft · Pending | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · sm soft · Pending | dark | label | font-size | 12px | 12px | ok |
| badge--dot · sm soft · Pending | dark | label | font-weight | 500 | 500 | ok |
| badge--dot · sm soft · Pending | dark | label | line-height | 16px | 16px | ok |
| badge--dot · sm soft · Pending | dark | dot | width | 8px | 8 | ok |
| badge--dot · sm soft · Pending | dark | dot | height | 8px | 8 | ok |
| badge--dot · sm soft · Pending | dark | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm soft · Pending | dark | dot | background-color | oklch(88.3% 0.090 91.5) | oklch(0.8827 0.09 91.53) | ok |
| badge--dot · sm soft · Failed | dark | root | height | 20px | 20 | ok |
| badge--dot · sm soft · Failed | dark | root | padding-left | 8px | 8px | ok |
| badge--dot · sm soft · Failed | dark | root | padding-right | 8px | 8px | ok |
| badge--dot · sm soft · Failed | dark | root | gap | 4px | 4px | ok |
| badge--dot · sm soft · Failed | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm soft · Failed | dark | root | background-color | oklch(27% 0.090 24.8) | oklch(0.2698 0.0898 24.8) | ok |
| badge--dot · sm soft · Failed | dark | root | border-top-color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| badge--dot · sm soft · Failed | dark | root | border-top-width | 1px | 1px | ok |
| badge--dot · sm soft · Failed | dark | root | border-top-style | solid | solid | ok |
| badge--dot · sm soft · Failed | dark | label | color | oklch(88.2% 0.062 24.5) | oklch(0.8821 0.0622 24.52) | ok |
| badge--dot · sm soft · Failed | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · sm soft · Failed | dark | label | font-size | 12px | 12px | ok |
| badge--dot · sm soft · Failed | dark | label | font-weight | 500 | 500 | ok |
| badge--dot · sm soft · Failed | dark | label | line-height | 16px | 16px | ok |
| badge--dot · sm soft · Failed | dark | dot | width | 8px | 8 | ok |
| badge--dot · sm soft · Failed | dark | dot | height | 8px | 8 | ok |
| badge--dot · sm soft · Failed | dark | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm soft · Failed | dark | dot | background-color | oklch(88.2% 0.062 24.5) | oklch(0.8821 0.0622 24.52) | ok |
| badge--dot · sm soft · New | dark | root | height | 20px | 20 | ok |
| badge--dot · sm soft · New | dark | root | padding-left | 8px | 8px | ok |
| badge--dot · sm soft · New | dark | root | padding-right | 8px | 8px | ok |
| badge--dot · sm soft · New | dark | root | gap | 4px | 4px | ok |
| badge--dot · sm soft · New | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm soft · New | dark | root | background-color | oklch(26.9% 0.090 258.4) | oklch(0.2691 0.0901 258.4) | ok |
| badge--dot · sm soft · New | dark | root | border-top-color | oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| badge--dot · sm soft · New | dark | root | border-top-width | 1px | 1px | ok |
| badge--dot · sm soft · New | dark | root | border-top-style | solid | solid | ok |
| badge--dot · sm soft · New | dark | label | color | oklch(88.2% 0.058 258.1) | oklch(0.882 0.0579 258.07) | ok |
| badge--dot · sm soft · New | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · sm soft · New | dark | label | font-size | 12px | 12px | ok |
| badge--dot · sm soft · New | dark | label | font-weight | 500 | 500 | ok |
| badge--dot · sm soft · New | dark | label | line-height | 16px | 16px | ok |
| badge--dot · sm soft · New | dark | dot | width | 8px | 8 | ok |
| badge--dot · sm soft · New | dark | dot | height | 8px | 8 | ok |
| badge--dot · sm soft · New | dark | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm soft · New | dark | dot | background-color | oklch(88.2% 0.058 258.1) | oklch(0.882 0.0579 258.07) | ok |
| badge--dot · sm strong · Draft | dark | root | height | 20px | 20 | ok |
| badge--dot · sm strong · Draft | dark | root | padding-left | 8px | 8px | ok |
| badge--dot · sm strong · Draft | dark | root | padding-right | 8px | 8px | ok |
| badge--dot · sm strong · Draft | dark | root | gap | 4px | 4px | ok |
| badge--dot · sm strong · Draft | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm strong · Draft | dark | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--dot · sm strong · Draft | dark | root | border-top-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| badge--dot · sm strong · Draft | dark | root | border-top-width | 1px | 1px | ok |
| badge--dot · sm strong · Draft | dark | root | border-top-style | solid | solid | ok |
| badge--dot · sm strong · Draft | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--dot · sm strong · Draft | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · sm strong · Draft | dark | label | font-size | 12px | 12px | ok |
| badge--dot · sm strong · Draft | dark | label | font-weight | 500 | 500 | ok |
| badge--dot · sm strong · Draft | dark | label | line-height | 16px | 16px | ok |
| badge--dot · sm strong · Draft | dark | dot | width | 8px | 8 | ok |
| badge--dot · sm strong · Draft | dark | dot | height | 8px | 8 | ok |
| badge--dot · sm strong · Draft | dark | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm strong · Draft | dark | dot | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--dot · sm strong · Active | dark | root | height | 20px | 20 | ok |
| badge--dot · sm strong · Active | dark | root | padding-left | 8px | 8px | ok |
| badge--dot · sm strong · Active | dark | root | padding-right | 8px | 8px | ok |
| badge--dot · sm strong · Active | dark | root | gap | 4px | 4px | ok |
| badge--dot · sm strong · Active | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm strong · Active | dark | root | background-color | oklch(73.1% 0.162 151.9) | oklch(0.731 0.162 151.9) | ok |
| badge--dot · sm strong · Active | dark | root | border-top-color | oklch(73.1% 0.162 151.9) | oklch(0.731 0.162 151.9) | ok |
| badge--dot · sm strong · Active | dark | root | border-top-width | 1px | 1px | ok |
| badge--dot · sm strong · Active | dark | root | border-top-style | solid | solid | ok |
| badge--dot · sm strong · Active | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--dot · sm strong · Active | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · sm strong · Active | dark | label | font-size | 12px | 12px | ok |
| badge--dot · sm strong · Active | dark | label | font-weight | 500 | 500 | ok |
| badge--dot · sm strong · Active | dark | label | line-height | 16px | 16px | ok |
| badge--dot · sm strong · Active | dark | dot | width | 8px | 8 | ok |
| badge--dot · sm strong · Active | dark | dot | height | 8px | 8 | ok |
| badge--dot · sm strong · Active | dark | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm strong · Active | dark | dot | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--dot · sm strong · Pending | dark | root | height | 20px | 20 | ok |
| badge--dot · sm strong · Pending | dark | root | padding-left | 8px | 8px | ok |
| badge--dot · sm strong · Pending | dark | root | padding-right | 8px | 8px | ok |
| badge--dot · sm strong · Pending | dark | root | gap | 4px | 4px | ok |
| badge--dot · sm strong · Pending | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm strong · Pending | dark | root | background-color | oklch(70.8% 0.139 92) | oklch(0.7079 0.1393 92.01) | ok |
| badge--dot · sm strong · Pending | dark | root | border-top-color | oklch(70.8% 0.139 92) | oklch(0.7079 0.1393 92.01) | ok |
| badge--dot · sm strong · Pending | dark | root | border-top-width | 1px | 1px | ok |
| badge--dot · sm strong · Pending | dark | root | border-top-style | solid | solid | ok |
| badge--dot · sm strong · Pending | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--dot · sm strong · Pending | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · sm strong · Pending | dark | label | font-size | 12px | 12px | ok |
| badge--dot · sm strong · Pending | dark | label | font-weight | 500 | 500 | ok |
| badge--dot · sm strong · Pending | dark | label | line-height | 16px | 16px | ok |
| badge--dot · sm strong · Pending | dark | dot | width | 8px | 8 | ok |
| badge--dot · sm strong · Pending | dark | dot | height | 8px | 8 | ok |
| badge--dot · sm strong · Pending | dark | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm strong · Pending | dark | dot | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--dot · sm strong · Failed | dark | root | height | 20px | 20 | ok |
| badge--dot · sm strong · Failed | dark | root | padding-left | 8px | 8px | ok |
| badge--dot · sm strong · Failed | dark | root | padding-right | 8px | 8px | ok |
| badge--dot · sm strong · Failed | dark | root | gap | 4px | 4px | ok |
| badge--dot · sm strong · Failed | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm strong · Failed | dark | root | background-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| badge--dot · sm strong · Failed | dark | root | border-top-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| badge--dot · sm strong · Failed | dark | root | border-top-width | 1px | 1px | ok |
| badge--dot · sm strong · Failed | dark | root | border-top-style | solid | solid | ok |
| badge--dot · sm strong · Failed | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--dot · sm strong · Failed | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · sm strong · Failed | dark | label | font-size | 12px | 12px | ok |
| badge--dot · sm strong · Failed | dark | label | font-weight | 500 | 500 | ok |
| badge--dot · sm strong · Failed | dark | label | line-height | 16px | 16px | ok |
| badge--dot · sm strong · Failed | dark | dot | width | 8px | 8 | ok |
| badge--dot · sm strong · Failed | dark | dot | height | 8px | 8 | ok |
| badge--dot · sm strong · Failed | dark | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm strong · Failed | dark | dot | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--dot · sm strong · New | dark | root | height | 20px | 20 | ok |
| badge--dot · sm strong · New | dark | root | padding-left | 8px | 8px | ok |
| badge--dot · sm strong · New | dark | root | padding-right | 8px | 8px | ok |
| badge--dot · sm strong · New | dark | root | gap | 4px | 4px | ok |
| badge--dot · sm strong · New | dark | root | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm strong · New | dark | root | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| badge--dot · sm strong · New | dark | root | border-top-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| badge--dot · sm strong · New | dark | root | border-top-width | 1px | 1px | ok |
| badge--dot · sm strong · New | dark | root | border-top-style | solid | solid | ok |
| badge--dot · sm strong · New | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| badge--dot · sm strong · New | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| badge--dot · sm strong · New | dark | label | font-size | 12px | 12px | ok |
| badge--dot · sm strong · New | dark | label | font-weight | 500 | 500 | ok |
| badge--dot · sm strong · New | dark | label | line-height | 16px | 16px | ok |
| badge--dot · sm strong · New | dark | dot | width | 8px | 8 | ok |
| badge--dot · sm strong · New | dark | dot | height | 8px | 8 | ok |
| badge--dot · sm strong · New | dark | dot | border-top-left-radius | 9999px | 9999px | ok |
| badge--dot · sm strong · New | dark | dot | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
