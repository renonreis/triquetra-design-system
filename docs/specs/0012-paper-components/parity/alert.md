# Parity: Alert · spec 0013

Code side: the Alert stories (`Default`, `Neutral`, `Positive`, `Warning`, `Negative`, `TitleOnly`, `WithoutIndicator`, `Strong` with its five alerts) on the deployed `main` Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)). The newest successful `CI` run on `main` is the pin itself, `5f848de5`, so the `alert` folder, `packages/react/src/icons/` and `packages/react/tokens/` are the same at the measurement and at the pin. Each story was opened at 1280 × 720 with `globals=mode:light` and `mode:dark`, after the story finished rendering and the fonts loaded. A throwaway Playwright script outside the repo read the values with `getComputedStyle` and `getBoundingClientRect` on every `[data-scope="alert"]` part. Paper side: the `Alert` instances (component `CaD`) and their layers on the `Library` artboards `Alert` (light) and `Alert · Dark`, read with `get_computed_styles` and with the sizes from `get_tree_summary`. Token references were resolved with the run's `get_tokens` export (`contentHash.tokens` `894f8e09`).

Normalization follows spec 0002:

- lengths in px, within 0.5;
- colors in OKLCH: L within 0.003, C within 0.002, hue within 1° unless chroma is under 0.01;
- font family by its first name.

Specific to this table:

- The icon's `data-icon` row checks that Paper draws the tone's icon. Its path data is checked separately: each Paper path equals `ICON_PATHS` in `packages/react/src/icons/icons.tsx` at the pin (`information-line`, `checkbox-circle-line`, `alert-line`, `close-circle-line`).
- `align-items`: Chromium reports `items-start` as `flow-start` and Paper as `start`. Both are normalized to `start`.
- Excluded: the Paper only chrome (`DocHeader`, `DocSection`, `DocPropsRow`, captions) and the 448 px cell frames, which stand in for the stories' `max-w-md` decorator.

**Result: 1008 rows (504 light, 504 dark), all `ok`.**

**Negative control** (read only, in the comparison input only, no Paper write): on `Default` (informative), the Paper border of the alert was swapped from `status.informative.border` to `status.informative.bg`. The comparison reported exactly the four border sides as DIFF in each mode, and nothing else:

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| alert--default | light | root | border-top-color | oklch(97% 0.014 254.6) | oklch(0.7947 0.1043 257.99) | DIFF |
| alert--default | light | root | border-right-color | oklch(97% 0.014 254.6) | oklch(0.7947 0.1043 257.99) | DIFF |
| alert--default | light | root | border-bottom-color | oklch(97% 0.014 254.6) | oklch(0.7947 0.1043 257.99) | DIFF |
| alert--default | light | root | border-left-color | oklch(97% 0.014 254.6) | oklch(0.7947 0.1043 257.99) | DIFF |
| alert--default | dark | root | border-top-color | oklch(26.9% 0.090 258.4) | oklch(0.4451 0.1659 258.16) | DIFF |
| alert--default | dark | root | border-right-color | oklch(26.9% 0.090 258.4) | oklch(0.4451 0.1659 258.16) | DIFF |
| alert--default | dark | root | border-bottom-color | oklch(26.9% 0.090 258.4) | oklch(0.4451 0.1659 258.16) | DIFF |
| alert--default | dark | root | border-left-color | oklch(26.9% 0.090 258.4) | oklch(0.4451 0.1659 258.16) | DIFF |

## Rows

Strong cells are numbered in story order: #1 informative, #2 neutral, #3 positive, #4 warning, #5 negative.

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| alert--default | light | root | width | 448px | 448px | ok |
| alert--default | light | root | height | 98px | 98px | ok |
| alert--default | light | root | padding-top | 16px | 16px | ok |
| alert--default | light | root | padding-right | 16px | 16px | ok |
| alert--default | light | root | padding-bottom | 16px | 16px | ok |
| alert--default | light | root | padding-left | 16px | 16px | ok |
| alert--default | light | root | border-top-left-radius | 8px | 8px | ok |
| alert--default | light | root | column-gap | 12px | 12px | ok |
| alert--default | light | root | background-color | oklch(97% 0.014 254.6) | oklch(0.9705 0.0142 254.6) | ok |
| alert--default | light | root | border-top-color | oklch(79.5% 0.104 258) | oklch(0.7947 0.1043 257.99) | ok |
| alert--default | light | root | border-top-width | 1px | 1px | ok |
| alert--default | light | root | border-right-color | oklch(79.5% 0.104 258) | oklch(0.7947 0.1043 257.99) | ok |
| alert--default | light | root | border-right-width | 1px | 1px | ok |
| alert--default | light | root | border-bottom-color | oklch(79.5% 0.104 258) | oklch(0.7947 0.1043 257.99) | ok |
| alert--default | light | root | border-bottom-width | 1px | 1px | ok |
| alert--default | light | root | border-left-color | oklch(79.5% 0.104 258) | oklch(0.7947 0.1043 257.99) | ok |
| alert--default | light | root | border-left-width | 1px | 1px | ok |
| alert--default | light | root | border-top-style | solid | solid | ok |
| alert--default | light | root | align-items | start | start | ok |
| alert--default | light | indicator | present | true | true | ok |
| alert--default | light | indicator | width | 20px | 20px | ok |
| alert--default | light | indicator | height | 20px | 20px | ok |
| alert--default | light | icon | width | 20px | 20px | ok |
| alert--default | light | icon | height | 20px | 20px | ok |
| alert--default | light | icon | fill | oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| alert--default | light | icon | data-icon | info | info | ok |
| alert--default | light | content | width | 382px | 382px | ok |
| alert--default | light | content | height | 64px | 64px | ok |
| alert--default | light | content | row-gap | 4px | 4px | ok |
| alert--default | light | title | present | true | true | ok |
| alert--default | light | title | height | 20px | 20px | ok |
| alert--default | light | title | color | oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| alert--default | light | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--default | light | title | font-size | 14px | 14px | ok |
| alert--default | light | title | font-weight | 600 | 600 | ok |
| alert--default | light | title | line-height | 20px | 20px | ok |
| alert--default | light | description | present | true | true | ok |
| alert--default | light | description | height | 40px | 40px | ok |
| alert--default | light | description | color | oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| alert--default | light | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--default | light | description | font-size | 14px | 14px | ok |
| alert--default | light | description | font-weight | 400 | 400 | ok |
| alert--default | light | description | line-height | 20px | 20px | ok |
| alert--neutral | light | root | width | 448px | 448px | ok |
| alert--neutral | light | root | height | 98px | 98px | ok |
| alert--neutral | light | root | padding-top | 16px | 16px | ok |
| alert--neutral | light | root | padding-right | 16px | 16px | ok |
| alert--neutral | light | root | padding-bottom | 16px | 16px | ok |
| alert--neutral | light | root | padding-left | 16px | 16px | ok |
| alert--neutral | light | root | border-top-left-radius | 8px | 8px | ok |
| alert--neutral | light | root | column-gap | 12px | 12px | ok |
| alert--neutral | light | root | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| alert--neutral | light | root | border-top-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| alert--neutral | light | root | border-top-width | 1px | 1px | ok |
| alert--neutral | light | root | border-right-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| alert--neutral | light | root | border-right-width | 1px | 1px | ok |
| alert--neutral | light | root | border-bottom-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| alert--neutral | light | root | border-bottom-width | 1px | 1px | ok |
| alert--neutral | light | root | border-left-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| alert--neutral | light | root | border-left-width | 1px | 1px | ok |
| alert--neutral | light | root | border-top-style | solid | solid | ok |
| alert--neutral | light | root | align-items | start | start | ok |
| alert--neutral | light | indicator | present | true | true | ok |
| alert--neutral | light | indicator | width | 20px | 20px | ok |
| alert--neutral | light | indicator | height | 20px | 20px | ok |
| alert--neutral | light | icon | width | 20px | 20px | ok |
| alert--neutral | light | icon | height | 20px | 20px | ok |
| alert--neutral | light | icon | fill | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| alert--neutral | light | icon | data-icon | info | info | ok |
| alert--neutral | light | content | width | 382px | 382px | ok |
| alert--neutral | light | content | height | 64px | 64px | ok |
| alert--neutral | light | content | row-gap | 4px | 4px | ok |
| alert--neutral | light | title | present | true | true | ok |
| alert--neutral | light | title | height | 20px | 20px | ok |
| alert--neutral | light | title | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| alert--neutral | light | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--neutral | light | title | font-size | 14px | 14px | ok |
| alert--neutral | light | title | font-weight | 600 | 600 | ok |
| alert--neutral | light | title | line-height | 20px | 20px | ok |
| alert--neutral | light | description | present | true | true | ok |
| alert--neutral | light | description | height | 40px | 40px | ok |
| alert--neutral | light | description | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| alert--neutral | light | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--neutral | light | description | font-size | 14px | 14px | ok |
| alert--neutral | light | description | font-weight | 400 | 400 | ok |
| alert--neutral | light | description | line-height | 20px | 20px | ok |
| alert--positive | light | root | width | 448px | 448px | ok |
| alert--positive | light | root | height | 98px | 98px | ok |
| alert--positive | light | root | padding-top | 16px | 16px | ok |
| alert--positive | light | root | padding-right | 16px | 16px | ok |
| alert--positive | light | root | padding-bottom | 16px | 16px | ok |
| alert--positive | light | root | padding-left | 16px | 16px | ok |
| alert--positive | light | root | border-top-left-radius | 8px | 8px | ok |
| alert--positive | light | root | column-gap | 12px | 12px | ok |
| alert--positive | light | root | background-color | oklch(96.9% 0.040 152.2) | oklch(0.9688 0.0395 152.16) | ok |
| alert--positive | light | root | border-top-color | oklch(79.5% 0.136 152) | oklch(0.7948 0.1361 152.01) | ok |
| alert--positive | light | root | border-top-width | 1px | 1px | ok |
| alert--positive | light | root | border-right-color | oklch(79.5% 0.136 152) | oklch(0.7948 0.1361 152.01) | ok |
| alert--positive | light | root | border-right-width | 1px | 1px | ok |
| alert--positive | light | root | border-bottom-color | oklch(79.5% 0.136 152) | oklch(0.7948 0.1361 152.01) | ok |
| alert--positive | light | root | border-bottom-width | 1px | 1px | ok |
| alert--positive | light | root | border-left-color | oklch(79.5% 0.136 152) | oklch(0.7948 0.1361 152.01) | ok |
| alert--positive | light | root | border-left-width | 1px | 1px | ok |
| alert--positive | light | root | border-top-style | solid | solid | ok |
| alert--positive | light | root | align-items | start | start | ok |
| alert--positive | light | indicator | present | true | true | ok |
| alert--positive | light | indicator | width | 20px | 20px | ok |
| alert--positive | light | indicator | height | 20px | 20px | ok |
| alert--positive | light | icon | width | 20px | 20px | ok |
| alert--positive | light | icon | height | 20px | 20px | ok |
| alert--positive | light | icon | fill | oklch(44.4% 0.117 152.1) | oklch(0.4439 0.1165 152.09) | ok |
| alert--positive | light | icon | data-icon | check | check | ok |
| alert--positive | light | content | width | 382px | 382px | ok |
| alert--positive | light | content | height | 64px | 64px | ok |
| alert--positive | light | content | row-gap | 4px | 4px | ok |
| alert--positive | light | title | present | true | true | ok |
| alert--positive | light | title | height | 20px | 20px | ok |
| alert--positive | light | title | color | oklch(44.4% 0.117 152.1) | oklch(0.4439 0.1165 152.09) | ok |
| alert--positive | light | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--positive | light | title | font-size | 14px | 14px | ok |
| alert--positive | light | title | font-weight | 600 | 600 | ok |
| alert--positive | light | title | line-height | 20px | 20px | ok |
| alert--positive | light | description | present | true | true | ok |
| alert--positive | light | description | height | 40px | 40px | ok |
| alert--positive | light | description | color | oklch(44.4% 0.117 152.1) | oklch(0.4439 0.1165 152.09) | ok |
| alert--positive | light | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--positive | light | description | font-size | 14px | 14px | ok |
| alert--positive | light | description | font-weight | 400 | 400 | ok |
| alert--positive | light | description | line-height | 20px | 20px | ok |
| alert--warning | light | root | width | 448px | 448px | ok |
| alert--warning | light | root | height | 98px | 98px | ok |
| alert--warning | light | root | padding-top | 16px | 16px | ok |
| alert--warning | light | root | padding-right | 16px | 16px | ok |
| alert--warning | light | root | padding-bottom | 16px | 16px | ok |
| alert--warning | light | root | padding-left | 16px | 16px | ok |
| alert--warning | light | root | border-top-left-radius | 8px | 8px | ok |
| alert--warning | light | root | column-gap | 12px | 12px | ok |
| alert--warning | light | root | background-color | oklch(97% 0.041 92) | oklch(0.97 0.0418 92.2) | ok |
| alert--warning | light | root | border-top-color | oklch(79.1% 0.162 92) | oklch(0.7907 0.1617 92.01) | ok |
| alert--warning | light | root | border-top-width | 1px | 1px | ok |
| alert--warning | light | root | border-right-color | oklch(79.1% 0.162 92) | oklch(0.7907 0.1617 92.01) | ok |
| alert--warning | light | root | border-right-width | 1px | 1px | ok |
| alert--warning | light | root | border-bottom-color | oklch(79.1% 0.162 92) | oklch(0.7907 0.1617 92.01) | ok |
| alert--warning | light | root | border-bottom-width | 1px | 1px | ok |
| alert--warning | light | root | border-left-color | oklch(79.1% 0.162 92) | oklch(0.7907 0.1617 92.01) | ok |
| alert--warning | light | root | border-left-width | 1px | 1px | ok |
| alert--warning | light | root | border-top-style | solid | solid | ok |
| alert--warning | light | root | align-items | start | start | ok |
| alert--warning | light | indicator | present | true | true | ok |
| alert--warning | light | indicator | width | 20px | 20px | ok |
| alert--warning | light | indicator | height | 20px | 20px | ok |
| alert--warning | light | icon | width | 20px | 20px | ok |
| alert--warning | light | icon | height | 20px | 20px | ok |
| alert--warning | light | icon | fill | oklch(35.8% 0.073 92.8) | oklch(0.3581 0.0733 92.75) | ok |
| alert--warning | light | icon | data-icon | warning | warning | ok |
| alert--warning | light | content | width | 382px | 382px | ok |
| alert--warning | light | content | height | 64px | 64px | ok |
| alert--warning | light | content | row-gap | 4px | 4px | ok |
| alert--warning | light | title | present | true | true | ok |
| alert--warning | light | title | height | 20px | 20px | ok |
| alert--warning | light | title | color | oklch(35.8% 0.073 92.8) | oklch(0.3581 0.0733 92.75) | ok |
| alert--warning | light | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--warning | light | title | font-size | 14px | 14px | ok |
| alert--warning | light | title | font-weight | 600 | 600 | ok |
| alert--warning | light | title | line-height | 20px | 20px | ok |
| alert--warning | light | description | present | true | true | ok |
| alert--warning | light | description | height | 40px | 40px | ok |
| alert--warning | light | description | color | oklch(35.8% 0.073 92.8) | oklch(0.3581 0.0733 92.75) | ok |
| alert--warning | light | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--warning | light | description | font-size | 14px | 14px | ok |
| alert--warning | light | description | font-weight | 400 | 400 | ok |
| alert--warning | light | description | line-height | 20px | 20px | ok |
| alert--negative | light | root | width | 448px | 448px | ok |
| alert--negative | light | root | height | 98px | 98px | ok |
| alert--negative | light | root | padding-top | 16px | 16px | ok |
| alert--negative | light | root | padding-right | 16px | 16px | ok |
| alert--negative | light | root | padding-bottom | 16px | 16px | ok |
| alert--negative | light | root | padding-left | 16px | 16px | ok |
| alert--negative | light | root | border-top-left-radius | 8px | 8px | ok |
| alert--negative | light | root | column-gap | 12px | 12px | ok |
| alert--negative | light | root | background-color | oklch(97.1% 0.014 28) | oklch(0.9708 0.0143 28.01) | ok |
| alert--negative | light | root | border-top-color | oklch(79.4% 0.118 24.5) | oklch(0.7943 0.1183 24.46) | ok |
| alert--negative | light | root | border-top-width | 1px | 1px | ok |
| alert--negative | light | root | border-right-color | oklch(79.4% 0.118 24.5) | oklch(0.7943 0.1183 24.46) | ok |
| alert--negative | light | root | border-right-width | 1px | 1px | ok |
| alert--negative | light | root | border-bottom-color | oklch(79.4% 0.118 24.5) | oklch(0.7943 0.1183 24.46) | ok |
| alert--negative | light | root | border-bottom-width | 1px | 1px | ok |
| alert--negative | light | root | border-left-color | oklch(79.4% 0.118 24.5) | oklch(0.7943 0.1183 24.46) | ok |
| alert--negative | light | root | border-left-width | 1px | 1px | ok |
| alert--negative | light | root | border-top-style | solid | solid | ok |
| alert--negative | light | root | align-items | start | start | ok |
| alert--negative | light | indicator | present | true | true | ok |
| alert--negative | light | indicator | width | 20px | 20px | ok |
| alert--negative | light | indicator | height | 20px | 20px | ok |
| alert--negative | light | icon | width | 20px | 20px | ok |
| alert--negative | light | icon | height | 20px | 20px | ok |
| alert--negative | light | icon | fill | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| alert--negative | light | icon | data-icon | error | error | ok |
| alert--negative | light | content | width | 382px | 382px | ok |
| alert--negative | light | content | height | 64px | 64px | ok |
| alert--negative | light | content | row-gap | 4px | 4px | ok |
| alert--negative | light | title | present | true | true | ok |
| alert--negative | light | title | height | 20px | 20px | ok |
| alert--negative | light | title | color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| alert--negative | light | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--negative | light | title | font-size | 14px | 14px | ok |
| alert--negative | light | title | font-weight | 600 | 600 | ok |
| alert--negative | light | title | line-height | 20px | 20px | ok |
| alert--negative | light | description | present | true | true | ok |
| alert--negative | light | description | height | 40px | 40px | ok |
| alert--negative | light | description | color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| alert--negative | light | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--negative | light | description | font-size | 14px | 14px | ok |
| alert--negative | light | description | font-weight | 400 | 400 | ok |
| alert--negative | light | description | line-height | 20px | 20px | ok |
| alert--strong #1 | light | root | width | 448px | 448px | ok |
| alert--strong #1 | light | root | height | 98px | 98px | ok |
| alert--strong #1 | light | root | padding-top | 16px | 16px | ok |
| alert--strong #1 | light | root | padding-right | 16px | 16px | ok |
| alert--strong #1 | light | root | padding-bottom | 16px | 16px | ok |
| alert--strong #1 | light | root | padding-left | 16px | 16px | ok |
| alert--strong #1 | light | root | border-top-left-radius | 8px | 8px | ok |
| alert--strong #1 | light | root | column-gap | 12px | 12px | ok |
| alert--strong #1 | light | root | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| alert--strong #1 | light | root | border-top-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| alert--strong #1 | light | root | border-top-width | 1px | 1px | ok |
| alert--strong #1 | light | root | border-right-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| alert--strong #1 | light | root | border-right-width | 1px | 1px | ok |
| alert--strong #1 | light | root | border-bottom-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| alert--strong #1 | light | root | border-bottom-width | 1px | 1px | ok |
| alert--strong #1 | light | root | border-left-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| alert--strong #1 | light | root | border-left-width | 1px | 1px | ok |
| alert--strong #1 | light | root | border-top-style | solid | solid | ok |
| alert--strong #1 | light | root | align-items | start | start | ok |
| alert--strong #1 | light | indicator | present | true | true | ok |
| alert--strong #1 | light | indicator | width | 20px | 20px | ok |
| alert--strong #1 | light | indicator | height | 20px | 20px | ok |
| alert--strong #1 | light | icon | width | 20px | 20px | ok |
| alert--strong #1 | light | icon | height | 20px | 20px | ok |
| alert--strong #1 | light | icon | fill | oklch(100% 0 0) | oklch(1 0 260) | ok |
| alert--strong #1 | light | icon | data-icon | info | info | ok |
| alert--strong #1 | light | content | width | 382px | 382px | ok |
| alert--strong #1 | light | content | height | 64px | 64px | ok |
| alert--strong #1 | light | content | row-gap | 4px | 4px | ok |
| alert--strong #1 | light | title | present | true | true | ok |
| alert--strong #1 | light | title | height | 20px | 20px | ok |
| alert--strong #1 | light | title | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| alert--strong #1 | light | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--strong #1 | light | title | font-size | 14px | 14px | ok |
| alert--strong #1 | light | title | font-weight | 600 | 600 | ok |
| alert--strong #1 | light | title | line-height | 20px | 20px | ok |
| alert--strong #1 | light | description | present | true | true | ok |
| alert--strong #1 | light | description | height | 40px | 40px | ok |
| alert--strong #1 | light | description | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| alert--strong #1 | light | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--strong #1 | light | description | font-size | 14px | 14px | ok |
| alert--strong #1 | light | description | font-weight | 400 | 400 | ok |
| alert--strong #1 | light | description | line-height | 20px | 20px | ok |
| alert--strong #2 | light | root | width | 448px | 448px | ok |
| alert--strong #2 | light | root | height | 98px | 98px | ok |
| alert--strong #2 | light | root | padding-top | 16px | 16px | ok |
| alert--strong #2 | light | root | padding-right | 16px | 16px | ok |
| alert--strong #2 | light | root | padding-bottom | 16px | 16px | ok |
| alert--strong #2 | light | root | padding-left | 16px | 16px | ok |
| alert--strong #2 | light | root | border-top-left-radius | 8px | 8px | ok |
| alert--strong #2 | light | root | column-gap | 12px | 12px | ok |
| alert--strong #2 | light | root | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| alert--strong #2 | light | root | border-top-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| alert--strong #2 | light | root | border-top-width | 1px | 1px | ok |
| alert--strong #2 | light | root | border-right-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| alert--strong #2 | light | root | border-right-width | 1px | 1px | ok |
| alert--strong #2 | light | root | border-bottom-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| alert--strong #2 | light | root | border-bottom-width | 1px | 1px | ok |
| alert--strong #2 | light | root | border-left-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| alert--strong #2 | light | root | border-left-width | 1px | 1px | ok |
| alert--strong #2 | light | root | border-top-style | solid | solid | ok |
| alert--strong #2 | light | root | align-items | start | start | ok |
| alert--strong #2 | light | indicator | present | true | true | ok |
| alert--strong #2 | light | indicator | width | 20px | 20px | ok |
| alert--strong #2 | light | indicator | height | 20px | 20px | ok |
| alert--strong #2 | light | icon | width | 20px | 20px | ok |
| alert--strong #2 | light | icon | height | 20px | 20px | ok |
| alert--strong #2 | light | icon | fill | oklch(100% 0 0) | oklch(1 0 260) | ok |
| alert--strong #2 | light | icon | data-icon | info | info | ok |
| alert--strong #2 | light | content | width | 382px | 382px | ok |
| alert--strong #2 | light | content | height | 64px | 64px | ok |
| alert--strong #2 | light | content | row-gap | 4px | 4px | ok |
| alert--strong #2 | light | title | present | true | true | ok |
| alert--strong #2 | light | title | height | 20px | 20px | ok |
| alert--strong #2 | light | title | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| alert--strong #2 | light | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--strong #2 | light | title | font-size | 14px | 14px | ok |
| alert--strong #2 | light | title | font-weight | 600 | 600 | ok |
| alert--strong #2 | light | title | line-height | 20px | 20px | ok |
| alert--strong #2 | light | description | present | true | true | ok |
| alert--strong #2 | light | description | height | 40px | 40px | ok |
| alert--strong #2 | light | description | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| alert--strong #2 | light | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--strong #2 | light | description | font-size | 14px | 14px | ok |
| alert--strong #2 | light | description | font-weight | 400 | 400 | ok |
| alert--strong #2 | light | description | line-height | 20px | 20px | ok |
| alert--strong #3 | light | root | width | 448px | 448px | ok |
| alert--strong #3 | light | root | height | 98px | 98px | ok |
| alert--strong #3 | light | root | padding-top | 16px | 16px | ok |
| alert--strong #3 | light | root | padding-right | 16px | 16px | ok |
| alert--strong #3 | light | root | padding-bottom | 16px | 16px | ok |
| alert--strong #3 | light | root | padding-left | 16px | 16px | ok |
| alert--strong #3 | light | root | border-top-left-radius | 8px | 8px | ok |
| alert--strong #3 | light | root | column-gap | 12px | 12px | ok |
| alert--strong #3 | light | root | background-color | oklch(53.1% 0.139 152.1) | oklch(0.5313 0.1394 152.12) | ok |
| alert--strong #3 | light | root | border-top-color | oklch(53.1% 0.139 152.1) | oklch(0.5313 0.1394 152.12) | ok |
| alert--strong #3 | light | root | border-top-width | 1px | 1px | ok |
| alert--strong #3 | light | root | border-right-color | oklch(53.1% 0.139 152.1) | oklch(0.5313 0.1394 152.12) | ok |
| alert--strong #3 | light | root | border-right-width | 1px | 1px | ok |
| alert--strong #3 | light | root | border-bottom-color | oklch(53.1% 0.139 152.1) | oklch(0.5313 0.1394 152.12) | ok |
| alert--strong #3 | light | root | border-bottom-width | 1px | 1px | ok |
| alert--strong #3 | light | root | border-left-color | oklch(53.1% 0.139 152.1) | oklch(0.5313 0.1394 152.12) | ok |
| alert--strong #3 | light | root | border-left-width | 1px | 1px | ok |
| alert--strong #3 | light | root | border-top-style | solid | solid | ok |
| alert--strong #3 | light | root | align-items | start | start | ok |
| alert--strong #3 | light | indicator | present | true | true | ok |
| alert--strong #3 | light | indicator | width | 20px | 20px | ok |
| alert--strong #3 | light | indicator | height | 20px | 20px | ok |
| alert--strong #3 | light | icon | width | 20px | 20px | ok |
| alert--strong #3 | light | icon | height | 20px | 20px | ok |
| alert--strong #3 | light | icon | fill | oklch(100% 0 0) | oklch(1 0 260) | ok |
| alert--strong #3 | light | icon | data-icon | check | check | ok |
| alert--strong #3 | light | content | width | 382px | 382px | ok |
| alert--strong #3 | light | content | height | 64px | 64px | ok |
| alert--strong #3 | light | content | row-gap | 4px | 4px | ok |
| alert--strong #3 | light | title | present | true | true | ok |
| alert--strong #3 | light | title | height | 20px | 20px | ok |
| alert--strong #3 | light | title | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| alert--strong #3 | light | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--strong #3 | light | title | font-size | 14px | 14px | ok |
| alert--strong #3 | light | title | font-weight | 600 | 600 | ok |
| alert--strong #3 | light | title | line-height | 20px | 20px | ok |
| alert--strong #3 | light | description | present | true | true | ok |
| alert--strong #3 | light | description | height | 40px | 40px | ok |
| alert--strong #3 | light | description | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| alert--strong #3 | light | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--strong #3 | light | description | font-size | 14px | 14px | ok |
| alert--strong #3 | light | description | font-weight | 400 | 400 | ok |
| alert--strong #3 | light | description | line-height | 20px | 20px | ok |
| alert--strong #4 | light | root | width | 448px | 448px | ok |
| alert--strong #4 | light | root | height | 98px | 98px | ok |
| alert--strong #4 | light | root | padding-top | 16px | 16px | ok |
| alert--strong #4 | light | root | padding-right | 16px | 16px | ok |
| alert--strong #4 | light | root | padding-bottom | 16px | 16px | ok |
| alert--strong #4 | light | root | padding-left | 16px | 16px | ok |
| alert--strong #4 | light | root | border-top-left-radius | 8px | 8px | ok |
| alert--strong #4 | light | root | column-gap | 12px | 12px | ok |
| alert--strong #4 | light | root | background-color | oklch(53.3% 0.109 92.5) | oklch(0.5333 0.1091 92.51) | ok |
| alert--strong #4 | light | root | border-top-color | oklch(53.3% 0.109 92.5) | oklch(0.5333 0.1091 92.51) | ok |
| alert--strong #4 | light | root | border-top-width | 1px | 1px | ok |
| alert--strong #4 | light | root | border-right-color | oklch(53.3% 0.109 92.5) | oklch(0.5333 0.1091 92.51) | ok |
| alert--strong #4 | light | root | border-right-width | 1px | 1px | ok |
| alert--strong #4 | light | root | border-bottom-color | oklch(53.3% 0.109 92.5) | oklch(0.5333 0.1091 92.51) | ok |
| alert--strong #4 | light | root | border-bottom-width | 1px | 1px | ok |
| alert--strong #4 | light | root | border-left-color | oklch(53.3% 0.109 92.5) | oklch(0.5333 0.1091 92.51) | ok |
| alert--strong #4 | light | root | border-left-width | 1px | 1px | ok |
| alert--strong #4 | light | root | border-top-style | solid | solid | ok |
| alert--strong #4 | light | root | align-items | start | start | ok |
| alert--strong #4 | light | indicator | present | true | true | ok |
| alert--strong #4 | light | indicator | width | 20px | 20px | ok |
| alert--strong #4 | light | indicator | height | 20px | 20px | ok |
| alert--strong #4 | light | icon | width | 20px | 20px | ok |
| alert--strong #4 | light | icon | height | 20px | 20px | ok |
| alert--strong #4 | light | icon | fill | oklch(100% 0 0) | oklch(1 0 260) | ok |
| alert--strong #4 | light | icon | data-icon | warning | warning | ok |
| alert--strong #4 | light | content | width | 382px | 382px | ok |
| alert--strong #4 | light | content | height | 64px | 64px | ok |
| alert--strong #4 | light | content | row-gap | 4px | 4px | ok |
| alert--strong #4 | light | title | present | true | true | ok |
| alert--strong #4 | light | title | height | 20px | 20px | ok |
| alert--strong #4 | light | title | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| alert--strong #4 | light | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--strong #4 | light | title | font-size | 14px | 14px | ok |
| alert--strong #4 | light | title | font-weight | 600 | 600 | ok |
| alert--strong #4 | light | title | line-height | 20px | 20px | ok |
| alert--strong #4 | light | description | present | true | true | ok |
| alert--strong #4 | light | description | height | 40px | 40px | ok |
| alert--strong #4 | light | description | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| alert--strong #4 | light | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--strong #4 | light | description | font-size | 14px | 14px | ok |
| alert--strong #4 | light | description | font-weight | 400 | 400 | ok |
| alert--strong #4 | light | description | line-height | 20px | 20px | ok |
| alert--strong #5 | light | root | width | 448px | 448px | ok |
| alert--strong #5 | light | root | height | 98px | 98px | ok |
| alert--strong #5 | light | root | padding-top | 16px | 16px | ok |
| alert--strong #5 | light | root | padding-right | 16px | 16px | ok |
| alert--strong #5 | light | root | padding-bottom | 16px | 16px | ok |
| alert--strong #5 | light | root | padding-left | 16px | 16px | ok |
| alert--strong #5 | light | root | border-top-left-radius | 8px | 8px | ok |
| alert--strong #5 | light | root | column-gap | 12px | 12px | ok |
| alert--strong #5 | light | root | background-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| alert--strong #5 | light | root | border-top-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| alert--strong #5 | light | root | border-top-width | 1px | 1px | ok |
| alert--strong #5 | light | root | border-right-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| alert--strong #5 | light | root | border-right-width | 1px | 1px | ok |
| alert--strong #5 | light | root | border-bottom-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| alert--strong #5 | light | root | border-bottom-width | 1px | 1px | ok |
| alert--strong #5 | light | root | border-left-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| alert--strong #5 | light | root | border-left-width | 1px | 1px | ok |
| alert--strong #5 | light | root | border-top-style | solid | solid | ok |
| alert--strong #5 | light | root | align-items | start | start | ok |
| alert--strong #5 | light | indicator | present | true | true | ok |
| alert--strong #5 | light | indicator | width | 20px | 20px | ok |
| alert--strong #5 | light | indicator | height | 20px | 20px | ok |
| alert--strong #5 | light | icon | width | 20px | 20px | ok |
| alert--strong #5 | light | icon | height | 20px | 20px | ok |
| alert--strong #5 | light | icon | fill | oklch(100% 0 0) | oklch(1 0 260) | ok |
| alert--strong #5 | light | icon | data-icon | error | error | ok |
| alert--strong #5 | light | content | width | 382px | 382px | ok |
| alert--strong #5 | light | content | height | 64px | 64px | ok |
| alert--strong #5 | light | content | row-gap | 4px | 4px | ok |
| alert--strong #5 | light | title | present | true | true | ok |
| alert--strong #5 | light | title | height | 20px | 20px | ok |
| alert--strong #5 | light | title | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| alert--strong #5 | light | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--strong #5 | light | title | font-size | 14px | 14px | ok |
| alert--strong #5 | light | title | font-weight | 600 | 600 | ok |
| alert--strong #5 | light | title | line-height | 20px | 20px | ok |
| alert--strong #5 | light | description | present | true | true | ok |
| alert--strong #5 | light | description | height | 40px | 40px | ok |
| alert--strong #5 | light | description | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| alert--strong #5 | light | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--strong #5 | light | description | font-size | 14px | 14px | ok |
| alert--strong #5 | light | description | font-weight | 400 | 400 | ok |
| alert--strong #5 | light | description | line-height | 20px | 20px | ok |
| alert--title-only | light | root | width | 448px | 448px | ok |
| alert--title-only | light | root | height | 54px | 54px | ok |
| alert--title-only | light | root | padding-top | 16px | 16px | ok |
| alert--title-only | light | root | padding-right | 16px | 16px | ok |
| alert--title-only | light | root | padding-bottom | 16px | 16px | ok |
| alert--title-only | light | root | padding-left | 16px | 16px | ok |
| alert--title-only | light | root | border-top-left-radius | 8px | 8px | ok |
| alert--title-only | light | root | column-gap | 12px | 12px | ok |
| alert--title-only | light | root | background-color | oklch(96.9% 0.040 152.2) | oklch(0.9688 0.0395 152.16) | ok |
| alert--title-only | light | root | border-top-color | oklch(79.5% 0.136 152) | oklch(0.7948 0.1361 152.01) | ok |
| alert--title-only | light | root | border-top-width | 1px | 1px | ok |
| alert--title-only | light | root | border-right-color | oklch(79.5% 0.136 152) | oklch(0.7948 0.1361 152.01) | ok |
| alert--title-only | light | root | border-right-width | 1px | 1px | ok |
| alert--title-only | light | root | border-bottom-color | oklch(79.5% 0.136 152) | oklch(0.7948 0.1361 152.01) | ok |
| alert--title-only | light | root | border-bottom-width | 1px | 1px | ok |
| alert--title-only | light | root | border-left-color | oklch(79.5% 0.136 152) | oklch(0.7948 0.1361 152.01) | ok |
| alert--title-only | light | root | border-left-width | 1px | 1px | ok |
| alert--title-only | light | root | border-top-style | solid | solid | ok |
| alert--title-only | light | root | align-items | start | start | ok |
| alert--title-only | light | indicator | present | true | true | ok |
| alert--title-only | light | indicator | width | 20px | 20px | ok |
| alert--title-only | light | indicator | height | 20px | 20px | ok |
| alert--title-only | light | icon | width | 20px | 20px | ok |
| alert--title-only | light | icon | height | 20px | 20px | ok |
| alert--title-only | light | icon | fill | oklch(44.4% 0.117 152.1) | oklch(0.4439 0.1165 152.09) | ok |
| alert--title-only | light | icon | data-icon | check | check | ok |
| alert--title-only | light | content | width | 382px | 382px | ok |
| alert--title-only | light | content | height | 20px | 20px | ok |
| alert--title-only | light | content | row-gap | 4px | 4px | ok |
| alert--title-only | light | title | present | true | true | ok |
| alert--title-only | light | title | height | 20px | 20px | ok |
| alert--title-only | light | title | color | oklch(44.4% 0.117 152.1) | oklch(0.4439 0.1165 152.09) | ok |
| alert--title-only | light | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--title-only | light | title | font-size | 14px | 14px | ok |
| alert--title-only | light | title | font-weight | 600 | 600 | ok |
| alert--title-only | light | title | line-height | 20px | 20px | ok |
| alert--title-only | light | description | present | false | false | ok |
| alert--without-indicator | light | root | width | 448px | 448px | ok |
| alert--without-indicator | light | root | height | 78px | 78px | ok |
| alert--without-indicator | light | root | padding-top | 16px | 16px | ok |
| alert--without-indicator | light | root | padding-right | 16px | 16px | ok |
| alert--without-indicator | light | root | padding-bottom | 16px | 16px | ok |
| alert--without-indicator | light | root | padding-left | 16px | 16px | ok |
| alert--without-indicator | light | root | border-top-left-radius | 8px | 8px | ok |
| alert--without-indicator | light | root | column-gap | 12px | 12px | ok |
| alert--without-indicator | light | root | background-color | oklch(97% 0.041 92) | oklch(0.97 0.0418 92.2) | ok |
| alert--without-indicator | light | root | border-top-color | oklch(79.1% 0.162 92) | oklch(0.7907 0.1617 92.01) | ok |
| alert--without-indicator | light | root | border-top-width | 1px | 1px | ok |
| alert--without-indicator | light | root | border-right-color | oklch(79.1% 0.162 92) | oklch(0.7907 0.1617 92.01) | ok |
| alert--without-indicator | light | root | border-right-width | 1px | 1px | ok |
| alert--without-indicator | light | root | border-bottom-color | oklch(79.1% 0.162 92) | oklch(0.7907 0.1617 92.01) | ok |
| alert--without-indicator | light | root | border-bottom-width | 1px | 1px | ok |
| alert--without-indicator | light | root | border-left-color | oklch(79.1% 0.162 92) | oklch(0.7907 0.1617 92.01) | ok |
| alert--without-indicator | light | root | border-left-width | 1px | 1px | ok |
| alert--without-indicator | light | root | border-top-style | solid | solid | ok |
| alert--without-indicator | light | root | align-items | start | start | ok |
| alert--without-indicator | light | indicator | present | false | false | ok |
| alert--without-indicator | light | content | width | 414px | 414px | ok |
| alert--without-indicator | light | content | height | 44px | 44px | ok |
| alert--without-indicator | light | content | row-gap | 4px | 4px | ok |
| alert--without-indicator | light | title | present | true | true | ok |
| alert--without-indicator | light | title | height | 20px | 20px | ok |
| alert--without-indicator | light | title | color | oklch(35.8% 0.073 92.8) | oklch(0.3581 0.0733 92.75) | ok |
| alert--without-indicator | light | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--without-indicator | light | title | font-size | 14px | 14px | ok |
| alert--without-indicator | light | title | font-weight | 600 | 600 | ok |
| alert--without-indicator | light | title | line-height | 20px | 20px | ok |
| alert--without-indicator | light | description | present | true | true | ok |
| alert--without-indicator | light | description | height | 20px | 20px | ok |
| alert--without-indicator | light | description | color | oklch(35.8% 0.073 92.8) | oklch(0.3581 0.0733 92.75) | ok |
| alert--without-indicator | light | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--without-indicator | light | description | font-size | 14px | 14px | ok |
| alert--without-indicator | light | description | font-weight | 400 | 400 | ok |
| alert--without-indicator | light | description | line-height | 20px | 20px | ok |
| alert--default | dark | root | width | 448px | 448px | ok |
| alert--default | dark | root | height | 98px | 98px | ok |
| alert--default | dark | root | padding-top | 16px | 16px | ok |
| alert--default | dark | root | padding-right | 16px | 16px | ok |
| alert--default | dark | root | padding-bottom | 16px | 16px | ok |
| alert--default | dark | root | padding-left | 16px | 16px | ok |
| alert--default | dark | root | border-top-left-radius | 8px | 8px | ok |
| alert--default | dark | root | column-gap | 12px | 12px | ok |
| alert--default | dark | root | background-color | oklch(26.9% 0.090 258.4) | oklch(0.2691 0.0901 258.4) | ok |
| alert--default | dark | root | border-top-color | oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| alert--default | dark | root | border-top-width | 1px | 1px | ok |
| alert--default | dark | root | border-right-color | oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| alert--default | dark | root | border-right-width | 1px | 1px | ok |
| alert--default | dark | root | border-bottom-color | oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| alert--default | dark | root | border-bottom-width | 1px | 1px | ok |
| alert--default | dark | root | border-left-color | oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| alert--default | dark | root | border-left-width | 1px | 1px | ok |
| alert--default | dark | root | border-top-style | solid | solid | ok |
| alert--default | dark | root | align-items | start | start | ok |
| alert--default | dark | indicator | present | true | true | ok |
| alert--default | dark | indicator | width | 20px | 20px | ok |
| alert--default | dark | indicator | height | 20px | 20px | ok |
| alert--default | dark | icon | width | 20px | 20px | ok |
| alert--default | dark | icon | height | 20px | 20px | ok |
| alert--default | dark | icon | fill | oklch(88.2% 0.058 258.1) | oklch(0.882 0.0579 258.07) | ok |
| alert--default | dark | icon | data-icon | info | info | ok |
| alert--default | dark | content | width | 382px | 382px | ok |
| alert--default | dark | content | height | 64px | 64px | ok |
| alert--default | dark | content | row-gap | 4px | 4px | ok |
| alert--default | dark | title | present | true | true | ok |
| alert--default | dark | title | height | 20px | 20px | ok |
| alert--default | dark | title | color | oklch(88.2% 0.058 258.1) | oklch(0.882 0.0579 258.07) | ok |
| alert--default | dark | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--default | dark | title | font-size | 14px | 14px | ok |
| alert--default | dark | title | font-weight | 600 | 600 | ok |
| alert--default | dark | title | line-height | 20px | 20px | ok |
| alert--default | dark | description | present | true | true | ok |
| alert--default | dark | description | height | 40px | 40px | ok |
| alert--default | dark | description | color | oklch(88.2% 0.058 258.1) | oklch(0.882 0.0579 258.07) | ok |
| alert--default | dark | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--default | dark | description | font-size | 14px | 14px | ok |
| alert--default | dark | description | font-weight | 400 | 400 | ok |
| alert--default | dark | description | line-height | 20px | 20px | ok |
| alert--neutral | dark | root | width | 448px | 448px | ok |
| alert--neutral | dark | root | height | 98px | 98px | ok |
| alert--neutral | dark | root | padding-top | 16px | 16px | ok |
| alert--neutral | dark | root | padding-right | 16px | 16px | ok |
| alert--neutral | dark | root | padding-bottom | 16px | 16px | ok |
| alert--neutral | dark | root | padding-left | 16px | 16px | ok |
| alert--neutral | dark | root | border-top-left-radius | 8px | 8px | ok |
| alert--neutral | dark | root | column-gap | 12px | 12px | ok |
| alert--neutral | dark | root | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| alert--neutral | dark | root | border-top-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| alert--neutral | dark | root | border-top-width | 1px | 1px | ok |
| alert--neutral | dark | root | border-right-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| alert--neutral | dark | root | border-right-width | 1px | 1px | ok |
| alert--neutral | dark | root | border-bottom-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| alert--neutral | dark | root | border-bottom-width | 1px | 1px | ok |
| alert--neutral | dark | root | border-left-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| alert--neutral | dark | root | border-left-width | 1px | 1px | ok |
| alert--neutral | dark | root | border-top-style | solid | solid | ok |
| alert--neutral | dark | root | align-items | start | start | ok |
| alert--neutral | dark | indicator | present | true | true | ok |
| alert--neutral | dark | indicator | width | 20px | 20px | ok |
| alert--neutral | dark | indicator | height | 20px | 20px | ok |
| alert--neutral | dark | icon | width | 20px | 20px | ok |
| alert--neutral | dark | icon | height | 20px | 20px | ok |
| alert--neutral | dark | icon | fill | oklch(100% 0 0) | oklch(1 0 260) | ok |
| alert--neutral | dark | icon | data-icon | info | info | ok |
| alert--neutral | dark | content | width | 382px | 382px | ok |
| alert--neutral | dark | content | height | 64px | 64px | ok |
| alert--neutral | dark | content | row-gap | 4px | 4px | ok |
| alert--neutral | dark | title | present | true | true | ok |
| alert--neutral | dark | title | height | 20px | 20px | ok |
| alert--neutral | dark | title | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| alert--neutral | dark | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--neutral | dark | title | font-size | 14px | 14px | ok |
| alert--neutral | dark | title | font-weight | 600 | 600 | ok |
| alert--neutral | dark | title | line-height | 20px | 20px | ok |
| alert--neutral | dark | description | present | true | true | ok |
| alert--neutral | dark | description | height | 40px | 40px | ok |
| alert--neutral | dark | description | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| alert--neutral | dark | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--neutral | dark | description | font-size | 14px | 14px | ok |
| alert--neutral | dark | description | font-weight | 400 | 400 | ok |
| alert--neutral | dark | description | line-height | 20px | 20px | ok |
| alert--positive | dark | root | width | 448px | 448px | ok |
| alert--positive | dark | root | height | 98px | 98px | ok |
| alert--positive | dark | root | padding-top | 16px | 16px | ok |
| alert--positive | dark | root | padding-right | 16px | 16px | ok |
| alert--positive | dark | root | padding-bottom | 16px | 16px | ok |
| alert--positive | dark | root | padding-left | 16px | 16px | ok |
| alert--positive | dark | root | border-top-left-radius | 8px | 8px | ok |
| alert--positive | dark | root | column-gap | 12px | 12px | ok |
| alert--positive | dark | root | background-color | oklch(27.1% 0.071 152.1) | oklch(0.2708 0.0711 152.12) | ok |
| alert--positive | dark | root | border-top-color | oklch(44.4% 0.117 152.1) | oklch(0.4439 0.1165 152.09) | ok |
| alert--positive | dark | root | border-top-width | 1px | 1px | ok |
| alert--positive | dark | root | border-right-color | oklch(44.4% 0.117 152.1) | oklch(0.4439 0.1165 152.09) | ok |
| alert--positive | dark | root | border-right-width | 1px | 1px | ok |
| alert--positive | dark | root | border-bottom-color | oklch(44.4% 0.117 152.1) | oklch(0.4439 0.1165 152.09) | ok |
| alert--positive | dark | root | border-bottom-width | 1px | 1px | ok |
| alert--positive | dark | root | border-left-color | oklch(44.4% 0.117 152.1) | oklch(0.4439 0.1165 152.09) | ok |
| alert--positive | dark | root | border-left-width | 1px | 1px | ok |
| alert--positive | dark | root | border-top-style | solid | solid | ok |
| alert--positive | dark | root | align-items | start | start | ok |
| alert--positive | dark | indicator | present | true | true | ok |
| alert--positive | dark | indicator | width | 20px | 20px | ok |
| alert--positive | dark | indicator | height | 20px | 20px | ok |
| alert--positive | dark | icon | width | 20px | 20px | ok |
| alert--positive | dark | icon | height | 20px | 20px | ok |
| alert--positive | dark | icon | fill | oklch(88.1% 0.097 152.3) | oklch(0.8815 0.097 152.31) | ok |
| alert--positive | dark | icon | data-icon | check | check | ok |
| alert--positive | dark | content | width | 382px | 382px | ok |
| alert--positive | dark | content | height | 64px | 64px | ok |
| alert--positive | dark | content | row-gap | 4px | 4px | ok |
| alert--positive | dark | title | present | true | true | ok |
| alert--positive | dark | title | height | 20px | 20px | ok |
| alert--positive | dark | title | color | oklch(88.1% 0.097 152.3) | oklch(0.8815 0.097 152.31) | ok |
| alert--positive | dark | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--positive | dark | title | font-size | 14px | 14px | ok |
| alert--positive | dark | title | font-weight | 600 | 600 | ok |
| alert--positive | dark | title | line-height | 20px | 20px | ok |
| alert--positive | dark | description | present | true | true | ok |
| alert--positive | dark | description | height | 40px | 40px | ok |
| alert--positive | dark | description | color | oklch(88.1% 0.097 152.3) | oklch(0.8815 0.097 152.31) | ok |
| alert--positive | dark | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--positive | dark | description | font-size | 14px | 14px | ok |
| alert--positive | dark | description | font-weight | 400 | 400 | ok |
| alert--positive | dark | description | line-height | 20px | 20px | ok |
| alert--warning | dark | root | width | 448px | 448px | ok |
| alert--warning | dark | root | height | 98px | 98px | ok |
| alert--warning | dark | root | padding-top | 16px | 16px | ok |
| alert--warning | dark | root | padding-right | 16px | 16px | ok |
| alert--warning | dark | root | padding-bottom | 16px | 16px | ok |
| alert--warning | dark | root | padding-left | 16px | 16px | ok |
| alert--warning | dark | root | border-top-left-radius | 8px | 8px | ok |
| alert--warning | dark | root | column-gap | 12px | 12px | ok |
| alert--warning | dark | root | background-color | oklch(27% 0.055 91.9) | oklch(0.2695 0.0551 91.9) | ok |
| alert--warning | dark | root | border-top-color | oklch(44.6% 0.091 92.5) | oklch(0.4461 0.0913 92.51) | ok |
| alert--warning | dark | root | border-top-width | 1px | 1px | ok |
| alert--warning | dark | root | border-right-color | oklch(44.6% 0.091 92.5) | oklch(0.4461 0.0913 92.51) | ok |
| alert--warning | dark | root | border-right-width | 1px | 1px | ok |
| alert--warning | dark | root | border-bottom-color | oklch(44.6% 0.091 92.5) | oklch(0.4461 0.0913 92.51) | ok |
| alert--warning | dark | root | border-bottom-width | 1px | 1px | ok |
| alert--warning | dark | root | border-left-color | oklch(44.6% 0.091 92.5) | oklch(0.4461 0.0913 92.51) | ok |
| alert--warning | dark | root | border-left-width | 1px | 1px | ok |
| alert--warning | dark | root | border-top-style | solid | solid | ok |
| alert--warning | dark | root | align-items | start | start | ok |
| alert--warning | dark | indicator | present | true | true | ok |
| alert--warning | dark | indicator | width | 20px | 20px | ok |
| alert--warning | dark | indicator | height | 20px | 20px | ok |
| alert--warning | dark | icon | width | 20px | 20px | ok |
| alert--warning | dark | icon | height | 20px | 20px | ok |
| alert--warning | dark | icon | fill | oklch(88.3% 0.090 91.5) | oklch(0.8827 0.09 91.53) | ok |
| alert--warning | dark | icon | data-icon | warning | warning | ok |
| alert--warning | dark | content | width | 382px | 382px | ok |
| alert--warning | dark | content | height | 64px | 64px | ok |
| alert--warning | dark | content | row-gap | 4px | 4px | ok |
| alert--warning | dark | title | present | true | true | ok |
| alert--warning | dark | title | height | 20px | 20px | ok |
| alert--warning | dark | title | color | oklch(88.3% 0.090 91.5) | oklch(0.8827 0.09 91.53) | ok |
| alert--warning | dark | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--warning | dark | title | font-size | 14px | 14px | ok |
| alert--warning | dark | title | font-weight | 600 | 600 | ok |
| alert--warning | dark | title | line-height | 20px | 20px | ok |
| alert--warning | dark | description | present | true | true | ok |
| alert--warning | dark | description | height | 40px | 40px | ok |
| alert--warning | dark | description | color | oklch(88.3% 0.090 91.5) | oklch(0.8827 0.09 91.53) | ok |
| alert--warning | dark | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--warning | dark | description | font-size | 14px | 14px | ok |
| alert--warning | dark | description | font-weight | 400 | 400 | ok |
| alert--warning | dark | description | line-height | 20px | 20px | ok |
| alert--negative | dark | root | width | 448px | 448px | ok |
| alert--negative | dark | root | height | 98px | 98px | ok |
| alert--negative | dark | root | padding-top | 16px | 16px | ok |
| alert--negative | dark | root | padding-right | 16px | 16px | ok |
| alert--negative | dark | root | padding-bottom | 16px | 16px | ok |
| alert--negative | dark | root | padding-left | 16px | 16px | ok |
| alert--negative | dark | root | border-top-left-radius | 8px | 8px | ok |
| alert--negative | dark | root | column-gap | 12px | 12px | ok |
| alert--negative | dark | root | background-color | oklch(27% 0.090 24.8) | oklch(0.2698 0.0898 24.8) | ok |
| alert--negative | dark | root | border-top-color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| alert--negative | dark | root | border-top-width | 1px | 1px | ok |
| alert--negative | dark | root | border-right-color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| alert--negative | dark | root | border-right-width | 1px | 1px | ok |
| alert--negative | dark | root | border-bottom-color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| alert--negative | dark | root | border-bottom-width | 1px | 1px | ok |
| alert--negative | dark | root | border-left-color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| alert--negative | dark | root | border-left-width | 1px | 1px | ok |
| alert--negative | dark | root | border-top-style | solid | solid | ok |
| alert--negative | dark | root | align-items | start | start | ok |
| alert--negative | dark | indicator | present | true | true | ok |
| alert--negative | dark | indicator | width | 20px | 20px | ok |
| alert--negative | dark | indicator | height | 20px | 20px | ok |
| alert--negative | dark | icon | width | 20px | 20px | ok |
| alert--negative | dark | icon | height | 20px | 20px | ok |
| alert--negative | dark | icon | fill | oklch(88.2% 0.062 24.5) | oklch(0.8821 0.0622 24.52) | ok |
| alert--negative | dark | icon | data-icon | error | error | ok |
| alert--negative | dark | content | width | 382px | 382px | ok |
| alert--negative | dark | content | height | 64px | 64px | ok |
| alert--negative | dark | content | row-gap | 4px | 4px | ok |
| alert--negative | dark | title | present | true | true | ok |
| alert--negative | dark | title | height | 20px | 20px | ok |
| alert--negative | dark | title | color | oklch(88.2% 0.062 24.5) | oklch(0.8821 0.0622 24.52) | ok |
| alert--negative | dark | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--negative | dark | title | font-size | 14px | 14px | ok |
| alert--negative | dark | title | font-weight | 600 | 600 | ok |
| alert--negative | dark | title | line-height | 20px | 20px | ok |
| alert--negative | dark | description | present | true | true | ok |
| alert--negative | dark | description | height | 40px | 40px | ok |
| alert--negative | dark | description | color | oklch(88.2% 0.062 24.5) | oklch(0.8821 0.0622 24.52) | ok |
| alert--negative | dark | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--negative | dark | description | font-size | 14px | 14px | ok |
| alert--negative | dark | description | font-weight | 400 | 400 | ok |
| alert--negative | dark | description | line-height | 20px | 20px | ok |
| alert--strong #1 | dark | root | width | 448px | 448px | ok |
| alert--strong #1 | dark | root | height | 98px | 98px | ok |
| alert--strong #1 | dark | root | padding-top | 16px | 16px | ok |
| alert--strong #1 | dark | root | padding-right | 16px | 16px | ok |
| alert--strong #1 | dark | root | padding-bottom | 16px | 16px | ok |
| alert--strong #1 | dark | root | padding-left | 16px | 16px | ok |
| alert--strong #1 | dark | root | border-top-left-radius | 8px | 8px | ok |
| alert--strong #1 | dark | root | column-gap | 12px | 12px | ok |
| alert--strong #1 | dark | root | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| alert--strong #1 | dark | root | border-top-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| alert--strong #1 | dark | root | border-top-width | 1px | 1px | ok |
| alert--strong #1 | dark | root | border-right-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| alert--strong #1 | dark | root | border-right-width | 1px | 1px | ok |
| alert--strong #1 | dark | root | border-bottom-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| alert--strong #1 | dark | root | border-bottom-width | 1px | 1px | ok |
| alert--strong #1 | dark | root | border-left-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| alert--strong #1 | dark | root | border-left-width | 1px | 1px | ok |
| alert--strong #1 | dark | root | border-top-style | solid | solid | ok |
| alert--strong #1 | dark | root | align-items | start | start | ok |
| alert--strong #1 | dark | indicator | present | true | true | ok |
| alert--strong #1 | dark | indicator | width | 20px | 20px | ok |
| alert--strong #1 | dark | indicator | height | 20px | 20px | ok |
| alert--strong #1 | dark | icon | width | 20px | 20px | ok |
| alert--strong #1 | dark | icon | height | 20px | 20px | ok |
| alert--strong #1 | dark | icon | fill | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| alert--strong #1 | dark | icon | data-icon | info | info | ok |
| alert--strong #1 | dark | content | width | 382px | 382px | ok |
| alert--strong #1 | dark | content | height | 64px | 64px | ok |
| alert--strong #1 | dark | content | row-gap | 4px | 4px | ok |
| alert--strong #1 | dark | title | present | true | true | ok |
| alert--strong #1 | dark | title | height | 20px | 20px | ok |
| alert--strong #1 | dark | title | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| alert--strong #1 | dark | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--strong #1 | dark | title | font-size | 14px | 14px | ok |
| alert--strong #1 | dark | title | font-weight | 600 | 600 | ok |
| alert--strong #1 | dark | title | line-height | 20px | 20px | ok |
| alert--strong #1 | dark | description | present | true | true | ok |
| alert--strong #1 | dark | description | height | 40px | 40px | ok |
| alert--strong #1 | dark | description | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| alert--strong #1 | dark | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--strong #1 | dark | description | font-size | 14px | 14px | ok |
| alert--strong #1 | dark | description | font-weight | 400 | 400 | ok |
| alert--strong #1 | dark | description | line-height | 20px | 20px | ok |
| alert--strong #2 | dark | root | width | 448px | 448px | ok |
| alert--strong #2 | dark | root | height | 98px | 98px | ok |
| alert--strong #2 | dark | root | padding-top | 16px | 16px | ok |
| alert--strong #2 | dark | root | padding-right | 16px | 16px | ok |
| alert--strong #2 | dark | root | padding-bottom | 16px | 16px | ok |
| alert--strong #2 | dark | root | padding-left | 16px | 16px | ok |
| alert--strong #2 | dark | root | border-top-left-radius | 8px | 8px | ok |
| alert--strong #2 | dark | root | column-gap | 12px | 12px | ok |
| alert--strong #2 | dark | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| alert--strong #2 | dark | root | border-top-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| alert--strong #2 | dark | root | border-top-width | 1px | 1px | ok |
| alert--strong #2 | dark | root | border-right-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| alert--strong #2 | dark | root | border-right-width | 1px | 1px | ok |
| alert--strong #2 | dark | root | border-bottom-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| alert--strong #2 | dark | root | border-bottom-width | 1px | 1px | ok |
| alert--strong #2 | dark | root | border-left-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| alert--strong #2 | dark | root | border-left-width | 1px | 1px | ok |
| alert--strong #2 | dark | root | border-top-style | solid | solid | ok |
| alert--strong #2 | dark | root | align-items | start | start | ok |
| alert--strong #2 | dark | indicator | present | true | true | ok |
| alert--strong #2 | dark | indicator | width | 20px | 20px | ok |
| alert--strong #2 | dark | indicator | height | 20px | 20px | ok |
| alert--strong #2 | dark | icon | width | 20px | 20px | ok |
| alert--strong #2 | dark | icon | height | 20px | 20px | ok |
| alert--strong #2 | dark | icon | fill | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| alert--strong #2 | dark | icon | data-icon | info | info | ok |
| alert--strong #2 | dark | content | width | 382px | 382px | ok |
| alert--strong #2 | dark | content | height | 64px | 64px | ok |
| alert--strong #2 | dark | content | row-gap | 4px | 4px | ok |
| alert--strong #2 | dark | title | present | true | true | ok |
| alert--strong #2 | dark | title | height | 20px | 20px | ok |
| alert--strong #2 | dark | title | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| alert--strong #2 | dark | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--strong #2 | dark | title | font-size | 14px | 14px | ok |
| alert--strong #2 | dark | title | font-weight | 600 | 600 | ok |
| alert--strong #2 | dark | title | line-height | 20px | 20px | ok |
| alert--strong #2 | dark | description | present | true | true | ok |
| alert--strong #2 | dark | description | height | 40px | 40px | ok |
| alert--strong #2 | dark | description | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| alert--strong #2 | dark | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--strong #2 | dark | description | font-size | 14px | 14px | ok |
| alert--strong #2 | dark | description | font-weight | 400 | 400 | ok |
| alert--strong #2 | dark | description | line-height | 20px | 20px | ok |
| alert--strong #3 | dark | root | width | 448px | 448px | ok |
| alert--strong #3 | dark | root | height | 98px | 98px | ok |
| alert--strong #3 | dark | root | padding-top | 16px | 16px | ok |
| alert--strong #3 | dark | root | padding-right | 16px | 16px | ok |
| alert--strong #3 | dark | root | padding-bottom | 16px | 16px | ok |
| alert--strong #3 | dark | root | padding-left | 16px | 16px | ok |
| alert--strong #3 | dark | root | border-top-left-radius | 8px | 8px | ok |
| alert--strong #3 | dark | root | column-gap | 12px | 12px | ok |
| alert--strong #3 | dark | root | background-color | oklch(73.1% 0.162 151.9) | oklch(0.731 0.162 151.9) | ok |
| alert--strong #3 | dark | root | border-top-color | oklch(73.1% 0.162 151.9) | oklch(0.731 0.162 151.9) | ok |
| alert--strong #3 | dark | root | border-top-width | 1px | 1px | ok |
| alert--strong #3 | dark | root | border-right-color | oklch(73.1% 0.162 151.9) | oklch(0.731 0.162 151.9) | ok |
| alert--strong #3 | dark | root | border-right-width | 1px | 1px | ok |
| alert--strong #3 | dark | root | border-bottom-color | oklch(73.1% 0.162 151.9) | oklch(0.731 0.162 151.9) | ok |
| alert--strong #3 | dark | root | border-bottom-width | 1px | 1px | ok |
| alert--strong #3 | dark | root | border-left-color | oklch(73.1% 0.162 151.9) | oklch(0.731 0.162 151.9) | ok |
| alert--strong #3 | dark | root | border-left-width | 1px | 1px | ok |
| alert--strong #3 | dark | root | border-top-style | solid | solid | ok |
| alert--strong #3 | dark | root | align-items | start | start | ok |
| alert--strong #3 | dark | indicator | present | true | true | ok |
| alert--strong #3 | dark | indicator | width | 20px | 20px | ok |
| alert--strong #3 | dark | indicator | height | 20px | 20px | ok |
| alert--strong #3 | dark | icon | width | 20px | 20px | ok |
| alert--strong #3 | dark | icon | height | 20px | 20px | ok |
| alert--strong #3 | dark | icon | fill | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| alert--strong #3 | dark | icon | data-icon | check | check | ok |
| alert--strong #3 | dark | content | width | 382px | 382px | ok |
| alert--strong #3 | dark | content | height | 64px | 64px | ok |
| alert--strong #3 | dark | content | row-gap | 4px | 4px | ok |
| alert--strong #3 | dark | title | present | true | true | ok |
| alert--strong #3 | dark | title | height | 20px | 20px | ok |
| alert--strong #3 | dark | title | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| alert--strong #3 | dark | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--strong #3 | dark | title | font-size | 14px | 14px | ok |
| alert--strong #3 | dark | title | font-weight | 600 | 600 | ok |
| alert--strong #3 | dark | title | line-height | 20px | 20px | ok |
| alert--strong #3 | dark | description | present | true | true | ok |
| alert--strong #3 | dark | description | height | 40px | 40px | ok |
| alert--strong #3 | dark | description | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| alert--strong #3 | dark | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--strong #3 | dark | description | font-size | 14px | 14px | ok |
| alert--strong #3 | dark | description | font-weight | 400 | 400 | ok |
| alert--strong #3 | dark | description | line-height | 20px | 20px | ok |
| alert--strong #4 | dark | root | width | 448px | 448px | ok |
| alert--strong #4 | dark | root | height | 98px | 98px | ok |
| alert--strong #4 | dark | root | padding-top | 16px | 16px | ok |
| alert--strong #4 | dark | root | padding-right | 16px | 16px | ok |
| alert--strong #4 | dark | root | padding-bottom | 16px | 16px | ok |
| alert--strong #4 | dark | root | padding-left | 16px | 16px | ok |
| alert--strong #4 | dark | root | border-top-left-radius | 8px | 8px | ok |
| alert--strong #4 | dark | root | column-gap | 12px | 12px | ok |
| alert--strong #4 | dark | root | background-color | oklch(70.8% 0.139 92) | oklch(0.7079 0.1393 92.01) | ok |
| alert--strong #4 | dark | root | border-top-color | oklch(70.8% 0.139 92) | oklch(0.7079 0.1393 92.01) | ok |
| alert--strong #4 | dark | root | border-top-width | 1px | 1px | ok |
| alert--strong #4 | dark | root | border-right-color | oklch(70.8% 0.139 92) | oklch(0.7079 0.1393 92.01) | ok |
| alert--strong #4 | dark | root | border-right-width | 1px | 1px | ok |
| alert--strong #4 | dark | root | border-bottom-color | oklch(70.8% 0.139 92) | oklch(0.7079 0.1393 92.01) | ok |
| alert--strong #4 | dark | root | border-bottom-width | 1px | 1px | ok |
| alert--strong #4 | dark | root | border-left-color | oklch(70.8% 0.139 92) | oklch(0.7079 0.1393 92.01) | ok |
| alert--strong #4 | dark | root | border-left-width | 1px | 1px | ok |
| alert--strong #4 | dark | root | border-top-style | solid | solid | ok |
| alert--strong #4 | dark | root | align-items | start | start | ok |
| alert--strong #4 | dark | indicator | present | true | true | ok |
| alert--strong #4 | dark | indicator | width | 20px | 20px | ok |
| alert--strong #4 | dark | indicator | height | 20px | 20px | ok |
| alert--strong #4 | dark | icon | width | 20px | 20px | ok |
| alert--strong #4 | dark | icon | height | 20px | 20px | ok |
| alert--strong #4 | dark | icon | fill | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| alert--strong #4 | dark | icon | data-icon | warning | warning | ok |
| alert--strong #4 | dark | content | width | 382px | 382px | ok |
| alert--strong #4 | dark | content | height | 64px | 64px | ok |
| alert--strong #4 | dark | content | row-gap | 4px | 4px | ok |
| alert--strong #4 | dark | title | present | true | true | ok |
| alert--strong #4 | dark | title | height | 20px | 20px | ok |
| alert--strong #4 | dark | title | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| alert--strong #4 | dark | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--strong #4 | dark | title | font-size | 14px | 14px | ok |
| alert--strong #4 | dark | title | font-weight | 600 | 600 | ok |
| alert--strong #4 | dark | title | line-height | 20px | 20px | ok |
| alert--strong #4 | dark | description | present | true | true | ok |
| alert--strong #4 | dark | description | height | 40px | 40px | ok |
| alert--strong #4 | dark | description | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| alert--strong #4 | dark | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--strong #4 | dark | description | font-size | 14px | 14px | ok |
| alert--strong #4 | dark | description | font-weight | 400 | 400 | ok |
| alert--strong #4 | dark | description | line-height | 20px | 20px | ok |
| alert--strong #5 | dark | root | width | 448px | 448px | ok |
| alert--strong #5 | dark | root | height | 98px | 98px | ok |
| alert--strong #5 | dark | root | padding-top | 16px | 16px | ok |
| alert--strong #5 | dark | root | padding-right | 16px | 16px | ok |
| alert--strong #5 | dark | root | padding-bottom | 16px | 16px | ok |
| alert--strong #5 | dark | root | padding-left | 16px | 16px | ok |
| alert--strong #5 | dark | root | border-top-left-radius | 8px | 8px | ok |
| alert--strong #5 | dark | root | column-gap | 12px | 12px | ok |
| alert--strong #5 | dark | root | background-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| alert--strong #5 | dark | root | border-top-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| alert--strong #5 | dark | root | border-top-width | 1px | 1px | ok |
| alert--strong #5 | dark | root | border-right-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| alert--strong #5 | dark | root | border-right-width | 1px | 1px | ok |
| alert--strong #5 | dark | root | border-bottom-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| alert--strong #5 | dark | root | border-bottom-width | 1px | 1px | ok |
| alert--strong #5 | dark | root | border-left-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| alert--strong #5 | dark | root | border-left-width | 1px | 1px | ok |
| alert--strong #5 | dark | root | border-top-style | solid | solid | ok |
| alert--strong #5 | dark | root | align-items | start | start | ok |
| alert--strong #5 | dark | indicator | present | true | true | ok |
| alert--strong #5 | dark | indicator | width | 20px | 20px | ok |
| alert--strong #5 | dark | indicator | height | 20px | 20px | ok |
| alert--strong #5 | dark | icon | width | 20px | 20px | ok |
| alert--strong #5 | dark | icon | height | 20px | 20px | ok |
| alert--strong #5 | dark | icon | fill | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| alert--strong #5 | dark | icon | data-icon | error | error | ok |
| alert--strong #5 | dark | content | width | 382px | 382px | ok |
| alert--strong #5 | dark | content | height | 64px | 64px | ok |
| alert--strong #5 | dark | content | row-gap | 4px | 4px | ok |
| alert--strong #5 | dark | title | present | true | true | ok |
| alert--strong #5 | dark | title | height | 20px | 20px | ok |
| alert--strong #5 | dark | title | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| alert--strong #5 | dark | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--strong #5 | dark | title | font-size | 14px | 14px | ok |
| alert--strong #5 | dark | title | font-weight | 600 | 600 | ok |
| alert--strong #5 | dark | title | line-height | 20px | 20px | ok |
| alert--strong #5 | dark | description | present | true | true | ok |
| alert--strong #5 | dark | description | height | 40px | 40px | ok |
| alert--strong #5 | dark | description | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| alert--strong #5 | dark | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--strong #5 | dark | description | font-size | 14px | 14px | ok |
| alert--strong #5 | dark | description | font-weight | 400 | 400 | ok |
| alert--strong #5 | dark | description | line-height | 20px | 20px | ok |
| alert--title-only | dark | root | width | 448px | 448px | ok |
| alert--title-only | dark | root | height | 54px | 54px | ok |
| alert--title-only | dark | root | padding-top | 16px | 16px | ok |
| alert--title-only | dark | root | padding-right | 16px | 16px | ok |
| alert--title-only | dark | root | padding-bottom | 16px | 16px | ok |
| alert--title-only | dark | root | padding-left | 16px | 16px | ok |
| alert--title-only | dark | root | border-top-left-radius | 8px | 8px | ok |
| alert--title-only | dark | root | column-gap | 12px | 12px | ok |
| alert--title-only | dark | root | background-color | oklch(27.1% 0.071 152.1) | oklch(0.2708 0.0711 152.12) | ok |
| alert--title-only | dark | root | border-top-color | oklch(44.4% 0.117 152.1) | oklch(0.4439 0.1165 152.09) | ok |
| alert--title-only | dark | root | border-top-width | 1px | 1px | ok |
| alert--title-only | dark | root | border-right-color | oklch(44.4% 0.117 152.1) | oklch(0.4439 0.1165 152.09) | ok |
| alert--title-only | dark | root | border-right-width | 1px | 1px | ok |
| alert--title-only | dark | root | border-bottom-color | oklch(44.4% 0.117 152.1) | oklch(0.4439 0.1165 152.09) | ok |
| alert--title-only | dark | root | border-bottom-width | 1px | 1px | ok |
| alert--title-only | dark | root | border-left-color | oklch(44.4% 0.117 152.1) | oklch(0.4439 0.1165 152.09) | ok |
| alert--title-only | dark | root | border-left-width | 1px | 1px | ok |
| alert--title-only | dark | root | border-top-style | solid | solid | ok |
| alert--title-only | dark | root | align-items | start | start | ok |
| alert--title-only | dark | indicator | present | true | true | ok |
| alert--title-only | dark | indicator | width | 20px | 20px | ok |
| alert--title-only | dark | indicator | height | 20px | 20px | ok |
| alert--title-only | dark | icon | width | 20px | 20px | ok |
| alert--title-only | dark | icon | height | 20px | 20px | ok |
| alert--title-only | dark | icon | fill | oklch(88.1% 0.097 152.3) | oklch(0.8815 0.097 152.31) | ok |
| alert--title-only | dark | icon | data-icon | check | check | ok |
| alert--title-only | dark | content | width | 382px | 382px | ok |
| alert--title-only | dark | content | height | 20px | 20px | ok |
| alert--title-only | dark | content | row-gap | 4px | 4px | ok |
| alert--title-only | dark | title | present | true | true | ok |
| alert--title-only | dark | title | height | 20px | 20px | ok |
| alert--title-only | dark | title | color | oklch(88.1% 0.097 152.3) | oklch(0.8815 0.097 152.31) | ok |
| alert--title-only | dark | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--title-only | dark | title | font-size | 14px | 14px | ok |
| alert--title-only | dark | title | font-weight | 600 | 600 | ok |
| alert--title-only | dark | title | line-height | 20px | 20px | ok |
| alert--title-only | dark | description | present | false | false | ok |
| alert--without-indicator | dark | root | width | 448px | 448px | ok |
| alert--without-indicator | dark | root | height | 78px | 78px | ok |
| alert--without-indicator | dark | root | padding-top | 16px | 16px | ok |
| alert--without-indicator | dark | root | padding-right | 16px | 16px | ok |
| alert--without-indicator | dark | root | padding-bottom | 16px | 16px | ok |
| alert--without-indicator | dark | root | padding-left | 16px | 16px | ok |
| alert--without-indicator | dark | root | border-top-left-radius | 8px | 8px | ok |
| alert--without-indicator | dark | root | column-gap | 12px | 12px | ok |
| alert--without-indicator | dark | root | background-color | oklch(27% 0.055 91.9) | oklch(0.2695 0.0551 91.9) | ok |
| alert--without-indicator | dark | root | border-top-color | oklch(44.6% 0.091 92.5) | oklch(0.4461 0.0913 92.51) | ok |
| alert--without-indicator | dark | root | border-top-width | 1px | 1px | ok |
| alert--without-indicator | dark | root | border-right-color | oklch(44.6% 0.091 92.5) | oklch(0.4461 0.0913 92.51) | ok |
| alert--without-indicator | dark | root | border-right-width | 1px | 1px | ok |
| alert--without-indicator | dark | root | border-bottom-color | oklch(44.6% 0.091 92.5) | oklch(0.4461 0.0913 92.51) | ok |
| alert--without-indicator | dark | root | border-bottom-width | 1px | 1px | ok |
| alert--without-indicator | dark | root | border-left-color | oklch(44.6% 0.091 92.5) | oklch(0.4461 0.0913 92.51) | ok |
| alert--without-indicator | dark | root | border-left-width | 1px | 1px | ok |
| alert--without-indicator | dark | root | border-top-style | solid | solid | ok |
| alert--without-indicator | dark | root | align-items | start | start | ok |
| alert--without-indicator | dark | indicator | present | false | false | ok |
| alert--without-indicator | dark | content | width | 414px | 414px | ok |
| alert--without-indicator | dark | content | height | 44px | 44px | ok |
| alert--without-indicator | dark | content | row-gap | 4px | 4px | ok |
| alert--without-indicator | dark | title | present | true | true | ok |
| alert--without-indicator | dark | title | height | 20px | 20px | ok |
| alert--without-indicator | dark | title | color | oklch(88.3% 0.090 91.5) | oklch(0.8827 0.09 91.53) | ok |
| alert--without-indicator | dark | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--without-indicator | dark | title | font-size | 14px | 14px | ok |
| alert--without-indicator | dark | title | font-weight | 600 | 600 | ok |
| alert--without-indicator | dark | title | line-height | 20px | 20px | ok |
| alert--without-indicator | dark | description | present | true | true | ok |
| alert--without-indicator | dark | description | height | 20px | 20px | ok |
| alert--without-indicator | dark | description | color | oklch(88.3% 0.090 91.5) | oklch(0.8827 0.09 91.53) | ok |
| alert--without-indicator | dark | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| alert--without-indicator | dark | description | font-size | 14px | 14px | ok |
| alert--without-indicator | dark | description | font-weight | 400 | 400 | ok |
| alert--without-indicator | dark | description | line-height | 20px | 20px | ok |
