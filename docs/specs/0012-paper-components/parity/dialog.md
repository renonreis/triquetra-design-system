# Parity: Dialog · spec 0013

Code side: the Dialog stories (`Closed`, `Open`, `Small`, `Large`) on the deployed `main` Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)), opened at 1280 × 720 with `globals=mode:light` and `mode:dark`, after fonts loaded and after each story's `play` function, values read with `getComputedStyle` and `getBoundingClientRect` by a throwaway Playwright script. The newest successful `CI` run on `main` has head `5f848de5`, the pin, so the published build is the pin. Paper side: `get_computed_styles` of each `Dialog` instance (component `CaF`) and the layers it renders, sizes from `get_tree_summary`, positions from `get_children`, on the `Library` artboards `Dialog` (light) and `Dialog · Dark`. Token references are resolved with the `get_tokens` export (`contentHash.tokens` `894f8e09`).

Normalization follows spec 0002: lengths are in px within 0.5. Colors are compared in OKLCH (L within 0.003, C within 0.002, hue within 1° unless chroma is under 0.01, alpha within 0.01). Font family is compared by its first name. Shadows are compared layer by layer, without code's four transparent ring layers from Tailwind. Two kinds of values are excluded:

- **Button widths:** they follow from padding and text, as in the pilot.
- **Paper only chrome:** `DocHeader`, `DocSection`, `DocPropsRow` and the captions.

Two geometry choices shape the rows:

- **Backdrop size:** the backdrop is the viewport in code (1280 × 720) and the instance's own box in Paper (the cell, 480 px high). Each open cell therefore checks four things: that the backdrop covers its box, the positioner padding, that the content is centered (the offset of its center from the box center), and the trigger's place under the backdrop.
- **Footer `justify-content`:** Chrome reports `flow-end` for Tailwind's `justify-end`. Both sides are normalized to `end`, the same result.

The checkpoint is the state after `play`:

- **`Closed`:** the story opens the dialog, presses Escape, and focus returns to the trigger, so its trigger is drawn `focus-visible`.
- **`Open`, `Small` and `Large`:** Ark moves focus to the first button when the dialog opens, so Cancel is drawn `focus-visible`.

Both are slot fills (`trigger`, `footer`) with Button instances, not overrides. The first measurement had drawn the Closed trigger at rest and reported 2 DIFFs (`outline-style`, light and dark). The cell was fixed by filling `trigger` and measured again.

`WithForm` has no cell yet: its body is a `Field` with an `Input`, and neither is in the registry. See `runs/dialog.md`.

**Result: 620 rows (310 light, 310 dark), all `ok`.**

**Negative control** (read only, in the comparison input only, no Paper write): on `Open`, the Paper backdrop color was swapped for `color.bg.surface` (its `-dark` twin in dark). The comparison reported exactly one DIFF per mode:

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| dialog--open · Delete project? | light | backdrop | background-color | oklch(100.0% 0.000 0.0) | oklch(23.0% 0.009 260.0 / 0.50) | DIFF |
| dialog--open · Delete project? | dark | backdrop | background-color | oklch(32.0% 0.012 258.4) | oklch(0.0% 0.000 0.0 / 0.70) | DIFF |

## Rows

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| dialog--closed · Delete project | light | trigger | height | 40px | 40px | ok |
| dialog--closed · Delete project | light | trigger | padding-left | 16px | 16px | ok |
| dialog--closed · Delete project | light | trigger | padding-right | 16px | 16px | ok |
| dialog--closed · Delete project | light | trigger | border-top-left-radius | 6px | 6px | ok |
| dialog--closed · Delete project | light | trigger | background-color | oklch(53.3% 0.193 258.1) | oklch(53.3% 0.193 258.1) | ok |
| dialog--closed · Delete project | light | trigger | outline-style | solid | solid | ok |
| dialog--closed · Delete project | light | trigger | outline-width | 2px | 2px | ok |
| dialog--closed · Delete project | light | trigger | outline-color | oklch(62.9% 0.201 258.1) | oklch(62.9% 0.201 258.1) | ok |
| dialog--closed · Delete project | light | trigger | outline-offset | 2px | 2px | ok |
| dialog--closed · Delete project | light | trigger label | color | oklch(100.0% 0.000 0.0) | oklch(100.0% 0.000 260.0) | ok |
| dialog--closed · Delete project | light | trigger label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--closed · Delete project | light | trigger label | font-size | 14px | 14px | ok |
| dialog--closed · Delete project | light | trigger label | font-weight | 500 | 500 | ok |
| dialog--closed · Delete project | light | trigger label | line-height | 21px | 21px | ok |
| dialog--closed · Delete project | light | backdrop | rendered | no | no | ok |
| dialog--closed · Delete project | light | content | rendered | no | no | ok |
| dialog--open · Delete project? | light | trigger | height | 40px | 40px | ok |
| dialog--open · Delete project? | light | trigger | padding-left | 16px | 16px | ok |
| dialog--open · Delete project? | light | trigger | padding-right | 16px | 16px | ok |
| dialog--open · Delete project? | light | trigger | border-top-left-radius | 6px | 6px | ok |
| dialog--open · Delete project? | light | trigger | background-color | oklch(53.3% 0.193 258.1) | oklch(53.3% 0.193 258.1) | ok |
| dialog--open · Delete project? | light | trigger | outline-style | none | none | ok |
| dialog--open · Delete project? | light | backdrop | background-color | oklch(23.0% 0.009 260.0 / 0.50) | oklch(23.0% 0.009 260.0 / 0.50) | ok |
| dialog--open · Delete project? | light | backdrop | covers the box | yes | yes | ok |
| dialog--open · Delete project? | light | positioner | padding-top | 16px | 16px | ok |
| dialog--open · Delete project? | light | positioner | padding-right | 16px | 16px | ok |
| dialog--open · Delete project? | light | positioner | padding-bottom | 16px | 16px | ok |
| dialog--open · Delete project? | light | positioner | padding-left | 16px | 16px | ok |
| dialog--open · Delete project? | light | positioner | justify-content | center | center | ok |
| dialog--open · Delete project? | light | positioner | align-items | center | center | ok |
| dialog--open · Delete project? | light | trigger | offset x (under the backdrop) | 16px | 16 | ok |
| dialog--open · Delete project? | light | trigger | offset y (under the backdrop) | 16px | 16 | ok |
| dialog--open · Delete project? | light | content | center offset x | 0px | 0.0 | ok |
| dialog--open · Delete project? | light | content | center offset y | 0px | 0.0 | ok |
| dialog--open · Delete project? | light | content | width | 448px | 448px | ok |
| dialog--open · Delete project? | light | content | height | 173px | 172.5px | ok |
| dialog--open · Delete project? | light | content | max-width | 448px | 448px | ok |
| dialog--open · Delete project? | light | content | padding-top | 24px | 24px | ok |
| dialog--open · Delete project? | light | content | padding-right | 24px | 24px | ok |
| dialog--open · Delete project? | light | content | padding-bottom | 24px | 24px | ok |
| dialog--open · Delete project? | light | content | padding-left | 24px | 24px | ok |
| dialog--open · Delete project? | light | content | gap | 16px | 16px | ok |
| dialog--open · Delete project? | light | content | border-top-left-radius | 12px | 12px | ok |
| dialog--open · Delete project? | light | content | background-color | oklch(100.0% 0.000 0.0) | oklch(100.0% 0.000 260.0) | ok |
| dialog--open · Delete project? | light | content | border-top-width | 0px | 0px | ok |
| dialog--open · Delete project? | light | content | box-shadow layers | 2 | 2 | ok |
| dialog--open · Delete project? | light | content | box-shadow 1 color | oklch(22.9% 0.009 255.6 / 0.12) | oklch(23.0% 0.009 260.0 / 0.12) | ok |
| dialog--open · Delete project? | light | content | box-shadow 1 x | 0px | 0.0 | ok |
| dialog--open · Delete project? | light | content | box-shadow 1 y | 12px | 12.0 | ok |
| dialog--open · Delete project? | light | content | box-shadow 1 blur | 24px | 24.0 | ok |
| dialog--open · Delete project? | light | content | box-shadow 1 spread | -4px | -4.0 | ok |
| dialog--open · Delete project? | light | content | box-shadow 2 color | oklch(22.9% 0.009 255.6 / 0.06) | oklch(23.0% 0.009 260.0 / 0.06) | ok |
| dialog--open · Delete project? | light | content | box-shadow 2 x | 0px | 0.0 | ok |
| dialog--open · Delete project? | light | content | box-shadow 2 y | 4px | 4.0 | ok |
| dialog--open · Delete project? | light | content | box-shadow 2 blur | 8px | 8.0 | ok |
| dialog--open · Delete project? | light | content | box-shadow 2 spread | -4px | -4.0 | ok |
| dialog--open · Delete project? | light | header | gap | 4px | 4px | ok |
| dialog--open · Delete project? | light | header | padding-right | 32px | 32px | ok |
| dialog--open · Delete project? | light | header | offset x | 24px | 24 | ok |
| dialog--open · Delete project? | light | header | offset y | 24px | 24.0 | ok |
| dialog--open · Delete project? | light | header | height | 69px | 68.5px | ok |
| dialog--open · Delete project? | light | title | color | oklch(22.9% 0.009 255.6) | oklch(22.9% 0.009 255.6) | ok |
| dialog--open · Delete project? | light | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--open · Delete project? | light | title | font-size | 18px | 18px | ok |
| dialog--open · Delete project? | light | title | font-weight | 600 | 600 | ok |
| dialog--open · Delete project? | light | title | line-height | 22.5px | 22.5px | ok |
| dialog--open · Delete project? | light | title | height | 23px | 22.5px | ok |
| dialog--open · Delete project? | light | description | color | oklch(50.4% 0.015 255.6) | oklch(50.4% 0.015 255.6) | ok |
| dialog--open · Delete project? | light | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--open · Delete project? | light | description | font-size | 14px | 14px | ok |
| dialog--open · Delete project? | light | description | font-weight | 400 | 400 | ok |
| dialog--open · Delete project? | light | description | line-height | 21px | 21px | ok |
| dialog--open · Delete project? | light | description | height (lines) | 42px | 42px | ok |
| dialog--open · Delete project? | light | footer | gap | 12px | 12px | ok |
| dialog--open · Delete project? | light | footer | flex-wrap | wrap | wrap | ok |
| dialog--open · Delete project? | light | footer | justify-content | end | end | ok |
| dialog--open · Delete project? | light | footer | align-items | center | center | ok |
| dialog--open · Delete project? | light | footer | offset y | 109px | 108.5 | ok |
| dialog--open · Delete project? | light | footer | height | 40px | 40px | ok |
| dialog--open · Delete project? | light | footer Cancel (ghost, focus-visible) | height | 40px | 40px | ok |
| dialog--open · Delete project? | light | footer Cancel (ghost, focus-visible) | padding-left | 16px | 16px | ok |
| dialog--open · Delete project? | light | footer Cancel (ghost, focus-visible) | padding-right | 16px | 16px | ok |
| dialog--open · Delete project? | light | footer Cancel (ghost, focus-visible) | border-top-left-radius | 6px | 6px | ok |
| dialog--open · Delete project? | light | footer Cancel (ghost, focus-visible) | background-color | oklch(0.0% 0.000 0.0 / 0.00) | oklch(0.0% 0.000 0.0 / 0.00) | ok |
| dialog--open · Delete project? | light | footer Cancel (ghost, focus-visible) | outline-style | solid | solid | ok |
| dialog--open · Delete project? | light | footer Cancel (ghost, focus-visible) | outline-width | 2px | 2px | ok |
| dialog--open · Delete project? | light | footer Cancel (ghost, focus-visible) | outline-color | oklch(62.9% 0.201 258.1) | oklch(62.9% 0.201 258.1) | ok |
| dialog--open · Delete project? | light | footer Cancel (ghost, focus-visible) | outline-offset | 2px | 2px | ok |
| dialog--open · Delete project? | light | footer Cancel (ghost, focus-visible) label | color | oklch(22.9% 0.009 255.6) | oklch(22.9% 0.009 255.6) | ok |
| dialog--open · Delete project? | light | footer Cancel (ghost, focus-visible) label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--open · Delete project? | light | footer Cancel (ghost, focus-visible) label | font-size | 14px | 14px | ok |
| dialog--open · Delete project? | light | footer Cancel (ghost, focus-visible) label | font-weight | 500 | 500 | ok |
| dialog--open · Delete project? | light | footer Cancel (ghost, focus-visible) label | line-height | 21px | 21px | ok |
| dialog--open · Delete project? | light | footer Delete (negative) | height | 40px | 40px | ok |
| dialog--open · Delete project? | light | footer Delete (negative) | padding-left | 16px | 16px | ok |
| dialog--open · Delete project? | light | footer Delete (negative) | padding-right | 16px | 16px | ok |
| dialog--open · Delete project? | light | footer Delete (negative) | border-top-left-radius | 6px | 6px | ok |
| dialog--open · Delete project? | light | footer Delete (negative) | background-color | oklch(53.2% 0.200 25.1) | oklch(53.2% 0.200 25.1) | ok |
| dialog--open · Delete project? | light | footer Delete (negative) | outline-style | none | none | ok |
| dialog--open · Delete project? | light | footer Delete (negative) label | color | oklch(100.0% 0.000 0.0) | oklch(100.0% 0.000 260.0) | ok |
| dialog--open · Delete project? | light | footer Delete (negative) label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--open · Delete project? | light | footer Delete (negative) label | font-size | 14px | 14px | ok |
| dialog--open · Delete project? | light | footer Delete (negative) label | font-weight | 500 | 500 | ok |
| dialog--open · Delete project? | light | footer Delete (negative) label | line-height | 21px | 21px | ok |
| dialog--open · Delete project? | light | close | width | 32px | 32px | ok |
| dialog--open · Delete project? | light | close | height | 32px | 32px | ok |
| dialog--open · Delete project? | light | close | top | 16px | 16px | ok |
| dialog--open · Delete project? | light | close | right | 16px | 16px | ok |
| dialog--open · Delete project? | light | close | border-top-left-radius | 6px | 6px | ok |
| dialog--open · Delete project? | light | close | background-color | oklch(0.0% 0.000 0.0 / 0.00) | oklch(0.0% 0.000 0.0 / 0.00) | ok |
| dialog--open · Delete project? | light | close icon | width | 16px | 16px | ok |
| dialog--open · Delete project? | light | close icon | height | 16px | 16px | ok |
| dialog--open · Delete project? | light | close icon | fill | oklch(50.4% 0.015 255.6) | oklch(50.4% 0.015 255.6) | ok |
| dialog--open · Delete project? | light | close icon | path | close-line | close-line | ok |
| dialog--small · Delete project? | light | trigger | height | 40px | 40px | ok |
| dialog--small · Delete project? | light | trigger | padding-left | 16px | 16px | ok |
| dialog--small · Delete project? | light | trigger | padding-right | 16px | 16px | ok |
| dialog--small · Delete project? | light | trigger | border-top-left-radius | 6px | 6px | ok |
| dialog--small · Delete project? | light | trigger | background-color | oklch(53.3% 0.193 258.1) | oklch(53.3% 0.193 258.1) | ok |
| dialog--small · Delete project? | light | trigger | outline-style | none | none | ok |
| dialog--small · Delete project? | light | backdrop | background-color | oklch(23.0% 0.009 260.0 / 0.50) | oklch(23.0% 0.009 260.0 / 0.50) | ok |
| dialog--small · Delete project? | light | backdrop | covers the box | yes | yes | ok |
| dialog--small · Delete project? | light | positioner | padding-top | 16px | 16px | ok |
| dialog--small · Delete project? | light | positioner | padding-right | 16px | 16px | ok |
| dialog--small · Delete project? | light | positioner | padding-bottom | 16px | 16px | ok |
| dialog--small · Delete project? | light | positioner | padding-left | 16px | 16px | ok |
| dialog--small · Delete project? | light | positioner | justify-content | center | center | ok |
| dialog--small · Delete project? | light | positioner | align-items | center | center | ok |
| dialog--small · Delete project? | light | trigger | offset x (under the backdrop) | 16px | 16 | ok |
| dialog--small · Delete project? | light | trigger | offset y (under the backdrop) | 16px | 16 | ok |
| dialog--small · Delete project? | light | content | center offset x | 0px | 0.0 | ok |
| dialog--small · Delete project? | light | content | center offset y | 0px | 0.0 | ok |
| dialog--small · Delete project? | light | content | width | 320px | 320px | ok |
| dialog--small · Delete project? | light | content | height | 194px | 193.5px | ok |
| dialog--small · Delete project? | light | content | max-width | 320px | 320px | ok |
| dialog--small · Delete project? | light | content | padding-top | 24px | 24px | ok |
| dialog--small · Delete project? | light | content | padding-right | 24px | 24px | ok |
| dialog--small · Delete project? | light | content | padding-bottom | 24px | 24px | ok |
| dialog--small · Delete project? | light | content | padding-left | 24px | 24px | ok |
| dialog--small · Delete project? | light | content | gap | 16px | 16px | ok |
| dialog--small · Delete project? | light | content | border-top-left-radius | 12px | 12px | ok |
| dialog--small · Delete project? | light | content | background-color | oklch(100.0% 0.000 0.0) | oklch(100.0% 0.000 260.0) | ok |
| dialog--small · Delete project? | light | content | border-top-width | 0px | 0px | ok |
| dialog--small · Delete project? | light | content | box-shadow layers | 2 | 2 | ok |
| dialog--small · Delete project? | light | content | box-shadow 1 color | oklch(22.9% 0.009 255.6 / 0.12) | oklch(23.0% 0.009 260.0 / 0.12) | ok |
| dialog--small · Delete project? | light | content | box-shadow 1 x | 0px | 0.0 | ok |
| dialog--small · Delete project? | light | content | box-shadow 1 y | 12px | 12.0 | ok |
| dialog--small · Delete project? | light | content | box-shadow 1 blur | 24px | 24.0 | ok |
| dialog--small · Delete project? | light | content | box-shadow 1 spread | -4px | -4.0 | ok |
| dialog--small · Delete project? | light | content | box-shadow 2 color | oklch(22.9% 0.009 255.6 / 0.06) | oklch(23.0% 0.009 260.0 / 0.06) | ok |
| dialog--small · Delete project? | light | content | box-shadow 2 x | 0px | 0.0 | ok |
| dialog--small · Delete project? | light | content | box-shadow 2 y | 4px | 4.0 | ok |
| dialog--small · Delete project? | light | content | box-shadow 2 blur | 8px | 8.0 | ok |
| dialog--small · Delete project? | light | content | box-shadow 2 spread | -4px | -4.0 | ok |
| dialog--small · Delete project? | light | header | gap | 4px | 4px | ok |
| dialog--small · Delete project? | light | header | padding-right | 32px | 32px | ok |
| dialog--small · Delete project? | light | header | offset x | 24px | 24 | ok |
| dialog--small · Delete project? | light | header | offset y | 24px | 24.0 | ok |
| dialog--small · Delete project? | light | header | height | 90px | 89.5px | ok |
| dialog--small · Delete project? | light | title | color | oklch(22.9% 0.009 255.6) | oklch(22.9% 0.009 255.6) | ok |
| dialog--small · Delete project? | light | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--small · Delete project? | light | title | font-size | 18px | 18px | ok |
| dialog--small · Delete project? | light | title | font-weight | 600 | 600 | ok |
| dialog--small · Delete project? | light | title | line-height | 22.5px | 22.5px | ok |
| dialog--small · Delete project? | light | title | height | 23px | 22.5px | ok |
| dialog--small · Delete project? | light | description | color | oklch(50.4% 0.015 255.6) | oklch(50.4% 0.015 255.6) | ok |
| dialog--small · Delete project? | light | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--small · Delete project? | light | description | font-size | 14px | 14px | ok |
| dialog--small · Delete project? | light | description | font-weight | 400 | 400 | ok |
| dialog--small · Delete project? | light | description | line-height | 21px | 21px | ok |
| dialog--small · Delete project? | light | description | height (lines) | 63px | 63px | ok |
| dialog--small · Delete project? | light | footer | gap | 12px | 12px | ok |
| dialog--small · Delete project? | light | footer | flex-wrap | wrap | wrap | ok |
| dialog--small · Delete project? | light | footer | justify-content | end | end | ok |
| dialog--small · Delete project? | light | footer | align-items | center | center | ok |
| dialog--small · Delete project? | light | footer | offset y | 130px | 129.5 | ok |
| dialog--small · Delete project? | light | footer | height | 40px | 40px | ok |
| dialog--small · Delete project? | light | footer Cancel (ghost, focus-visible) | height | 40px | 40px | ok |
| dialog--small · Delete project? | light | footer Cancel (ghost, focus-visible) | padding-left | 16px | 16px | ok |
| dialog--small · Delete project? | light | footer Cancel (ghost, focus-visible) | padding-right | 16px | 16px | ok |
| dialog--small · Delete project? | light | footer Cancel (ghost, focus-visible) | border-top-left-radius | 6px | 6px | ok |
| dialog--small · Delete project? | light | footer Cancel (ghost, focus-visible) | background-color | oklch(0.0% 0.000 0.0 / 0.00) | oklch(0.0% 0.000 0.0 / 0.00) | ok |
| dialog--small · Delete project? | light | footer Cancel (ghost, focus-visible) | outline-style | solid | solid | ok |
| dialog--small · Delete project? | light | footer Cancel (ghost, focus-visible) | outline-width | 2px | 2px | ok |
| dialog--small · Delete project? | light | footer Cancel (ghost, focus-visible) | outline-color | oklch(62.9% 0.201 258.1) | oklch(62.9% 0.201 258.1) | ok |
| dialog--small · Delete project? | light | footer Cancel (ghost, focus-visible) | outline-offset | 2px | 2px | ok |
| dialog--small · Delete project? | light | footer Cancel (ghost, focus-visible) label | color | oklch(22.9% 0.009 255.6) | oklch(22.9% 0.009 255.6) | ok |
| dialog--small · Delete project? | light | footer Cancel (ghost, focus-visible) label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--small · Delete project? | light | footer Cancel (ghost, focus-visible) label | font-size | 14px | 14px | ok |
| dialog--small · Delete project? | light | footer Cancel (ghost, focus-visible) label | font-weight | 500 | 500 | ok |
| dialog--small · Delete project? | light | footer Cancel (ghost, focus-visible) label | line-height | 21px | 21px | ok |
| dialog--small · Delete project? | light | footer Delete (negative) | height | 40px | 40px | ok |
| dialog--small · Delete project? | light | footer Delete (negative) | padding-left | 16px | 16px | ok |
| dialog--small · Delete project? | light | footer Delete (negative) | padding-right | 16px | 16px | ok |
| dialog--small · Delete project? | light | footer Delete (negative) | border-top-left-radius | 6px | 6px | ok |
| dialog--small · Delete project? | light | footer Delete (negative) | background-color | oklch(53.2% 0.200 25.1) | oklch(53.2% 0.200 25.1) | ok |
| dialog--small · Delete project? | light | footer Delete (negative) | outline-style | none | none | ok |
| dialog--small · Delete project? | light | footer Delete (negative) label | color | oklch(100.0% 0.000 0.0) | oklch(100.0% 0.000 260.0) | ok |
| dialog--small · Delete project? | light | footer Delete (negative) label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--small · Delete project? | light | footer Delete (negative) label | font-size | 14px | 14px | ok |
| dialog--small · Delete project? | light | footer Delete (negative) label | font-weight | 500 | 500 | ok |
| dialog--small · Delete project? | light | footer Delete (negative) label | line-height | 21px | 21px | ok |
| dialog--small · Delete project? | light | close | width | 32px | 32px | ok |
| dialog--small · Delete project? | light | close | height | 32px | 32px | ok |
| dialog--small · Delete project? | light | close | top | 16px | 16px | ok |
| dialog--small · Delete project? | light | close | right | 16px | 16px | ok |
| dialog--small · Delete project? | light | close | border-top-left-radius | 6px | 6px | ok |
| dialog--small · Delete project? | light | close | background-color | oklch(0.0% 0.000 0.0 / 0.00) | oklch(0.0% 0.000 0.0 / 0.00) | ok |
| dialog--small · Delete project? | light | close icon | width | 16px | 16px | ok |
| dialog--small · Delete project? | light | close icon | height | 16px | 16px | ok |
| dialog--small · Delete project? | light | close icon | fill | oklch(50.4% 0.015 255.6) | oklch(50.4% 0.015 255.6) | ok |
| dialog--small · Delete project? | light | close icon | path | close-line | close-line | ok |
| dialog--large · Delete project? | light | trigger | height | 40px | 40px | ok |
| dialog--large · Delete project? | light | trigger | padding-left | 16px | 16px | ok |
| dialog--large · Delete project? | light | trigger | padding-right | 16px | 16px | ok |
| dialog--large · Delete project? | light | trigger | border-top-left-radius | 6px | 6px | ok |
| dialog--large · Delete project? | light | trigger | background-color | oklch(53.3% 0.193 258.1) | oklch(53.3% 0.193 258.1) | ok |
| dialog--large · Delete project? | light | trigger | outline-style | none | none | ok |
| dialog--large · Delete project? | light | backdrop | background-color | oklch(23.0% 0.009 260.0 / 0.50) | oklch(23.0% 0.009 260.0 / 0.50) | ok |
| dialog--large · Delete project? | light | backdrop | covers the box | yes | yes | ok |
| dialog--large · Delete project? | light | positioner | padding-top | 16px | 16px | ok |
| dialog--large · Delete project? | light | positioner | padding-right | 16px | 16px | ok |
| dialog--large · Delete project? | light | positioner | padding-bottom | 16px | 16px | ok |
| dialog--large · Delete project? | light | positioner | padding-left | 16px | 16px | ok |
| dialog--large · Delete project? | light | positioner | justify-content | center | center | ok |
| dialog--large · Delete project? | light | positioner | align-items | center | center | ok |
| dialog--large · Delete project? | light | trigger | offset x (under the backdrop) | 16px | 16 | ok |
| dialog--large · Delete project? | light | trigger | offset y (under the backdrop) | 16px | 16 | ok |
| dialog--large · Delete project? | light | content | center offset x | 0px | 0.0 | ok |
| dialog--large · Delete project? | light | content | center offset y | 0px | 0.0 | ok |
| dialog--large · Delete project? | light | content | width | 640px | 640px | ok |
| dialog--large · Delete project? | light | content | height | 152px | 151.5px | ok |
| dialog--large · Delete project? | light | content | max-width | 640px | 640px | ok |
| dialog--large · Delete project? | light | content | padding-top | 24px | 24px | ok |
| dialog--large · Delete project? | light | content | padding-right | 24px | 24px | ok |
| dialog--large · Delete project? | light | content | padding-bottom | 24px | 24px | ok |
| dialog--large · Delete project? | light | content | padding-left | 24px | 24px | ok |
| dialog--large · Delete project? | light | content | gap | 16px | 16px | ok |
| dialog--large · Delete project? | light | content | border-top-left-radius | 12px | 12px | ok |
| dialog--large · Delete project? | light | content | background-color | oklch(100.0% 0.000 0.0) | oklch(100.0% 0.000 260.0) | ok |
| dialog--large · Delete project? | light | content | border-top-width | 0px | 0px | ok |
| dialog--large · Delete project? | light | content | box-shadow layers | 2 | 2 | ok |
| dialog--large · Delete project? | light | content | box-shadow 1 color | oklch(22.9% 0.009 255.6 / 0.12) | oklch(23.0% 0.009 260.0 / 0.12) | ok |
| dialog--large · Delete project? | light | content | box-shadow 1 x | 0px | 0.0 | ok |
| dialog--large · Delete project? | light | content | box-shadow 1 y | 12px | 12.0 | ok |
| dialog--large · Delete project? | light | content | box-shadow 1 blur | 24px | 24.0 | ok |
| dialog--large · Delete project? | light | content | box-shadow 1 spread | -4px | -4.0 | ok |
| dialog--large · Delete project? | light | content | box-shadow 2 color | oklch(22.9% 0.009 255.6 / 0.06) | oklch(23.0% 0.009 260.0 / 0.06) | ok |
| dialog--large · Delete project? | light | content | box-shadow 2 x | 0px | 0.0 | ok |
| dialog--large · Delete project? | light | content | box-shadow 2 y | 4px | 4.0 | ok |
| dialog--large · Delete project? | light | content | box-shadow 2 blur | 8px | 8.0 | ok |
| dialog--large · Delete project? | light | content | box-shadow 2 spread | -4px | -4.0 | ok |
| dialog--large · Delete project? | light | header | gap | 4px | 4px | ok |
| dialog--large · Delete project? | light | header | padding-right | 32px | 32px | ok |
| dialog--large · Delete project? | light | header | offset x | 24px | 24 | ok |
| dialog--large · Delete project? | light | header | offset y | 24px | 24.0 | ok |
| dialog--large · Delete project? | light | header | height | 48px | 47.5px | ok |
| dialog--large · Delete project? | light | title | color | oklch(22.9% 0.009 255.6) | oklch(22.9% 0.009 255.6) | ok |
| dialog--large · Delete project? | light | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--large · Delete project? | light | title | font-size | 18px | 18px | ok |
| dialog--large · Delete project? | light | title | font-weight | 600 | 600 | ok |
| dialog--large · Delete project? | light | title | line-height | 22.5px | 22.5px | ok |
| dialog--large · Delete project? | light | title | height | 23px | 22.5px | ok |
| dialog--large · Delete project? | light | description | color | oklch(50.4% 0.015 255.6) | oklch(50.4% 0.015 255.6) | ok |
| dialog--large · Delete project? | light | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--large · Delete project? | light | description | font-size | 14px | 14px | ok |
| dialog--large · Delete project? | light | description | font-weight | 400 | 400 | ok |
| dialog--large · Delete project? | light | description | line-height | 21px | 21px | ok |
| dialog--large · Delete project? | light | description | height (lines) | 21px | 21px | ok |
| dialog--large · Delete project? | light | footer | gap | 12px | 12px | ok |
| dialog--large · Delete project? | light | footer | flex-wrap | wrap | wrap | ok |
| dialog--large · Delete project? | light | footer | justify-content | end | end | ok |
| dialog--large · Delete project? | light | footer | align-items | center | center | ok |
| dialog--large · Delete project? | light | footer | offset y | 88px | 87.5 | ok |
| dialog--large · Delete project? | light | footer | height | 40px | 40px | ok |
| dialog--large · Delete project? | light | footer Cancel (ghost, focus-visible) | height | 40px | 40px | ok |
| dialog--large · Delete project? | light | footer Cancel (ghost, focus-visible) | padding-left | 16px | 16px | ok |
| dialog--large · Delete project? | light | footer Cancel (ghost, focus-visible) | padding-right | 16px | 16px | ok |
| dialog--large · Delete project? | light | footer Cancel (ghost, focus-visible) | border-top-left-radius | 6px | 6px | ok |
| dialog--large · Delete project? | light | footer Cancel (ghost, focus-visible) | background-color | oklch(0.0% 0.000 0.0 / 0.00) | oklch(0.0% 0.000 0.0 / 0.00) | ok |
| dialog--large · Delete project? | light | footer Cancel (ghost, focus-visible) | outline-style | solid | solid | ok |
| dialog--large · Delete project? | light | footer Cancel (ghost, focus-visible) | outline-width | 2px | 2px | ok |
| dialog--large · Delete project? | light | footer Cancel (ghost, focus-visible) | outline-color | oklch(62.9% 0.201 258.1) | oklch(62.9% 0.201 258.1) | ok |
| dialog--large · Delete project? | light | footer Cancel (ghost, focus-visible) | outline-offset | 2px | 2px | ok |
| dialog--large · Delete project? | light | footer Cancel (ghost, focus-visible) label | color | oklch(22.9% 0.009 255.6) | oklch(22.9% 0.009 255.6) | ok |
| dialog--large · Delete project? | light | footer Cancel (ghost, focus-visible) label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--large · Delete project? | light | footer Cancel (ghost, focus-visible) label | font-size | 14px | 14px | ok |
| dialog--large · Delete project? | light | footer Cancel (ghost, focus-visible) label | font-weight | 500 | 500 | ok |
| dialog--large · Delete project? | light | footer Cancel (ghost, focus-visible) label | line-height | 21px | 21px | ok |
| dialog--large · Delete project? | light | footer Delete (negative) | height | 40px | 40px | ok |
| dialog--large · Delete project? | light | footer Delete (negative) | padding-left | 16px | 16px | ok |
| dialog--large · Delete project? | light | footer Delete (negative) | padding-right | 16px | 16px | ok |
| dialog--large · Delete project? | light | footer Delete (negative) | border-top-left-radius | 6px | 6px | ok |
| dialog--large · Delete project? | light | footer Delete (negative) | background-color | oklch(53.2% 0.200 25.1) | oklch(53.2% 0.200 25.1) | ok |
| dialog--large · Delete project? | light | footer Delete (negative) | outline-style | none | none | ok |
| dialog--large · Delete project? | light | footer Delete (negative) label | color | oklch(100.0% 0.000 0.0) | oklch(100.0% 0.000 260.0) | ok |
| dialog--large · Delete project? | light | footer Delete (negative) label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--large · Delete project? | light | footer Delete (negative) label | font-size | 14px | 14px | ok |
| dialog--large · Delete project? | light | footer Delete (negative) label | font-weight | 500 | 500 | ok |
| dialog--large · Delete project? | light | footer Delete (negative) label | line-height | 21px | 21px | ok |
| dialog--large · Delete project? | light | close | width | 32px | 32px | ok |
| dialog--large · Delete project? | light | close | height | 32px | 32px | ok |
| dialog--large · Delete project? | light | close | top | 16px | 16px | ok |
| dialog--large · Delete project? | light | close | right | 16px | 16px | ok |
| dialog--large · Delete project? | light | close | border-top-left-radius | 6px | 6px | ok |
| dialog--large · Delete project? | light | close | background-color | oklch(0.0% 0.000 0.0 / 0.00) | oklch(0.0% 0.000 0.0 / 0.00) | ok |
| dialog--large · Delete project? | light | close icon | width | 16px | 16px | ok |
| dialog--large · Delete project? | light | close icon | height | 16px | 16px | ok |
| dialog--large · Delete project? | light | close icon | fill | oklch(50.4% 0.015 255.6) | oklch(50.4% 0.015 255.6) | ok |
| dialog--large · Delete project? | light | close icon | path | close-line | close-line | ok |
| dialog--closed · Delete project | dark | trigger | height | 40px | 40px | ok |
| dialog--closed · Delete project | dark | trigger | padding-left | 16px | 16px | ok |
| dialog--closed · Delete project | dark | trigger | padding-right | 16px | 16px | ok |
| dialog--closed · Delete project | dark | trigger | border-top-left-radius | 6px | 6px | ok |
| dialog--closed · Delete project | dark | trigger | background-color | oklch(73.0% 0.141 258.0) | oklch(73.0% 0.141 258.0) | ok |
| dialog--closed · Delete project | dark | trigger | outline-style | solid | solid | ok |
| dialog--closed · Delete project | dark | trigger | outline-width | 2px | 2px | ok |
| dialog--closed · Delete project | dark | trigger | outline-color | oklch(73.0% 0.141 258.0) | oklch(73.0% 0.141 258.0) | ok |
| dialog--closed · Delete project | dark | trigger | outline-offset | 2px | 2px | ok |
| dialog--closed · Delete project | dark | trigger label | color | oklch(22.9% 0.009 255.6) | oklch(22.9% 0.009 255.6) | ok |
| dialog--closed · Delete project | dark | trigger label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--closed · Delete project | dark | trigger label | font-size | 14px | 14px | ok |
| dialog--closed · Delete project | dark | trigger label | font-weight | 500 | 500 | ok |
| dialog--closed · Delete project | dark | trigger label | line-height | 21px | 21px | ok |
| dialog--closed · Delete project | dark | backdrop | rendered | no | no | ok |
| dialog--closed · Delete project | dark | content | rendered | no | no | ok |
| dialog--open · Delete project? | dark | trigger | height | 40px | 40px | ok |
| dialog--open · Delete project? | dark | trigger | padding-left | 16px | 16px | ok |
| dialog--open · Delete project? | dark | trigger | padding-right | 16px | 16px | ok |
| dialog--open · Delete project? | dark | trigger | border-top-left-radius | 6px | 6px | ok |
| dialog--open · Delete project? | dark | trigger | background-color | oklch(73.0% 0.141 258.0) | oklch(73.0% 0.141 258.0) | ok |
| dialog--open · Delete project? | dark | trigger | outline-style | none | none | ok |
| dialog--open · Delete project? | dark | backdrop | background-color | oklch(0.0% 0.000 0.0 / 0.70) | oklch(0.0% 0.000 0.0 / 0.70) | ok |
| dialog--open · Delete project? | dark | backdrop | covers the box | yes | yes | ok |
| dialog--open · Delete project? | dark | positioner | padding-top | 16px | 16px | ok |
| dialog--open · Delete project? | dark | positioner | padding-right | 16px | 16px | ok |
| dialog--open · Delete project? | dark | positioner | padding-bottom | 16px | 16px | ok |
| dialog--open · Delete project? | dark | positioner | padding-left | 16px | 16px | ok |
| dialog--open · Delete project? | dark | positioner | justify-content | center | center | ok |
| dialog--open · Delete project? | dark | positioner | align-items | center | center | ok |
| dialog--open · Delete project? | dark | trigger | offset x (under the backdrop) | 16px | 16 | ok |
| dialog--open · Delete project? | dark | trigger | offset y (under the backdrop) | 16px | 16 | ok |
| dialog--open · Delete project? | dark | content | center offset x | 0px | 0.0 | ok |
| dialog--open · Delete project? | dark | content | center offset y | 0px | 0.0 | ok |
| dialog--open · Delete project? | dark | content | width | 448px | 448px | ok |
| dialog--open · Delete project? | dark | content | height | 173px | 172.5px | ok |
| dialog--open · Delete project? | dark | content | max-width | 448px | 448px | ok |
| dialog--open · Delete project? | dark | content | padding-top | 24px | 24px | ok |
| dialog--open · Delete project? | dark | content | padding-right | 24px | 24px | ok |
| dialog--open · Delete project? | dark | content | padding-bottom | 24px | 24px | ok |
| dialog--open · Delete project? | dark | content | padding-left | 24px | 24px | ok |
| dialog--open · Delete project? | dark | content | gap | 16px | 16px | ok |
| dialog--open · Delete project? | dark | content | border-top-left-radius | 12px | 12px | ok |
| dialog--open · Delete project? | dark | content | background-color | oklch(32.0% 0.012 258.4) | oklch(32.0% 0.012 258.4) | ok |
| dialog--open · Delete project? | dark | content | border-top-width | 0px | 0px | ok |
| dialog--open · Delete project? | dark | content | box-shadow layers | 2 | 2 | ok |
| dialog--open · Delete project? | dark | content | box-shadow 1 color | oklch(0.0% 0.000 0.0 / 0.50) | oklch(0.0% 0.000 0.0 / 0.50) | ok |
| dialog--open · Delete project? | dark | content | box-shadow 1 x | 0px | 0.0 | ok |
| dialog--open · Delete project? | dark | content | box-shadow 1 y | 12px | 12.0 | ok |
| dialog--open · Delete project? | dark | content | box-shadow 1 blur | 24px | 24.0 | ok |
| dialog--open · Delete project? | dark | content | box-shadow 1 spread | -4px | -4.0 | ok |
| dialog--open · Delete project? | dark | content | box-shadow 2 color | oklch(0.0% 0.000 0.0 / 0.30) | oklch(0.0% 0.000 0.0 / 0.30) | ok |
| dialog--open · Delete project? | dark | content | box-shadow 2 x | 0px | 0.0 | ok |
| dialog--open · Delete project? | dark | content | box-shadow 2 y | 4px | 4.0 | ok |
| dialog--open · Delete project? | dark | content | box-shadow 2 blur | 8px | 8.0 | ok |
| dialog--open · Delete project? | dark | content | box-shadow 2 spread | -4px | -4.0 | ok |
| dialog--open · Delete project? | dark | header | gap | 4px | 4px | ok |
| dialog--open · Delete project? | dark | header | padding-right | 32px | 32px | ok |
| dialog--open · Delete project? | dark | header | offset x | 24px | 24 | ok |
| dialog--open · Delete project? | dark | header | offset y | 24px | 24.0 | ok |
| dialog--open · Delete project? | dark | header | height | 69px | 68.5px | ok |
| dialog--open · Delete project? | dark | title | color | oklch(100.0% 0.000 0.0) | oklch(100.0% 0.000 260.0) | ok |
| dialog--open · Delete project? | dark | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--open · Delete project? | dark | title | font-size | 18px | 18px | ok |
| dialog--open · Delete project? | dark | title | font-weight | 600 | 600 | ok |
| dialog--open · Delete project? | dark | title | line-height | 22.5px | 22.5px | ok |
| dialog--open · Delete project? | dark | title | height | 23px | 22.5px | ok |
| dialog--open · Delete project? | dark | description | color | oklch(86.9% 0.011 261.8) | oklch(86.9% 0.011 261.8) | ok |
| dialog--open · Delete project? | dark | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--open · Delete project? | dark | description | font-size | 14px | 14px | ok |
| dialog--open · Delete project? | dark | description | font-weight | 400 | 400 | ok |
| dialog--open · Delete project? | dark | description | line-height | 21px | 21px | ok |
| dialog--open · Delete project? | dark | description | height (lines) | 42px | 42px | ok |
| dialog--open · Delete project? | dark | footer | gap | 12px | 12px | ok |
| dialog--open · Delete project? | dark | footer | flex-wrap | wrap | wrap | ok |
| dialog--open · Delete project? | dark | footer | justify-content | end | end | ok |
| dialog--open · Delete project? | dark | footer | align-items | center | center | ok |
| dialog--open · Delete project? | dark | footer | offset y | 109px | 108.5 | ok |
| dialog--open · Delete project? | dark | footer | height | 40px | 40px | ok |
| dialog--open · Delete project? | dark | footer Cancel (ghost, focus-visible) | height | 40px | 40px | ok |
| dialog--open · Delete project? | dark | footer Cancel (ghost, focus-visible) | padding-left | 16px | 16px | ok |
| dialog--open · Delete project? | dark | footer Cancel (ghost, focus-visible) | padding-right | 16px | 16px | ok |
| dialog--open · Delete project? | dark | footer Cancel (ghost, focus-visible) | border-top-left-radius | 6px | 6px | ok |
| dialog--open · Delete project? | dark | footer Cancel (ghost, focus-visible) | background-color | oklch(0.0% 0.000 0.0 / 0.00) | oklch(0.0% 0.000 0.0 / 0.00) | ok |
| dialog--open · Delete project? | dark | footer Cancel (ghost, focus-visible) | outline-style | solid | solid | ok |
| dialog--open · Delete project? | dark | footer Cancel (ghost, focus-visible) | outline-width | 2px | 2px | ok |
| dialog--open · Delete project? | dark | footer Cancel (ghost, focus-visible) | outline-color | oklch(73.0% 0.141 258.0) | oklch(73.0% 0.141 258.0) | ok |
| dialog--open · Delete project? | dark | footer Cancel (ghost, focus-visible) | outline-offset | 2px | 2px | ok |
| dialog--open · Delete project? | dark | footer Cancel (ghost, focus-visible) label | color | oklch(100.0% 0.000 0.0) | oklch(100.0% 0.000 260.0) | ok |
| dialog--open · Delete project? | dark | footer Cancel (ghost, focus-visible) label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--open · Delete project? | dark | footer Cancel (ghost, focus-visible) label | font-size | 14px | 14px | ok |
| dialog--open · Delete project? | dark | footer Cancel (ghost, focus-visible) label | font-weight | 500 | 500 | ok |
| dialog--open · Delete project? | dark | footer Cancel (ghost, focus-visible) label | line-height | 21px | 21px | ok |
| dialog--open · Delete project? | dark | footer Delete (negative) | height | 40px | 40px | ok |
| dialog--open · Delete project? | dark | footer Delete (negative) | padding-left | 16px | 16px | ok |
| dialog--open · Delete project? | dark | footer Delete (negative) | padding-right | 16px | 16px | ok |
| dialog--open · Delete project? | dark | footer Delete (negative) | border-top-left-radius | 6px | 6px | ok |
| dialog--open · Delete project? | dark | footer Delete (negative) | background-color | oklch(70.8% 0.184 25.2) | oklch(70.8% 0.184 25.2) | ok |
| dialog--open · Delete project? | dark | footer Delete (negative) | outline-style | none | none | ok |
| dialog--open · Delete project? | dark | footer Delete (negative) label | color | oklch(22.9% 0.009 255.6) | oklch(22.9% 0.009 255.6) | ok |
| dialog--open · Delete project? | dark | footer Delete (negative) label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--open · Delete project? | dark | footer Delete (negative) label | font-size | 14px | 14px | ok |
| dialog--open · Delete project? | dark | footer Delete (negative) label | font-weight | 500 | 500 | ok |
| dialog--open · Delete project? | dark | footer Delete (negative) label | line-height | 21px | 21px | ok |
| dialog--open · Delete project? | dark | close | width | 32px | 32px | ok |
| dialog--open · Delete project? | dark | close | height | 32px | 32px | ok |
| dialog--open · Delete project? | dark | close | top | 16px | 16px | ok |
| dialog--open · Delete project? | dark | close | right | 16px | 16px | ok |
| dialog--open · Delete project? | dark | close | border-top-left-radius | 6px | 6px | ok |
| dialog--open · Delete project? | dark | close | background-color | oklch(0.0% 0.000 0.0 / 0.00) | oklch(0.0% 0.000 0.0 / 0.00) | ok |
| dialog--open · Delete project? | dark | close icon | width | 16px | 16px | ok |
| dialog--open · Delete project? | dark | close icon | height | 16px | 16px | ok |
| dialog--open · Delete project? | dark | close icon | fill | oklch(86.9% 0.011 261.8) | oklch(86.9% 0.011 261.8) | ok |
| dialog--open · Delete project? | dark | close icon | path | close-line | close-line | ok |
| dialog--small · Delete project? | dark | trigger | height | 40px | 40px | ok |
| dialog--small · Delete project? | dark | trigger | padding-left | 16px | 16px | ok |
| dialog--small · Delete project? | dark | trigger | padding-right | 16px | 16px | ok |
| dialog--small · Delete project? | dark | trigger | border-top-left-radius | 6px | 6px | ok |
| dialog--small · Delete project? | dark | trigger | background-color | oklch(73.0% 0.141 258.0) | oklch(73.0% 0.141 258.0) | ok |
| dialog--small · Delete project? | dark | trigger | outline-style | none | none | ok |
| dialog--small · Delete project? | dark | backdrop | background-color | oklch(0.0% 0.000 0.0 / 0.70) | oklch(0.0% 0.000 0.0 / 0.70) | ok |
| dialog--small · Delete project? | dark | backdrop | covers the box | yes | yes | ok |
| dialog--small · Delete project? | dark | positioner | padding-top | 16px | 16px | ok |
| dialog--small · Delete project? | dark | positioner | padding-right | 16px | 16px | ok |
| dialog--small · Delete project? | dark | positioner | padding-bottom | 16px | 16px | ok |
| dialog--small · Delete project? | dark | positioner | padding-left | 16px | 16px | ok |
| dialog--small · Delete project? | dark | positioner | justify-content | center | center | ok |
| dialog--small · Delete project? | dark | positioner | align-items | center | center | ok |
| dialog--small · Delete project? | dark | trigger | offset x (under the backdrop) | 16px | 16 | ok |
| dialog--small · Delete project? | dark | trigger | offset y (under the backdrop) | 16px | 16 | ok |
| dialog--small · Delete project? | dark | content | center offset x | 0px | 0.0 | ok |
| dialog--small · Delete project? | dark | content | center offset y | 0px | 0.0 | ok |
| dialog--small · Delete project? | dark | content | width | 320px | 320px | ok |
| dialog--small · Delete project? | dark | content | height | 194px | 193.5px | ok |
| dialog--small · Delete project? | dark | content | max-width | 320px | 320px | ok |
| dialog--small · Delete project? | dark | content | padding-top | 24px | 24px | ok |
| dialog--small · Delete project? | dark | content | padding-right | 24px | 24px | ok |
| dialog--small · Delete project? | dark | content | padding-bottom | 24px | 24px | ok |
| dialog--small · Delete project? | dark | content | padding-left | 24px | 24px | ok |
| dialog--small · Delete project? | dark | content | gap | 16px | 16px | ok |
| dialog--small · Delete project? | dark | content | border-top-left-radius | 12px | 12px | ok |
| dialog--small · Delete project? | dark | content | background-color | oklch(32.0% 0.012 258.4) | oklch(32.0% 0.012 258.4) | ok |
| dialog--small · Delete project? | dark | content | border-top-width | 0px | 0px | ok |
| dialog--small · Delete project? | dark | content | box-shadow layers | 2 | 2 | ok |
| dialog--small · Delete project? | dark | content | box-shadow 1 color | oklch(0.0% 0.000 0.0 / 0.50) | oklch(0.0% 0.000 0.0 / 0.50) | ok |
| dialog--small · Delete project? | dark | content | box-shadow 1 x | 0px | 0.0 | ok |
| dialog--small · Delete project? | dark | content | box-shadow 1 y | 12px | 12.0 | ok |
| dialog--small · Delete project? | dark | content | box-shadow 1 blur | 24px | 24.0 | ok |
| dialog--small · Delete project? | dark | content | box-shadow 1 spread | -4px | -4.0 | ok |
| dialog--small · Delete project? | dark | content | box-shadow 2 color | oklch(0.0% 0.000 0.0 / 0.30) | oklch(0.0% 0.000 0.0 / 0.30) | ok |
| dialog--small · Delete project? | dark | content | box-shadow 2 x | 0px | 0.0 | ok |
| dialog--small · Delete project? | dark | content | box-shadow 2 y | 4px | 4.0 | ok |
| dialog--small · Delete project? | dark | content | box-shadow 2 blur | 8px | 8.0 | ok |
| dialog--small · Delete project? | dark | content | box-shadow 2 spread | -4px | -4.0 | ok |
| dialog--small · Delete project? | dark | header | gap | 4px | 4px | ok |
| dialog--small · Delete project? | dark | header | padding-right | 32px | 32px | ok |
| dialog--small · Delete project? | dark | header | offset x | 24px | 24 | ok |
| dialog--small · Delete project? | dark | header | offset y | 24px | 24.0 | ok |
| dialog--small · Delete project? | dark | header | height | 90px | 89.5px | ok |
| dialog--small · Delete project? | dark | title | color | oklch(100.0% 0.000 0.0) | oklch(100.0% 0.000 260.0) | ok |
| dialog--small · Delete project? | dark | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--small · Delete project? | dark | title | font-size | 18px | 18px | ok |
| dialog--small · Delete project? | dark | title | font-weight | 600 | 600 | ok |
| dialog--small · Delete project? | dark | title | line-height | 22.5px | 22.5px | ok |
| dialog--small · Delete project? | dark | title | height | 23px | 22.5px | ok |
| dialog--small · Delete project? | dark | description | color | oklch(86.9% 0.011 261.8) | oklch(86.9% 0.011 261.8) | ok |
| dialog--small · Delete project? | dark | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--small · Delete project? | dark | description | font-size | 14px | 14px | ok |
| dialog--small · Delete project? | dark | description | font-weight | 400 | 400 | ok |
| dialog--small · Delete project? | dark | description | line-height | 21px | 21px | ok |
| dialog--small · Delete project? | dark | description | height (lines) | 63px | 63px | ok |
| dialog--small · Delete project? | dark | footer | gap | 12px | 12px | ok |
| dialog--small · Delete project? | dark | footer | flex-wrap | wrap | wrap | ok |
| dialog--small · Delete project? | dark | footer | justify-content | end | end | ok |
| dialog--small · Delete project? | dark | footer | align-items | center | center | ok |
| dialog--small · Delete project? | dark | footer | offset y | 130px | 129.5 | ok |
| dialog--small · Delete project? | dark | footer | height | 40px | 40px | ok |
| dialog--small · Delete project? | dark | footer Cancel (ghost, focus-visible) | height | 40px | 40px | ok |
| dialog--small · Delete project? | dark | footer Cancel (ghost, focus-visible) | padding-left | 16px | 16px | ok |
| dialog--small · Delete project? | dark | footer Cancel (ghost, focus-visible) | padding-right | 16px | 16px | ok |
| dialog--small · Delete project? | dark | footer Cancel (ghost, focus-visible) | border-top-left-radius | 6px | 6px | ok |
| dialog--small · Delete project? | dark | footer Cancel (ghost, focus-visible) | background-color | oklch(0.0% 0.000 0.0 / 0.00) | oklch(0.0% 0.000 0.0 / 0.00) | ok |
| dialog--small · Delete project? | dark | footer Cancel (ghost, focus-visible) | outline-style | solid | solid | ok |
| dialog--small · Delete project? | dark | footer Cancel (ghost, focus-visible) | outline-width | 2px | 2px | ok |
| dialog--small · Delete project? | dark | footer Cancel (ghost, focus-visible) | outline-color | oklch(73.0% 0.141 258.0) | oklch(73.0% 0.141 258.0) | ok |
| dialog--small · Delete project? | dark | footer Cancel (ghost, focus-visible) | outline-offset | 2px | 2px | ok |
| dialog--small · Delete project? | dark | footer Cancel (ghost, focus-visible) label | color | oklch(100.0% 0.000 0.0) | oklch(100.0% 0.000 260.0) | ok |
| dialog--small · Delete project? | dark | footer Cancel (ghost, focus-visible) label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--small · Delete project? | dark | footer Cancel (ghost, focus-visible) label | font-size | 14px | 14px | ok |
| dialog--small · Delete project? | dark | footer Cancel (ghost, focus-visible) label | font-weight | 500 | 500 | ok |
| dialog--small · Delete project? | dark | footer Cancel (ghost, focus-visible) label | line-height | 21px | 21px | ok |
| dialog--small · Delete project? | dark | footer Delete (negative) | height | 40px | 40px | ok |
| dialog--small · Delete project? | dark | footer Delete (negative) | padding-left | 16px | 16px | ok |
| dialog--small · Delete project? | dark | footer Delete (negative) | padding-right | 16px | 16px | ok |
| dialog--small · Delete project? | dark | footer Delete (negative) | border-top-left-radius | 6px | 6px | ok |
| dialog--small · Delete project? | dark | footer Delete (negative) | background-color | oklch(70.8% 0.184 25.2) | oklch(70.8% 0.184 25.2) | ok |
| dialog--small · Delete project? | dark | footer Delete (negative) | outline-style | none | none | ok |
| dialog--small · Delete project? | dark | footer Delete (negative) label | color | oklch(22.9% 0.009 255.6) | oklch(22.9% 0.009 255.6) | ok |
| dialog--small · Delete project? | dark | footer Delete (negative) label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--small · Delete project? | dark | footer Delete (negative) label | font-size | 14px | 14px | ok |
| dialog--small · Delete project? | dark | footer Delete (negative) label | font-weight | 500 | 500 | ok |
| dialog--small · Delete project? | dark | footer Delete (negative) label | line-height | 21px | 21px | ok |
| dialog--small · Delete project? | dark | close | width | 32px | 32px | ok |
| dialog--small · Delete project? | dark | close | height | 32px | 32px | ok |
| dialog--small · Delete project? | dark | close | top | 16px | 16px | ok |
| dialog--small · Delete project? | dark | close | right | 16px | 16px | ok |
| dialog--small · Delete project? | dark | close | border-top-left-radius | 6px | 6px | ok |
| dialog--small · Delete project? | dark | close | background-color | oklch(0.0% 0.000 0.0 / 0.00) | oklch(0.0% 0.000 0.0 / 0.00) | ok |
| dialog--small · Delete project? | dark | close icon | width | 16px | 16px | ok |
| dialog--small · Delete project? | dark | close icon | height | 16px | 16px | ok |
| dialog--small · Delete project? | dark | close icon | fill | oklch(86.9% 0.011 261.8) | oklch(86.9% 0.011 261.8) | ok |
| dialog--small · Delete project? | dark | close icon | path | close-line | close-line | ok |
| dialog--large · Delete project? | dark | trigger | height | 40px | 40px | ok |
| dialog--large · Delete project? | dark | trigger | padding-left | 16px | 16px | ok |
| dialog--large · Delete project? | dark | trigger | padding-right | 16px | 16px | ok |
| dialog--large · Delete project? | dark | trigger | border-top-left-radius | 6px | 6px | ok |
| dialog--large · Delete project? | dark | trigger | background-color | oklch(73.0% 0.141 258.0) | oklch(73.0% 0.141 258.0) | ok |
| dialog--large · Delete project? | dark | trigger | outline-style | none | none | ok |
| dialog--large · Delete project? | dark | backdrop | background-color | oklch(0.0% 0.000 0.0 / 0.70) | oklch(0.0% 0.000 0.0 / 0.70) | ok |
| dialog--large · Delete project? | dark | backdrop | covers the box | yes | yes | ok |
| dialog--large · Delete project? | dark | positioner | padding-top | 16px | 16px | ok |
| dialog--large · Delete project? | dark | positioner | padding-right | 16px | 16px | ok |
| dialog--large · Delete project? | dark | positioner | padding-bottom | 16px | 16px | ok |
| dialog--large · Delete project? | dark | positioner | padding-left | 16px | 16px | ok |
| dialog--large · Delete project? | dark | positioner | justify-content | center | center | ok |
| dialog--large · Delete project? | dark | positioner | align-items | center | center | ok |
| dialog--large · Delete project? | dark | trigger | offset x (under the backdrop) | 16px | 16 | ok |
| dialog--large · Delete project? | dark | trigger | offset y (under the backdrop) | 16px | 16 | ok |
| dialog--large · Delete project? | dark | content | center offset x | 0px | 0.0 | ok |
| dialog--large · Delete project? | dark | content | center offset y | 0px | 0.0 | ok |
| dialog--large · Delete project? | dark | content | width | 640px | 640px | ok |
| dialog--large · Delete project? | dark | content | height | 152px | 151.5px | ok |
| dialog--large · Delete project? | dark | content | max-width | 640px | 640px | ok |
| dialog--large · Delete project? | dark | content | padding-top | 24px | 24px | ok |
| dialog--large · Delete project? | dark | content | padding-right | 24px | 24px | ok |
| dialog--large · Delete project? | dark | content | padding-bottom | 24px | 24px | ok |
| dialog--large · Delete project? | dark | content | padding-left | 24px | 24px | ok |
| dialog--large · Delete project? | dark | content | gap | 16px | 16px | ok |
| dialog--large · Delete project? | dark | content | border-top-left-radius | 12px | 12px | ok |
| dialog--large · Delete project? | dark | content | background-color | oklch(32.0% 0.012 258.4) | oklch(32.0% 0.012 258.4) | ok |
| dialog--large · Delete project? | dark | content | border-top-width | 0px | 0px | ok |
| dialog--large · Delete project? | dark | content | box-shadow layers | 2 | 2 | ok |
| dialog--large · Delete project? | dark | content | box-shadow 1 color | oklch(0.0% 0.000 0.0 / 0.50) | oklch(0.0% 0.000 0.0 / 0.50) | ok |
| dialog--large · Delete project? | dark | content | box-shadow 1 x | 0px | 0.0 | ok |
| dialog--large · Delete project? | dark | content | box-shadow 1 y | 12px | 12.0 | ok |
| dialog--large · Delete project? | dark | content | box-shadow 1 blur | 24px | 24.0 | ok |
| dialog--large · Delete project? | dark | content | box-shadow 1 spread | -4px | -4.0 | ok |
| dialog--large · Delete project? | dark | content | box-shadow 2 color | oklch(0.0% 0.000 0.0 / 0.30) | oklch(0.0% 0.000 0.0 / 0.30) | ok |
| dialog--large · Delete project? | dark | content | box-shadow 2 x | 0px | 0.0 | ok |
| dialog--large · Delete project? | dark | content | box-shadow 2 y | 4px | 4.0 | ok |
| dialog--large · Delete project? | dark | content | box-shadow 2 blur | 8px | 8.0 | ok |
| dialog--large · Delete project? | dark | content | box-shadow 2 spread | -4px | -4.0 | ok |
| dialog--large · Delete project? | dark | header | gap | 4px | 4px | ok |
| dialog--large · Delete project? | dark | header | padding-right | 32px | 32px | ok |
| dialog--large · Delete project? | dark | header | offset x | 24px | 24 | ok |
| dialog--large · Delete project? | dark | header | offset y | 24px | 24.0 | ok |
| dialog--large · Delete project? | dark | header | height | 48px | 47.5px | ok |
| dialog--large · Delete project? | dark | title | color | oklch(100.0% 0.000 0.0) | oklch(100.0% 0.000 260.0) | ok |
| dialog--large · Delete project? | dark | title | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--large · Delete project? | dark | title | font-size | 18px | 18px | ok |
| dialog--large · Delete project? | dark | title | font-weight | 600 | 600 | ok |
| dialog--large · Delete project? | dark | title | line-height | 22.5px | 22.5px | ok |
| dialog--large · Delete project? | dark | title | height | 23px | 22.5px | ok |
| dialog--large · Delete project? | dark | description | color | oklch(86.9% 0.011 261.8) | oklch(86.9% 0.011 261.8) | ok |
| dialog--large · Delete project? | dark | description | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--large · Delete project? | dark | description | font-size | 14px | 14px | ok |
| dialog--large · Delete project? | dark | description | font-weight | 400 | 400 | ok |
| dialog--large · Delete project? | dark | description | line-height | 21px | 21px | ok |
| dialog--large · Delete project? | dark | description | height (lines) | 21px | 21px | ok |
| dialog--large · Delete project? | dark | footer | gap | 12px | 12px | ok |
| dialog--large · Delete project? | dark | footer | flex-wrap | wrap | wrap | ok |
| dialog--large · Delete project? | dark | footer | justify-content | end | end | ok |
| dialog--large · Delete project? | dark | footer | align-items | center | center | ok |
| dialog--large · Delete project? | dark | footer | offset y | 88px | 87.5 | ok |
| dialog--large · Delete project? | dark | footer | height | 40px | 40px | ok |
| dialog--large · Delete project? | dark | footer Cancel (ghost, focus-visible) | height | 40px | 40px | ok |
| dialog--large · Delete project? | dark | footer Cancel (ghost, focus-visible) | padding-left | 16px | 16px | ok |
| dialog--large · Delete project? | dark | footer Cancel (ghost, focus-visible) | padding-right | 16px | 16px | ok |
| dialog--large · Delete project? | dark | footer Cancel (ghost, focus-visible) | border-top-left-radius | 6px | 6px | ok |
| dialog--large · Delete project? | dark | footer Cancel (ghost, focus-visible) | background-color | oklch(0.0% 0.000 0.0 / 0.00) | oklch(0.0% 0.000 0.0 / 0.00) | ok |
| dialog--large · Delete project? | dark | footer Cancel (ghost, focus-visible) | outline-style | solid | solid | ok |
| dialog--large · Delete project? | dark | footer Cancel (ghost, focus-visible) | outline-width | 2px | 2px | ok |
| dialog--large · Delete project? | dark | footer Cancel (ghost, focus-visible) | outline-color | oklch(73.0% 0.141 258.0) | oklch(73.0% 0.141 258.0) | ok |
| dialog--large · Delete project? | dark | footer Cancel (ghost, focus-visible) | outline-offset | 2px | 2px | ok |
| dialog--large · Delete project? | dark | footer Cancel (ghost, focus-visible) label | color | oklch(100.0% 0.000 0.0) | oklch(100.0% 0.000 260.0) | ok |
| dialog--large · Delete project? | dark | footer Cancel (ghost, focus-visible) label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--large · Delete project? | dark | footer Cancel (ghost, focus-visible) label | font-size | 14px | 14px | ok |
| dialog--large · Delete project? | dark | footer Cancel (ghost, focus-visible) label | font-weight | 500 | 500 | ok |
| dialog--large · Delete project? | dark | footer Cancel (ghost, focus-visible) label | line-height | 21px | 21px | ok |
| dialog--large · Delete project? | dark | footer Delete (negative) | height | 40px | 40px | ok |
| dialog--large · Delete project? | dark | footer Delete (negative) | padding-left | 16px | 16px | ok |
| dialog--large · Delete project? | dark | footer Delete (negative) | padding-right | 16px | 16px | ok |
| dialog--large · Delete project? | dark | footer Delete (negative) | border-top-left-radius | 6px | 6px | ok |
| dialog--large · Delete project? | dark | footer Delete (negative) | background-color | oklch(70.8% 0.184 25.2) | oklch(70.8% 0.184 25.2) | ok |
| dialog--large · Delete project? | dark | footer Delete (negative) | outline-style | none | none | ok |
| dialog--large · Delete project? | dark | footer Delete (negative) label | color | oklch(22.9% 0.009 255.6) | oklch(22.9% 0.009 255.6) | ok |
| dialog--large · Delete project? | dark | footer Delete (negative) label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| dialog--large · Delete project? | dark | footer Delete (negative) label | font-size | 14px | 14px | ok |
| dialog--large · Delete project? | dark | footer Delete (negative) label | font-weight | 500 | 500 | ok |
| dialog--large · Delete project? | dark | footer Delete (negative) label | line-height | 21px | 21px | ok |
| dialog--large · Delete project? | dark | close | width | 32px | 32px | ok |
| dialog--large · Delete project? | dark | close | height | 32px | 32px | ok |
| dialog--large · Delete project? | dark | close | top | 16px | 16px | ok |
| dialog--large · Delete project? | dark | close | right | 16px | 16px | ok |
| dialog--large · Delete project? | dark | close | border-top-left-radius | 6px | 6px | ok |
| dialog--large · Delete project? | dark | close | background-color | oklch(0.0% 0.000 0.0 / 0.00) | oklch(0.0% 0.000 0.0 / 0.00) | ok |
| dialog--large · Delete project? | dark | close icon | width | 16px | 16px | ok |
| dialog--large · Delete project? | dark | close icon | height | 16px | 16px | ok |
| dialog--large · Delete project? | dark | close icon | fill | oklch(86.9% 0.011 261.8) | oklch(86.9% 0.011 261.8) | ok |
| dialog--large · Delete project? | dark | close icon | path | close-line | close-line | ok |
