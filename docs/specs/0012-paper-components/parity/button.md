# Parity: Button · spec 0012

Code side: the Button stories (`Primary`, `Secondary`, `Neutral`, `Negative`, `Ghost`, `Hover`, `Active`, `FocusVisible`, `Disabled`, `Loading`, `Sizes`, `FullWidth`) on the deployed `main` Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)), measured as for Badge. The `button` folder is the same at the measurement and at the pinned SHA `8a041d9b`. Paper side: `get_computed_styles` of each `Button` instance (component `Ca5`) and its `Label` on the `Library` artboards `Button` (light) and `Button · Dark`, resolved with the same `get_tokens` export.

Mapping from Paper cell to story: `state="rest"` → the variant's story (row 0); `hover`, `active`, `focus-visible` and `disabled` → the matching state story, the variant's `md` row; `loading` → `Loading` (code renders it for `primary` only, so the other variants' loading cells have no code row and are not compared; they draw the same spinner and label with the variant's foreground, which their rest rows check); sizes → `Sizes` rows 0 to 2; `fullWidth` → `FullWidth`. The rest cell of `primary` leaves out the outline, because the variant story's `play` clicks the button and leaves a focus ring that is not part of rest. A `%` line height in Paper (`--tq-font-line-height-normal`, 150%) is compared as % × font size. Normalization and exclusions as for Badge. Button width is excluded, `fullWidth` included: the Paper instance sets `width: 100%` and fills its frame, the story fills its container; the row compares height, padding, colors and type. The spinner's geometry (16 px, stroke 3, track at 25%) is checked by the binding audit and a screenshot, not by rows.

**Result: 666 rows (333 light, 333 dark), all `ok`.**

**Negative control** (spec 0012 _Parity_; read only, in the comparison input only): the Paper background of the `primary` rest Button was replaced with the value of `color.bg.surface`. The comparison reported exactly one DIFF per mode:

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| button--primary · primary · rest | light | root | background-color | oklch(100% 0 0) | oklch(0.5328 0.1929 258.1) | DIFF |
| button--primary · primary · rest | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.73 0.141 258) | DIFF |

## Rows

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| button--primary · primary · rest | light | root | height | 40px | 40 | ok |
| button--primary · primary · rest | light | root | padding-left | 16px | 16px | ok |
| button--primary · primary · rest | light | root | padding-right | 16px | 16px | ok |
| button--primary · primary · rest | light | root | gap | 8px | 8px | ok |
| button--primary · primary · rest | light | root | border-top-left-radius | 6px | 6px | ok |
| button--primary · primary · rest | light | root | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| button--primary · primary · rest | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| button--primary · primary · rest | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--primary · primary · rest | light | label | font-size | 14px | 14px | ok |
| button--primary · primary · rest | light | label | font-weight | 500 | 500 | ok |
| button--primary · primary · rest | light | label | line-height | 150% | 21px | ok |
| button--primary · primary · rest | light | span | opacity | 1 | 1 | ok |
| button--hover · primary · hover | light | root | height | 40px | 40 | ok |
| button--hover · primary · hover | light | root | padding-left | 16px | 16px | ok |
| button--hover · primary · hover | light | root | padding-right | 16px | 16px | ok |
| button--hover · primary · hover | light | root | gap | 8px | 8px | ok |
| button--hover · primary · hover | light | root | border-top-left-radius | 6px | 6px | ok |
| button--hover · primary · hover | light | root | background-color | oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| button--hover · primary · hover | light | root | outline-style | none | none | ok |
| button--hover · primary · hover | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| button--hover · primary · hover | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--hover · primary · hover | light | label | font-size | 14px | 14px | ok |
| button--hover · primary · hover | light | label | font-weight | 500 | 500 | ok |
| button--hover · primary · hover | light | label | line-height | 150% | 21px | ok |
| button--hover · primary · hover | light | span | opacity | 1 | 1 | ok |
| button--active · primary · active | light | root | height | 40px | 40 | ok |
| button--active · primary · active | light | root | padding-left | 16px | 16px | ok |
| button--active · primary · active | light | root | padding-right | 16px | 16px | ok |
| button--active · primary · active | light | root | gap | 8px | 8px | ok |
| button--active · primary · active | light | root | border-top-left-radius | 6px | 6px | ok |
| button--active · primary · active | light | root | background-color | oklch(35.8% 0.133 258.1) | oklch(0.3575 0.1329 258.11) | ok |
| button--active · primary · active | light | root | outline-style | none | none | ok |
| button--active · primary · active | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| button--active · primary · active | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--active · primary · active | light | label | font-size | 14px | 14px | ok |
| button--active · primary · active | light | label | font-weight | 500 | 500 | ok |
| button--active · primary · active | light | label | line-height | 150% | 21px | ok |
| button--active · primary · active | light | span | opacity | 1 | 1 | ok |
| button--focus-visible · primary · focus-visible | light | root | height | 40px | 40 | ok |
| button--focus-visible · primary · focus-visible | light | root | padding-left | 16px | 16px | ok |
| button--focus-visible · primary · focus-visible | light | root | padding-right | 16px | 16px | ok |
| button--focus-visible · primary · focus-visible | light | root | gap | 8px | 8px | ok |
| button--focus-visible · primary · focus-visible | light | root | border-top-left-radius | 6px | 6px | ok |
| button--focus-visible · primary · focus-visible | light | root | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| button--focus-visible · primary · focus-visible | light | root | outline-style | solid | solid | ok |
| button--focus-visible · primary · focus-visible | light | root | outline-width | 2px | 2px | ok |
| button--focus-visible · primary · focus-visible | light | root | outline-offset | 2px | 2px | ok |
| button--focus-visible · primary · focus-visible | light | root | outline-color | oklch(62.9% 0.201 258.1) | oklch(0.6292 0.2008 258.08) | ok |
| button--focus-visible · primary · focus-visible | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| button--focus-visible · primary · focus-visible | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--focus-visible · primary · focus-visible | light | label | font-size | 14px | 14px | ok |
| button--focus-visible · primary · focus-visible | light | label | font-weight | 500 | 500 | ok |
| button--focus-visible · primary · focus-visible | light | label | line-height | 150% | 21px | ok |
| button--focus-visible · primary · focus-visible | light | span | opacity | 1 | 1 | ok |
| button--disabled · primary · disabled | light | root | height | 40px | 40 | ok |
| button--disabled · primary · disabled | light | root | padding-left | 16px | 16px | ok |
| button--disabled · primary · disabled | light | root | padding-right | 16px | 16px | ok |
| button--disabled · primary · disabled | light | root | gap | 8px | 8px | ok |
| button--disabled · primary · disabled | light | root | border-top-left-radius | 6px | 6px | ok |
| button--disabled · primary · disabled | light | root | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| button--disabled · primary · disabled | light | root | outline-style | none | none | ok |
| button--disabled · primary · disabled | light | label | color | oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| button--disabled · primary · disabled | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--disabled · primary · disabled | light | label | font-size | 14px | 14px | ok |
| button--disabled · primary · disabled | light | label | font-weight | 500 | 500 | ok |
| button--disabled · primary · disabled | light | label | line-height | 150% | 21px | ok |
| button--disabled · primary · disabled | light | span | opacity | 1 | 1 | ok |
| button--loading · primary · loading | light | root | height | 40px | 40 | ok |
| button--loading · primary · loading | light | root | padding-left | 16px | 16px | ok |
| button--loading · primary · loading | light | root | padding-right | 16px | 16px | ok |
| button--loading · primary · loading | light | root | gap | 8px | 8px | ok |
| button--loading · primary · loading | light | root | border-top-left-radius | 6px | 6px | ok |
| button--loading · primary · loading | light | root | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| button--loading · primary · loading | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| button--loading · primary · loading | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--loading · primary · loading | light | label | font-size | 14px | 14px | ok |
| button--loading · primary · loading | light | label | font-weight | 500 | 500 | ok |
| button--loading · primary · loading | light | label | line-height | 150% | 21px | ok |
| button--loading · primary · loading | light | span | opacity | 0 | 0 | ok |
| button--secondary · secondary · rest | light | root | height | 40px | 40 | ok |
| button--secondary · secondary · rest | light | root | padding-left | 16px | 16px | ok |
| button--secondary · secondary · rest | light | root | padding-right | 16px | 16px | ok |
| button--secondary · secondary · rest | light | root | gap | 8px | 8px | ok |
| button--secondary · secondary · rest | light | root | border-top-left-radius | 6px | 6px | ok |
| button--secondary · secondary · rest | light | root | background-color | oklch(53.2% 0.137 51.7) | oklch(0.5321 0.1373 51.72) | ok |
| button--secondary · secondary · rest | light | root | outline-style | none | none | ok |
| button--secondary · secondary · rest | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| button--secondary · secondary · rest | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--secondary · secondary · rest | light | label | font-size | 14px | 14px | ok |
| button--secondary · secondary · rest | light | label | font-weight | 500 | 500 | ok |
| button--secondary · secondary · rest | light | label | line-height | 150% | 21px | ok |
| button--secondary · secondary · rest | light | span | opacity | 1 | 1 | ok |
| button--hover · secondary · hover | light | root | height | 40px | 40 | ok |
| button--hover · secondary · hover | light | root | padding-left | 16px | 16px | ok |
| button--hover · secondary · hover | light | root | padding-right | 16px | 16px | ok |
| button--hover · secondary · hover | light | root | gap | 8px | 8px | ok |
| button--hover · secondary · hover | light | root | border-top-left-radius | 6px | 6px | ok |
| button--hover · secondary · hover | light | root | background-color | oklch(44.4% 0.114 51.8) | oklch(0.4438 0.1144 51.81) | ok |
| button--hover · secondary · hover | light | root | outline-style | none | none | ok |
| button--active · secondary · active | light | root | height | 40px | 40 | ok |
| button--active · secondary · active | light | root | padding-left | 16px | 16px | ok |
| button--active · secondary · active | light | root | padding-right | 16px | 16px | ok |
| button--active · secondary · active | light | root | gap | 8px | 8px | ok |
| button--active · secondary · active | light | root | border-top-left-radius | 6px | 6px | ok |
| button--active · secondary · active | light | root | background-color | oklch(35.8% 0.093 51.4) | oklch(0.3577 0.0927 51.4) | ok |
| button--active · secondary · active | light | root | outline-style | none | none | ok |
| button--focus-visible · secondary · focus-visible | light | root | height | 40px | 40 | ok |
| button--focus-visible · secondary · focus-visible | light | root | padding-left | 16px | 16px | ok |
| button--focus-visible · secondary · focus-visible | light | root | padding-right | 16px | 16px | ok |
| button--focus-visible · secondary · focus-visible | light | root | gap | 8px | 8px | ok |
| button--focus-visible · secondary · focus-visible | light | root | border-top-left-radius | 6px | 6px | ok |
| button--focus-visible · secondary · focus-visible | light | root | background-color | oklch(53.2% 0.137 51.7) | oklch(0.5321 0.1373 51.72) | ok |
| button--focus-visible · secondary · focus-visible | light | root | outline-style | solid | solid | ok |
| button--focus-visible · secondary · focus-visible | light | root | outline-width | 2px | 2px | ok |
| button--focus-visible · secondary · focus-visible | light | root | outline-offset | 2px | 2px | ok |
| button--focus-visible · secondary · focus-visible | light | root | outline-color | oklch(62.9% 0.201 258.1) | oklch(0.6292 0.2008 258.08) | ok |
| button--disabled · secondary · disabled | light | root | height | 40px | 40 | ok |
| button--disabled · secondary · disabled | light | root | padding-left | 16px | 16px | ok |
| button--disabled · secondary · disabled | light | root | padding-right | 16px | 16px | ok |
| button--disabled · secondary · disabled | light | root | gap | 8px | 8px | ok |
| button--disabled · secondary · disabled | light | root | border-top-left-radius | 6px | 6px | ok |
| button--disabled · secondary · disabled | light | root | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| button--disabled · secondary · disabled | light | root | outline-style | none | none | ok |
| button--disabled · secondary · disabled | light | label | color | oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| button--disabled · secondary · disabled | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--disabled · secondary · disabled | light | label | font-size | 14px | 14px | ok |
| button--disabled · secondary · disabled | light | label | font-weight | 500 | 500 | ok |
| button--disabled · secondary · disabled | light | label | line-height | 150% | 21px | ok |
| button--disabled · secondary · disabled | light | span | opacity | 1 | 1 | ok |
| button--neutral · neutral · rest | light | root | height | 40px | 40 | ok |
| button--neutral · neutral · rest | light | root | padding-left | 16px | 16px | ok |
| button--neutral · neutral · rest | light | root | padding-right | 16px | 16px | ok |
| button--neutral · neutral · rest | light | root | gap | 8px | 8px | ok |
| button--neutral · neutral · rest | light | root | border-top-left-radius | 6px | 6px | ok |
| button--neutral · neutral · rest | light | root | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| button--neutral · neutral · rest | light | root | outline-style | none | none | ok |
| button--neutral · neutral · rest | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| button--neutral · neutral · rest | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--neutral · neutral · rest | light | label | font-size | 14px | 14px | ok |
| button--neutral · neutral · rest | light | label | font-weight | 500 | 500 | ok |
| button--neutral · neutral · rest | light | label | line-height | 150% | 21px | ok |
| button--neutral · neutral · rest | light | span | opacity | 1 | 1 | ok |
| button--hover · neutral · hover | light | root | height | 40px | 40 | ok |
| button--hover · neutral · hover | light | root | padding-left | 16px | 16px | ok |
| button--hover · neutral · hover | light | root | padding-right | 16px | 16px | ok |
| button--hover · neutral · hover | light | root | gap | 8px | 8px | ok |
| button--hover · neutral · hover | light | root | border-top-left-radius | 6px | 6px | ok |
| button--hover · neutral · hover | light | root | background-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| button--hover · neutral · hover | light | root | outline-style | none | none | ok |
| button--active · neutral · active | light | root | height | 40px | 40 | ok |
| button--active · neutral · active | light | root | padding-left | 16px | 16px | ok |
| button--active · neutral · active | light | root | padding-right | 16px | 16px | ok |
| button--active · neutral · active | light | root | gap | 8px | 8px | ok |
| button--active · neutral · active | light | root | border-top-left-radius | 6px | 6px | ok |
| button--active · neutral · active | light | root | background-color | oklch(77.7% 0.013 255.5) | oklch(0.7771 0.0132 255.52) | ok |
| button--active · neutral · active | light | root | outline-style | none | none | ok |
| button--focus-visible · neutral · focus-visible | light | root | height | 40px | 40 | ok |
| button--focus-visible · neutral · focus-visible | light | root | padding-left | 16px | 16px | ok |
| button--focus-visible · neutral · focus-visible | light | root | padding-right | 16px | 16px | ok |
| button--focus-visible · neutral · focus-visible | light | root | gap | 8px | 8px | ok |
| button--focus-visible · neutral · focus-visible | light | root | border-top-left-radius | 6px | 6px | ok |
| button--focus-visible · neutral · focus-visible | light | root | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| button--focus-visible · neutral · focus-visible | light | root | outline-style | solid | solid | ok |
| button--focus-visible · neutral · focus-visible | light | root | outline-width | 2px | 2px | ok |
| button--focus-visible · neutral · focus-visible | light | root | outline-offset | 2px | 2px | ok |
| button--focus-visible · neutral · focus-visible | light | root | outline-color | oklch(62.9% 0.201 258.1) | oklch(0.6292 0.2008 258.08) | ok |
| button--disabled · neutral · disabled | light | root | height | 40px | 40 | ok |
| button--disabled · neutral · disabled | light | root | padding-left | 16px | 16px | ok |
| button--disabled · neutral · disabled | light | root | padding-right | 16px | 16px | ok |
| button--disabled · neutral · disabled | light | root | gap | 8px | 8px | ok |
| button--disabled · neutral · disabled | light | root | border-top-left-radius | 6px | 6px | ok |
| button--disabled · neutral · disabled | light | root | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| button--disabled · neutral · disabled | light | root | outline-style | none | none | ok |
| button--disabled · neutral · disabled | light | label | color | oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| button--disabled · neutral · disabled | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--disabled · neutral · disabled | light | label | font-size | 14px | 14px | ok |
| button--disabled · neutral · disabled | light | label | font-weight | 500 | 500 | ok |
| button--disabled · neutral · disabled | light | label | line-height | 150% | 21px | ok |
| button--disabled · neutral · disabled | light | span | opacity | 1 | 1 | ok |
| button--negative · negative · rest | light | root | height | 40px | 40 | ok |
| button--negative · negative · rest | light | root | padding-left | 16px | 16px | ok |
| button--negative · negative · rest | light | root | padding-right | 16px | 16px | ok |
| button--negative · negative · rest | light | root | gap | 8px | 8px | ok |
| button--negative · negative · rest | light | root | border-top-left-radius | 6px | 6px | ok |
| button--negative · negative · rest | light | root | background-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| button--negative · negative · rest | light | root | outline-style | none | none | ok |
| button--negative · negative · rest | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| button--negative · negative · rest | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--negative · negative · rest | light | label | font-size | 14px | 14px | ok |
| button--negative · negative · rest | light | label | font-weight | 500 | 500 | ok |
| button--negative · negative · rest | light | label | line-height | 150% | 21px | ok |
| button--negative · negative · rest | light | span | opacity | 1 | 1 | ok |
| button--hover · negative · hover | light | root | height | 40px | 40 | ok |
| button--hover · negative · hover | light | root | padding-left | 16px | 16px | ok |
| button--hover · negative · hover | light | root | padding-right | 16px | 16px | ok |
| button--hover · negative · hover | light | root | gap | 8px | 8px | ok |
| button--hover · negative · hover | light | root | border-top-left-radius | 6px | 6px | ok |
| button--hover · negative · hover | light | root | background-color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| button--hover · negative · hover | light | root | outline-style | none | none | ok |
| button--active · negative · active | light | root | height | 40px | 40 | ok |
| button--active · negative · active | light | root | padding-left | 16px | 16px | ok |
| button--active · negative · active | light | root | padding-right | 16px | 16px | ok |
| button--active · negative · active | light | root | gap | 8px | 8px | ok |
| button--active · negative · active | light | root | border-top-left-radius | 6px | 6px | ok |
| button--active · negative · active | light | root | background-color | oklch(35.7% 0.138 25.2) | oklch(0.3568 0.1381 25.17) | ok |
| button--active · negative · active | light | root | outline-style | none | none | ok |
| button--focus-visible · negative · focus-visible | light | root | height | 40px | 40 | ok |
| button--focus-visible · negative · focus-visible | light | root | padding-left | 16px | 16px | ok |
| button--focus-visible · negative · focus-visible | light | root | padding-right | 16px | 16px | ok |
| button--focus-visible · negative · focus-visible | light | root | gap | 8px | 8px | ok |
| button--focus-visible · negative · focus-visible | light | root | border-top-left-radius | 6px | 6px | ok |
| button--focus-visible · negative · focus-visible | light | root | background-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| button--focus-visible · negative · focus-visible | light | root | outline-style | solid | solid | ok |
| button--focus-visible · negative · focus-visible | light | root | outline-width | 2px | 2px | ok |
| button--focus-visible · negative · focus-visible | light | root | outline-offset | 2px | 2px | ok |
| button--focus-visible · negative · focus-visible | light | root | outline-color | oklch(62.9% 0.201 258.1) | oklch(0.6292 0.2008 258.08) | ok |
| button--disabled · negative · disabled | light | root | height | 40px | 40 | ok |
| button--disabled · negative · disabled | light | root | padding-left | 16px | 16px | ok |
| button--disabled · negative · disabled | light | root | padding-right | 16px | 16px | ok |
| button--disabled · negative · disabled | light | root | gap | 8px | 8px | ok |
| button--disabled · negative · disabled | light | root | border-top-left-radius | 6px | 6px | ok |
| button--disabled · negative · disabled | light | root | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| button--disabled · negative · disabled | light | root | outline-style | none | none | ok |
| button--disabled · negative · disabled | light | label | color | oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| button--disabled · negative · disabled | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--disabled · negative · disabled | light | label | font-size | 14px | 14px | ok |
| button--disabled · negative · disabled | light | label | font-weight | 500 | 500 | ok |
| button--disabled · negative · disabled | light | label | line-height | 150% | 21px | ok |
| button--disabled · negative · disabled | light | span | opacity | 1 | 1 | ok |
| button--ghost · ghost · rest | light | root | height | 40px | 40 | ok |
| button--ghost · ghost · rest | light | root | padding-left | 16px | 16px | ok |
| button--ghost · ghost · rest | light | root | padding-right | 16px | 16px | ok |
| button--ghost · ghost · rest | light | root | gap | 8px | 8px | ok |
| button--ghost · ghost · rest | light | root | border-top-left-radius | 6px | 6px | ok |
| button--ghost · ghost · rest | light | root | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| button--ghost · ghost · rest | light | root | outline-style | none | none | ok |
| button--ghost · ghost · rest | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| button--ghost · ghost · rest | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--ghost · ghost · rest | light | label | font-size | 14px | 14px | ok |
| button--ghost · ghost · rest | light | label | font-weight | 500 | 500 | ok |
| button--ghost · ghost · rest | light | label | line-height | 150% | 21px | ok |
| button--ghost · ghost · rest | light | span | opacity | 1 | 1 | ok |
| button--hover · ghost · hover | light | root | height | 40px | 40 | ok |
| button--hover · ghost · hover | light | root | padding-left | 16px | 16px | ok |
| button--hover · ghost · hover | light | root | padding-right | 16px | 16px | ok |
| button--hover · ghost · hover | light | root | gap | 8px | 8px | ok |
| button--hover · ghost · hover | light | root | border-top-left-radius | 6px | 6px | ok |
| button--hover · ghost · hover | light | root | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| button--hover · ghost · hover | light | root | outline-style | none | none | ok |
| button--hover · ghost · hover | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| button--hover · ghost · hover | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--hover · ghost · hover | light | label | font-size | 14px | 14px | ok |
| button--hover · ghost · hover | light | label | font-weight | 500 | 500 | ok |
| button--hover · ghost · hover | light | label | line-height | 150% | 21px | ok |
| button--hover · ghost · hover | light | span | opacity | 1 | 1 | ok |
| button--active · ghost · active | light | root | height | 40px | 40 | ok |
| button--active · ghost · active | light | root | padding-left | 16px | 16px | ok |
| button--active · ghost · active | light | root | padding-right | 16px | 16px | ok |
| button--active · ghost · active | light | root | gap | 8px | 8px | ok |
| button--active · ghost · active | light | root | border-top-left-radius | 6px | 6px | ok |
| button--active · ghost · active | light | root | background-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| button--active · ghost · active | light | root | outline-style | none | none | ok |
| button--focus-visible · ghost · focus-visible | light | root | height | 40px | 40 | ok |
| button--focus-visible · ghost · focus-visible | light | root | padding-left | 16px | 16px | ok |
| button--focus-visible · ghost · focus-visible | light | root | padding-right | 16px | 16px | ok |
| button--focus-visible · ghost · focus-visible | light | root | gap | 8px | 8px | ok |
| button--focus-visible · ghost · focus-visible | light | root | border-top-left-radius | 6px | 6px | ok |
| button--focus-visible · ghost · focus-visible | light | root | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| button--focus-visible · ghost · focus-visible | light | root | outline-style | solid | solid | ok |
| button--focus-visible · ghost · focus-visible | light | root | outline-width | 2px | 2px | ok |
| button--focus-visible · ghost · focus-visible | light | root | outline-offset | 2px | 2px | ok |
| button--focus-visible · ghost · focus-visible | light | root | outline-color | oklch(62.9% 0.201 258.1) | oklch(0.6292 0.2008 258.08) | ok |
| button--disabled · ghost · disabled | light | root | height | 40px | 40 | ok |
| button--disabled · ghost · disabled | light | root | padding-left | 16px | 16px | ok |
| button--disabled · ghost · disabled | light | root | padding-right | 16px | 16px | ok |
| button--disabled · ghost · disabled | light | root | gap | 8px | 8px | ok |
| button--disabled · ghost · disabled | light | root | border-top-left-radius | 6px | 6px | ok |
| button--disabled · ghost · disabled | light | root | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| button--disabled · ghost · disabled | light | root | outline-style | none | none | ok |
| button--disabled · ghost · disabled | light | label | color | oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| button--disabled · ghost · disabled | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--disabled · ghost · disabled | light | label | font-size | 14px | 14px | ok |
| button--disabled · ghost · disabled | light | label | font-weight | 500 | 500 | ok |
| button--disabled · ghost · disabled | light | label | line-height | 150% | 21px | ok |
| button--disabled · ghost · disabled | light | span | opacity | 1 | 1 | ok |
| button--sizes · size sm | light | root | height | 32px | 32 | ok |
| button--sizes · size sm | light | root | padding-left | 12px | 12px | ok |
| button--sizes · size sm | light | root | padding-right | 12px | 12px | ok |
| button--sizes · size sm | light | root | gap | 8px | 8px | ok |
| button--sizes · size sm | light | root | border-top-left-radius | 6px | 6px | ok |
| button--sizes · size sm | light | root | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| button--sizes · size sm | light | root | outline-style | none | none | ok |
| button--sizes · size sm | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| button--sizes · size sm | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--sizes · size sm | light | label | font-size | 14px | 14px | ok |
| button--sizes · size sm | light | label | font-weight | 500 | 500 | ok |
| button--sizes · size sm | light | label | line-height | 150% | 21px | ok |
| button--sizes · size md | light | root | height | 40px | 40 | ok |
| button--sizes · size md | light | root | padding-left | 16px | 16px | ok |
| button--sizes · size md | light | root | padding-right | 16px | 16px | ok |
| button--sizes · size md | light | root | gap | 8px | 8px | ok |
| button--sizes · size md | light | root | border-top-left-radius | 6px | 6px | ok |
| button--sizes · size md | light | root | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| button--sizes · size md | light | root | outline-style | none | none | ok |
| button--sizes · size md | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| button--sizes · size md | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--sizes · size md | light | label | font-size | 14px | 14px | ok |
| button--sizes · size md | light | label | font-weight | 500 | 500 | ok |
| button--sizes · size md | light | label | line-height | 150% | 21px | ok |
| button--sizes · size lg | light | root | height | 48px | 48 | ok |
| button--sizes · size lg | light | root | padding-left | 20px | 20px | ok |
| button--sizes · size lg | light | root | padding-right | 20px | 20px | ok |
| button--sizes · size lg | light | root | gap | 8px | 8px | ok |
| button--sizes · size lg | light | root | border-top-left-radius | 6px | 6px | ok |
| button--sizes · size lg | light | root | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| button--sizes · size lg | light | root | outline-style | none | none | ok |
| button--sizes · size lg | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| button--sizes · size lg | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--sizes · size lg | light | label | font-size | 16px | 16px | ok |
| button--sizes · size lg | light | label | font-weight | 500 | 500 | ok |
| button--sizes · size lg | light | label | line-height | 150% | 24px | ok |
| button--full-width · fullWidth | light | root | height | 40px | 40 | ok |
| button--full-width · fullWidth | light | root | padding-left | 16px | 16px | ok |
| button--full-width · fullWidth | light | root | padding-right | 16px | 16px | ok |
| button--full-width · fullWidth | light | root | gap | 8px | 8px | ok |
| button--full-width · fullWidth | light | root | border-top-left-radius | 6px | 6px | ok |
| button--full-width · fullWidth | light | root | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| button--full-width · fullWidth | light | root | outline-style | none | none | ok |
| button--full-width · fullWidth | light | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| button--full-width · fullWidth | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--full-width · fullWidth | light | label | font-size | 14px | 14px | ok |
| button--full-width · fullWidth | light | label | font-weight | 500 | 500 | ok |
| button--full-width · fullWidth | light | label | line-height | 150% | 21px | ok |
| button--primary · primary · rest | dark | root | height | 40px | 40 | ok |
| button--primary · primary · rest | dark | root | padding-left | 16px | 16px | ok |
| button--primary · primary · rest | dark | root | padding-right | 16px | 16px | ok |
| button--primary · primary · rest | dark | root | gap | 8px | 8px | ok |
| button--primary · primary · rest | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--primary · primary · rest | dark | root | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| button--primary · primary · rest | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| button--primary · primary · rest | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--primary · primary · rest | dark | label | font-size | 14px | 14px | ok |
| button--primary · primary · rest | dark | label | font-weight | 500 | 500 | ok |
| button--primary · primary · rest | dark | label | line-height | 150% | 21px | ok |
| button--primary · primary · rest | dark | span | opacity | 1 | 1 | ok |
| button--hover · primary · hover | dark | root | height | 40px | 40 | ok |
| button--hover · primary · hover | dark | root | padding-left | 16px | 16px | ok |
| button--hover · primary · hover | dark | root | padding-right | 16px | 16px | ok |
| button--hover · primary · hover | dark | root | gap | 8px | 8px | ok |
| button--hover · primary · hover | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--hover · primary · hover | dark | root | background-color | oklch(79.5% 0.104 258) | oklch(0.7947 0.1043 257.99) | ok |
| button--hover · primary · hover | dark | root | outline-style | none | none | ok |
| button--hover · primary · hover | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| button--hover · primary · hover | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--hover · primary · hover | dark | label | font-size | 14px | 14px | ok |
| button--hover · primary · hover | dark | label | font-weight | 500 | 500 | ok |
| button--hover · primary · hover | dark | label | line-height | 150% | 21px | ok |
| button--hover · primary · hover | dark | span | opacity | 1 | 1 | ok |
| button--active · primary · active | dark | root | height | 40px | 40 | ok |
| button--active · primary · active | dark | root | padding-left | 16px | 16px | ok |
| button--active · primary · active | dark | root | padding-right | 16px | 16px | ok |
| button--active · primary · active | dark | root | gap | 8px | 8px | ok |
| button--active · primary · active | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--active · primary · active | dark | root | background-color | oklch(88.2% 0.058 258.1) | oklch(0.882 0.0579 258.07) | ok |
| button--active · primary · active | dark | root | outline-style | none | none | ok |
| button--active · primary · active | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| button--active · primary · active | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--active · primary · active | dark | label | font-size | 14px | 14px | ok |
| button--active · primary · active | dark | label | font-weight | 500 | 500 | ok |
| button--active · primary · active | dark | label | line-height | 150% | 21px | ok |
| button--active · primary · active | dark | span | opacity | 1 | 1 | ok |
| button--focus-visible · primary · focus-visible | dark | root | height | 40px | 40 | ok |
| button--focus-visible · primary · focus-visible | dark | root | padding-left | 16px | 16px | ok |
| button--focus-visible · primary · focus-visible | dark | root | padding-right | 16px | 16px | ok |
| button--focus-visible · primary · focus-visible | dark | root | gap | 8px | 8px | ok |
| button--focus-visible · primary · focus-visible | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--focus-visible · primary · focus-visible | dark | root | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| button--focus-visible · primary · focus-visible | dark | root | outline-style | solid | solid | ok |
| button--focus-visible · primary · focus-visible | dark | root | outline-width | 2px | 2px | ok |
| button--focus-visible · primary · focus-visible | dark | root | outline-offset | 2px | 2px | ok |
| button--focus-visible · primary · focus-visible | dark | root | outline-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| button--focus-visible · primary · focus-visible | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| button--focus-visible · primary · focus-visible | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--focus-visible · primary · focus-visible | dark | label | font-size | 14px | 14px | ok |
| button--focus-visible · primary · focus-visible | dark | label | font-weight | 500 | 500 | ok |
| button--focus-visible · primary · focus-visible | dark | label | line-height | 150% | 21px | ok |
| button--focus-visible · primary · focus-visible | dark | span | opacity | 1 | 1 | ok |
| button--disabled · primary · disabled | dark | root | height | 40px | 40 | ok |
| button--disabled · primary · disabled | dark | root | padding-left | 16px | 16px | ok |
| button--disabled · primary · disabled | dark | root | padding-right | 16px | 16px | ok |
| button--disabled · primary · disabled | dark | root | gap | 8px | 8px | ok |
| button--disabled · primary · disabled | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--disabled · primary · disabled | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| button--disabled · primary · disabled | dark | root | outline-style | none | none | ok |
| button--disabled · primary · disabled | dark | label | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| button--disabled · primary · disabled | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--disabled · primary · disabled | dark | label | font-size | 14px | 14px | ok |
| button--disabled · primary · disabled | dark | label | font-weight | 500 | 500 | ok |
| button--disabled · primary · disabled | dark | label | line-height | 150% | 21px | ok |
| button--disabled · primary · disabled | dark | span | opacity | 1 | 1 | ok |
| button--loading · primary · loading | dark | root | height | 40px | 40 | ok |
| button--loading · primary · loading | dark | root | padding-left | 16px | 16px | ok |
| button--loading · primary · loading | dark | root | padding-right | 16px | 16px | ok |
| button--loading · primary · loading | dark | root | gap | 8px | 8px | ok |
| button--loading · primary · loading | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--loading · primary · loading | dark | root | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| button--loading · primary · loading | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| button--loading · primary · loading | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--loading · primary · loading | dark | label | font-size | 14px | 14px | ok |
| button--loading · primary · loading | dark | label | font-weight | 500 | 500 | ok |
| button--loading · primary · loading | dark | label | line-height | 150% | 21px | ok |
| button--loading · primary · loading | dark | span | opacity | 0 | 0 | ok |
| button--secondary · secondary · rest | dark | root | height | 40px | 40 | ok |
| button--secondary · secondary · rest | dark | root | padding-left | 16px | 16px | ok |
| button--secondary · secondary · rest | dark | root | padding-right | 16px | 16px | ok |
| button--secondary · secondary · rest | dark | root | gap | 8px | 8px | ok |
| button--secondary · secondary · rest | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--secondary · secondary · rest | dark | root | background-color | oklch(73% 0.181 51.8) | oklch(0.73 0.181 51.8) | ok |
| button--secondary · secondary · rest | dark | root | outline-style | none | none | ok |
| button--secondary · secondary · rest | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| button--secondary · secondary · rest | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--secondary · secondary · rest | dark | label | font-size | 14px | 14px | ok |
| button--secondary · secondary · rest | dark | label | font-weight | 500 | 500 | ok |
| button--secondary · secondary · rest | dark | label | line-height | 150% | 21px | ok |
| button--secondary · secondary · rest | dark | span | opacity | 1 | 1 | ok |
| button--hover · secondary · hover | dark | root | height | 40px | 40 | ok |
| button--hover · secondary · hover | dark | root | padding-left | 16px | 16px | ok |
| button--hover · secondary · hover | dark | root | padding-right | 16px | 16px | ok |
| button--hover · secondary · hover | dark | root | gap | 8px | 8px | ok |
| button--hover · secondary · hover | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--hover · secondary · hover | dark | root | background-color | oklch(79.4% 0.133 51.7) | oklch(0.7944 0.133 51.74) | ok |
| button--hover · secondary · hover | dark | root | outline-style | none | none | ok |
| button--active · secondary · active | dark | root | height | 40px | 40 | ok |
| button--active · secondary · active | dark | root | padding-left | 16px | 16px | ok |
| button--active · secondary · active | dark | root | padding-right | 16px | 16px | ok |
| button--active · secondary · active | dark | root | gap | 8px | 8px | ok |
| button--active · secondary · active | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--active · secondary · active | dark | root | background-color | oklch(88.3% 0.071 52) | oklch(0.8825 0.0706 51.97) | ok |
| button--active · secondary · active | dark | root | outline-style | none | none | ok |
| button--focus-visible · secondary · focus-visible | dark | root | height | 40px | 40 | ok |
| button--focus-visible · secondary · focus-visible | dark | root | padding-left | 16px | 16px | ok |
| button--focus-visible · secondary · focus-visible | dark | root | padding-right | 16px | 16px | ok |
| button--focus-visible · secondary · focus-visible | dark | root | gap | 8px | 8px | ok |
| button--focus-visible · secondary · focus-visible | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--focus-visible · secondary · focus-visible | dark | root | background-color | oklch(73% 0.181 51.8) | oklch(0.73 0.181 51.8) | ok |
| button--focus-visible · secondary · focus-visible | dark | root | outline-style | solid | solid | ok |
| button--focus-visible · secondary · focus-visible | dark | root | outline-width | 2px | 2px | ok |
| button--focus-visible · secondary · focus-visible | dark | root | outline-offset | 2px | 2px | ok |
| button--focus-visible · secondary · focus-visible | dark | root | outline-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| button--disabled · secondary · disabled | dark | root | height | 40px | 40 | ok |
| button--disabled · secondary · disabled | dark | root | padding-left | 16px | 16px | ok |
| button--disabled · secondary · disabled | dark | root | padding-right | 16px | 16px | ok |
| button--disabled · secondary · disabled | dark | root | gap | 8px | 8px | ok |
| button--disabled · secondary · disabled | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--disabled · secondary · disabled | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| button--disabled · secondary · disabled | dark | root | outline-style | none | none | ok |
| button--disabled · secondary · disabled | dark | label | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| button--disabled · secondary · disabled | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--disabled · secondary · disabled | dark | label | font-size | 14px | 14px | ok |
| button--disabled · secondary · disabled | dark | label | font-weight | 500 | 500 | ok |
| button--disabled · secondary · disabled | dark | label | line-height | 150% | 21px | ok |
| button--disabled · secondary · disabled | dark | span | opacity | 1 | 1 | ok |
| button--neutral · neutral · rest | dark | root | height | 40px | 40 | ok |
| button--neutral · neutral · rest | dark | root | padding-left | 16px | 16px | ok |
| button--neutral · neutral · rest | dark | root | padding-right | 16px | 16px | ok |
| button--neutral · neutral · rest | dark | root | gap | 8px | 8px | ok |
| button--neutral · neutral · rest | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--neutral · neutral · rest | dark | root | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| button--neutral · neutral · rest | dark | root | outline-style | none | none | ok |
| button--neutral · neutral · rest | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| button--neutral · neutral · rest | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--neutral · neutral · rest | dark | label | font-size | 14px | 14px | ok |
| button--neutral · neutral · rest | dark | label | font-weight | 500 | 500 | ok |
| button--neutral · neutral · rest | dark | label | line-height | 150% | 21px | ok |
| button--neutral · neutral · rest | dark | span | opacity | 1 | 1 | ok |
| button--hover · neutral · hover | dark | root | height | 40px | 40 | ok |
| button--hover · neutral · hover | dark | root | padding-left | 16px | 16px | ok |
| button--hover · neutral · hover | dark | root | padding-right | 16px | 16px | ok |
| button--hover · neutral · hover | dark | root | gap | 8px | 8px | ok |
| button--hover · neutral · hover | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--hover · neutral · hover | dark | root | background-color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| button--hover · neutral · hover | dark | root | outline-style | none | none | ok |
| button--active · neutral · active | dark | root | height | 40px | 40 | ok |
| button--active · neutral · active | dark | root | padding-left | 16px | 16px | ok |
| button--active · neutral · active | dark | root | padding-right | 16px | 16px | ok |
| button--active · neutral · active | dark | root | gap | 8px | 8px | ok |
| button--active · neutral · active | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--active · neutral · active | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| button--active · neutral · active | dark | root | outline-style | none | none | ok |
| button--focus-visible · neutral · focus-visible | dark | root | height | 40px | 40 | ok |
| button--focus-visible · neutral · focus-visible | dark | root | padding-left | 16px | 16px | ok |
| button--focus-visible · neutral · focus-visible | dark | root | padding-right | 16px | 16px | ok |
| button--focus-visible · neutral · focus-visible | dark | root | gap | 8px | 8px | ok |
| button--focus-visible · neutral · focus-visible | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--focus-visible · neutral · focus-visible | dark | root | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| button--focus-visible · neutral · focus-visible | dark | root | outline-style | solid | solid | ok |
| button--focus-visible · neutral · focus-visible | dark | root | outline-width | 2px | 2px | ok |
| button--focus-visible · neutral · focus-visible | dark | root | outline-offset | 2px | 2px | ok |
| button--focus-visible · neutral · focus-visible | dark | root | outline-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| button--disabled · neutral · disabled | dark | root | height | 40px | 40 | ok |
| button--disabled · neutral · disabled | dark | root | padding-left | 16px | 16px | ok |
| button--disabled · neutral · disabled | dark | root | padding-right | 16px | 16px | ok |
| button--disabled · neutral · disabled | dark | root | gap | 8px | 8px | ok |
| button--disabled · neutral · disabled | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--disabled · neutral · disabled | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| button--disabled · neutral · disabled | dark | root | outline-style | none | none | ok |
| button--disabled · neutral · disabled | dark | label | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| button--disabled · neutral · disabled | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--disabled · neutral · disabled | dark | label | font-size | 14px | 14px | ok |
| button--disabled · neutral · disabled | dark | label | font-weight | 500 | 500 | ok |
| button--disabled · neutral · disabled | dark | label | line-height | 150% | 21px | ok |
| button--disabled · neutral · disabled | dark | span | opacity | 1 | 1 | ok |
| button--negative · negative · rest | dark | root | height | 40px | 40 | ok |
| button--negative · negative · rest | dark | root | padding-left | 16px | 16px | ok |
| button--negative · negative · rest | dark | root | padding-right | 16px | 16px | ok |
| button--negative · negative · rest | dark | root | gap | 8px | 8px | ok |
| button--negative · negative · rest | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--negative · negative · rest | dark | root | background-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| button--negative · negative · rest | dark | root | outline-style | none | none | ok |
| button--negative · negative · rest | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| button--negative · negative · rest | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--negative · negative · rest | dark | label | font-size | 14px | 14px | ok |
| button--negative · negative · rest | dark | label | font-weight | 500 | 500 | ok |
| button--negative · negative · rest | dark | label | line-height | 150% | 21px | ok |
| button--negative · negative · rest | dark | span | opacity | 1 | 1 | ok |
| button--hover · negative · hover | dark | root | height | 40px | 40 | ok |
| button--hover · negative · hover | dark | root | padding-left | 16px | 16px | ok |
| button--hover · negative · hover | dark | root | padding-right | 16px | 16px | ok |
| button--hover · negative · hover | dark | root | gap | 8px | 8px | ok |
| button--hover · negative · hover | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--hover · negative · hover | dark | root | background-color | oklch(79.4% 0.118 24.5) | oklch(0.7943 0.1183 24.46) | ok |
| button--hover · negative · hover | dark | root | outline-style | none | none | ok |
| button--active · negative · active | dark | root | height | 40px | 40 | ok |
| button--active · negative · active | dark | root | padding-left | 16px | 16px | ok |
| button--active · negative · active | dark | root | padding-right | 16px | 16px | ok |
| button--active · negative · active | dark | root | gap | 8px | 8px | ok |
| button--active · negative · active | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--active · negative · active | dark | root | background-color | oklch(88.2% 0.062 24.5) | oklch(0.8821 0.0622 24.52) | ok |
| button--active · negative · active | dark | root | outline-style | none | none | ok |
| button--focus-visible · negative · focus-visible | dark | root | height | 40px | 40 | ok |
| button--focus-visible · negative · focus-visible | dark | root | padding-left | 16px | 16px | ok |
| button--focus-visible · negative · focus-visible | dark | root | padding-right | 16px | 16px | ok |
| button--focus-visible · negative · focus-visible | dark | root | gap | 8px | 8px | ok |
| button--focus-visible · negative · focus-visible | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--focus-visible · negative · focus-visible | dark | root | background-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| button--focus-visible · negative · focus-visible | dark | root | outline-style | solid | solid | ok |
| button--focus-visible · negative · focus-visible | dark | root | outline-width | 2px | 2px | ok |
| button--focus-visible · negative · focus-visible | dark | root | outline-offset | 2px | 2px | ok |
| button--focus-visible · negative · focus-visible | dark | root | outline-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| button--disabled · negative · disabled | dark | root | height | 40px | 40 | ok |
| button--disabled · negative · disabled | dark | root | padding-left | 16px | 16px | ok |
| button--disabled · negative · disabled | dark | root | padding-right | 16px | 16px | ok |
| button--disabled · negative · disabled | dark | root | gap | 8px | 8px | ok |
| button--disabled · negative · disabled | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--disabled · negative · disabled | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| button--disabled · negative · disabled | dark | root | outline-style | none | none | ok |
| button--disabled · negative · disabled | dark | label | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| button--disabled · negative · disabled | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--disabled · negative · disabled | dark | label | font-size | 14px | 14px | ok |
| button--disabled · negative · disabled | dark | label | font-weight | 500 | 500 | ok |
| button--disabled · negative · disabled | dark | label | line-height | 150% | 21px | ok |
| button--disabled · negative · disabled | dark | span | opacity | 1 | 1 | ok |
| button--ghost · ghost · rest | dark | root | height | 40px | 40 | ok |
| button--ghost · ghost · rest | dark | root | padding-left | 16px | 16px | ok |
| button--ghost · ghost · rest | dark | root | padding-right | 16px | 16px | ok |
| button--ghost · ghost · rest | dark | root | gap | 8px | 8px | ok |
| button--ghost · ghost · rest | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--ghost · ghost · rest | dark | root | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| button--ghost · ghost · rest | dark | root | outline-style | none | none | ok |
| button--ghost · ghost · rest | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| button--ghost · ghost · rest | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--ghost · ghost · rest | dark | label | font-size | 14px | 14px | ok |
| button--ghost · ghost · rest | dark | label | font-weight | 500 | 500 | ok |
| button--ghost · ghost · rest | dark | label | line-height | 150% | 21px | ok |
| button--ghost · ghost · rest | dark | span | opacity | 1 | 1 | ok |
| button--hover · ghost · hover | dark | root | height | 40px | 40 | ok |
| button--hover · ghost · hover | dark | root | padding-left | 16px | 16px | ok |
| button--hover · ghost · hover | dark | root | padding-right | 16px | 16px | ok |
| button--hover · ghost · hover | dark | root | gap | 8px | 8px | ok |
| button--hover · ghost · hover | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--hover · ghost · hover | dark | root | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| button--hover · ghost · hover | dark | root | outline-style | none | none | ok |
| button--hover · ghost · hover | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| button--hover · ghost · hover | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--hover · ghost · hover | dark | label | font-size | 14px | 14px | ok |
| button--hover · ghost · hover | dark | label | font-weight | 500 | 500 | ok |
| button--hover · ghost · hover | dark | label | line-height | 150% | 21px | ok |
| button--hover · ghost · hover | dark | span | opacity | 1 | 1 | ok |
| button--active · ghost · active | dark | root | height | 40px | 40 | ok |
| button--active · ghost · active | dark | root | padding-left | 16px | 16px | ok |
| button--active · ghost · active | dark | root | padding-right | 16px | 16px | ok |
| button--active · ghost · active | dark | root | gap | 8px | 8px | ok |
| button--active · ghost · active | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--active · ghost · active | dark | root | background-color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| button--active · ghost · active | dark | root | outline-style | none | none | ok |
| button--focus-visible · ghost · focus-visible | dark | root | height | 40px | 40 | ok |
| button--focus-visible · ghost · focus-visible | dark | root | padding-left | 16px | 16px | ok |
| button--focus-visible · ghost · focus-visible | dark | root | padding-right | 16px | 16px | ok |
| button--focus-visible · ghost · focus-visible | dark | root | gap | 8px | 8px | ok |
| button--focus-visible · ghost · focus-visible | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--focus-visible · ghost · focus-visible | dark | root | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| button--focus-visible · ghost · focus-visible | dark | root | outline-style | solid | solid | ok |
| button--focus-visible · ghost · focus-visible | dark | root | outline-width | 2px | 2px | ok |
| button--focus-visible · ghost · focus-visible | dark | root | outline-offset | 2px | 2px | ok |
| button--focus-visible · ghost · focus-visible | dark | root | outline-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| button--disabled · ghost · disabled | dark | root | height | 40px | 40 | ok |
| button--disabled · ghost · disabled | dark | root | padding-left | 16px | 16px | ok |
| button--disabled · ghost · disabled | dark | root | padding-right | 16px | 16px | ok |
| button--disabled · ghost · disabled | dark | root | gap | 8px | 8px | ok |
| button--disabled · ghost · disabled | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--disabled · ghost · disabled | dark | root | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| button--disabled · ghost · disabled | dark | root | outline-style | none | none | ok |
| button--disabled · ghost · disabled | dark | label | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| button--disabled · ghost · disabled | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--disabled · ghost · disabled | dark | label | font-size | 14px | 14px | ok |
| button--disabled · ghost · disabled | dark | label | font-weight | 500 | 500 | ok |
| button--disabled · ghost · disabled | dark | label | line-height | 150% | 21px | ok |
| button--disabled · ghost · disabled | dark | span | opacity | 1 | 1 | ok |
| button--sizes · size sm | dark | root | height | 32px | 32 | ok |
| button--sizes · size sm | dark | root | padding-left | 12px | 12px | ok |
| button--sizes · size sm | dark | root | padding-right | 12px | 12px | ok |
| button--sizes · size sm | dark | root | gap | 8px | 8px | ok |
| button--sizes · size sm | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--sizes · size sm | dark | root | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| button--sizes · size sm | dark | root | outline-style | none | none | ok |
| button--sizes · size sm | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| button--sizes · size sm | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--sizes · size sm | dark | label | font-size | 14px | 14px | ok |
| button--sizes · size sm | dark | label | font-weight | 500 | 500 | ok |
| button--sizes · size sm | dark | label | line-height | 150% | 21px | ok |
| button--sizes · size md | dark | root | height | 40px | 40 | ok |
| button--sizes · size md | dark | root | padding-left | 16px | 16px | ok |
| button--sizes · size md | dark | root | padding-right | 16px | 16px | ok |
| button--sizes · size md | dark | root | gap | 8px | 8px | ok |
| button--sizes · size md | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--sizes · size md | dark | root | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| button--sizes · size md | dark | root | outline-style | none | none | ok |
| button--sizes · size md | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| button--sizes · size md | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--sizes · size md | dark | label | font-size | 14px | 14px | ok |
| button--sizes · size md | dark | label | font-weight | 500 | 500 | ok |
| button--sizes · size md | dark | label | line-height | 150% | 21px | ok |
| button--sizes · size lg | dark | root | height | 48px | 48 | ok |
| button--sizes · size lg | dark | root | padding-left | 20px | 20px | ok |
| button--sizes · size lg | dark | root | padding-right | 20px | 20px | ok |
| button--sizes · size lg | dark | root | gap | 8px | 8px | ok |
| button--sizes · size lg | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--sizes · size lg | dark | root | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| button--sizes · size lg | dark | root | outline-style | none | none | ok |
| button--sizes · size lg | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| button--sizes · size lg | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--sizes · size lg | dark | label | font-size | 16px | 16px | ok |
| button--sizes · size lg | dark | label | font-weight | 500 | 500 | ok |
| button--sizes · size lg | dark | label | line-height | 150% | 24px | ok |
| button--full-width · fullWidth | dark | root | height | 40px | 40 | ok |
| button--full-width · fullWidth | dark | root | padding-left | 16px | 16px | ok |
| button--full-width · fullWidth | dark | root | padding-right | 16px | 16px | ok |
| button--full-width · fullWidth | dark | root | gap | 8px | 8px | ok |
| button--full-width · fullWidth | dark | root | border-top-left-radius | 6px | 6px | ok |
| button--full-width · fullWidth | dark | root | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| button--full-width · fullWidth | dark | root | outline-style | none | none | ok |
| button--full-width · fullWidth | dark | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| button--full-width · fullWidth | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| button--full-width · fullWidth | dark | label | font-size | 14px | 14px | ok |
| button--full-width · fullWidth | dark | label | font-weight | 500 | 500 | ok |
| button--full-width · fullWidth | dark | label | line-height | 150% | 21px | ok |
