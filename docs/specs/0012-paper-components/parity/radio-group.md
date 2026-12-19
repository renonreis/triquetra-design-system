# Parity: RadioGroup · spec 0013

Code side: the 14 visual RadioGroup stories on the deployed `main` Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)). The newest successful `CI` run on `main` has the pinned SHA `5f848de5` as its head, so the measured build is the pin. Each story was opened at 1280 × 720 with `globals=mode:light` and `mode:dark`, after its `play` function had finished (the hover and focus stories hover or tab for real, because the pseudo states addon can't set Ark's `data-hover` and `data-focus-visible`) and the fonts had loaded. Values were read with `getComputedStyle` and `getBoundingClientRect` of `[data-scope="radio-group"]` parts (`root`, `label`, `item`, `item-control`, the control's dot, `item-text`) and of the `InForm` error paragraph, by a throwaway Playwright script. Paper side: `get_computed_styles` and `get_node_info` boxes of each `RadioGroup` instance (`CaH`), its `Label`, and each `RadioGroupItem` (`CaG`) with its `Control`, `Dot` and `Text`, on the `Library` artboards `RadioGroup` (light) and `RadioGroup · Dark`. Token references were resolved with the `get_tokens` export (`contentHash.tokens` `894f8e09`).

**Normalization**

- Spec 0002 applies: lengths in px within 0.5, and colors compared in OKLCH at Paper's precision (L and C within 0.0005, hue within 0.05° unless chroma is under 0.002). Font family is compared by its first name.
- A `%` line height in Paper (the label's 150%) is compared as % × font size.
- Paper's computed styles report `gap` when the row and column gaps are equal; it is compared as both `row-gap` and `column-gap`.
- The dot's position is compared as its offset inside the control (centered by flex in Paper).
- An item's vertical position is compared relative to its group's root.

**Mapping**

- Each story maps to the cell with its name, and each of its items (Email, Phone, Text message) to the instance in the same order. `Sizes` has three groups (`#0` sm, `#1` md, `#2` lg).
- `InForm`'s error text ("Choose how we should contact you.") is story markup, not a RadioGroup part. It is drawn as a plain doc text layer and measured as `error (story markup)`, with its gap to the group as `form gap`.

**Excluded**

- Paper only chrome: header, captions, notes, Props table and cell padding.
- The exact text box widths (Paper sizes text boxes to whole pixels).
- `KeyboardSelection` (`!visual`, behavior only).
- Dark is a partial read, so it has fewer rows (665 against 884 light). Every dark cell's label was read, and in each cell the control of at least one item per state. Items that repeat a sibling's props, and values that don't depend on the mode (sizes, gaps, type sizes), were read on a sample. Not re-read in dark: `Horizontal`'s Text message, `Sizes #1`'s Phone and Text message, `InForm`'s Phone, the control of `InForm`'s Text message, and the text of `DisabledItem`'s Email and Phone, `Invalid`'s Phone, `InvalidFocusVisible`'s Phone and Text message, `ReadOnly`'s Email and Phone, `Horizontal`'s items and the second items of `Sizes #0` and `#2`. Each token they would use (`fg-default-dark`, `fg-disabled-dark`, `border-strong-dark`, `bg-surface-dark`) is checked on other dark rows. The light artboard was read in full.

**Result: 1549 rows (884 light, 665 dark), all `ok`.**

**Negative control** (read only, in the comparison input only, no Paper write): the Paper background of `Checked`'s Email control was swapped for `color.bg.surface` (its `-dark` twin in dark). The comparison reported exactly one DIFF per mode:

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| radio-group--checked · Email | light | control | background-color | oklch(100% 0 0) | oklch(0.5328 0.1929 258.1) | DIFF |
| radio-group--checked · Email | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.73 0.141 258) | DIFF |

## Rows

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| radio-group--default | light | root | flex-direction | column | column | ok |
| radio-group--default | light | root | flex-wrap | nowrap | nowrap | ok |
| radio-group--default | light | root | row-gap | 12px | 12px | ok |
| radio-group--default | light | root | column-gap | 12px | 12px | ok |
| radio-group--default | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--default | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--default | light | label | font-size | 14px | 14px | ok |
| radio-group--default | light | label | font-weight | 500 | 500 | ok |
| radio-group--default | light | label | line-height | 150% | 21px | ok |
| radio-group--default | light | item | gap | 8px | 8px | ok |
| radio-group--default · Email | light | control | width | 20px | 20px | ok |
| radio-group--default · Email | light | control | height | 20px | 20px | ok |
| radio-group--default · Email | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--default · Email | light | control | border-width | 1px | 1px | ok |
| radio-group--default · Email | light | control | border-style | solid | solid | ok |
| radio-group--default · Email | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--default · Email | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--default · Email | light | control | outline-style | none | none | ok |
| radio-group--default · Email | light | dot | visible | no | no | ok |
| radio-group--default · Email | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--default · Email | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--default · Email | light | text | font-size | 14px | 14px | ok |
| radio-group--default · Email | light | text | font-weight | 400 | 400 | ok |
| radio-group--default · Email | light | text | line-height | 20px | 20px | ok |
| radio-group--default · Phone | light | control | width | 20px | 20px | ok |
| radio-group--default · Phone | light | control | height | 20px | 20px | ok |
| radio-group--default · Phone | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--default · Phone | light | control | border-width | 1px | 1px | ok |
| radio-group--default · Phone | light | control | border-style | solid | solid | ok |
| radio-group--default · Phone | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--default · Phone | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--default · Phone | light | control | outline-style | none | none | ok |
| radio-group--default · Phone | light | dot | visible | no | no | ok |
| radio-group--default · Phone | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--default · Phone | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--default · Phone | light | text | font-size | 14px | 14px | ok |
| radio-group--default · Phone | light | text | font-weight | 400 | 400 | ok |
| radio-group--default · Phone | light | text | line-height | 20px | 20px | ok |
| radio-group--default · Text message | light | control | width | 20px | 20px | ok |
| radio-group--default · Text message | light | control | height | 20px | 20px | ok |
| radio-group--default · Text message | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--default · Text message | light | control | border-width | 1px | 1px | ok |
| radio-group--default · Text message | light | control | border-style | solid | solid | ok |
| radio-group--default · Text message | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--default · Text message | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--default · Text message | light | control | outline-style | none | none | ok |
| radio-group--default · Text message | light | dot | visible | no | no | ok |
| radio-group--default · Text message | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--default · Text message | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--default · Text message | light | text | font-size | 14px | 14px | ok |
| radio-group--default · Text message | light | text | font-weight | 400 | 400 | ok |
| radio-group--default · Text message | light | text | line-height | 20px | 20px | ok |
| radio-group--checked | light | root | flex-direction | column | column | ok |
| radio-group--checked | light | root | flex-wrap | nowrap | nowrap | ok |
| radio-group--checked | light | root | row-gap | 12px | 12px | ok |
| radio-group--checked | light | root | column-gap | 12px | 12px | ok |
| radio-group--checked | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--checked | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked | light | label | font-size | 14px | 14px | ok |
| radio-group--checked | light | label | font-weight | 500 | 500 | ok |
| radio-group--checked | light | label | line-height | 150% | 21px | ok |
| radio-group--checked | light | item | gap | 8px | 8px | ok |
| radio-group--checked · Email | light | control | width | 20px | 20px | ok |
| radio-group--checked · Email | light | control | height | 20px | 20px | ok |
| radio-group--checked · Email | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--checked · Email | light | control | border-width | 1px | 1px | ok |
| radio-group--checked · Email | light | control | border-style | solid | solid | ok |
| radio-group--checked · Email | light | control | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| radio-group--checked · Email | light | control | border-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| radio-group--checked · Email | light | control | outline-style | none | none | ok |
| radio-group--checked · Email | light | dot | visible | yes | yes | ok |
| radio-group--checked · Email | light | dot | width | 8px | 8px | ok |
| radio-group--checked · Email | light | dot | height | 8px | 8px | ok |
| radio-group--checked · Email | light | dot | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--checked · Email | light | dot | offset (centered) | 6.0px (flex center) | 6px | ok |
| radio-group--checked · Email | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--checked · Email | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked · Email | light | text | font-size | 14px | 14px | ok |
| radio-group--checked · Email | light | text | font-weight | 400 | 400 | ok |
| radio-group--checked · Email | light | text | line-height | 20px | 20px | ok |
| radio-group--checked · Phone | light | control | width | 20px | 20px | ok |
| radio-group--checked · Phone | light | control | height | 20px | 20px | ok |
| radio-group--checked · Phone | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--checked · Phone | light | control | border-width | 1px | 1px | ok |
| radio-group--checked · Phone | light | control | border-style | solid | solid | ok |
| radio-group--checked · Phone | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--checked · Phone | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--checked · Phone | light | control | outline-style | none | none | ok |
| radio-group--checked · Phone | light | dot | visible | no | no | ok |
| radio-group--checked · Phone | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--checked · Phone | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked · Phone | light | text | font-size | 14px | 14px | ok |
| radio-group--checked · Phone | light | text | font-weight | 400 | 400 | ok |
| radio-group--checked · Phone | light | text | line-height | 20px | 20px | ok |
| radio-group--checked · Text message | light | control | width | 20px | 20px | ok |
| radio-group--checked · Text message | light | control | height | 20px | 20px | ok |
| radio-group--checked · Text message | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--checked · Text message | light | control | border-width | 1px | 1px | ok |
| radio-group--checked · Text message | light | control | border-style | solid | solid | ok |
| radio-group--checked · Text message | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--checked · Text message | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--checked · Text message | light | control | outline-style | none | none | ok |
| radio-group--checked · Text message | light | dot | visible | no | no | ok |
| radio-group--checked · Text message | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--checked · Text message | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked · Text message | light | text | font-size | 14px | 14px | ok |
| radio-group--checked · Text message | light | text | font-weight | 400 | 400 | ok |
| radio-group--checked · Text message | light | text | line-height | 20px | 20px | ok |
| radio-group--hover | light | root | flex-direction | column | column | ok |
| radio-group--hover | light | root | flex-wrap | nowrap | nowrap | ok |
| radio-group--hover | light | root | row-gap | 12px | 12px | ok |
| radio-group--hover | light | root | column-gap | 12px | 12px | ok |
| radio-group--hover | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--hover | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--hover | light | label | font-size | 14px | 14px | ok |
| radio-group--hover | light | label | font-weight | 500 | 500 | ok |
| radio-group--hover | light | label | line-height | 150% | 21px | ok |
| radio-group--hover | light | item | gap | 8px | 8px | ok |
| radio-group--hover · Email | light | control | width | 20px | 20px | ok |
| radio-group--hover · Email | light | control | height | 20px | 20px | ok |
| radio-group--hover · Email | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--hover · Email | light | control | border-width | 1px | 1px | ok |
| radio-group--hover · Email | light | control | border-style | solid | solid | ok |
| radio-group--hover · Email | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--hover · Email | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--hover · Email | light | control | outline-style | none | none | ok |
| radio-group--hover · Email | light | dot | visible | no | no | ok |
| radio-group--hover · Email | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--hover · Email | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--hover · Email | light | text | font-size | 14px | 14px | ok |
| radio-group--hover · Email | light | text | font-weight | 400 | 400 | ok |
| radio-group--hover · Email | light | text | line-height | 20px | 20px | ok |
| radio-group--hover · Phone | light | control | width | 20px | 20px | ok |
| radio-group--hover · Phone | light | control | height | 20px | 20px | ok |
| radio-group--hover · Phone | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--hover · Phone | light | control | border-width | 1px | 1px | ok |
| radio-group--hover · Phone | light | control | border-style | solid | solid | ok |
| radio-group--hover · Phone | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--hover · Phone | light | control | border-color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| radio-group--hover · Phone | light | control | outline-style | none | none | ok |
| radio-group--hover · Phone | light | dot | visible | no | no | ok |
| radio-group--hover · Phone | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--hover · Phone | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--hover · Phone | light | text | font-size | 14px | 14px | ok |
| radio-group--hover · Phone | light | text | font-weight | 400 | 400 | ok |
| radio-group--hover · Phone | light | text | line-height | 20px | 20px | ok |
| radio-group--hover · Text message | light | control | width | 20px | 20px | ok |
| radio-group--hover · Text message | light | control | height | 20px | 20px | ok |
| radio-group--hover · Text message | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--hover · Text message | light | control | border-width | 1px | 1px | ok |
| radio-group--hover · Text message | light | control | border-style | solid | solid | ok |
| radio-group--hover · Text message | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--hover · Text message | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--hover · Text message | light | control | outline-style | none | none | ok |
| radio-group--hover · Text message | light | dot | visible | no | no | ok |
| radio-group--hover · Text message | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--hover · Text message | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--hover · Text message | light | text | font-size | 14px | 14px | ok |
| radio-group--hover · Text message | light | text | font-weight | 400 | 400 | ok |
| radio-group--hover · Text message | light | text | line-height | 20px | 20px | ok |
| radio-group--checked-hover | light | root | flex-direction | column | column | ok |
| radio-group--checked-hover | light | root | flex-wrap | nowrap | nowrap | ok |
| radio-group--checked-hover | light | root | row-gap | 12px | 12px | ok |
| radio-group--checked-hover | light | root | column-gap | 12px | 12px | ok |
| radio-group--checked-hover | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--checked-hover | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked-hover | light | label | font-size | 14px | 14px | ok |
| radio-group--checked-hover | light | label | font-weight | 500 | 500 | ok |
| radio-group--checked-hover | light | label | line-height | 150% | 21px | ok |
| radio-group--checked-hover · Email | light | control | width | 20px | 20px | ok |
| radio-group--checked-hover · Email | light | control | height | 20px | 20px | ok |
| radio-group--checked-hover · Email | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--checked-hover · Email | light | control | border-width | 1px | 1px | ok |
| radio-group--checked-hover · Email | light | control | border-style | solid | solid | ok |
| radio-group--checked-hover · Email | light | control | background-color | oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| radio-group--checked-hover · Email | light | control | border-color | oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| radio-group--checked-hover · Email | light | control | outline-style | none | none | ok |
| radio-group--checked-hover · Email | light | dot | visible | yes | yes | ok |
| radio-group--checked-hover · Email | light | dot | width | 8px | 8px | ok |
| radio-group--checked-hover · Email | light | dot | height | 8px | 8px | ok |
| radio-group--checked-hover · Email | light | dot | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--checked-hover · Email | light | dot | offset (centered) | 6.0px (flex center) | 6px | ok |
| radio-group--checked-hover · Email | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--checked-hover · Email | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked-hover · Email | light | text | font-size | 14px | 14px | ok |
| radio-group--checked-hover · Email | light | text | font-weight | 400 | 400 | ok |
| radio-group--checked-hover · Email | light | text | line-height | 20px | 20px | ok |
| radio-group--checked-hover · Phone | light | control | width | 20px | 20px | ok |
| radio-group--checked-hover · Phone | light | control | height | 20px | 20px | ok |
| radio-group--checked-hover · Phone | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--checked-hover · Phone | light | control | border-width | 1px | 1px | ok |
| radio-group--checked-hover · Phone | light | control | border-style | solid | solid | ok |
| radio-group--checked-hover · Phone | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--checked-hover · Phone | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--checked-hover · Phone | light | control | outline-style | none | none | ok |
| radio-group--checked-hover · Phone | light | dot | visible | no | no | ok |
| radio-group--checked-hover · Phone | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--checked-hover · Phone | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked-hover · Phone | light | text | font-size | 14px | 14px | ok |
| radio-group--checked-hover · Phone | light | text | font-weight | 400 | 400 | ok |
| radio-group--checked-hover · Phone | light | text | line-height | 20px | 20px | ok |
| radio-group--checked-hover · Text message | light | control | width | 20px | 20px | ok |
| radio-group--checked-hover · Text message | light | control | height | 20px | 20px | ok |
| radio-group--checked-hover · Text message | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--checked-hover · Text message | light | control | border-width | 1px | 1px | ok |
| radio-group--checked-hover · Text message | light | control | border-style | solid | solid | ok |
| radio-group--checked-hover · Text message | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--checked-hover · Text message | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--checked-hover · Text message | light | control | outline-style | none | none | ok |
| radio-group--checked-hover · Text message | light | dot | visible | no | no | ok |
| radio-group--checked-hover · Text message | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--checked-hover · Text message | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked-hover · Text message | light | text | font-size | 14px | 14px | ok |
| radio-group--checked-hover · Text message | light | text | font-weight | 400 | 400 | ok |
| radio-group--checked-hover · Text message | light | text | line-height | 20px | 20px | ok |
| radio-group--focus-visible | light | root | flex-direction | column | column | ok |
| radio-group--focus-visible | light | root | flex-wrap | nowrap | nowrap | ok |
| radio-group--focus-visible | light | root | row-gap | 12px | 12px | ok |
| radio-group--focus-visible | light | root | column-gap | 12px | 12px | ok |
| radio-group--focus-visible | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--focus-visible | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--focus-visible | light | label | font-size | 14px | 14px | ok |
| radio-group--focus-visible | light | label | font-weight | 500 | 500 | ok |
| radio-group--focus-visible | light | label | line-height | 150% | 21px | ok |
| radio-group--focus-visible · Email | light | control | width | 20px | 20px | ok |
| radio-group--focus-visible · Email | light | control | height | 20px | 20px | ok |
| radio-group--focus-visible · Email | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--focus-visible · Email | light | control | border-width | 1px | 1px | ok |
| radio-group--focus-visible · Email | light | control | border-style | solid | solid | ok |
| radio-group--focus-visible · Email | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--focus-visible · Email | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--focus-visible · Email | light | control | outline-style | solid | solid | ok |
| radio-group--focus-visible · Email | light | control | outline-color | oklch(62.9% 0.201 258.1) | oklch(0.6292 0.2008 258.08) | ok |
| radio-group--focus-visible · Email | light | control | outline-width | 2px | 2px | ok |
| radio-group--focus-visible · Email | light | control | outline-offset | 2px | 2px | ok |
| radio-group--focus-visible · Email | light | dot | visible | no | no | ok |
| radio-group--focus-visible · Email | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--focus-visible · Email | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--focus-visible · Email | light | text | font-size | 14px | 14px | ok |
| radio-group--focus-visible · Email | light | text | font-weight | 400 | 400 | ok |
| radio-group--focus-visible · Email | light | text | line-height | 20px | 20px | ok |
| radio-group--focus-visible · Phone | light | control | width | 20px | 20px | ok |
| radio-group--focus-visible · Phone | light | control | height | 20px | 20px | ok |
| radio-group--focus-visible · Phone | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--focus-visible · Phone | light | control | border-width | 1px | 1px | ok |
| radio-group--focus-visible · Phone | light | control | border-style | solid | solid | ok |
| radio-group--focus-visible · Phone | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--focus-visible · Phone | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--focus-visible · Phone | light | control | outline-style | none | none | ok |
| radio-group--focus-visible · Phone | light | dot | visible | no | no | ok |
| radio-group--focus-visible · Phone | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--focus-visible · Phone | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--focus-visible · Phone | light | text | font-size | 14px | 14px | ok |
| radio-group--focus-visible · Phone | light | text | font-weight | 400 | 400 | ok |
| radio-group--focus-visible · Phone | light | text | line-height | 20px | 20px | ok |
| radio-group--focus-visible · Text message | light | control | width | 20px | 20px | ok |
| radio-group--focus-visible · Text message | light | control | height | 20px | 20px | ok |
| radio-group--focus-visible · Text message | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--focus-visible · Text message | light | control | border-width | 1px | 1px | ok |
| radio-group--focus-visible · Text message | light | control | border-style | solid | solid | ok |
| radio-group--focus-visible · Text message | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--focus-visible · Text message | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--focus-visible · Text message | light | control | outline-style | none | none | ok |
| radio-group--focus-visible · Text message | light | dot | visible | no | no | ok |
| radio-group--focus-visible · Text message | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--focus-visible · Text message | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--focus-visible · Text message | light | text | font-size | 14px | 14px | ok |
| radio-group--focus-visible · Text message | light | text | font-weight | 400 | 400 | ok |
| radio-group--focus-visible · Text message | light | text | line-height | 20px | 20px | ok |
| radio-group--checked-focus-visible | light | root | flex-direction | column | column | ok |
| radio-group--checked-focus-visible | light | root | flex-wrap | nowrap | nowrap | ok |
| radio-group--checked-focus-visible | light | root | row-gap | 12px | 12px | ok |
| radio-group--checked-focus-visible | light | root | column-gap | 12px | 12px | ok |
| radio-group--checked-focus-visible | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--checked-focus-visible | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked-focus-visible | light | label | font-size | 14px | 14px | ok |
| radio-group--checked-focus-visible | light | label | font-weight | 500 | 500 | ok |
| radio-group--checked-focus-visible | light | label | line-height | 150% | 21px | ok |
| radio-group--checked-focus-visible · Email | light | control | width | 20px | 20px | ok |
| radio-group--checked-focus-visible · Email | light | control | height | 20px | 20px | ok |
| radio-group--checked-focus-visible · Email | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--checked-focus-visible · Email | light | control | border-width | 1px | 1px | ok |
| radio-group--checked-focus-visible · Email | light | control | border-style | solid | solid | ok |
| radio-group--checked-focus-visible · Email | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--checked-focus-visible · Email | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--checked-focus-visible · Email | light | control | outline-style | none | none | ok |
| radio-group--checked-focus-visible · Email | light | dot | visible | no | no | ok |
| radio-group--checked-focus-visible · Email | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--checked-focus-visible · Email | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked-focus-visible · Email | light | text | font-size | 14px | 14px | ok |
| radio-group--checked-focus-visible · Email | light | text | font-weight | 400 | 400 | ok |
| radio-group--checked-focus-visible · Email | light | text | line-height | 20px | 20px | ok |
| radio-group--checked-focus-visible · Phone | light | control | width | 20px | 20px | ok |
| radio-group--checked-focus-visible · Phone | light | control | height | 20px | 20px | ok |
| radio-group--checked-focus-visible · Phone | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--checked-focus-visible · Phone | light | control | border-width | 1px | 1px | ok |
| radio-group--checked-focus-visible · Phone | light | control | border-style | solid | solid | ok |
| radio-group--checked-focus-visible · Phone | light | control | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| radio-group--checked-focus-visible · Phone | light | control | border-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| radio-group--checked-focus-visible · Phone | light | control | outline-style | solid | solid | ok |
| radio-group--checked-focus-visible · Phone | light | control | outline-color | oklch(62.9% 0.201 258.1) | oklch(0.6292 0.2008 258.08) | ok |
| radio-group--checked-focus-visible · Phone | light | control | outline-width | 2px | 2px | ok |
| radio-group--checked-focus-visible · Phone | light | control | outline-offset | 2px | 2px | ok |
| radio-group--checked-focus-visible · Phone | light | dot | visible | yes | yes | ok |
| radio-group--checked-focus-visible · Phone | light | dot | width | 8px | 8px | ok |
| radio-group--checked-focus-visible · Phone | light | dot | height | 8px | 8px | ok |
| radio-group--checked-focus-visible · Phone | light | dot | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--checked-focus-visible · Phone | light | dot | offset (centered) | 6.0px (flex center) | 6px | ok |
| radio-group--checked-focus-visible · Phone | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--checked-focus-visible · Phone | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked-focus-visible · Phone | light | text | font-size | 14px | 14px | ok |
| radio-group--checked-focus-visible · Phone | light | text | font-weight | 400 | 400 | ok |
| radio-group--checked-focus-visible · Phone | light | text | line-height | 20px | 20px | ok |
| radio-group--checked-focus-visible · Text message | light | control | width | 20px | 20px | ok |
| radio-group--checked-focus-visible · Text message | light | control | height | 20px | 20px | ok |
| radio-group--checked-focus-visible · Text message | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--checked-focus-visible · Text message | light | control | border-width | 1px | 1px | ok |
| radio-group--checked-focus-visible · Text message | light | control | border-style | solid | solid | ok |
| radio-group--checked-focus-visible · Text message | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--checked-focus-visible · Text message | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--checked-focus-visible · Text message | light | control | outline-style | none | none | ok |
| radio-group--checked-focus-visible · Text message | light | dot | visible | no | no | ok |
| radio-group--checked-focus-visible · Text message | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--checked-focus-visible · Text message | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked-focus-visible · Text message | light | text | font-size | 14px | 14px | ok |
| radio-group--checked-focus-visible · Text message | light | text | font-weight | 400 | 400 | ok |
| radio-group--checked-focus-visible · Text message | light | text | line-height | 20px | 20px | ok |
| radio-group--invalid | light | root | flex-direction | column | column | ok |
| radio-group--invalid | light | root | flex-wrap | nowrap | nowrap | ok |
| radio-group--invalid | light | root | row-gap | 12px | 12px | ok |
| radio-group--invalid | light | root | column-gap | 12px | 12px | ok |
| radio-group--invalid | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--invalid | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--invalid | light | label | font-size | 14px | 14px | ok |
| radio-group--invalid | light | label | font-weight | 500 | 500 | ok |
| radio-group--invalid | light | label | line-height | 150% | 21px | ok |
| radio-group--invalid · Email | light | control | width | 20px | 20px | ok |
| radio-group--invalid · Email | light | control | height | 20px | 20px | ok |
| radio-group--invalid · Email | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--invalid · Email | light | control | border-width | 1px | 1px | ok |
| radio-group--invalid · Email | light | control | border-style | solid | solid | ok |
| radio-group--invalid · Email | light | control | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| radio-group--invalid · Email | light | control | border-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| radio-group--invalid · Email | light | control | outline-style | none | none | ok |
| radio-group--invalid · Email | light | dot | visible | yes | yes | ok |
| radio-group--invalid · Email | light | dot | width | 8px | 8px | ok |
| radio-group--invalid · Email | light | dot | height | 8px | 8px | ok |
| radio-group--invalid · Email | light | dot | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--invalid · Email | light | dot | offset (centered) | 6.0px (flex center) | 6px | ok |
| radio-group--invalid · Email | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--invalid · Email | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--invalid · Email | light | text | font-size | 14px | 14px | ok |
| radio-group--invalid · Email | light | text | font-weight | 400 | 400 | ok |
| radio-group--invalid · Email | light | text | line-height | 20px | 20px | ok |
| radio-group--invalid · Phone | light | control | width | 20px | 20px | ok |
| radio-group--invalid · Phone | light | control | height | 20px | 20px | ok |
| radio-group--invalid · Phone | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--invalid · Phone | light | control | border-width | 1px | 1px | ok |
| radio-group--invalid · Phone | light | control | border-style | solid | solid | ok |
| radio-group--invalid · Phone | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--invalid · Phone | light | control | border-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| radio-group--invalid · Phone | light | control | outline-style | none | none | ok |
| radio-group--invalid · Phone | light | dot | visible | no | no | ok |
| radio-group--invalid · Phone | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--invalid · Phone | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--invalid · Phone | light | text | font-size | 14px | 14px | ok |
| radio-group--invalid · Phone | light | text | font-weight | 400 | 400 | ok |
| radio-group--invalid · Phone | light | text | line-height | 20px | 20px | ok |
| radio-group--invalid · Text message | light | control | width | 20px | 20px | ok |
| radio-group--invalid · Text message | light | control | height | 20px | 20px | ok |
| radio-group--invalid · Text message | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--invalid · Text message | light | control | border-width | 1px | 1px | ok |
| radio-group--invalid · Text message | light | control | border-style | solid | solid | ok |
| radio-group--invalid · Text message | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--invalid · Text message | light | control | border-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| radio-group--invalid · Text message | light | control | outline-style | none | none | ok |
| radio-group--invalid · Text message | light | dot | visible | no | no | ok |
| radio-group--invalid · Text message | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--invalid · Text message | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--invalid · Text message | light | text | font-size | 14px | 14px | ok |
| radio-group--invalid · Text message | light | text | font-weight | 400 | 400 | ok |
| radio-group--invalid · Text message | light | text | line-height | 20px | 20px | ok |
| radio-group--invalid-focus-visible | light | root | flex-direction | column | column | ok |
| radio-group--invalid-focus-visible | light | root | flex-wrap | nowrap | nowrap | ok |
| radio-group--invalid-focus-visible | light | root | row-gap | 12px | 12px | ok |
| radio-group--invalid-focus-visible | light | root | column-gap | 12px | 12px | ok |
| radio-group--invalid-focus-visible | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--invalid-focus-visible | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--invalid-focus-visible | light | label | font-size | 14px | 14px | ok |
| radio-group--invalid-focus-visible | light | label | font-weight | 500 | 500 | ok |
| radio-group--invalid-focus-visible | light | label | line-height | 150% | 21px | ok |
| radio-group--invalid-focus-visible · Email | light | control | width | 20px | 20px | ok |
| radio-group--invalid-focus-visible · Email | light | control | height | 20px | 20px | ok |
| radio-group--invalid-focus-visible · Email | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--invalid-focus-visible · Email | light | control | border-width | 1px | 1px | ok |
| radio-group--invalid-focus-visible · Email | light | control | border-style | solid | solid | ok |
| radio-group--invalid-focus-visible · Email | light | control | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| radio-group--invalid-focus-visible · Email | light | control | border-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| radio-group--invalid-focus-visible · Email | light | control | outline-style | solid | solid | ok |
| radio-group--invalid-focus-visible · Email | light | control | outline-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| radio-group--invalid-focus-visible · Email | light | control | outline-width | 2px | 2px | ok |
| radio-group--invalid-focus-visible · Email | light | control | outline-offset | 2px | 2px | ok |
| radio-group--invalid-focus-visible · Email | light | dot | visible | yes | yes | ok |
| radio-group--invalid-focus-visible · Email | light | dot | width | 8px | 8px | ok |
| radio-group--invalid-focus-visible · Email | light | dot | height | 8px | 8px | ok |
| radio-group--invalid-focus-visible · Email | light | dot | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--invalid-focus-visible · Email | light | dot | offset (centered) | 6.0px (flex center) | 6px | ok |
| radio-group--invalid-focus-visible · Email | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--invalid-focus-visible · Email | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--invalid-focus-visible · Email | light | text | font-size | 14px | 14px | ok |
| radio-group--invalid-focus-visible · Email | light | text | font-weight | 400 | 400 | ok |
| radio-group--invalid-focus-visible · Email | light | text | line-height | 20px | 20px | ok |
| radio-group--invalid-focus-visible · Phone | light | control | width | 20px | 20px | ok |
| radio-group--invalid-focus-visible · Phone | light | control | height | 20px | 20px | ok |
| radio-group--invalid-focus-visible · Phone | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--invalid-focus-visible · Phone | light | control | border-width | 1px | 1px | ok |
| radio-group--invalid-focus-visible · Phone | light | control | border-style | solid | solid | ok |
| radio-group--invalid-focus-visible · Phone | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--invalid-focus-visible · Phone | light | control | border-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| radio-group--invalid-focus-visible · Phone | light | control | outline-style | none | none | ok |
| radio-group--invalid-focus-visible · Phone | light | dot | visible | no | no | ok |
| radio-group--invalid-focus-visible · Phone | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--invalid-focus-visible · Phone | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--invalid-focus-visible · Phone | light | text | font-size | 14px | 14px | ok |
| radio-group--invalid-focus-visible · Phone | light | text | font-weight | 400 | 400 | ok |
| radio-group--invalid-focus-visible · Phone | light | text | line-height | 20px | 20px | ok |
| radio-group--invalid-focus-visible · Text message | light | control | width | 20px | 20px | ok |
| radio-group--invalid-focus-visible · Text message | light | control | height | 20px | 20px | ok |
| radio-group--invalid-focus-visible · Text message | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--invalid-focus-visible · Text message | light | control | border-width | 1px | 1px | ok |
| radio-group--invalid-focus-visible · Text message | light | control | border-style | solid | solid | ok |
| radio-group--invalid-focus-visible · Text message | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--invalid-focus-visible · Text message | light | control | border-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| radio-group--invalid-focus-visible · Text message | light | control | outline-style | none | none | ok |
| radio-group--invalid-focus-visible · Text message | light | dot | visible | no | no | ok |
| radio-group--invalid-focus-visible · Text message | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--invalid-focus-visible · Text message | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--invalid-focus-visible · Text message | light | text | font-size | 14px | 14px | ok |
| radio-group--invalid-focus-visible · Text message | light | text | font-weight | 400 | 400 | ok |
| radio-group--invalid-focus-visible · Text message | light | text | line-height | 20px | 20px | ok |
| radio-group--disabled | light | root | flex-direction | column | column | ok |
| radio-group--disabled | light | root | flex-wrap | nowrap | nowrap | ok |
| radio-group--disabled | light | root | row-gap | 12px | 12px | ok |
| radio-group--disabled | light | root | column-gap | 12px | 12px | ok |
| radio-group--disabled | light | label | color | oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| radio-group--disabled | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--disabled | light | label | font-size | 14px | 14px | ok |
| radio-group--disabled | light | label | font-weight | 500 | 500 | ok |
| radio-group--disabled | light | label | line-height | 150% | 21px | ok |
| radio-group--disabled · Email | light | control | width | 20px | 20px | ok |
| radio-group--disabled · Email | light | control | height | 20px | 20px | ok |
| radio-group--disabled · Email | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--disabled · Email | light | control | border-width | 1px | 1px | ok |
| radio-group--disabled · Email | light | control | border-style | solid | solid | ok |
| radio-group--disabled · Email | light | control | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| radio-group--disabled · Email | light | control | border-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| radio-group--disabled · Email | light | control | outline-style | none | none | ok |
| radio-group--disabled · Email | light | dot | visible | yes | yes | ok |
| radio-group--disabled · Email | light | dot | width | 8px | 8px | ok |
| radio-group--disabled · Email | light | dot | height | 8px | 8px | ok |
| radio-group--disabled · Email | light | dot | background-color | oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| radio-group--disabled · Email | light | dot | offset (centered) | 6.0px (flex center) | 6px | ok |
| radio-group--disabled · Email | light | text | color | oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| radio-group--disabled · Email | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--disabled · Email | light | text | font-size | 14px | 14px | ok |
| radio-group--disabled · Email | light | text | font-weight | 400 | 400 | ok |
| radio-group--disabled · Email | light | text | line-height | 20px | 20px | ok |
| radio-group--disabled · Phone | light | control | width | 20px | 20px | ok |
| radio-group--disabled · Phone | light | control | height | 20px | 20px | ok |
| radio-group--disabled · Phone | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--disabled · Phone | light | control | border-width | 1px | 1px | ok |
| radio-group--disabled · Phone | light | control | border-style | solid | solid | ok |
| radio-group--disabled · Phone | light | control | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| radio-group--disabled · Phone | light | control | border-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| radio-group--disabled · Phone | light | control | outline-style | none | none | ok |
| radio-group--disabled · Phone | light | dot | visible | no | no | ok |
| radio-group--disabled · Phone | light | text | color | oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| radio-group--disabled · Phone | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--disabled · Phone | light | text | font-size | 14px | 14px | ok |
| radio-group--disabled · Phone | light | text | font-weight | 400 | 400 | ok |
| radio-group--disabled · Phone | light | text | line-height | 20px | 20px | ok |
| radio-group--disabled · Text message | light | control | width | 20px | 20px | ok |
| radio-group--disabled · Text message | light | control | height | 20px | 20px | ok |
| radio-group--disabled · Text message | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--disabled · Text message | light | control | border-width | 1px | 1px | ok |
| radio-group--disabled · Text message | light | control | border-style | solid | solid | ok |
| radio-group--disabled · Text message | light | control | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| radio-group--disabled · Text message | light | control | border-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| radio-group--disabled · Text message | light | control | outline-style | none | none | ok |
| radio-group--disabled · Text message | light | dot | visible | no | no | ok |
| radio-group--disabled · Text message | light | text | color | oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| radio-group--disabled · Text message | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--disabled · Text message | light | text | font-size | 14px | 14px | ok |
| radio-group--disabled · Text message | light | text | font-weight | 400 | 400 | ok |
| radio-group--disabled · Text message | light | text | line-height | 20px | 20px | ok |
| radio-group--disabled-item | light | root | flex-direction | column | column | ok |
| radio-group--disabled-item | light | root | flex-wrap | nowrap | nowrap | ok |
| radio-group--disabled-item | light | root | row-gap | 12px | 12px | ok |
| radio-group--disabled-item | light | root | column-gap | 12px | 12px | ok |
| radio-group--disabled-item | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--disabled-item | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--disabled-item | light | label | font-size | 14px | 14px | ok |
| radio-group--disabled-item | light | label | font-weight | 500 | 500 | ok |
| radio-group--disabled-item | light | label | line-height | 150% | 21px | ok |
| radio-group--disabled-item · Email | light | control | width | 20px | 20px | ok |
| radio-group--disabled-item · Email | light | control | height | 20px | 20px | ok |
| radio-group--disabled-item · Email | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--disabled-item · Email | light | control | border-width | 1px | 1px | ok |
| radio-group--disabled-item · Email | light | control | border-style | solid | solid | ok |
| radio-group--disabled-item · Email | light | control | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| radio-group--disabled-item · Email | light | control | border-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| radio-group--disabled-item · Email | light | control | outline-style | none | none | ok |
| radio-group--disabled-item · Email | light | dot | visible | yes | yes | ok |
| radio-group--disabled-item · Email | light | dot | width | 8px | 8px | ok |
| radio-group--disabled-item · Email | light | dot | height | 8px | 8px | ok |
| radio-group--disabled-item · Email | light | dot | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--disabled-item · Email | light | dot | offset (centered) | 6.0px (flex center) | 6px | ok |
| radio-group--disabled-item · Email | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--disabled-item · Email | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--disabled-item · Email | light | text | font-size | 14px | 14px | ok |
| radio-group--disabled-item · Email | light | text | font-weight | 400 | 400 | ok |
| radio-group--disabled-item · Email | light | text | line-height | 20px | 20px | ok |
| radio-group--disabled-item · Phone | light | control | width | 20px | 20px | ok |
| radio-group--disabled-item · Phone | light | control | height | 20px | 20px | ok |
| radio-group--disabled-item · Phone | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--disabled-item · Phone | light | control | border-width | 1px | 1px | ok |
| radio-group--disabled-item · Phone | light | control | border-style | solid | solid | ok |
| radio-group--disabled-item · Phone | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--disabled-item · Phone | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--disabled-item · Phone | light | control | outline-style | none | none | ok |
| radio-group--disabled-item · Phone | light | dot | visible | no | no | ok |
| radio-group--disabled-item · Phone | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--disabled-item · Phone | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--disabled-item · Phone | light | text | font-size | 14px | 14px | ok |
| radio-group--disabled-item · Phone | light | text | font-weight | 400 | 400 | ok |
| radio-group--disabled-item · Phone | light | text | line-height | 20px | 20px | ok |
| radio-group--disabled-item · Text message | light | control | width | 20px | 20px | ok |
| radio-group--disabled-item · Text message | light | control | height | 20px | 20px | ok |
| radio-group--disabled-item · Text message | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--disabled-item · Text message | light | control | border-width | 1px | 1px | ok |
| radio-group--disabled-item · Text message | light | control | border-style | solid | solid | ok |
| radio-group--disabled-item · Text message | light | control | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| radio-group--disabled-item · Text message | light | control | border-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| radio-group--disabled-item · Text message | light | control | outline-style | none | none | ok |
| radio-group--disabled-item · Text message | light | dot | visible | no | no | ok |
| radio-group--disabled-item · Text message | light | text | color | oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| radio-group--disabled-item · Text message | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--disabled-item · Text message | light | text | font-size | 14px | 14px | ok |
| radio-group--disabled-item · Text message | light | text | font-weight | 400 | 400 | ok |
| radio-group--disabled-item · Text message | light | text | line-height | 20px | 20px | ok |
| radio-group--read-only | light | root | flex-direction | column | column | ok |
| radio-group--read-only | light | root | flex-wrap | nowrap | nowrap | ok |
| radio-group--read-only | light | root | row-gap | 12px | 12px | ok |
| radio-group--read-only | light | root | column-gap | 12px | 12px | ok |
| radio-group--read-only | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--read-only | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--read-only | light | label | font-size | 14px | 14px | ok |
| radio-group--read-only | light | label | font-weight | 500 | 500 | ok |
| radio-group--read-only | light | label | line-height | 150% | 21px | ok |
| radio-group--read-only · Email | light | control | width | 20px | 20px | ok |
| radio-group--read-only · Email | light | control | height | 20px | 20px | ok |
| radio-group--read-only · Email | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--read-only · Email | light | control | border-width | 1px | 1px | ok |
| radio-group--read-only · Email | light | control | border-style | solid | solid | ok |
| radio-group--read-only · Email | light | control | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| radio-group--read-only · Email | light | control | border-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| radio-group--read-only · Email | light | control | outline-style | none | none | ok |
| radio-group--read-only · Email | light | dot | visible | yes | yes | ok |
| radio-group--read-only · Email | light | dot | width | 8px | 8px | ok |
| radio-group--read-only · Email | light | dot | height | 8px | 8px | ok |
| radio-group--read-only · Email | light | dot | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--read-only · Email | light | dot | offset (centered) | 6.0px (flex center) | 6px | ok |
| radio-group--read-only · Email | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--read-only · Email | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--read-only · Email | light | text | font-size | 14px | 14px | ok |
| radio-group--read-only · Email | light | text | font-weight | 400 | 400 | ok |
| radio-group--read-only · Email | light | text | line-height | 20px | 20px | ok |
| radio-group--read-only · Phone | light | control | width | 20px | 20px | ok |
| radio-group--read-only · Phone | light | control | height | 20px | 20px | ok |
| radio-group--read-only · Phone | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--read-only · Phone | light | control | border-width | 1px | 1px | ok |
| radio-group--read-only · Phone | light | control | border-style | solid | solid | ok |
| radio-group--read-only · Phone | light | control | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| radio-group--read-only · Phone | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--read-only · Phone | light | control | outline-style | none | none | ok |
| radio-group--read-only · Phone | light | dot | visible | no | no | ok |
| radio-group--read-only · Phone | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--read-only · Phone | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--read-only · Phone | light | text | font-size | 14px | 14px | ok |
| radio-group--read-only · Phone | light | text | font-weight | 400 | 400 | ok |
| radio-group--read-only · Phone | light | text | line-height | 20px | 20px | ok |
| radio-group--read-only · Text message | light | control | width | 20px | 20px | ok |
| radio-group--read-only · Text message | light | control | height | 20px | 20px | ok |
| radio-group--read-only · Text message | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--read-only · Text message | light | control | border-width | 1px | 1px | ok |
| radio-group--read-only · Text message | light | control | border-style | solid | solid | ok |
| radio-group--read-only · Text message | light | control | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| radio-group--read-only · Text message | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--read-only · Text message | light | control | outline-style | none | none | ok |
| radio-group--read-only · Text message | light | dot | visible | no | no | ok |
| radio-group--read-only · Text message | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--read-only · Text message | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--read-only · Text message | light | text | font-size | 14px | 14px | ok |
| radio-group--read-only · Text message | light | text | font-weight | 400 | 400 | ok |
| radio-group--read-only · Text message | light | text | line-height | 20px | 20px | ok |
| radio-group--sizes #0 | light | root | flex-direction | column | column | ok |
| radio-group--sizes #0 | light | root | flex-wrap | nowrap | nowrap | ok |
| radio-group--sizes #0 | light | root | row-gap | 12px | 12px | ok |
| radio-group--sizes #0 | light | root | column-gap | 12px | 12px | ok |
| radio-group--sizes #0 | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--sizes #0 | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--sizes #0 | light | label | font-size | 14px | 14px | ok |
| radio-group--sizes #0 | light | label | font-weight | 500 | 500 | ok |
| radio-group--sizes #0 | light | label | line-height | 150% | 21px | ok |
| radio-group--sizes #0 | light | item | gap | 8px | 8px | ok |
| radio-group--sizes #0 · Email | light | control | width | 16px | 16px | ok |
| radio-group--sizes #0 · Email | light | control | height | 16px | 16px | ok |
| radio-group--sizes #0 · Email | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--sizes #0 · Email | light | control | border-width | 1px | 1px | ok |
| radio-group--sizes #0 · Email | light | control | border-style | solid | solid | ok |
| radio-group--sizes #0 · Email | light | control | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| radio-group--sizes #0 · Email | light | control | border-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| radio-group--sizes #0 · Email | light | control | outline-style | none | none | ok |
| radio-group--sizes #0 · Email | light | dot | visible | yes | yes | ok |
| radio-group--sizes #0 · Email | light | dot | width | 8px | 8px | ok |
| radio-group--sizes #0 · Email | light | dot | height | 8px | 8px | ok |
| radio-group--sizes #0 · Email | light | dot | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--sizes #0 · Email | light | dot | offset (centered) | 4.0px (flex center) | 4px | ok |
| radio-group--sizes #0 · Email | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--sizes #0 · Email | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--sizes #0 · Email | light | text | font-size | 14px | 14px | ok |
| radio-group--sizes #0 · Email | light | text | font-weight | 400 | 400 | ok |
| radio-group--sizes #0 · Email | light | text | line-height | 16px | 16px | ok |
| radio-group--sizes #0 · Phone | light | control | width | 16px | 16px | ok |
| radio-group--sizes #0 · Phone | light | control | height | 16px | 16px | ok |
| radio-group--sizes #0 · Phone | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--sizes #0 · Phone | light | control | border-width | 1px | 1px | ok |
| radio-group--sizes #0 · Phone | light | control | border-style | solid | solid | ok |
| radio-group--sizes #0 · Phone | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--sizes #0 · Phone | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--sizes #0 · Phone | light | control | outline-style | none | none | ok |
| radio-group--sizes #0 · Phone | light | dot | visible | no | no | ok |
| radio-group--sizes #0 · Phone | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--sizes #0 · Phone | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--sizes #0 · Phone | light | text | font-size | 14px | 14px | ok |
| radio-group--sizes #0 · Phone | light | text | font-weight | 400 | 400 | ok |
| radio-group--sizes #0 · Phone | light | text | line-height | 16px | 16px | ok |
| radio-group--sizes #0 · Text message | light | control | width | 16px | 16px | ok |
| radio-group--sizes #0 · Text message | light | control | height | 16px | 16px | ok |
| radio-group--sizes #0 · Text message | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--sizes #0 · Text message | light | control | border-width | 1px | 1px | ok |
| radio-group--sizes #0 · Text message | light | control | border-style | solid | solid | ok |
| radio-group--sizes #0 · Text message | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--sizes #0 · Text message | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--sizes #0 · Text message | light | control | outline-style | none | none | ok |
| radio-group--sizes #0 · Text message | light | dot | visible | no | no | ok |
| radio-group--sizes #0 · Text message | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--sizes #0 · Text message | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--sizes #0 · Text message | light | text | font-size | 14px | 14px | ok |
| radio-group--sizes #0 · Text message | light | text | font-weight | 400 | 400 | ok |
| radio-group--sizes #0 · Text message | light | text | line-height | 16px | 16px | ok |
| radio-group--sizes #1 | light | root | flex-direction | column | column | ok |
| radio-group--sizes #1 | light | root | flex-wrap | nowrap | nowrap | ok |
| radio-group--sizes #1 | light | root | row-gap | 12px | 12px | ok |
| radio-group--sizes #1 | light | root | column-gap | 12px | 12px | ok |
| radio-group--sizes #1 | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--sizes #1 | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--sizes #1 | light | label | font-size | 14px | 14px | ok |
| radio-group--sizes #1 | light | label | font-weight | 500 | 500 | ok |
| radio-group--sizes #1 | light | label | line-height | 150% | 21px | ok |
| radio-group--sizes #1 · Email | light | control | width | 20px | 20px | ok |
| radio-group--sizes #1 · Email | light | control | height | 20px | 20px | ok |
| radio-group--sizes #1 · Email | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--sizes #1 · Email | light | control | border-width | 1px | 1px | ok |
| radio-group--sizes #1 · Email | light | control | border-style | solid | solid | ok |
| radio-group--sizes #1 · Email | light | control | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| radio-group--sizes #1 · Email | light | control | border-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| radio-group--sizes #1 · Email | light | control | outline-style | none | none | ok |
| radio-group--sizes #1 · Email | light | dot | visible | yes | yes | ok |
| radio-group--sizes #1 · Email | light | dot | width | 8px | 8px | ok |
| radio-group--sizes #1 · Email | light | dot | height | 8px | 8px | ok |
| radio-group--sizes #1 · Email | light | dot | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--sizes #1 · Email | light | dot | offset (centered) | 6.0px (flex center) | 6px | ok |
| radio-group--sizes #1 · Email | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--sizes #1 · Email | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--sizes #1 · Email | light | text | font-size | 14px | 14px | ok |
| radio-group--sizes #1 · Email | light | text | font-weight | 400 | 400 | ok |
| radio-group--sizes #1 · Email | light | text | line-height | 20px | 20px | ok |
| radio-group--sizes #1 · Phone | light | control | width | 20px | 20px | ok |
| radio-group--sizes #1 · Phone | light | control | height | 20px | 20px | ok |
| radio-group--sizes #1 · Phone | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--sizes #1 · Phone | light | control | border-width | 1px | 1px | ok |
| radio-group--sizes #1 · Phone | light | control | border-style | solid | solid | ok |
| radio-group--sizes #1 · Phone | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--sizes #1 · Phone | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--sizes #1 · Phone | light | control | outline-style | none | none | ok |
| radio-group--sizes #1 · Phone | light | dot | visible | no | no | ok |
| radio-group--sizes #1 · Phone | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--sizes #1 · Phone | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--sizes #1 · Phone | light | text | font-size | 14px | 14px | ok |
| radio-group--sizes #1 · Phone | light | text | font-weight | 400 | 400 | ok |
| radio-group--sizes #1 · Phone | light | text | line-height | 20px | 20px | ok |
| radio-group--sizes #1 · Text message | light | control | width | 20px | 20px | ok |
| radio-group--sizes #1 · Text message | light | control | height | 20px | 20px | ok |
| radio-group--sizes #1 · Text message | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--sizes #1 · Text message | light | control | border-width | 1px | 1px | ok |
| radio-group--sizes #1 · Text message | light | control | border-style | solid | solid | ok |
| radio-group--sizes #1 · Text message | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--sizes #1 · Text message | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--sizes #1 · Text message | light | control | outline-style | none | none | ok |
| radio-group--sizes #1 · Text message | light | dot | visible | no | no | ok |
| radio-group--sizes #1 · Text message | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--sizes #1 · Text message | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--sizes #1 · Text message | light | text | font-size | 14px | 14px | ok |
| radio-group--sizes #1 · Text message | light | text | font-weight | 400 | 400 | ok |
| radio-group--sizes #1 · Text message | light | text | line-height | 20px | 20px | ok |
| radio-group--sizes #2 | light | root | flex-direction | column | column | ok |
| radio-group--sizes #2 | light | root | flex-wrap | nowrap | nowrap | ok |
| radio-group--sizes #2 | light | root | row-gap | 12px | 12px | ok |
| radio-group--sizes #2 | light | root | column-gap | 12px | 12px | ok |
| radio-group--sizes #2 | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--sizes #2 | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--sizes #2 | light | label | font-size | 14px | 14px | ok |
| radio-group--sizes #2 | light | label | font-weight | 500 | 500 | ok |
| radio-group--sizes #2 | light | label | line-height | 150% | 21px | ok |
| radio-group--sizes #2 | light | item | gap | 8px | 8px | ok |
| radio-group--sizes #2 · Email | light | control | width | 24px | 24px | ok |
| radio-group--sizes #2 · Email | light | control | height | 24px | 24px | ok |
| radio-group--sizes #2 · Email | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--sizes #2 · Email | light | control | border-width | 1px | 1px | ok |
| radio-group--sizes #2 · Email | light | control | border-style | solid | solid | ok |
| radio-group--sizes #2 · Email | light | control | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| radio-group--sizes #2 · Email | light | control | border-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| radio-group--sizes #2 · Email | light | control | outline-style | none | none | ok |
| radio-group--sizes #2 · Email | light | dot | visible | yes | yes | ok |
| radio-group--sizes #2 · Email | light | dot | width | 12px | 12px | ok |
| radio-group--sizes #2 · Email | light | dot | height | 12px | 12px | ok |
| radio-group--sizes #2 · Email | light | dot | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--sizes #2 · Email | light | dot | offset (centered) | 6.0px (flex center) | 6px | ok |
| radio-group--sizes #2 · Email | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--sizes #2 · Email | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--sizes #2 · Email | light | text | font-size | 16px | 16px | ok |
| radio-group--sizes #2 · Email | light | text | font-weight | 400 | 400 | ok |
| radio-group--sizes #2 · Email | light | text | line-height | 24px | 24px | ok |
| radio-group--sizes #2 · Phone | light | control | width | 24px | 24px | ok |
| radio-group--sizes #2 · Phone | light | control | height | 24px | 24px | ok |
| radio-group--sizes #2 · Phone | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--sizes #2 · Phone | light | control | border-width | 1px | 1px | ok |
| radio-group--sizes #2 · Phone | light | control | border-style | solid | solid | ok |
| radio-group--sizes #2 · Phone | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--sizes #2 · Phone | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--sizes #2 · Phone | light | control | outline-style | none | none | ok |
| radio-group--sizes #2 · Phone | light | dot | visible | no | no | ok |
| radio-group--sizes #2 · Phone | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--sizes #2 · Phone | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--sizes #2 · Phone | light | text | font-size | 16px | 16px | ok |
| radio-group--sizes #2 · Phone | light | text | font-weight | 400 | 400 | ok |
| radio-group--sizes #2 · Phone | light | text | line-height | 24px | 24px | ok |
| radio-group--sizes #2 · Text message | light | control | width | 24px | 24px | ok |
| radio-group--sizes #2 · Text message | light | control | height | 24px | 24px | ok |
| radio-group--sizes #2 · Text message | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--sizes #2 · Text message | light | control | border-width | 1px | 1px | ok |
| radio-group--sizes #2 · Text message | light | control | border-style | solid | solid | ok |
| radio-group--sizes #2 · Text message | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--sizes #2 · Text message | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--sizes #2 · Text message | light | control | outline-style | none | none | ok |
| radio-group--sizes #2 · Text message | light | dot | visible | no | no | ok |
| radio-group--sizes #2 · Text message | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--sizes #2 · Text message | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--sizes #2 · Text message | light | text | font-size | 16px | 16px | ok |
| radio-group--sizes #2 · Text message | light | text | font-weight | 400 | 400 | ok |
| radio-group--sizes #2 · Text message | light | text | line-height | 24px | 24px | ok |
| radio-group--horizontal | light | root | flex-direction | row | row | ok |
| radio-group--horizontal | light | root | flex-wrap | wrap | wrap | ok |
| radio-group--horizontal | light | root | row-gap | 12px | 12px | ok |
| radio-group--horizontal | light | root | column-gap | 16px | 16px | ok |
| radio-group--horizontal | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--horizontal | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--horizontal | light | label | font-size | 14px | 14px | ok |
| radio-group--horizontal | light | label | font-weight | 500 | 500 | ok |
| radio-group--horizontal | light | label | line-height | 150% | 21px | ok |
| radio-group--horizontal | light | label | width | 100% | flex-basis 100% | ok |
| radio-group--horizontal · Email | light | control | width | 20px | 20px | ok |
| radio-group--horizontal · Email | light | control | height | 20px | 20px | ok |
| radio-group--horizontal · Email | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--horizontal · Email | light | control | border-width | 1px | 1px | ok |
| radio-group--horizontal · Email | light | control | border-style | solid | solid | ok |
| radio-group--horizontal · Email | light | control | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| radio-group--horizontal · Email | light | control | border-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| radio-group--horizontal · Email | light | control | outline-style | none | none | ok |
| radio-group--horizontal · Email | light | dot | visible | yes | yes | ok |
| radio-group--horizontal · Email | light | dot | width | 8px | 8px | ok |
| radio-group--horizontal · Email | light | dot | height | 8px | 8px | ok |
| radio-group--horizontal · Email | light | dot | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--horizontal · Email | light | dot | offset (centered) | 6.0px (flex center) | 6px | ok |
| radio-group--horizontal · Email | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--horizontal · Email | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--horizontal · Email | light | text | font-size | 14px | 14px | ok |
| radio-group--horizontal · Email | light | text | font-weight | 400 | 400 | ok |
| radio-group--horizontal · Email | light | text | line-height | 20px | 20px | ok |
| radio-group--horizontal · Phone | light | control | width | 20px | 20px | ok |
| radio-group--horizontal · Phone | light | control | height | 20px | 20px | ok |
| radio-group--horizontal · Phone | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--horizontal · Phone | light | control | border-width | 1px | 1px | ok |
| radio-group--horizontal · Phone | light | control | border-style | solid | solid | ok |
| radio-group--horizontal · Phone | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--horizontal · Phone | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--horizontal · Phone | light | control | outline-style | none | none | ok |
| radio-group--horizontal · Phone | light | dot | visible | no | no | ok |
| radio-group--horizontal · Phone | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--horizontal · Phone | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--horizontal · Phone | light | text | font-size | 14px | 14px | ok |
| radio-group--horizontal · Phone | light | text | font-weight | 400 | 400 | ok |
| radio-group--horizontal · Phone | light | text | line-height | 20px | 20px | ok |
| radio-group--horizontal · Text message | light | control | width | 20px | 20px | ok |
| radio-group--horizontal · Text message | light | control | height | 20px | 20px | ok |
| radio-group--horizontal · Text message | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--horizontal · Text message | light | control | border-width | 1px | 1px | ok |
| radio-group--horizontal · Text message | light | control | border-style | solid | solid | ok |
| radio-group--horizontal · Text message | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--horizontal · Text message | light | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--horizontal · Text message | light | control | outline-style | none | none | ok |
| radio-group--horizontal · Text message | light | dot | visible | no | no | ok |
| radio-group--horizontal · Text message | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--horizontal · Text message | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--horizontal · Text message | light | text | font-size | 14px | 14px | ok |
| radio-group--horizontal · Text message | light | text | font-weight | 400 | 400 | ok |
| radio-group--horizontal · Text message | light | text | line-height | 20px | 20px | ok |
| radio-group--in-form | light | root | flex-direction | column | column | ok |
| radio-group--in-form | light | root | flex-wrap | nowrap | nowrap | ok |
| radio-group--in-form | light | root | row-gap | 12px | 12px | ok |
| radio-group--in-form | light | root | column-gap | 12px | 12px | ok |
| radio-group--in-form | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--in-form | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--in-form | light | label | font-size | 14px | 14px | ok |
| radio-group--in-form | light | label | font-weight | 500 | 500 | ok |
| radio-group--in-form | light | label | line-height | 150% | 21px | ok |
| radio-group--in-form · Email | light | control | width | 20px | 20px | ok |
| radio-group--in-form · Email | light | control | height | 20px | 20px | ok |
| radio-group--in-form · Email | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--in-form · Email | light | control | border-width | 1px | 1px | ok |
| radio-group--in-form · Email | light | control | border-style | solid | solid | ok |
| radio-group--in-form · Email | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--in-form · Email | light | control | border-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| radio-group--in-form · Email | light | control | outline-style | none | none | ok |
| radio-group--in-form · Email | light | dot | visible | no | no | ok |
| radio-group--in-form · Email | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--in-form · Email | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--in-form · Email | light | text | font-size | 14px | 14px | ok |
| radio-group--in-form · Email | light | text | font-weight | 400 | 400 | ok |
| radio-group--in-form · Email | light | text | line-height | 20px | 20px | ok |
| radio-group--in-form · Phone | light | control | width | 20px | 20px | ok |
| radio-group--in-form · Phone | light | control | height | 20px | 20px | ok |
| radio-group--in-form · Phone | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--in-form · Phone | light | control | border-width | 1px | 1px | ok |
| radio-group--in-form · Phone | light | control | border-style | solid | solid | ok |
| radio-group--in-form · Phone | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--in-form · Phone | light | control | border-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| radio-group--in-form · Phone | light | control | outline-style | none | none | ok |
| radio-group--in-form · Phone | light | dot | visible | no | no | ok |
| radio-group--in-form · Phone | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--in-form · Phone | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--in-form · Phone | light | text | font-size | 14px | 14px | ok |
| radio-group--in-form · Phone | light | text | font-weight | 400 | 400 | ok |
| radio-group--in-form · Phone | light | text | line-height | 20px | 20px | ok |
| radio-group--in-form · Text message | light | control | width | 20px | 20px | ok |
| radio-group--in-form · Text message | light | control | height | 20px | 20px | ok |
| radio-group--in-form · Text message | light | control | border-radius | 9999px | 9999px | ok |
| radio-group--in-form · Text message | light | control | border-width | 1px | 1px | ok |
| radio-group--in-form · Text message | light | control | border-style | solid | solid | ok |
| radio-group--in-form · Text message | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--in-form · Text message | light | control | border-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| radio-group--in-form · Text message | light | control | outline-style | none | none | ok |
| radio-group--in-form · Text message | light | dot | visible | no | no | ok |
| radio-group--in-form · Text message | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--in-form · Text message | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--in-form · Text message | light | text | font-size | 14px | 14px | ok |
| radio-group--in-form · Text message | light | text | font-weight | 400 | 400 | ok |
| radio-group--in-form · Text message | light | text | line-height | 20px | 20px | ok |
| radio-group--in-form | light | error (story markup) | color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| radio-group--in-form | light | error (story markup) | font-size | 12px | 12px | ok |
| radio-group--in-form | light | error (story markup) | font-weight | 500 | 500 | ok |
| radio-group--in-form | light | error (story markup) | line-height | 150% | 18px | ok |
| radio-group--in-form | light | form | gap | 8px | 8px | ok |
| radio-group--default | dark | root | flex-direction | column | column | ok |
| radio-group--default | dark | root | flex-wrap | nowrap | nowrap | ok |
| radio-group--default | dark | root | row-gap | 12px | 12px | ok |
| radio-group--default | dark | root | column-gap | 12px | 12px | ok |
| radio-group--default | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--default | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--default | dark | label | font-size | 14px | 14px | ok |
| radio-group--default | dark | label | font-weight | 500 | 500 | ok |
| radio-group--default | dark | label | line-height | 150% | 21px | ok |
| radio-group--default | dark | item | gap | 8px | 8px | ok |
| radio-group--default · Email | dark | control | width | 20px | 20px | ok |
| radio-group--default · Email | dark | control | height | 20px | 20px | ok |
| radio-group--default · Email | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--default · Email | dark | control | border-width | 1px | 1px | ok |
| radio-group--default · Email | dark | control | border-style | solid | solid | ok |
| radio-group--default · Email | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--default · Email | dark | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--default · Email | dark | control | outline-style | none | none | ok |
| radio-group--default · Email | dark | dot | visible | no | no | ok |
| radio-group--default · Email | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--default · Email | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--default · Email | dark | text | font-size | 14px | 14px | ok |
| radio-group--default · Email | dark | text | font-weight | 400 | 400 | ok |
| radio-group--default · Email | dark | text | line-height | 20px | 20px | ok |
| radio-group--default · Phone | dark | control | width | 20px | 20px | ok |
| radio-group--default · Phone | dark | control | height | 20px | 20px | ok |
| radio-group--default · Phone | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--default · Phone | dark | control | border-width | 1px | 1px | ok |
| radio-group--default · Phone | dark | control | border-style | solid | solid | ok |
| radio-group--default · Phone | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--default · Phone | dark | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--default · Phone | dark | control | outline-style | none | none | ok |
| radio-group--default · Phone | dark | dot | visible | no | no | ok |
| radio-group--default · Phone | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--default · Phone | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--default · Phone | dark | text | font-size | 14px | 14px | ok |
| radio-group--default · Phone | dark | text | font-weight | 400 | 400 | ok |
| radio-group--default · Phone | dark | text | line-height | 20px | 20px | ok |
| radio-group--default · Text message | dark | control | width | 20px | 20px | ok |
| radio-group--default · Text message | dark | control | height | 20px | 20px | ok |
| radio-group--default · Text message | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--default · Text message | dark | control | border-width | 1px | 1px | ok |
| radio-group--default · Text message | dark | control | border-style | solid | solid | ok |
| radio-group--default · Text message | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--default · Text message | dark | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--default · Text message | dark | control | outline-style | none | none | ok |
| radio-group--default · Text message | dark | dot | visible | no | no | ok |
| radio-group--default · Text message | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--default · Text message | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--default · Text message | dark | text | font-size | 14px | 14px | ok |
| radio-group--default · Text message | dark | text | font-weight | 400 | 400 | ok |
| radio-group--default · Text message | dark | text | line-height | 20px | 20px | ok |
| radio-group--checked | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--checked | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked | dark | label | font-size | 14px | 14px | ok |
| radio-group--checked | dark | label | font-weight | 500 | 500 | ok |
| radio-group--checked | dark | label | line-height | 150% | 21px | ok |
| radio-group--checked · Email | dark | control | width | 20px | 20px | ok |
| radio-group--checked · Email | dark | control | height | 20px | 20px | ok |
| radio-group--checked · Email | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--checked · Email | dark | control | border-width | 1px | 1px | ok |
| radio-group--checked · Email | dark | control | border-style | solid | solid | ok |
| radio-group--checked · Email | dark | control | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| radio-group--checked · Email | dark | control | border-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| radio-group--checked · Email | dark | control | outline-style | none | none | ok |
| radio-group--checked · Email | dark | dot | visible | yes | yes | ok |
| radio-group--checked · Email | dark | dot | width | 8px | 8px | ok |
| radio-group--checked · Email | dark | dot | height | 8px | 8px | ok |
| radio-group--checked · Email | dark | dot | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--checked · Email | dark | dot | offset (centered) | 6.0px (flex center) | 6px | ok |
| radio-group--checked · Email | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--checked · Email | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked · Email | dark | text | font-size | 14px | 14px | ok |
| radio-group--checked · Email | dark | text | font-weight | 400 | 400 | ok |
| radio-group--checked · Email | dark | text | line-height | 20px | 20px | ok |
| radio-group--checked · Phone | dark | control | width | 20px | 20px | ok |
| radio-group--checked · Phone | dark | control | height | 20px | 20px | ok |
| radio-group--checked · Phone | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--checked · Phone | dark | control | border-width | 1px | 1px | ok |
| radio-group--checked · Phone | dark | control | border-style | solid | solid | ok |
| radio-group--checked · Phone | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--checked · Phone | dark | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--checked · Phone | dark | control | outline-style | none | none | ok |
| radio-group--checked · Phone | dark | dot | visible | no | no | ok |
| radio-group--checked · Phone | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--checked · Phone | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked · Phone | dark | text | font-size | 14px | 14px | ok |
| radio-group--checked · Phone | dark | text | font-weight | 400 | 400 | ok |
| radio-group--checked · Phone | dark | text | line-height | 20px | 20px | ok |
| radio-group--checked · Text message | dark | control | width | 20px | 20px | ok |
| radio-group--checked · Text message | dark | control | height | 20px | 20px | ok |
| radio-group--checked · Text message | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--checked · Text message | dark | control | border-width | 1px | 1px | ok |
| radio-group--checked · Text message | dark | control | border-style | solid | solid | ok |
| radio-group--checked · Text message | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--checked · Text message | dark | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--checked · Text message | dark | control | outline-style | none | none | ok |
| radio-group--checked · Text message | dark | dot | visible | no | no | ok |
| radio-group--checked · Text message | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--checked · Text message | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked · Text message | dark | text | font-size | 14px | 14px | ok |
| radio-group--checked · Text message | dark | text | font-weight | 400 | 400 | ok |
| radio-group--checked · Text message | dark | text | line-height | 20px | 20px | ok |
| radio-group--hover | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--hover | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--hover | dark | label | font-size | 14px | 14px | ok |
| radio-group--hover | dark | label | font-weight | 500 | 500 | ok |
| radio-group--hover | dark | label | line-height | 150% | 21px | ok |
| radio-group--hover · Email | dark | control | width | 20px | 20px | ok |
| radio-group--hover · Email | dark | control | height | 20px | 20px | ok |
| radio-group--hover · Email | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--hover · Email | dark | control | border-width | 1px | 1px | ok |
| radio-group--hover · Email | dark | control | border-style | solid | solid | ok |
| radio-group--hover · Email | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--hover · Email | dark | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--hover · Email | dark | control | outline-style | none | none | ok |
| radio-group--hover · Email | dark | dot | visible | no | no | ok |
| radio-group--hover · Email | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--hover · Email | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--hover · Email | dark | text | font-size | 14px | 14px | ok |
| radio-group--hover · Email | dark | text | font-weight | 400 | 400 | ok |
| radio-group--hover · Email | dark | text | line-height | 20px | 20px | ok |
| radio-group--hover · Phone | dark | control | width | 20px | 20px | ok |
| radio-group--hover · Phone | dark | control | height | 20px | 20px | ok |
| radio-group--hover · Phone | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--hover · Phone | dark | control | border-width | 1px | 1px | ok |
| radio-group--hover · Phone | dark | control | border-style | solid | solid | ok |
| radio-group--hover · Phone | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--hover · Phone | dark | control | border-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| radio-group--hover · Phone | dark | control | outline-style | none | none | ok |
| radio-group--hover · Phone | dark | dot | visible | no | no | ok |
| radio-group--hover · Phone | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--hover · Phone | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--hover · Phone | dark | text | font-size | 14px | 14px | ok |
| radio-group--hover · Phone | dark | text | font-weight | 400 | 400 | ok |
| radio-group--hover · Phone | dark | text | line-height | 20px | 20px | ok |
| radio-group--hover · Text message | dark | control | width | 20px | 20px | ok |
| radio-group--hover · Text message | dark | control | height | 20px | 20px | ok |
| radio-group--hover · Text message | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--hover · Text message | dark | control | border-width | 1px | 1px | ok |
| radio-group--hover · Text message | dark | control | border-style | solid | solid | ok |
| radio-group--hover · Text message | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--hover · Text message | dark | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--hover · Text message | dark | control | outline-style | none | none | ok |
| radio-group--hover · Text message | dark | dot | visible | no | no | ok |
| radio-group--hover · Text message | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--hover · Text message | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--hover · Text message | dark | text | font-size | 14px | 14px | ok |
| radio-group--hover · Text message | dark | text | font-weight | 400 | 400 | ok |
| radio-group--hover · Text message | dark | text | line-height | 20px | 20px | ok |
| radio-group--hover · Email | dark | item | y in group | 33px | 33px | ok |
| radio-group--hover · Phone | dark | item | y in group | 65px | 65px | ok |
| radio-group--hover · Text message | dark | item | y in group | 97px | 97px | ok |
| radio-group--checked-hover | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--checked-hover | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked-hover | dark | label | font-size | 14px | 14px | ok |
| radio-group--checked-hover | dark | label | font-weight | 500 | 500 | ok |
| radio-group--checked-hover | dark | label | line-height | 150% | 21px | ok |
| radio-group--checked-hover · Email | dark | control | width | 20px | 20px | ok |
| radio-group--checked-hover · Email | dark | control | height | 20px | 20px | ok |
| radio-group--checked-hover · Email | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--checked-hover · Email | dark | control | border-width | 1px | 1px | ok |
| radio-group--checked-hover · Email | dark | control | border-style | solid | solid | ok |
| radio-group--checked-hover · Email | dark | control | background-color | oklch(79.5% 0.104 258) | oklch(0.7947 0.1043 257.99) | ok |
| radio-group--checked-hover · Email | dark | control | border-color | oklch(79.5% 0.104 258) | oklch(0.7947 0.1043 257.99) | ok |
| radio-group--checked-hover · Email | dark | control | outline-style | none | none | ok |
| radio-group--checked-hover · Email | dark | dot | visible | yes | yes | ok |
| radio-group--checked-hover · Email | dark | dot | width | 8px | 8px | ok |
| radio-group--checked-hover · Email | dark | dot | height | 8px | 8px | ok |
| radio-group--checked-hover · Email | dark | dot | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--checked-hover · Email | dark | dot | offset (centered) | 6.0px (flex center) | 6px | ok |
| radio-group--checked-hover · Email | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--checked-hover · Email | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked-hover · Email | dark | text | font-size | 14px | 14px | ok |
| radio-group--checked-hover · Email | dark | text | font-weight | 400 | 400 | ok |
| radio-group--checked-hover · Email | dark | text | line-height | 20px | 20px | ok |
| radio-group--checked-hover · Phone | dark | control | width | 20px | 20px | ok |
| radio-group--checked-hover · Phone | dark | control | height | 20px | 20px | ok |
| radio-group--checked-hover · Phone | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--checked-hover · Phone | dark | control | border-width | 1px | 1px | ok |
| radio-group--checked-hover · Phone | dark | control | border-style | solid | solid | ok |
| radio-group--checked-hover · Phone | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--checked-hover · Phone | dark | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--checked-hover · Phone | dark | control | outline-style | none | none | ok |
| radio-group--checked-hover · Phone | dark | dot | visible | no | no | ok |
| radio-group--checked-hover · Phone | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--checked-hover · Phone | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked-hover · Phone | dark | text | font-size | 14px | 14px | ok |
| radio-group--checked-hover · Phone | dark | text | font-weight | 400 | 400 | ok |
| radio-group--checked-hover · Phone | dark | text | line-height | 20px | 20px | ok |
| radio-group--checked-hover · Text message | dark | control | width | 20px | 20px | ok |
| radio-group--checked-hover · Text message | dark | control | height | 20px | 20px | ok |
| radio-group--checked-hover · Text message | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--checked-hover · Text message | dark | control | border-width | 1px | 1px | ok |
| radio-group--checked-hover · Text message | dark | control | border-style | solid | solid | ok |
| radio-group--checked-hover · Text message | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--checked-hover · Text message | dark | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--checked-hover · Text message | dark | control | outline-style | none | none | ok |
| radio-group--checked-hover · Text message | dark | dot | visible | no | no | ok |
| radio-group--checked-hover · Text message | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--checked-hover · Text message | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked-hover · Text message | dark | text | font-size | 14px | 14px | ok |
| radio-group--checked-hover · Text message | dark | text | font-weight | 400 | 400 | ok |
| radio-group--checked-hover · Text message | dark | text | line-height | 20px | 20px | ok |
| radio-group--checked-hover · Email | dark | item | y in group | 33px | 33px | ok |
| radio-group--checked-hover · Phone | dark | item | y in group | 65px | 65px | ok |
| radio-group--checked-hover · Text message | dark | item | y in group | 97px | 97px | ok |
| radio-group--focus-visible | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--focus-visible | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--focus-visible | dark | label | font-size | 14px | 14px | ok |
| radio-group--focus-visible | dark | label | font-weight | 500 | 500 | ok |
| radio-group--focus-visible | dark | label | line-height | 150% | 21px | ok |
| radio-group--focus-visible · Email | dark | control | width | 20px | 20px | ok |
| radio-group--focus-visible · Email | dark | control | height | 20px | 20px | ok |
| radio-group--focus-visible · Email | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--focus-visible · Email | dark | control | border-width | 1px | 1px | ok |
| radio-group--focus-visible · Email | dark | control | border-style | solid | solid | ok |
| radio-group--focus-visible · Email | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--focus-visible · Email | dark | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--focus-visible · Email | dark | control | outline-style | solid | solid | ok |
| radio-group--focus-visible · Email | dark | control | outline-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| radio-group--focus-visible · Email | dark | control | outline-width | 2px | 2px | ok |
| radio-group--focus-visible · Email | dark | control | outline-offset | 2px | 2px | ok |
| radio-group--focus-visible · Email | dark | dot | visible | no | no | ok |
| radio-group--focus-visible · Email | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--focus-visible · Email | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--focus-visible · Email | dark | text | font-size | 14px | 14px | ok |
| radio-group--focus-visible · Email | dark | text | font-weight | 400 | 400 | ok |
| radio-group--focus-visible · Email | dark | text | line-height | 20px | 20px | ok |
| radio-group--focus-visible · Phone | dark | control | width | 20px | 20px | ok |
| radio-group--focus-visible · Phone | dark | control | height | 20px | 20px | ok |
| radio-group--focus-visible · Phone | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--focus-visible · Phone | dark | control | border-width | 1px | 1px | ok |
| radio-group--focus-visible · Phone | dark | control | border-style | solid | solid | ok |
| radio-group--focus-visible · Phone | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--focus-visible · Phone | dark | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--focus-visible · Phone | dark | control | outline-style | none | none | ok |
| radio-group--focus-visible · Phone | dark | dot | visible | no | no | ok |
| radio-group--focus-visible · Phone | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--focus-visible · Phone | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--focus-visible · Phone | dark | text | font-size | 14px | 14px | ok |
| radio-group--focus-visible · Phone | dark | text | font-weight | 400 | 400 | ok |
| radio-group--focus-visible · Phone | dark | text | line-height | 20px | 20px | ok |
| radio-group--focus-visible · Text message | dark | control | width | 20px | 20px | ok |
| radio-group--focus-visible · Text message | dark | control | height | 20px | 20px | ok |
| radio-group--focus-visible · Text message | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--focus-visible · Text message | dark | control | border-width | 1px | 1px | ok |
| radio-group--focus-visible · Text message | dark | control | border-style | solid | solid | ok |
| radio-group--focus-visible · Text message | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--focus-visible · Text message | dark | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--focus-visible · Text message | dark | control | outline-style | none | none | ok |
| radio-group--focus-visible · Text message | dark | dot | visible | no | no | ok |
| radio-group--focus-visible · Text message | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--focus-visible · Text message | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--focus-visible · Text message | dark | text | font-size | 14px | 14px | ok |
| radio-group--focus-visible · Text message | dark | text | font-weight | 400 | 400 | ok |
| radio-group--focus-visible · Text message | dark | text | line-height | 20px | 20px | ok |
| radio-group--focus-visible · Email | dark | item | y in group | 33px | 33px | ok |
| radio-group--focus-visible · Phone | dark | item | y in group | 65px | 65px | ok |
| radio-group--focus-visible · Text message | dark | item | y in group | 97px | 97px | ok |
| radio-group--checked-focus-visible | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--checked-focus-visible | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked-focus-visible | dark | label | font-size | 14px | 14px | ok |
| radio-group--checked-focus-visible | dark | label | font-weight | 500 | 500 | ok |
| radio-group--checked-focus-visible | dark | label | line-height | 150% | 21px | ok |
| radio-group--checked-focus-visible · Email | dark | control | width | 20px | 20px | ok |
| radio-group--checked-focus-visible · Email | dark | control | height | 20px | 20px | ok |
| radio-group--checked-focus-visible · Email | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--checked-focus-visible · Email | dark | control | border-width | 1px | 1px | ok |
| radio-group--checked-focus-visible · Email | dark | control | border-style | solid | solid | ok |
| radio-group--checked-focus-visible · Email | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--checked-focus-visible · Email | dark | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--checked-focus-visible · Email | dark | control | outline-style | none | none | ok |
| radio-group--checked-focus-visible · Email | dark | dot | visible | no | no | ok |
| radio-group--checked-focus-visible · Email | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--checked-focus-visible · Email | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked-focus-visible · Email | dark | text | font-size | 14px | 14px | ok |
| radio-group--checked-focus-visible · Email | dark | text | font-weight | 400 | 400 | ok |
| radio-group--checked-focus-visible · Email | dark | text | line-height | 20px | 20px | ok |
| radio-group--checked-focus-visible · Phone | dark | control | width | 20px | 20px | ok |
| radio-group--checked-focus-visible · Phone | dark | control | height | 20px | 20px | ok |
| radio-group--checked-focus-visible · Phone | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--checked-focus-visible · Phone | dark | control | border-width | 1px | 1px | ok |
| radio-group--checked-focus-visible · Phone | dark | control | border-style | solid | solid | ok |
| radio-group--checked-focus-visible · Phone | dark | control | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| radio-group--checked-focus-visible · Phone | dark | control | border-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| radio-group--checked-focus-visible · Phone | dark | control | outline-style | solid | solid | ok |
| radio-group--checked-focus-visible · Phone | dark | control | outline-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| radio-group--checked-focus-visible · Phone | dark | control | outline-width | 2px | 2px | ok |
| radio-group--checked-focus-visible · Phone | dark | control | outline-offset | 2px | 2px | ok |
| radio-group--checked-focus-visible · Phone | dark | dot | visible | yes | yes | ok |
| radio-group--checked-focus-visible · Phone | dark | dot | width | 8px | 8px | ok |
| radio-group--checked-focus-visible · Phone | dark | dot | height | 8px | 8px | ok |
| radio-group--checked-focus-visible · Phone | dark | dot | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--checked-focus-visible · Phone | dark | dot | offset (centered) | 6.0px (flex center) | 6px | ok |
| radio-group--checked-focus-visible · Phone | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--checked-focus-visible · Phone | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked-focus-visible · Phone | dark | text | font-size | 14px | 14px | ok |
| radio-group--checked-focus-visible · Phone | dark | text | font-weight | 400 | 400 | ok |
| radio-group--checked-focus-visible · Phone | dark | text | line-height | 20px | 20px | ok |
| radio-group--checked-focus-visible · Text message | dark | control | width | 20px | 20px | ok |
| radio-group--checked-focus-visible · Text message | dark | control | height | 20px | 20px | ok |
| radio-group--checked-focus-visible · Text message | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--checked-focus-visible · Text message | dark | control | border-width | 1px | 1px | ok |
| radio-group--checked-focus-visible · Text message | dark | control | border-style | solid | solid | ok |
| radio-group--checked-focus-visible · Text message | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--checked-focus-visible · Text message | dark | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--checked-focus-visible · Text message | dark | control | outline-style | none | none | ok |
| radio-group--checked-focus-visible · Text message | dark | dot | visible | no | no | ok |
| radio-group--checked-focus-visible · Text message | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--checked-focus-visible · Text message | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--checked-focus-visible · Text message | dark | text | font-size | 14px | 14px | ok |
| radio-group--checked-focus-visible · Text message | dark | text | font-weight | 400 | 400 | ok |
| radio-group--checked-focus-visible · Text message | dark | text | line-height | 20px | 20px | ok |
| radio-group--checked-focus-visible · Email | dark | item | y in group | 33px | 33px | ok |
| radio-group--checked-focus-visible · Phone | dark | item | y in group | 65px | 65px | ok |
| radio-group--checked-focus-visible · Text message | dark | item | y in group | 97px | 97px | ok |
| radio-group--invalid | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--invalid | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--invalid | dark | label | font-size | 14px | 14px | ok |
| radio-group--invalid | dark | label | font-weight | 500 | 500 | ok |
| radio-group--invalid | dark | label | line-height | 150% | 21px | ok |
| radio-group--invalid · Email | dark | control | width | 20px | 20px | ok |
| radio-group--invalid · Email | dark | control | height | 20px | 20px | ok |
| radio-group--invalid · Email | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--invalid · Email | dark | control | border-width | 1px | 1px | ok |
| radio-group--invalid · Email | dark | control | border-style | solid | solid | ok |
| radio-group--invalid · Email | dark | control | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| radio-group--invalid · Email | dark | control | border-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| radio-group--invalid · Email | dark | control | outline-style | none | none | ok |
| radio-group--invalid · Email | dark | dot | visible | yes | yes | ok |
| radio-group--invalid · Email | dark | dot | width | 8px | 8px | ok |
| radio-group--invalid · Email | dark | dot | height | 8px | 8px | ok |
| radio-group--invalid · Email | dark | dot | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--invalid · Email | dark | dot | offset (centered) | 6.0px (flex center) | 6px | ok |
| radio-group--invalid · Email | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--invalid · Email | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--invalid · Email | dark | text | font-size | 14px | 14px | ok |
| radio-group--invalid · Email | dark | text | font-weight | 400 | 400 | ok |
| radio-group--invalid · Email | dark | text | line-height | 20px | 20px | ok |
| radio-group--invalid · Phone | dark | control | width | 20px | 20px | ok |
| radio-group--invalid · Phone | dark | control | height | 20px | 20px | ok |
| radio-group--invalid · Phone | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--invalid · Phone | dark | control | border-width | 1px | 1px | ok |
| radio-group--invalid · Phone | dark | control | border-style | solid | solid | ok |
| radio-group--invalid · Phone | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--invalid · Phone | dark | control | border-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| radio-group--invalid · Phone | dark | control | outline-style | none | none | ok |
| radio-group--invalid · Phone | dark | dot | visible | no | no | ok |
| radio-group--invalid · Text message | dark | control | width | 20px | 20px | ok |
| radio-group--invalid · Text message | dark | control | height | 20px | 20px | ok |
| radio-group--invalid · Text message | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--invalid · Text message | dark | control | border-width | 1px | 1px | ok |
| radio-group--invalid · Text message | dark | control | border-style | solid | solid | ok |
| radio-group--invalid · Text message | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--invalid · Text message | dark | control | border-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| radio-group--invalid · Text message | dark | control | outline-style | none | none | ok |
| radio-group--invalid · Text message | dark | dot | visible | no | no | ok |
| radio-group--invalid · Text message | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--invalid · Text message | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--invalid · Text message | dark | text | font-size | 14px | 14px | ok |
| radio-group--invalid · Text message | dark | text | font-weight | 400 | 400 | ok |
| radio-group--invalid · Text message | dark | text | line-height | 20px | 20px | ok |
| radio-group--invalid-focus-visible | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--invalid-focus-visible | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--invalid-focus-visible | dark | label | font-size | 14px | 14px | ok |
| radio-group--invalid-focus-visible | dark | label | font-weight | 500 | 500 | ok |
| radio-group--invalid-focus-visible | dark | label | line-height | 150% | 21px | ok |
| radio-group--invalid-focus-visible · Email | dark | control | width | 20px | 20px | ok |
| radio-group--invalid-focus-visible · Email | dark | control | height | 20px | 20px | ok |
| radio-group--invalid-focus-visible · Email | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--invalid-focus-visible · Email | dark | control | border-width | 1px | 1px | ok |
| radio-group--invalid-focus-visible · Email | dark | control | border-style | solid | solid | ok |
| radio-group--invalid-focus-visible · Email | dark | control | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| radio-group--invalid-focus-visible · Email | dark | control | border-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| radio-group--invalid-focus-visible · Email | dark | control | outline-style | solid | solid | ok |
| radio-group--invalid-focus-visible · Email | dark | control | outline-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| radio-group--invalid-focus-visible · Email | dark | control | outline-width | 2px | 2px | ok |
| radio-group--invalid-focus-visible · Email | dark | control | outline-offset | 2px | 2px | ok |
| radio-group--invalid-focus-visible · Email | dark | dot | visible | yes | yes | ok |
| radio-group--invalid-focus-visible · Email | dark | dot | width | 8px | 8px | ok |
| radio-group--invalid-focus-visible · Email | dark | dot | height | 8px | 8px | ok |
| radio-group--invalid-focus-visible · Email | dark | dot | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--invalid-focus-visible · Email | dark | dot | offset (centered) | 6.0px (flex center) | 6px | ok |
| radio-group--invalid-focus-visible · Email | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--invalid-focus-visible · Email | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--invalid-focus-visible · Email | dark | text | font-size | 14px | 14px | ok |
| radio-group--invalid-focus-visible · Email | dark | text | font-weight | 400 | 400 | ok |
| radio-group--invalid-focus-visible · Email | dark | text | line-height | 20px | 20px | ok |
| radio-group--invalid-focus-visible · Phone | dark | control | width | 20px | 20px | ok |
| radio-group--invalid-focus-visible · Phone | dark | control | height | 20px | 20px | ok |
| radio-group--invalid-focus-visible · Phone | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--invalid-focus-visible · Phone | dark | control | border-width | 1px | 1px | ok |
| radio-group--invalid-focus-visible · Phone | dark | control | border-style | solid | solid | ok |
| radio-group--invalid-focus-visible · Phone | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--invalid-focus-visible · Phone | dark | control | border-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| radio-group--invalid-focus-visible · Phone | dark | control | outline-style | none | none | ok |
| radio-group--invalid-focus-visible · Phone | dark | dot | visible | no | no | ok |
| radio-group--invalid-focus-visible · Text message | dark | control | width | 20px | 20px | ok |
| radio-group--invalid-focus-visible · Text message | dark | control | height | 20px | 20px | ok |
| radio-group--invalid-focus-visible · Text message | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--invalid-focus-visible · Text message | dark | control | border-width | 1px | 1px | ok |
| radio-group--invalid-focus-visible · Text message | dark | control | border-style | solid | solid | ok |
| radio-group--invalid-focus-visible · Text message | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--invalid-focus-visible · Text message | dark | control | border-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| radio-group--invalid-focus-visible · Text message | dark | control | outline-style | none | none | ok |
| radio-group--invalid-focus-visible · Text message | dark | dot | visible | no | no | ok |
| radio-group--invalid-focus-visible · Email | dark | item | y in group | 33px | 33px | ok |
| radio-group--invalid-focus-visible · Phone | dark | item | y in group | 65px | 65px | ok |
| radio-group--invalid-focus-visible · Text message | dark | item | y in group | 97px | 97px | ok |
| radio-group--disabled | dark | label | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| radio-group--disabled | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--disabled | dark | label | font-size | 14px | 14px | ok |
| radio-group--disabled | dark | label | font-weight | 500 | 500 | ok |
| radio-group--disabled | dark | label | line-height | 150% | 21px | ok |
| radio-group--disabled · Email | dark | control | width | 20px | 20px | ok |
| radio-group--disabled · Email | dark | control | height | 20px | 20px | ok |
| radio-group--disabled · Email | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--disabled · Email | dark | control | border-width | 1px | 1px | ok |
| radio-group--disabled · Email | dark | control | border-style | solid | solid | ok |
| radio-group--disabled · Email | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--disabled · Email | dark | control | border-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| radio-group--disabled · Email | dark | control | outline-style | none | none | ok |
| radio-group--disabled · Email | dark | dot | visible | yes | yes | ok |
| radio-group--disabled · Email | dark | dot | width | 8px | 8px | ok |
| radio-group--disabled · Email | dark | dot | height | 8px | 8px | ok |
| radio-group--disabled · Email | dark | dot | background-color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| radio-group--disabled · Email | dark | dot | offset (centered) | 6.0px (flex center) | 6px | ok |
| radio-group--disabled · Email | dark | text | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| radio-group--disabled · Email | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--disabled · Email | dark | text | font-size | 14px | 14px | ok |
| radio-group--disabled · Email | dark | text | font-weight | 400 | 400 | ok |
| radio-group--disabled · Email | dark | text | line-height | 20px | 20px | ok |
| radio-group--disabled · Phone | dark | control | width | 20px | 20px | ok |
| radio-group--disabled · Phone | dark | control | height | 20px | 20px | ok |
| radio-group--disabled · Phone | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--disabled · Phone | dark | control | border-width | 1px | 1px | ok |
| radio-group--disabled · Phone | dark | control | border-style | solid | solid | ok |
| radio-group--disabled · Phone | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--disabled · Phone | dark | control | border-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| radio-group--disabled · Phone | dark | control | outline-style | none | none | ok |
| radio-group--disabled · Phone | dark | dot | visible | no | no | ok |
| radio-group--disabled · Phone | dark | text | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| radio-group--disabled · Phone | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--disabled · Phone | dark | text | font-size | 14px | 14px | ok |
| radio-group--disabled · Phone | dark | text | font-weight | 400 | 400 | ok |
| radio-group--disabled · Phone | dark | text | line-height | 20px | 20px | ok |
| radio-group--disabled · Text message | dark | control | width | 20px | 20px | ok |
| radio-group--disabled · Text message | dark | control | height | 20px | 20px | ok |
| radio-group--disabled · Text message | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--disabled · Text message | dark | control | border-width | 1px | 1px | ok |
| radio-group--disabled · Text message | dark | control | border-style | solid | solid | ok |
| radio-group--disabled · Text message | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--disabled · Text message | dark | control | border-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| radio-group--disabled · Text message | dark | control | outline-style | none | none | ok |
| radio-group--disabled · Text message | dark | dot | visible | no | no | ok |
| radio-group--disabled · Text message | dark | text | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| radio-group--disabled · Text message | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--disabled · Text message | dark | text | font-size | 14px | 14px | ok |
| radio-group--disabled · Text message | dark | text | font-weight | 400 | 400 | ok |
| radio-group--disabled · Text message | dark | text | line-height | 20px | 20px | ok |
| radio-group--disabled-item | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--disabled-item | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--disabled-item | dark | label | font-size | 14px | 14px | ok |
| radio-group--disabled-item | dark | label | font-weight | 500 | 500 | ok |
| radio-group--disabled-item | dark | label | line-height | 150% | 21px | ok |
| radio-group--disabled-item · Email | dark | control | width | 20px | 20px | ok |
| radio-group--disabled-item · Email | dark | control | height | 20px | 20px | ok |
| radio-group--disabled-item · Email | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--disabled-item · Email | dark | control | border-width | 1px | 1px | ok |
| radio-group--disabled-item · Email | dark | control | border-style | solid | solid | ok |
| radio-group--disabled-item · Email | dark | control | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| radio-group--disabled-item · Email | dark | control | border-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| radio-group--disabled-item · Email | dark | control | outline-style | none | none | ok |
| radio-group--disabled-item · Email | dark | dot | visible | yes | yes | ok |
| radio-group--disabled-item · Email | dark | dot | width | 8px | 8px | ok |
| radio-group--disabled-item · Email | dark | dot | height | 8px | 8px | ok |
| radio-group--disabled-item · Email | dark | dot | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--disabled-item · Email | dark | dot | offset (centered) | 6.0px (flex center) | 6px | ok |
| radio-group--disabled-item · Phone | dark | control | width | 20px | 20px | ok |
| radio-group--disabled-item · Phone | dark | control | height | 20px | 20px | ok |
| radio-group--disabled-item · Phone | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--disabled-item · Phone | dark | control | border-width | 1px | 1px | ok |
| radio-group--disabled-item · Phone | dark | control | border-style | solid | solid | ok |
| radio-group--disabled-item · Phone | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--disabled-item · Phone | dark | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--disabled-item · Phone | dark | control | outline-style | none | none | ok |
| radio-group--disabled-item · Phone | dark | dot | visible | no | no | ok |
| radio-group--disabled-item · Text message | dark | control | width | 20px | 20px | ok |
| radio-group--disabled-item · Text message | dark | control | height | 20px | 20px | ok |
| radio-group--disabled-item · Text message | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--disabled-item · Text message | dark | control | border-width | 1px | 1px | ok |
| radio-group--disabled-item · Text message | dark | control | border-style | solid | solid | ok |
| radio-group--disabled-item · Text message | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--disabled-item · Text message | dark | control | border-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| radio-group--disabled-item · Text message | dark | control | outline-style | none | none | ok |
| radio-group--disabled-item · Text message | dark | dot | visible | no | no | ok |
| radio-group--disabled-item · Text message | dark | text | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| radio-group--disabled-item · Text message | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--disabled-item · Text message | dark | text | font-size | 14px | 14px | ok |
| radio-group--disabled-item · Text message | dark | text | font-weight | 400 | 400 | ok |
| radio-group--disabled-item · Text message | dark | text | line-height | 20px | 20px | ok |
| radio-group--disabled-item · Email | dark | item | y in group | 33px | 33px | ok |
| radio-group--disabled-item · Phone | dark | item | y in group | 65px | 65px | ok |
| radio-group--disabled-item · Text message | dark | item | y in group | 97px | 97px | ok |
| radio-group--read-only | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--read-only | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--read-only | dark | label | font-size | 14px | 14px | ok |
| radio-group--read-only | dark | label | font-weight | 500 | 500 | ok |
| radio-group--read-only | dark | label | line-height | 150% | 21px | ok |
| radio-group--read-only · Email | dark | control | width | 20px | 20px | ok |
| radio-group--read-only · Email | dark | control | height | 20px | 20px | ok |
| radio-group--read-only · Email | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--read-only · Email | dark | control | border-width | 1px | 1px | ok |
| radio-group--read-only · Email | dark | control | border-style | solid | solid | ok |
| radio-group--read-only · Email | dark | control | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| radio-group--read-only · Email | dark | control | border-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| radio-group--read-only · Email | dark | control | outline-style | none | none | ok |
| radio-group--read-only · Email | dark | dot | visible | yes | yes | ok |
| radio-group--read-only · Email | dark | dot | width | 8px | 8px | ok |
| radio-group--read-only · Email | dark | dot | height | 8px | 8px | ok |
| radio-group--read-only · Email | dark | dot | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--read-only · Email | dark | dot | offset (centered) | 6.0px (flex center) | 6px | ok |
| radio-group--read-only · Phone | dark | control | width | 20px | 20px | ok |
| radio-group--read-only · Phone | dark | control | height | 20px | 20px | ok |
| radio-group--read-only · Phone | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--read-only · Phone | dark | control | border-width | 1px | 1px | ok |
| radio-group--read-only · Phone | dark | control | border-style | solid | solid | ok |
| radio-group--read-only · Phone | dark | control | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| radio-group--read-only · Phone | dark | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--read-only · Phone | dark | control | outline-style | none | none | ok |
| radio-group--read-only · Phone | dark | dot | visible | no | no | ok |
| radio-group--read-only · Text message | dark | control | width | 20px | 20px | ok |
| radio-group--read-only · Text message | dark | control | height | 20px | 20px | ok |
| radio-group--read-only · Text message | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--read-only · Text message | dark | control | border-width | 1px | 1px | ok |
| radio-group--read-only · Text message | dark | control | border-style | solid | solid | ok |
| radio-group--read-only · Text message | dark | control | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| radio-group--read-only · Text message | dark | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--read-only · Text message | dark | control | outline-style | none | none | ok |
| radio-group--read-only · Text message | dark | dot | visible | no | no | ok |
| radio-group--read-only · Text message | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--read-only · Text message | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--read-only · Text message | dark | text | font-size | 14px | 14px | ok |
| radio-group--read-only · Text message | dark | text | font-weight | 400 | 400 | ok |
| radio-group--read-only · Text message | dark | text | line-height | 20px | 20px | ok |
| radio-group--sizes #0 · Email | dark | control | width | 16px | 16px | ok |
| radio-group--sizes #0 · Email | dark | control | height | 16px | 16px | ok |
| radio-group--sizes #0 · Email | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--sizes #0 · Email | dark | control | border-width | 1px | 1px | ok |
| radio-group--sizes #0 · Email | dark | control | border-style | solid | solid | ok |
| radio-group--sizes #0 · Email | dark | control | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| radio-group--sizes #0 · Email | dark | control | border-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| radio-group--sizes #0 · Email | dark | control | outline-style | none | none | ok |
| radio-group--sizes #0 · Email | dark | dot | visible | yes | yes | ok |
| radio-group--sizes #0 · Email | dark | dot | width | 8px | 8px | ok |
| radio-group--sizes #0 · Email | dark | dot | height | 8px | 8px | ok |
| radio-group--sizes #0 · Email | dark | dot | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--sizes #0 · Email | dark | dot | offset (centered) | 4.0px (flex center) | 4px | ok |
| radio-group--sizes #0 · Email | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--sizes #0 · Email | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--sizes #0 · Email | dark | text | font-size | 14px | 14px | ok |
| radio-group--sizes #0 · Email | dark | text | font-weight | 400 | 400 | ok |
| radio-group--sizes #0 · Email | dark | text | line-height | 16px | 16px | ok |
| radio-group--sizes #0 · Phone | dark | control | width | 16px | 16px | ok |
| radio-group--sizes #0 · Phone | dark | control | height | 16px | 16px | ok |
| radio-group--sizes #0 · Phone | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--sizes #0 · Phone | dark | control | border-width | 1px | 1px | ok |
| radio-group--sizes #0 · Phone | dark | control | border-style | solid | solid | ok |
| radio-group--sizes #0 · Phone | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--sizes #0 · Phone | dark | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--sizes #0 · Phone | dark | control | outline-style | none | none | ok |
| radio-group--sizes #0 · Phone | dark | dot | visible | no | no | ok |
| radio-group--sizes #1 | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--sizes #1 | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--sizes #1 | dark | label | font-size | 14px | 14px | ok |
| radio-group--sizes #1 | dark | label | font-weight | 500 | 500 | ok |
| radio-group--sizes #1 | dark | label | line-height | 150% | 21px | ok |
| radio-group--sizes #1 · Email | dark | control | width | 20px | 20px | ok |
| radio-group--sizes #1 · Email | dark | control | height | 20px | 20px | ok |
| radio-group--sizes #1 · Email | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--sizes #1 · Email | dark | control | border-width | 1px | 1px | ok |
| radio-group--sizes #1 · Email | dark | control | border-style | solid | solid | ok |
| radio-group--sizes #1 · Email | dark | control | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| radio-group--sizes #1 · Email | dark | control | border-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| radio-group--sizes #1 · Email | dark | control | outline-style | none | none | ok |
| radio-group--sizes #2 · Email | dark | control | width | 24px | 24px | ok |
| radio-group--sizes #2 · Email | dark | control | height | 24px | 24px | ok |
| radio-group--sizes #2 · Email | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--sizes #2 · Email | dark | control | border-width | 1px | 1px | ok |
| radio-group--sizes #2 · Email | dark | control | border-style | solid | solid | ok |
| radio-group--sizes #2 · Email | dark | control | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| radio-group--sizes #2 · Email | dark | control | border-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| radio-group--sizes #2 · Email | dark | control | outline-style | none | none | ok |
| radio-group--sizes #2 · Email | dark | dot | visible | yes | yes | ok |
| radio-group--sizes #2 · Email | dark | dot | width | 12px | 12px | ok |
| radio-group--sizes #2 · Email | dark | dot | height | 12px | 12px | ok |
| radio-group--sizes #2 · Email | dark | dot | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| radio-group--sizes #2 · Email | dark | dot | offset (centered) | 6.0px (flex center) | 6px | ok |
| radio-group--sizes #2 · Email | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--sizes #2 · Email | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--sizes #2 · Email | dark | text | font-size | 16px | 16px | ok |
| radio-group--sizes #2 · Email | dark | text | font-weight | 400 | 400 | ok |
| radio-group--sizes #2 · Email | dark | text | line-height | 24px | 24px | ok |
| radio-group--sizes #2 · Phone | dark | control | width | 24px | 24px | ok |
| radio-group--sizes #2 · Phone | dark | control | height | 24px | 24px | ok |
| radio-group--sizes #2 · Phone | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--sizes #2 · Phone | dark | control | border-width | 1px | 1px | ok |
| radio-group--sizes #2 · Phone | dark | control | border-style | solid | solid | ok |
| radio-group--sizes #2 · Phone | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--sizes #2 · Phone | dark | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--sizes #2 · Phone | dark | control | outline-style | none | none | ok |
| radio-group--sizes #2 · Phone | dark | dot | visible | no | no | ok |
| radio-group--horizontal | dark | root | flex-direction | row | row | ok |
| radio-group--horizontal | dark | root | flex-wrap | wrap | wrap | ok |
| radio-group--horizontal | dark | root | row-gap | 12px | 12px | ok |
| radio-group--horizontal | dark | root | column-gap | 16px | 16px | ok |
| radio-group--horizontal | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--horizontal | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--horizontal | dark | label | font-size | 14px | 14px | ok |
| radio-group--horizontal | dark | label | font-weight | 500 | 500 | ok |
| radio-group--horizontal | dark | label | line-height | 150% | 21px | ok |
| radio-group--horizontal | dark | label | width | 100% | flex-basis 100% | ok |
| radio-group--horizontal · Email | dark | control | width | 20px | 20px | ok |
| radio-group--horizontal · Email | dark | control | height | 20px | 20px | ok |
| radio-group--horizontal · Email | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--horizontal · Email | dark | control | border-width | 1px | 1px | ok |
| radio-group--horizontal · Email | dark | control | border-style | solid | solid | ok |
| radio-group--horizontal · Email | dark | control | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| radio-group--horizontal · Email | dark | control | border-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| radio-group--horizontal · Email | dark | control | outline-style | none | none | ok |
| radio-group--horizontal · Phone | dark | control | width | 20px | 20px | ok |
| radio-group--horizontal · Phone | dark | control | height | 20px | 20px | ok |
| radio-group--horizontal · Phone | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--horizontal · Phone | dark | control | border-width | 1px | 1px | ok |
| radio-group--horizontal · Phone | dark | control | border-style | solid | solid | ok |
| radio-group--horizontal · Phone | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--horizontal · Phone | dark | control | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| radio-group--horizontal · Phone | dark | control | outline-style | none | none | ok |
| radio-group--horizontal · Phone | dark | dot | visible | no | no | ok |
| radio-group--in-form | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--in-form | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--in-form | dark | label | font-size | 14px | 14px | ok |
| radio-group--in-form | dark | label | font-weight | 500 | 500 | ok |
| radio-group--in-form | dark | label | line-height | 150% | 21px | ok |
| radio-group--in-form · Email | dark | control | width | 20px | 20px | ok |
| radio-group--in-form · Email | dark | control | height | 20px | 20px | ok |
| radio-group--in-form · Email | dark | control | border-radius | 9999px | 9999px | ok |
| radio-group--in-form · Email | dark | control | border-width | 1px | 1px | ok |
| radio-group--in-form · Email | dark | control | border-style | solid | solid | ok |
| radio-group--in-form · Email | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| radio-group--in-form · Email | dark | control | border-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| radio-group--in-form · Email | dark | control | outline-style | none | none | ok |
| radio-group--in-form · Email | dark | dot | visible | no | no | ok |
| radio-group--in-form · Text message | dark | dot | visible | no | no | ok |
| radio-group--in-form · Text message | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| radio-group--in-form · Text message | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| radio-group--in-form · Text message | dark | text | font-size | 14px | 14px | ok |
| radio-group--in-form · Text message | dark | text | font-weight | 400 | 400 | ok |
| radio-group--in-form · Text message | dark | text | line-height | 20px | 20px | ok |
| radio-group--in-form | dark | error (story markup) | color | oklch(88.2% 0.062 24.5) | oklch(0.8821 0.0622 24.52) | ok |
| radio-group--in-form | dark | error (story markup) | font-size | 12px | 12px | ok |
| radio-group--in-form | dark | error (story markup) | font-weight | 500 | 500 | ok |
| radio-group--in-form | dark | error (story markup) | line-height | 150% | 18px | ok |
| radio-group--in-form | dark | form | gap | 8px | 8px | ok |
