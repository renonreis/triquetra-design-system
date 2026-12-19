# Parity: Card · spec 0013

Code side: the Card stories (`Outline`, `Elevated`, `Small`, `Large`, `WithForm`, `CustomHeadingLevel`) on the deployed `main` Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)). The newest successful `CI` run on `main` has head `5f848de5`, which is the pinned SHA, so the `card` folder and `packages/react/tokens/` match the pin. Each story was opened at 1280 × 720 with `globals=mode:light` and `mode:dark`, after fonts loaded, and values were read with `getComputedStyle` and `getBoundingClientRect` by a throwaway Playwright script. Paper side: `get_computed_styles` and `get_tree_summary` sizes of each `Card` instance (component `Ca9`), its parts and its footer `Button` instances on the `Library` artboards `Card` (light) and `Card · Dark`. Token references were resolved with the `get_tokens` export (`contentHash.tokens` `894f8e09`).

Normalization follows spec 0002. Lengths are in px within 0.5. Colors are compared in OKLCH: L within 0.003, C within 0.002, and hue within 1° unless chroma is under 0.01. Alpha is compared to 2 decimals. Font family is compared by its first name. Shadows are compared layer by layer, without code's transparent ring layers. Paper writes the elevated shadow back as hex (`#1A1D2114`), and that hex is converted to OKLCH before the comparison.

Excluded: the widths of the footer Buttons and of their labels, which follow from text metrics (`Button` parity covers the Button). Also excluded: Paper only chrome (`DocHeader`, `DocSection`, `DocPropsRow`, captions).

The cells map to the stories as follows:

- `Variants · outline` and `Sizes · md` → `card--outline`
- `Variants · elevated` → `card--elevated`
- `Sizes · sm` → `card--small`
- `Sizes · lg` → `card--large`
- `Composition · Header only` → `card--custom-heading-level`

**`WithForm` is not drawn.** Its body holds an `Input`, and `Input` is not yet a registry component (spec 0013 _Compound parts_: other DS components go into slots only as registry instances). It is a follow up in [runs/card.md](../../0013-paper-catalog-rollout/runs/card.md).

**Result: 666 rows (333 light, 333 dark), all `ok`.**

One difference was found and fixed in the component before this table. At `sm` and `lg`, code renders the title at a 150% line height, not 125%. tailwind-merge drops the base `leading-tight` when `text-md` or `text-xl` follows it. `Ca9` now draws 150% (`--tq-font-line-height-normal`) at `sm` and `lg`, and the code bug is a follow up.

**Negative control** (read only, in the comparison input only, with no Paper write): on `Variants · outline`, the Paper root background was swapped from `bg.surface` to `bg.subtle`. The comparison reported exactly one DIFF per mode:

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| Variants · outline · card--outline | light | root | background-color | oklch(96.0% 0.005 258.3) | oklch(1 0 260) | DIFF |
| Variants · outline · card--outline | dark | root | background-color | oklch(41.1% 0.015 259.8) | oklch(0.3196 0.0121 258.37) | DIFF |

## Rows

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| Variants · outline · card--outline | light | root | width | 384px | 384 | ok |
| Variants · outline · card--outline | light | root | height | 204px | 203.5 | ok |
| Variants · outline · card--outline | light | root | padding-top | 24px | 24px | ok |
| Variants · outline · card--outline | light | root | padding-right | 24px | 24px | ok |
| Variants · outline · card--outline | light | root | padding-bottom | 24px | 24px | ok |
| Variants · outline · card--outline | light | root | padding-left | 24px | 24px | ok |
| Variants · outline · card--outline | light | root | row-gap | 16px | 16px | ok |
| Variants · outline · card--outline | light | root | border-top-left-radius | 8px | 8px | ok |
| Variants · outline · card--outline | light | root | background-color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Variants · outline · card--outline | light | root | border-top-width | 1px | 1px | ok |
| Variants · outline · card--outline | light | root | border-top-style | solid | solid | ok |
| Variants · outline · card--outline | light | root | border-top-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| Variants · outline · card--outline | light | root | box-shadow | none | none | ok |
| Variants · outline · card--outline | light | header | width | 334px | 334 | ok |
| Variants · outline · card--outline | light | header | height | 48px | 47.5 | ok |
| Variants · outline · card--outline | light | header | row-gap | 4px | 4px | ok |
| Variants · outline · card--outline | light | title | width | 334px | 334 | ok |
| Variants · outline · card--outline | light | title | height | 23px | 22.5 | ok |
| Variants · outline · card--outline | light | title | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| Variants · outline · card--outline | light | title | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Variants · outline · card--outline | light | title | font-size | 18px | 18px | ok |
| Variants · outline · card--outline | light | title | font-weight | 600 | 600 | ok |
| Variants · outline · card--outline | light | title | line-height | 22.5px | 22.5px | ok |
| Variants · outline · card--outline | light | description | width | 334px | 334 | ok |
| Variants · outline · card--outline | light | description | height | 21px | 21 | ok |
| Variants · outline · card--outline | light | description | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| Variants · outline · card--outline | light | description | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Variants · outline · card--outline | light | description | font-size | 14px | 14px | ok |
| Variants · outline · card--outline | light | description | font-weight | 400 | 400 | ok |
| Variants · outline · card--outline | light | description | line-height | 21px | 21px | ok |
| Variants · outline · card--outline | light | body | width | 334px | 334 | ok |
| Variants · outline · card--outline | light | body | height | 42px | 42 | ok |
| Variants · outline · card--outline | light | body | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| Variants · outline · card--outline | light | body | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Variants · outline · card--outline | light | body | font-size | 14px | 14px | ok |
| Variants · outline · card--outline | light | body | font-weight | 400 | 400 | ok |
| Variants · outline · card--outline | light | body | line-height | 21px | 21px | ok |
| Variants · outline · card--outline | light | footer | width | 334px | 334 | ok |
| Variants · outline · card--outline | light | footer | height | 32px | 32 | ok |
| Variants · outline · card--outline | light | footer | column-gap | 12px | 12px | ok |
| Variants · outline · card--outline | light | footer | align-items | center | center | ok |
| Variants · outline · card--outline | light | button0 | height | 32px | 32 | ok |
| Variants · outline · card--outline | light | button0 | height | 32px | 32px | ok |
| Variants · outline · card--outline | light | button0 | padding-left | 12px | 12px | ok |
| Variants · outline · card--outline | light | button0 | border-top-left-radius | 6px | 6px | ok |
| Variants · outline · card--outline | light | button0 | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| Variants · outline · card--outline | light | button0.label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Variants · outline · card--outline | light | button0.label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Variants · outline · card--outline | light | button0.label | font-size | 14px | 14px | ok |
| Variants · outline · card--outline | light | button0.label | font-weight | 500 | 500 | ok |
| Variants · outline · card--outline | light | button0.label | line-height | 21px | 21px | ok |
| Variants · outline · card--outline | light | button1 | height | 32px | 32 | ok |
| Variants · outline · card--outline | light | button1 | height | 32px | 32px | ok |
| Variants · outline · card--outline | light | button1 | padding-left | 12px | 12px | ok |
| Variants · outline · card--outline | light | button1 | border-top-left-radius | 6px | 6px | ok |
| Variants · outline · card--outline | light | button1 | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| Variants · outline · card--outline | light | button1.label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| Variants · outline · card--outline | light | button1.label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Variants · outline · card--outline | light | button1.label | font-size | 14px | 14px | ok |
| Variants · outline · card--outline | light | button1.label | font-weight | 500 | 500 | ok |
| Variants · outline · card--outline | light | button1.label | line-height | 21px | 21px | ok |
| Variants · elevated · card--elevated | light | root | width | 384px | 384 | ok |
| Variants · elevated · card--elevated | light | root | height | 202px | 201.5 | ok |
| Variants · elevated · card--elevated | light | root | padding-top | 24px | 24px | ok |
| Variants · elevated · card--elevated | light | root | padding-right | 24px | 24px | ok |
| Variants · elevated · card--elevated | light | root | padding-bottom | 24px | 24px | ok |
| Variants · elevated · card--elevated | light | root | padding-left | 24px | 24px | ok |
| Variants · elevated · card--elevated | light | root | row-gap | 16px | 16px | ok |
| Variants · elevated · card--elevated | light | root | border-top-left-radius | 8px | 8px | ok |
| Variants · elevated · card--elevated | light | root | background-color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Variants · elevated · card--elevated | light | root | border-top-width | 0px | 0px | ok |
| Variants · elevated · card--elevated | light | root | box-shadow | oklch(22.9% 0.009 255.6 / 0.08) 0 4 8 -2; oklch(22.9% 0.009 255.6 / 0.06) 0 2 4 -2 | oklch(23.0% 0.009 260.0 / 0.08) 0 4 8 -2; oklch(23.0% 0.009 260.0 / 0.06) 0 2 4 -2 | ok |
| Variants · elevated · card--elevated | light | header | width | 336px | 336 | ok |
| Variants · elevated · card--elevated | light | header | height | 48px | 47.5 | ok |
| Variants · elevated · card--elevated | light | header | row-gap | 4px | 4px | ok |
| Variants · elevated · card--elevated | light | title | width | 336px | 336 | ok |
| Variants · elevated · card--elevated | light | title | height | 23px | 22.5 | ok |
| Variants · elevated · card--elevated | light | title | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| Variants · elevated · card--elevated | light | title | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Variants · elevated · card--elevated | light | title | font-size | 18px | 18px | ok |
| Variants · elevated · card--elevated | light | title | font-weight | 600 | 600 | ok |
| Variants · elevated · card--elevated | light | title | line-height | 22.5px | 22.5px | ok |
| Variants · elevated · card--elevated | light | description | width | 336px | 336 | ok |
| Variants · elevated · card--elevated | light | description | height | 21px | 21 | ok |
| Variants · elevated · card--elevated | light | description | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| Variants · elevated · card--elevated | light | description | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Variants · elevated · card--elevated | light | description | font-size | 14px | 14px | ok |
| Variants · elevated · card--elevated | light | description | font-weight | 400 | 400 | ok |
| Variants · elevated · card--elevated | light | description | line-height | 21px | 21px | ok |
| Variants · elevated · card--elevated | light | body | width | 336px | 336 | ok |
| Variants · elevated · card--elevated | light | body | height | 42px | 42 | ok |
| Variants · elevated · card--elevated | light | body | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| Variants · elevated · card--elevated | light | body | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Variants · elevated · card--elevated | light | body | font-size | 14px | 14px | ok |
| Variants · elevated · card--elevated | light | body | font-weight | 400 | 400 | ok |
| Variants · elevated · card--elevated | light | body | line-height | 21px | 21px | ok |
| Variants · elevated · card--elevated | light | footer | width | 336px | 336 | ok |
| Variants · elevated · card--elevated | light | footer | height | 32px | 32 | ok |
| Variants · elevated · card--elevated | light | footer | column-gap | 12px | 12px | ok |
| Variants · elevated · card--elevated | light | footer | align-items | center | center | ok |
| Variants · elevated · card--elevated | light | button0 | height | 32px | 32 | ok |
| Variants · elevated · card--elevated | light | button0 | height | 32px | 32px | ok |
| Variants · elevated · card--elevated | light | button0 | padding-left | 12px | 12px | ok |
| Variants · elevated · card--elevated | light | button0 | border-top-left-radius | 6px | 6px | ok |
| Variants · elevated · card--elevated | light | button0 | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| Variants · elevated · card--elevated | light | button0.label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Variants · elevated · card--elevated | light | button0.label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Variants · elevated · card--elevated | light | button0.label | font-size | 14px | 14px | ok |
| Variants · elevated · card--elevated | light | button0.label | font-weight | 500 | 500 | ok |
| Variants · elevated · card--elevated | light | button0.label | line-height | 21px | 21px | ok |
| Variants · elevated · card--elevated | light | button1 | height | 32px | 32 | ok |
| Variants · elevated · card--elevated | light | button1 | height | 32px | 32px | ok |
| Variants · elevated · card--elevated | light | button1 | padding-left | 12px | 12px | ok |
| Variants · elevated · card--elevated | light | button1 | border-top-left-radius | 6px | 6px | ok |
| Variants · elevated · card--elevated | light | button1 | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| Variants · elevated · card--elevated | light | button1.label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| Variants · elevated · card--elevated | light | button1.label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Variants · elevated · card--elevated | light | button1.label | font-size | 14px | 14px | ok |
| Variants · elevated · card--elevated | light | button1.label | font-weight | 500 | 500 | ok |
| Variants · elevated · card--elevated | light | button1.label | line-height | 21px | 21px | ok |
| Sizes · sm · card--small | light | root | width | 384px | 384 | ok |
| Sizes · sm · card--small | light | root | height | 181px | 181 | ok |
| Sizes · sm · card--small | light | root | padding-top | 16px | 16px | ok |
| Sizes · sm · card--small | light | root | padding-right | 16px | 16px | ok |
| Sizes · sm · card--small | light | root | padding-bottom | 16px | 16px | ok |
| Sizes · sm · card--small | light | root | padding-left | 16px | 16px | ok |
| Sizes · sm · card--small | light | root | row-gap | 12px | 12px | ok |
| Sizes · sm · card--small | light | root | border-top-left-radius | 8px | 8px | ok |
| Sizes · sm · card--small | light | root | background-color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Sizes · sm · card--small | light | root | border-top-width | 1px | 1px | ok |
| Sizes · sm · card--small | light | root | border-top-style | solid | solid | ok |
| Sizes · sm · card--small | light | root | border-top-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| Sizes · sm · card--small | light | root | box-shadow | none | none | ok |
| Sizes · sm · card--small | light | header | width | 350px | 350 | ok |
| Sizes · sm · card--small | light | header | height | 49px | 49 | ok |
| Sizes · sm · card--small | light | header | row-gap | 4px | 4px | ok |
| Sizes · sm · card--small | light | title | width | 350px | 350 | ok |
| Sizes · sm · card--small | light | title | height | 24px | 24 | ok |
| Sizes · sm · card--small | light | title | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| Sizes · sm · card--small | light | title | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · sm · card--small | light | title | font-size | 16px | 16px | ok |
| Sizes · sm · card--small | light | title | font-weight | 600 | 600 | ok |
| Sizes · sm · card--small | light | title | line-height | 24px | 24px | ok |
| Sizes · sm · card--small | light | description | width | 350px | 350 | ok |
| Sizes · sm · card--small | light | description | height | 21px | 21 | ok |
| Sizes · sm · card--small | light | description | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| Sizes · sm · card--small | light | description | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · sm · card--small | light | description | font-size | 14px | 14px | ok |
| Sizes · sm · card--small | light | description | font-weight | 400 | 400 | ok |
| Sizes · sm · card--small | light | description | line-height | 21px | 21px | ok |
| Sizes · sm · card--small | light | body | width | 350px | 350 | ok |
| Sizes · sm · card--small | light | body | height | 42px | 42 | ok |
| Sizes · sm · card--small | light | body | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| Sizes · sm · card--small | light | body | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · sm · card--small | light | body | font-size | 14px | 14px | ok |
| Sizes · sm · card--small | light | body | font-weight | 400 | 400 | ok |
| Sizes · sm · card--small | light | body | line-height | 21px | 21px | ok |
| Sizes · sm · card--small | light | footer | width | 350px | 350 | ok |
| Sizes · sm · card--small | light | footer | height | 32px | 32 | ok |
| Sizes · sm · card--small | light | footer | column-gap | 12px | 12px | ok |
| Sizes · sm · card--small | light | footer | align-items | center | center | ok |
| Sizes · sm · card--small | light | button0 | height | 32px | 32 | ok |
| Sizes · sm · card--small | light | button0 | height | 32px | 32px | ok |
| Sizes · sm · card--small | light | button0 | padding-left | 12px | 12px | ok |
| Sizes · sm · card--small | light | button0 | border-top-left-radius | 6px | 6px | ok |
| Sizes · sm · card--small | light | button0 | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| Sizes · sm · card--small | light | button0.label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Sizes · sm · card--small | light | button0.label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · sm · card--small | light | button0.label | font-size | 14px | 14px | ok |
| Sizes · sm · card--small | light | button0.label | font-weight | 500 | 500 | ok |
| Sizes · sm · card--small | light | button0.label | line-height | 21px | 21px | ok |
| Sizes · sm · card--small | light | button1 | height | 32px | 32 | ok |
| Sizes · sm · card--small | light | button1 | height | 32px | 32px | ok |
| Sizes · sm · card--small | light | button1 | padding-left | 12px | 12px | ok |
| Sizes · sm · card--small | light | button1 | border-top-left-radius | 6px | 6px | ok |
| Sizes · sm · card--small | light | button1 | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| Sizes · sm · card--small | light | button1.label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| Sizes · sm · card--small | light | button1.label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · sm · card--small | light | button1.label | font-size | 14px | 14px | ok |
| Sizes · sm · card--small | light | button1.label | font-weight | 500 | 500 | ok |
| Sizes · sm · card--small | light | button1.label | line-height | 21px | 21px | ok |
| Sizes · md · card--outline | light | root | width | 384px | 384 | ok |
| Sizes · md · card--outline | light | root | height | 204px | 203.5 | ok |
| Sizes · md · card--outline | light | root | padding-top | 24px | 24px | ok |
| Sizes · md · card--outline | light | root | padding-right | 24px | 24px | ok |
| Sizes · md · card--outline | light | root | padding-bottom | 24px | 24px | ok |
| Sizes · md · card--outline | light | root | padding-left | 24px | 24px | ok |
| Sizes · md · card--outline | light | root | row-gap | 16px | 16px | ok |
| Sizes · md · card--outline | light | root | border-top-left-radius | 8px | 8px | ok |
| Sizes · md · card--outline | light | root | background-color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Sizes · md · card--outline | light | root | border-top-width | 1px | 1px | ok |
| Sizes · md · card--outline | light | root | border-top-style | solid | solid | ok |
| Sizes · md · card--outline | light | root | border-top-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| Sizes · md · card--outline | light | root | box-shadow | none | none | ok |
| Sizes · md · card--outline | light | header | width | 334px | 334 | ok |
| Sizes · md · card--outline | light | header | height | 48px | 47.5 | ok |
| Sizes · md · card--outline | light | header | row-gap | 4px | 4px | ok |
| Sizes · md · card--outline | light | title | width | 334px | 334 | ok |
| Sizes · md · card--outline | light | title | height | 23px | 22.5 | ok |
| Sizes · md · card--outline | light | title | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| Sizes · md · card--outline | light | title | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · md · card--outline | light | title | font-size | 18px | 18px | ok |
| Sizes · md · card--outline | light | title | font-weight | 600 | 600 | ok |
| Sizes · md · card--outline | light | title | line-height | 22.5px | 22.5px | ok |
| Sizes · md · card--outline | light | description | width | 334px | 334 | ok |
| Sizes · md · card--outline | light | description | height | 21px | 21 | ok |
| Sizes · md · card--outline | light | description | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| Sizes · md · card--outline | light | description | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · md · card--outline | light | description | font-size | 14px | 14px | ok |
| Sizes · md · card--outline | light | description | font-weight | 400 | 400 | ok |
| Sizes · md · card--outline | light | description | line-height | 21px | 21px | ok |
| Sizes · md · card--outline | light | body | width | 334px | 334 | ok |
| Sizes · md · card--outline | light | body | height | 42px | 42 | ok |
| Sizes · md · card--outline | light | body | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| Sizes · md · card--outline | light | body | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · md · card--outline | light | body | font-size | 14px | 14px | ok |
| Sizes · md · card--outline | light | body | font-weight | 400 | 400 | ok |
| Sizes · md · card--outline | light | body | line-height | 21px | 21px | ok |
| Sizes · md · card--outline | light | footer | width | 334px | 334 | ok |
| Sizes · md · card--outline | light | footer | height | 32px | 32 | ok |
| Sizes · md · card--outline | light | footer | column-gap | 12px | 12px | ok |
| Sizes · md · card--outline | light | footer | align-items | center | center | ok |
| Sizes · md · card--outline | light | button0 | height | 32px | 32 | ok |
| Sizes · md · card--outline | light | button0 | height | 32px | 32px | ok |
| Sizes · md · card--outline | light | button0 | padding-left | 12px | 12px | ok |
| Sizes · md · card--outline | light | button0 | border-top-left-radius | 6px | 6px | ok |
| Sizes · md · card--outline | light | button0 | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| Sizes · md · card--outline | light | button0.label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Sizes · md · card--outline | light | button0.label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · md · card--outline | light | button0.label | font-size | 14px | 14px | ok |
| Sizes · md · card--outline | light | button0.label | font-weight | 500 | 500 | ok |
| Sizes · md · card--outline | light | button0.label | line-height | 21px | 21px | ok |
| Sizes · md · card--outline | light | button1 | height | 32px | 32 | ok |
| Sizes · md · card--outline | light | button1 | height | 32px | 32px | ok |
| Sizes · md · card--outline | light | button1 | padding-left | 12px | 12px | ok |
| Sizes · md · card--outline | light | button1 | border-top-left-radius | 6px | 6px | ok |
| Sizes · md · card--outline | light | button1 | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| Sizes · md · card--outline | light | button1.label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| Sizes · md · card--outline | light | button1.label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · md · card--outline | light | button1.label | font-size | 14px | 14px | ok |
| Sizes · md · card--outline | light | button1.label | font-weight | 500 | 500 | ok |
| Sizes · md · card--outline | light | button1.label | line-height | 21px | 21px | ok |
| Sizes · lg · card--large | light | root | width | 384px | 384 | ok |
| Sizes · lg · card--large | light | root | height | 243px | 243 | ok |
| Sizes · lg · card--large | light | root | padding-top | 32px | 32px | ok |
| Sizes · lg · card--large | light | root | padding-right | 32px | 32px | ok |
| Sizes · lg · card--large | light | root | padding-bottom | 32px | 32px | ok |
| Sizes · lg · card--large | light | root | padding-left | 32px | 32px | ok |
| Sizes · lg · card--large | light | root | row-gap | 24px | 24px | ok |
| Sizes · lg · card--large | light | root | border-top-left-radius | 8px | 8px | ok |
| Sizes · lg · card--large | light | root | background-color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Sizes · lg · card--large | light | root | border-top-width | 1px | 1px | ok |
| Sizes · lg · card--large | light | root | border-top-style | solid | solid | ok |
| Sizes · lg · card--large | light | root | border-top-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| Sizes · lg · card--large | light | root | box-shadow | none | none | ok |
| Sizes · lg · card--large | light | header | width | 318px | 318 | ok |
| Sizes · lg · card--large | light | header | height | 55px | 55 | ok |
| Sizes · lg · card--large | light | header | row-gap | 4px | 4px | ok |
| Sizes · lg · card--large | light | title | width | 318px | 318 | ok |
| Sizes · lg · card--large | light | title | height | 30px | 30 | ok |
| Sizes · lg · card--large | light | title | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| Sizes · lg · card--large | light | title | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · lg · card--large | light | title | font-size | 20px | 20px | ok |
| Sizes · lg · card--large | light | title | font-weight | 600 | 600 | ok |
| Sizes · lg · card--large | light | title | line-height | 30px | 30px | ok |
| Sizes · lg · card--large | light | description | width | 318px | 318 | ok |
| Sizes · lg · card--large | light | description | height | 21px | 21 | ok |
| Sizes · lg · card--large | light | description | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| Sizes · lg · card--large | light | description | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · lg · card--large | light | description | font-size | 14px | 14px | ok |
| Sizes · lg · card--large | light | description | font-weight | 400 | 400 | ok |
| Sizes · lg · card--large | light | description | line-height | 21px | 21px | ok |
| Sizes · lg · card--large | light | body | width | 318px | 318 | ok |
| Sizes · lg · card--large | light | body | height | 42px | 42 | ok |
| Sizes · lg · card--large | light | body | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| Sizes · lg · card--large | light | body | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · lg · card--large | light | body | font-size | 14px | 14px | ok |
| Sizes · lg · card--large | light | body | font-weight | 400 | 400 | ok |
| Sizes · lg · card--large | light | body | line-height | 21px | 21px | ok |
| Sizes · lg · card--large | light | footer | width | 318px | 318 | ok |
| Sizes · lg · card--large | light | footer | height | 32px | 32 | ok |
| Sizes · lg · card--large | light | footer | column-gap | 12px | 12px | ok |
| Sizes · lg · card--large | light | footer | align-items | center | center | ok |
| Sizes · lg · card--large | light | button0 | height | 32px | 32 | ok |
| Sizes · lg · card--large | light | button0 | height | 32px | 32px | ok |
| Sizes · lg · card--large | light | button0 | padding-left | 12px | 12px | ok |
| Sizes · lg · card--large | light | button0 | border-top-left-radius | 6px | 6px | ok |
| Sizes · lg · card--large | light | button0 | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| Sizes · lg · card--large | light | button0.label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Sizes · lg · card--large | light | button0.label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · lg · card--large | light | button0.label | font-size | 14px | 14px | ok |
| Sizes · lg · card--large | light | button0.label | font-weight | 500 | 500 | ok |
| Sizes · lg · card--large | light | button0.label | line-height | 21px | 21px | ok |
| Sizes · lg · card--large | light | button1 | height | 32px | 32 | ok |
| Sizes · lg · card--large | light | button1 | height | 32px | 32px | ok |
| Sizes · lg · card--large | light | button1 | padding-left | 12px | 12px | ok |
| Sizes · lg · card--large | light | button1 | border-top-left-radius | 6px | 6px | ok |
| Sizes · lg · card--large | light | button1 | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| Sizes · lg · card--large | light | button1.label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| Sizes · lg · card--large | light | button1.label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · lg · card--large | light | button1.label | font-size | 14px | 14px | ok |
| Sizes · lg · card--large | light | button1.label | font-weight | 500 | 500 | ok |
| Sizes · lg · card--large | light | button1.label | line-height | 21px | 21px | ok |
| Composition · Header only · card--custom-heading-level | light | root | width | 384px | 384 | ok |
| Composition · Header only · card--custom-heading-level | light | root | height | 98px | 97.5 | ok |
| Composition · Header only · card--custom-heading-level | light | root | padding-top | 24px | 24px | ok |
| Composition · Header only · card--custom-heading-level | light | root | padding-right | 24px | 24px | ok |
| Composition · Header only · card--custom-heading-level | light | root | padding-bottom | 24px | 24px | ok |
| Composition · Header only · card--custom-heading-level | light | root | padding-left | 24px | 24px | ok |
| Composition · Header only · card--custom-heading-level | light | root | row-gap | 16px | 16px | ok |
| Composition · Header only · card--custom-heading-level | light | root | border-top-left-radius | 8px | 8px | ok |
| Composition · Header only · card--custom-heading-level | light | root | background-color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Composition · Header only · card--custom-heading-level | light | root | border-top-width | 1px | 1px | ok |
| Composition · Header only · card--custom-heading-level | light | root | border-top-style | solid | solid | ok |
| Composition · Header only · card--custom-heading-level | light | root | border-top-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| Composition · Header only · card--custom-heading-level | light | root | box-shadow | none | none | ok |
| Composition · Header only · card--custom-heading-level | light | header | width | 334px | 334 | ok |
| Composition · Header only · card--custom-heading-level | light | header | height | 48px | 47.5 | ok |
| Composition · Header only · card--custom-heading-level | light | header | row-gap | 4px | 4px | ok |
| Composition · Header only · card--custom-heading-level | light | title | width | 334px | 334 | ok |
| Composition · Header only · card--custom-heading-level | light | title | height | 23px | 22.5 | ok |
| Composition · Header only · card--custom-heading-level | light | title | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| Composition · Header only · card--custom-heading-level | light | title | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Composition · Header only · card--custom-heading-level | light | title | font-size | 18px | 18px | ok |
| Composition · Header only · card--custom-heading-level | light | title | font-weight | 600 | 600 | ok |
| Composition · Header only · card--custom-heading-level | light | title | line-height | 22.5px | 22.5px | ok |
| Composition · Header only · card--custom-heading-level | light | description | width | 334px | 334 | ok |
| Composition · Header only · card--custom-heading-level | light | description | height | 21px | 21 | ok |
| Composition · Header only · card--custom-heading-level | light | description | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| Composition · Header only · card--custom-heading-level | light | description | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Composition · Header only · card--custom-heading-level | light | description | font-size | 14px | 14px | ok |
| Composition · Header only · card--custom-heading-level | light | description | font-weight | 400 | 400 | ok |
| Composition · Header only · card--custom-heading-level | light | description | line-height | 21px | 21px | ok |
| Variants · outline · card--outline | dark | root | width | 384px | 384 | ok |
| Variants · outline · card--outline | dark | root | height | 204px | 203.5 | ok |
| Variants · outline · card--outline | dark | root | padding-top | 24px | 24px | ok |
| Variants · outline · card--outline | dark | root | padding-right | 24px | 24px | ok |
| Variants · outline · card--outline | dark | root | padding-bottom | 24px | 24px | ok |
| Variants · outline · card--outline | dark | root | padding-left | 24px | 24px | ok |
| Variants · outline · card--outline | dark | root | row-gap | 16px | 16px | ok |
| Variants · outline · card--outline | dark | root | border-top-left-radius | 8px | 8px | ok |
| Variants · outline · card--outline | dark | root | background-color | oklch(32.0% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| Variants · outline · card--outline | dark | root | border-top-width | 1px | 1px | ok |
| Variants · outline · card--outline | dark | root | border-top-style | solid | solid | ok |
| Variants · outline · card--outline | dark | root | border-top-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| Variants · outline · card--outline | dark | root | box-shadow | none | none | ok |
| Variants · outline · card--outline | dark | header | width | 334px | 334 | ok |
| Variants · outline · card--outline | dark | header | height | 48px | 47.5 | ok |
| Variants · outline · card--outline | dark | header | row-gap | 4px | 4px | ok |
| Variants · outline · card--outline | dark | title | width | 334px | 334 | ok |
| Variants · outline · card--outline | dark | title | height | 23px | 22.5 | ok |
| Variants · outline · card--outline | dark | title | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Variants · outline · card--outline | dark | title | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Variants · outline · card--outline | dark | title | font-size | 18px | 18px | ok |
| Variants · outline · card--outline | dark | title | font-weight | 600 | 600 | ok |
| Variants · outline · card--outline | dark | title | line-height | 22.5px | 22.5px | ok |
| Variants · outline · card--outline | dark | description | width | 334px | 334 | ok |
| Variants · outline · card--outline | dark | description | height | 21px | 21 | ok |
| Variants · outline · card--outline | dark | description | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| Variants · outline · card--outline | dark | description | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Variants · outline · card--outline | dark | description | font-size | 14px | 14px | ok |
| Variants · outline · card--outline | dark | description | font-weight | 400 | 400 | ok |
| Variants · outline · card--outline | dark | description | line-height | 21px | 21px | ok |
| Variants · outline · card--outline | dark | body | width | 334px | 334 | ok |
| Variants · outline · card--outline | dark | body | height | 42px | 42 | ok |
| Variants · outline · card--outline | dark | body | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Variants · outline · card--outline | dark | body | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Variants · outline · card--outline | dark | body | font-size | 14px | 14px | ok |
| Variants · outline · card--outline | dark | body | font-weight | 400 | 400 | ok |
| Variants · outline · card--outline | dark | body | line-height | 21px | 21px | ok |
| Variants · outline · card--outline | dark | footer | width | 334px | 334 | ok |
| Variants · outline · card--outline | dark | footer | height | 32px | 32 | ok |
| Variants · outline · card--outline | dark | footer | column-gap | 12px | 12px | ok |
| Variants · outline · card--outline | dark | footer | align-items | center | center | ok |
| Variants · outline · card--outline | dark | button0 | height | 32px | 32 | ok |
| Variants · outline · card--outline | dark | button0 | height | 32px | 32px | ok |
| Variants · outline · card--outline | dark | button0 | padding-left | 12px | 12px | ok |
| Variants · outline · card--outline | dark | button0 | border-top-left-radius | 6px | 6px | ok |
| Variants · outline · card--outline | dark | button0 | background-color | oklch(73.0% 0.141 258.0) | oklch(0.73 0.141 258) | ok |
| Variants · outline · card--outline | dark | button0.label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| Variants · outline · card--outline | dark | button0.label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Variants · outline · card--outline | dark | button0.label | font-size | 14px | 14px | ok |
| Variants · outline · card--outline | dark | button0.label | font-weight | 500 | 500 | ok |
| Variants · outline · card--outline | dark | button0.label | line-height | 21px | 21px | ok |
| Variants · outline · card--outline | dark | button1 | height | 32px | 32 | ok |
| Variants · outline · card--outline | dark | button1 | height | 32px | 32px | ok |
| Variants · outline · card--outline | dark | button1 | padding-left | 12px | 12px | ok |
| Variants · outline · card--outline | dark | button1 | border-top-left-radius | 6px | 6px | ok |
| Variants · outline · card--outline | dark | button1 | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| Variants · outline · card--outline | dark | button1.label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Variants · outline · card--outline | dark | button1.label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Variants · outline · card--outline | dark | button1.label | font-size | 14px | 14px | ok |
| Variants · outline · card--outline | dark | button1.label | font-weight | 500 | 500 | ok |
| Variants · outline · card--outline | dark | button1.label | line-height | 21px | 21px | ok |
| Variants · elevated · card--elevated | dark | root | width | 384px | 384 | ok |
| Variants · elevated · card--elevated | dark | root | height | 202px | 201.5 | ok |
| Variants · elevated · card--elevated | dark | root | padding-top | 24px | 24px | ok |
| Variants · elevated · card--elevated | dark | root | padding-right | 24px | 24px | ok |
| Variants · elevated · card--elevated | dark | root | padding-bottom | 24px | 24px | ok |
| Variants · elevated · card--elevated | dark | root | padding-left | 24px | 24px | ok |
| Variants · elevated · card--elevated | dark | root | row-gap | 16px | 16px | ok |
| Variants · elevated · card--elevated | dark | root | border-top-left-radius | 8px | 8px | ok |
| Variants · elevated · card--elevated | dark | root | background-color | oklch(32.0% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| Variants · elevated · card--elevated | dark | root | border-top-width | 0px | 0px | ok |
| Variants · elevated · card--elevated | dark | root | box-shadow | oklch(0.0% 0.000 0.0 / 0.40) 0 4 8 -2; oklch(0.0% 0.000 0.0 / 0.30) 0 2 4 -2 | oklch(0.0% 0.000 0.0 / 0.40) 0 4 8 -2; oklch(0.0% 0.000 0.0 / 0.30) 0 2 4 -2 | ok |
| Variants · elevated · card--elevated | dark | header | width | 336px | 336 | ok |
| Variants · elevated · card--elevated | dark | header | height | 48px | 47.5 | ok |
| Variants · elevated · card--elevated | dark | header | row-gap | 4px | 4px | ok |
| Variants · elevated · card--elevated | dark | title | width | 336px | 336 | ok |
| Variants · elevated · card--elevated | dark | title | height | 23px | 22.5 | ok |
| Variants · elevated · card--elevated | dark | title | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Variants · elevated · card--elevated | dark | title | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Variants · elevated · card--elevated | dark | title | font-size | 18px | 18px | ok |
| Variants · elevated · card--elevated | dark | title | font-weight | 600 | 600 | ok |
| Variants · elevated · card--elevated | dark | title | line-height | 22.5px | 22.5px | ok |
| Variants · elevated · card--elevated | dark | description | width | 336px | 336 | ok |
| Variants · elevated · card--elevated | dark | description | height | 21px | 21 | ok |
| Variants · elevated · card--elevated | dark | description | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| Variants · elevated · card--elevated | dark | description | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Variants · elevated · card--elevated | dark | description | font-size | 14px | 14px | ok |
| Variants · elevated · card--elevated | dark | description | font-weight | 400 | 400 | ok |
| Variants · elevated · card--elevated | dark | description | line-height | 21px | 21px | ok |
| Variants · elevated · card--elevated | dark | body | width | 336px | 336 | ok |
| Variants · elevated · card--elevated | dark | body | height | 42px | 42 | ok |
| Variants · elevated · card--elevated | dark | body | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Variants · elevated · card--elevated | dark | body | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Variants · elevated · card--elevated | dark | body | font-size | 14px | 14px | ok |
| Variants · elevated · card--elevated | dark | body | font-weight | 400 | 400 | ok |
| Variants · elevated · card--elevated | dark | body | line-height | 21px | 21px | ok |
| Variants · elevated · card--elevated | dark | footer | width | 336px | 336 | ok |
| Variants · elevated · card--elevated | dark | footer | height | 32px | 32 | ok |
| Variants · elevated · card--elevated | dark | footer | column-gap | 12px | 12px | ok |
| Variants · elevated · card--elevated | dark | footer | align-items | center | center | ok |
| Variants · elevated · card--elevated | dark | button0 | height | 32px | 32 | ok |
| Variants · elevated · card--elevated | dark | button0 | height | 32px | 32px | ok |
| Variants · elevated · card--elevated | dark | button0 | padding-left | 12px | 12px | ok |
| Variants · elevated · card--elevated | dark | button0 | border-top-left-radius | 6px | 6px | ok |
| Variants · elevated · card--elevated | dark | button0 | background-color | oklch(73.0% 0.141 258.0) | oklch(0.73 0.141 258) | ok |
| Variants · elevated · card--elevated | dark | button0.label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| Variants · elevated · card--elevated | dark | button0.label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Variants · elevated · card--elevated | dark | button0.label | font-size | 14px | 14px | ok |
| Variants · elevated · card--elevated | dark | button0.label | font-weight | 500 | 500 | ok |
| Variants · elevated · card--elevated | dark | button0.label | line-height | 21px | 21px | ok |
| Variants · elevated · card--elevated | dark | button1 | height | 32px | 32 | ok |
| Variants · elevated · card--elevated | dark | button1 | height | 32px | 32px | ok |
| Variants · elevated · card--elevated | dark | button1 | padding-left | 12px | 12px | ok |
| Variants · elevated · card--elevated | dark | button1 | border-top-left-radius | 6px | 6px | ok |
| Variants · elevated · card--elevated | dark | button1 | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| Variants · elevated · card--elevated | dark | button1.label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Variants · elevated · card--elevated | dark | button1.label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Variants · elevated · card--elevated | dark | button1.label | font-size | 14px | 14px | ok |
| Variants · elevated · card--elevated | dark | button1.label | font-weight | 500 | 500 | ok |
| Variants · elevated · card--elevated | dark | button1.label | line-height | 21px | 21px | ok |
| Sizes · sm · card--small | dark | root | width | 384px | 384 | ok |
| Sizes · sm · card--small | dark | root | height | 181px | 181 | ok |
| Sizes · sm · card--small | dark | root | padding-top | 16px | 16px | ok |
| Sizes · sm · card--small | dark | root | padding-right | 16px | 16px | ok |
| Sizes · sm · card--small | dark | root | padding-bottom | 16px | 16px | ok |
| Sizes · sm · card--small | dark | root | padding-left | 16px | 16px | ok |
| Sizes · sm · card--small | dark | root | row-gap | 12px | 12px | ok |
| Sizes · sm · card--small | dark | root | border-top-left-radius | 8px | 8px | ok |
| Sizes · sm · card--small | dark | root | background-color | oklch(32.0% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| Sizes · sm · card--small | dark | root | border-top-width | 1px | 1px | ok |
| Sizes · sm · card--small | dark | root | border-top-style | solid | solid | ok |
| Sizes · sm · card--small | dark | root | border-top-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| Sizes · sm · card--small | dark | root | box-shadow | none | none | ok |
| Sizes · sm · card--small | dark | header | width | 350px | 350 | ok |
| Sizes · sm · card--small | dark | header | height | 49px | 49 | ok |
| Sizes · sm · card--small | dark | header | row-gap | 4px | 4px | ok |
| Sizes · sm · card--small | dark | title | width | 350px | 350 | ok |
| Sizes · sm · card--small | dark | title | height | 24px | 24 | ok |
| Sizes · sm · card--small | dark | title | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Sizes · sm · card--small | dark | title | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · sm · card--small | dark | title | font-size | 16px | 16px | ok |
| Sizes · sm · card--small | dark | title | font-weight | 600 | 600 | ok |
| Sizes · sm · card--small | dark | title | line-height | 24px | 24px | ok |
| Sizes · sm · card--small | dark | description | width | 350px | 350 | ok |
| Sizes · sm · card--small | dark | description | height | 21px | 21 | ok |
| Sizes · sm · card--small | dark | description | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| Sizes · sm · card--small | dark | description | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · sm · card--small | dark | description | font-size | 14px | 14px | ok |
| Sizes · sm · card--small | dark | description | font-weight | 400 | 400 | ok |
| Sizes · sm · card--small | dark | description | line-height | 21px | 21px | ok |
| Sizes · sm · card--small | dark | body | width | 350px | 350 | ok |
| Sizes · sm · card--small | dark | body | height | 42px | 42 | ok |
| Sizes · sm · card--small | dark | body | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Sizes · sm · card--small | dark | body | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · sm · card--small | dark | body | font-size | 14px | 14px | ok |
| Sizes · sm · card--small | dark | body | font-weight | 400 | 400 | ok |
| Sizes · sm · card--small | dark | body | line-height | 21px | 21px | ok |
| Sizes · sm · card--small | dark | footer | width | 350px | 350 | ok |
| Sizes · sm · card--small | dark | footer | height | 32px | 32 | ok |
| Sizes · sm · card--small | dark | footer | column-gap | 12px | 12px | ok |
| Sizes · sm · card--small | dark | footer | align-items | center | center | ok |
| Sizes · sm · card--small | dark | button0 | height | 32px | 32 | ok |
| Sizes · sm · card--small | dark | button0 | height | 32px | 32px | ok |
| Sizes · sm · card--small | dark | button0 | padding-left | 12px | 12px | ok |
| Sizes · sm · card--small | dark | button0 | border-top-left-radius | 6px | 6px | ok |
| Sizes · sm · card--small | dark | button0 | background-color | oklch(73.0% 0.141 258.0) | oklch(0.73 0.141 258) | ok |
| Sizes · sm · card--small | dark | button0.label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| Sizes · sm · card--small | dark | button0.label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · sm · card--small | dark | button0.label | font-size | 14px | 14px | ok |
| Sizes · sm · card--small | dark | button0.label | font-weight | 500 | 500 | ok |
| Sizes · sm · card--small | dark | button0.label | line-height | 21px | 21px | ok |
| Sizes · sm · card--small | dark | button1 | height | 32px | 32 | ok |
| Sizes · sm · card--small | dark | button1 | height | 32px | 32px | ok |
| Sizes · sm · card--small | dark | button1 | padding-left | 12px | 12px | ok |
| Sizes · sm · card--small | dark | button1 | border-top-left-radius | 6px | 6px | ok |
| Sizes · sm · card--small | dark | button1 | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| Sizes · sm · card--small | dark | button1.label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Sizes · sm · card--small | dark | button1.label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · sm · card--small | dark | button1.label | font-size | 14px | 14px | ok |
| Sizes · sm · card--small | dark | button1.label | font-weight | 500 | 500 | ok |
| Sizes · sm · card--small | dark | button1.label | line-height | 21px | 21px | ok |
| Sizes · md · card--outline | dark | root | width | 384px | 384 | ok |
| Sizes · md · card--outline | dark | root | height | 204px | 203.5 | ok |
| Sizes · md · card--outline | dark | root | padding-top | 24px | 24px | ok |
| Sizes · md · card--outline | dark | root | padding-right | 24px | 24px | ok |
| Sizes · md · card--outline | dark | root | padding-bottom | 24px | 24px | ok |
| Sizes · md · card--outline | dark | root | padding-left | 24px | 24px | ok |
| Sizes · md · card--outline | dark | root | row-gap | 16px | 16px | ok |
| Sizes · md · card--outline | dark | root | border-top-left-radius | 8px | 8px | ok |
| Sizes · md · card--outline | dark | root | background-color | oklch(32.0% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| Sizes · md · card--outline | dark | root | border-top-width | 1px | 1px | ok |
| Sizes · md · card--outline | dark | root | border-top-style | solid | solid | ok |
| Sizes · md · card--outline | dark | root | border-top-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| Sizes · md · card--outline | dark | root | box-shadow | none | none | ok |
| Sizes · md · card--outline | dark | header | width | 334px | 334 | ok |
| Sizes · md · card--outline | dark | header | height | 48px | 47.5 | ok |
| Sizes · md · card--outline | dark | header | row-gap | 4px | 4px | ok |
| Sizes · md · card--outline | dark | title | width | 334px | 334 | ok |
| Sizes · md · card--outline | dark | title | height | 23px | 22.5 | ok |
| Sizes · md · card--outline | dark | title | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Sizes · md · card--outline | dark | title | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · md · card--outline | dark | title | font-size | 18px | 18px | ok |
| Sizes · md · card--outline | dark | title | font-weight | 600 | 600 | ok |
| Sizes · md · card--outline | dark | title | line-height | 22.5px | 22.5px | ok |
| Sizes · md · card--outline | dark | description | width | 334px | 334 | ok |
| Sizes · md · card--outline | dark | description | height | 21px | 21 | ok |
| Sizes · md · card--outline | dark | description | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| Sizes · md · card--outline | dark | description | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · md · card--outline | dark | description | font-size | 14px | 14px | ok |
| Sizes · md · card--outline | dark | description | font-weight | 400 | 400 | ok |
| Sizes · md · card--outline | dark | description | line-height | 21px | 21px | ok |
| Sizes · md · card--outline | dark | body | width | 334px | 334 | ok |
| Sizes · md · card--outline | dark | body | height | 42px | 42 | ok |
| Sizes · md · card--outline | dark | body | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Sizes · md · card--outline | dark | body | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · md · card--outline | dark | body | font-size | 14px | 14px | ok |
| Sizes · md · card--outline | dark | body | font-weight | 400 | 400 | ok |
| Sizes · md · card--outline | dark | body | line-height | 21px | 21px | ok |
| Sizes · md · card--outline | dark | footer | width | 334px | 334 | ok |
| Sizes · md · card--outline | dark | footer | height | 32px | 32 | ok |
| Sizes · md · card--outline | dark | footer | column-gap | 12px | 12px | ok |
| Sizes · md · card--outline | dark | footer | align-items | center | center | ok |
| Sizes · md · card--outline | dark | button0 | height | 32px | 32 | ok |
| Sizes · md · card--outline | dark | button0 | height | 32px | 32px | ok |
| Sizes · md · card--outline | dark | button0 | padding-left | 12px | 12px | ok |
| Sizes · md · card--outline | dark | button0 | border-top-left-radius | 6px | 6px | ok |
| Sizes · md · card--outline | dark | button0 | background-color | oklch(73.0% 0.141 258.0) | oklch(0.73 0.141 258) | ok |
| Sizes · md · card--outline | dark | button0.label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| Sizes · md · card--outline | dark | button0.label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · md · card--outline | dark | button0.label | font-size | 14px | 14px | ok |
| Sizes · md · card--outline | dark | button0.label | font-weight | 500 | 500 | ok |
| Sizes · md · card--outline | dark | button0.label | line-height | 21px | 21px | ok |
| Sizes · md · card--outline | dark | button1 | height | 32px | 32 | ok |
| Sizes · md · card--outline | dark | button1 | height | 32px | 32px | ok |
| Sizes · md · card--outline | dark | button1 | padding-left | 12px | 12px | ok |
| Sizes · md · card--outline | dark | button1 | border-top-left-radius | 6px | 6px | ok |
| Sizes · md · card--outline | dark | button1 | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| Sizes · md · card--outline | dark | button1.label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Sizes · md · card--outline | dark | button1.label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · md · card--outline | dark | button1.label | font-size | 14px | 14px | ok |
| Sizes · md · card--outline | dark | button1.label | font-weight | 500 | 500 | ok |
| Sizes · md · card--outline | dark | button1.label | line-height | 21px | 21px | ok |
| Sizes · lg · card--large | dark | root | width | 384px | 384 | ok |
| Sizes · lg · card--large | dark | root | height | 243px | 243 | ok |
| Sizes · lg · card--large | dark | root | padding-top | 32px | 32px | ok |
| Sizes · lg · card--large | dark | root | padding-right | 32px | 32px | ok |
| Sizes · lg · card--large | dark | root | padding-bottom | 32px | 32px | ok |
| Sizes · lg · card--large | dark | root | padding-left | 32px | 32px | ok |
| Sizes · lg · card--large | dark | root | row-gap | 24px | 24px | ok |
| Sizes · lg · card--large | dark | root | border-top-left-radius | 8px | 8px | ok |
| Sizes · lg · card--large | dark | root | background-color | oklch(32.0% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| Sizes · lg · card--large | dark | root | border-top-width | 1px | 1px | ok |
| Sizes · lg · card--large | dark | root | border-top-style | solid | solid | ok |
| Sizes · lg · card--large | dark | root | border-top-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| Sizes · lg · card--large | dark | root | box-shadow | none | none | ok |
| Sizes · lg · card--large | dark | header | width | 318px | 318 | ok |
| Sizes · lg · card--large | dark | header | height | 55px | 55 | ok |
| Sizes · lg · card--large | dark | header | row-gap | 4px | 4px | ok |
| Sizes · lg · card--large | dark | title | width | 318px | 318 | ok |
| Sizes · lg · card--large | dark | title | height | 30px | 30 | ok |
| Sizes · lg · card--large | dark | title | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Sizes · lg · card--large | dark | title | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · lg · card--large | dark | title | font-size | 20px | 20px | ok |
| Sizes · lg · card--large | dark | title | font-weight | 600 | 600 | ok |
| Sizes · lg · card--large | dark | title | line-height | 30px | 30px | ok |
| Sizes · lg · card--large | dark | description | width | 318px | 318 | ok |
| Sizes · lg · card--large | dark | description | height | 21px | 21 | ok |
| Sizes · lg · card--large | dark | description | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| Sizes · lg · card--large | dark | description | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · lg · card--large | dark | description | font-size | 14px | 14px | ok |
| Sizes · lg · card--large | dark | description | font-weight | 400 | 400 | ok |
| Sizes · lg · card--large | dark | description | line-height | 21px | 21px | ok |
| Sizes · lg · card--large | dark | body | width | 318px | 318 | ok |
| Sizes · lg · card--large | dark | body | height | 42px | 42 | ok |
| Sizes · lg · card--large | dark | body | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Sizes · lg · card--large | dark | body | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · lg · card--large | dark | body | font-size | 14px | 14px | ok |
| Sizes · lg · card--large | dark | body | font-weight | 400 | 400 | ok |
| Sizes · lg · card--large | dark | body | line-height | 21px | 21px | ok |
| Sizes · lg · card--large | dark | footer | width | 318px | 318 | ok |
| Sizes · lg · card--large | dark | footer | height | 32px | 32 | ok |
| Sizes · lg · card--large | dark | footer | column-gap | 12px | 12px | ok |
| Sizes · lg · card--large | dark | footer | align-items | center | center | ok |
| Sizes · lg · card--large | dark | button0 | height | 32px | 32 | ok |
| Sizes · lg · card--large | dark | button0 | height | 32px | 32px | ok |
| Sizes · lg · card--large | dark | button0 | padding-left | 12px | 12px | ok |
| Sizes · lg · card--large | dark | button0 | border-top-left-radius | 6px | 6px | ok |
| Sizes · lg · card--large | dark | button0 | background-color | oklch(73.0% 0.141 258.0) | oklch(0.73 0.141 258) | ok |
| Sizes · lg · card--large | dark | button0.label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| Sizes · lg · card--large | dark | button0.label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · lg · card--large | dark | button0.label | font-size | 14px | 14px | ok |
| Sizes · lg · card--large | dark | button0.label | font-weight | 500 | 500 | ok |
| Sizes · lg · card--large | dark | button0.label | line-height | 21px | 21px | ok |
| Sizes · lg · card--large | dark | button1 | height | 32px | 32 | ok |
| Sizes · lg · card--large | dark | button1 | height | 32px | 32px | ok |
| Sizes · lg · card--large | dark | button1 | padding-left | 12px | 12px | ok |
| Sizes · lg · card--large | dark | button1 | border-top-left-radius | 6px | 6px | ok |
| Sizes · lg · card--large | dark | button1 | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| Sizes · lg · card--large | dark | button1.label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Sizes · lg · card--large | dark | button1.label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Sizes · lg · card--large | dark | button1.label | font-size | 14px | 14px | ok |
| Sizes · lg · card--large | dark | button1.label | font-weight | 500 | 500 | ok |
| Sizes · lg · card--large | dark | button1.label | line-height | 21px | 21px | ok |
| Composition · Header only · card--custom-heading-level | dark | root | width | 384px | 384 | ok |
| Composition · Header only · card--custom-heading-level | dark | root | height | 98px | 97.5 | ok |
| Composition · Header only · card--custom-heading-level | dark | root | padding-top | 24px | 24px | ok |
| Composition · Header only · card--custom-heading-level | dark | root | padding-right | 24px | 24px | ok |
| Composition · Header only · card--custom-heading-level | dark | root | padding-bottom | 24px | 24px | ok |
| Composition · Header only · card--custom-heading-level | dark | root | padding-left | 24px | 24px | ok |
| Composition · Header only · card--custom-heading-level | dark | root | row-gap | 16px | 16px | ok |
| Composition · Header only · card--custom-heading-level | dark | root | border-top-left-radius | 8px | 8px | ok |
| Composition · Header only · card--custom-heading-level | dark | root | background-color | oklch(32.0% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| Composition · Header only · card--custom-heading-level | dark | root | border-top-width | 1px | 1px | ok |
| Composition · Header only · card--custom-heading-level | dark | root | border-top-style | solid | solid | ok |
| Composition · Header only · card--custom-heading-level | dark | root | border-top-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| Composition · Header only · card--custom-heading-level | dark | root | box-shadow | none | none | ok |
| Composition · Header only · card--custom-heading-level | dark | header | width | 334px | 334 | ok |
| Composition · Header only · card--custom-heading-level | dark | header | height | 48px | 47.5 | ok |
| Composition · Header only · card--custom-heading-level | dark | header | row-gap | 4px | 4px | ok |
| Composition · Header only · card--custom-heading-level | dark | title | width | 334px | 334 | ok |
| Composition · Header only · card--custom-heading-level | dark | title | height | 23px | 22.5 | ok |
| Composition · Header only · card--custom-heading-level | dark | title | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| Composition · Header only · card--custom-heading-level | dark | title | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Composition · Header only · card--custom-heading-level | dark | title | font-size | 18px | 18px | ok |
| Composition · Header only · card--custom-heading-level | dark | title | font-weight | 600 | 600 | ok |
| Composition · Header only · card--custom-heading-level | dark | title | line-height | 22.5px | 22.5px | ok |
| Composition · Header only · card--custom-heading-level | dark | description | width | 334px | 334 | ok |
| Composition · Header only · card--custom-heading-level | dark | description | height | 21px | 21 | ok |
| Composition · Header only · card--custom-heading-level | dark | description | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| Composition · Header only · card--custom-heading-level | dark | description | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Composition · Header only · card--custom-heading-level | dark | description | font-size | 14px | 14px | ok |
| Composition · Header only · card--custom-heading-level | dark | description | font-weight | 400 | 400 | ok |
| Composition · Header only · card--custom-heading-level | dark | description | line-height | 21px | 21px | ok |
