# Parity: Tooltip · spec 0013

Code side: the Tooltip stories `Default` and `LongText` on the deployed `main` Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)). The newest successful `CI` run on `main` has the pinned SHA `5f848de5` as its head, so the measured build is the pin. The stories were opened at 1280 × 720 with `globals=mode:light` and `mode:dark`, after the content had `data-placement` and the fonts had loaded. Values were read with `getComputedStyle` and `getBoundingClientRect` of `[data-scope="tooltip"][data-part="content"]` and `[data-part="trigger"]` by a throwaway Playwright script. Paper side: `get_computed_styles` and `get_node_info` boxes of each `Tooltip` instance (component `Ca7`), its `Content`, `Label` and the `Button` (`Ca5`) in its `trigger` slot, on the `Library` artboards `Tooltip` (light) and `Tooltip · Dark`. Token references were resolved with the `get_tokens` export (`contentHash.tokens` `894f8e09`).

**Normalization**

- Spec 0002 applies: lengths in px within 0.5, and colors compared in OKLCH (L within 0.003, C within 0.002, hue within 1° unless chroma is under 0.01). Font family is compared by its first name.
- As spec 0007's parity, the width of a box that hugs its text (the one line tooltip and the trigger) matches within 1 px, because Paper sizes text boxes to whole pixels (182 against 181.34). `LongText` (fixed at 320 px) is compared within 0.5 px.
- Gap and cross axis offset are rounded to the nearest whole px (spec 0007): Floating UI rounds the tooltip, and the trigger can sit at a fraction.
- A `%` line height in Paper (the Button label's 150%) is compared as % × font size.

**Mapping**

- `Default` maps to the open Default cell.
- `LongText` maps to the open LongText cell.
- The Closed cell (`open` false, the code default) maps to the `Default` story's trigger, which is the same `Button` (`neutral`, "Export"). No visual story shows the closed state: `Interaction` is `!visual`.

**Excluded**

- Paper only chrome: header, captions, notes, Props table and stage padding.
- The exact text box width.
- The stories `Bottom`, `Left` and `Right`. Their only difference from `Default` is `positioning.placement`, which spec 0013 _Overlays_ keeps out of Paper, so the `Library` has no cell for them (see `runs/tooltip.md`, _Rule proposals_). Their content and trigger values were measured too and equal `Default`'s in both modes (same width, height, colors and type; gap 8 px on the asked side, cross axis offset 0).

**Result: 160 rows (80 light, 80 dark), all `ok`.**

**Negative control** (read only, in the comparison input only, no Paper write): the Paper background of `Default`'s tooltip was swapped for `color.bg.surface` (its `-dark` twin in dark). The comparison reported exactly one DIFF per mode:

| Cell | Mode | Part | Paper node | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| tooltip--default · Default | light | tooltip | `a6DJ.c` | background-color | oklch(100% 0 0) | oklch(0.2293 0.009 255.6) | DIFF |
| tooltip--default · Default | dark | tooltip | `a6FP.c` | background-color | oklch(32% 0.012 258.4) | oklch(1 0 260) | DIFF |

## Rows

| Cell | Mode | Part | Paper node | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| tooltip--default · Default | light | tooltip | `a6DJ.c` | width | 182px | 181.344px | ok |
| tooltip--default · Default | light | tooltip | `a6DJ.c` | height | 24px | 24px | ok |
| tooltip--default · Default | light | tooltip | `a6DJ.c` | max-width | 320px | 320px | ok |
| tooltip--default · Default | light | tooltip | `a6DJ.c` | padding-top | 4px | 4px | ok |
| tooltip--default · Default | light | tooltip | `a6DJ.c` | padding-bottom | 4px | 4px | ok |
| tooltip--default · Default | light | tooltip | `a6DJ.c` | padding-left | 8px | 8px | ok |
| tooltip--default · Default | light | tooltip | `a6DJ.c` | padding-right | 8px | 8px | ok |
| tooltip--default · Default | light | tooltip | `a6DJ.c` | border-radius | 6px | 6px | ok |
| tooltip--default · Default | light | tooltip | `a6DJ.c` | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| tooltip--default · Default | light | tooltip | `a6DJ.c` | border-width | 0px | 0px | ok |
| tooltip--default · Default | light | tooltip | `a6DJ.c` | box-shadow | none | none | ok |
| tooltip--default · Default | light | tooltip | `a6DJ.d` | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| tooltip--default · Default | light | tooltip | `a6DJ.d` | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| tooltip--default · Default | light | tooltip | `a6DJ.d` | font-size | 12px | 12px | ok |
| tooltip--default · Default | light | tooltip | `a6DJ.d` | font-weight | 400 | 400 | ok |
| tooltip--default · Default | light | tooltip | `a6DJ.d` | line-height | 16px | 16px | ok |
| tooltip--default · Default | light | tooltip | `a6DJ.d` | text-align | start | start | ok |
| tooltip--default · Default | light | tooltip | `a6DJ.d` | lines | 1 | 1 | ok |
| tooltip--default · Default | light | tooltip | `a6DJ.d` | text | Download a CSV of this report | Download a CSV of this report | ok |
| tooltip--default · Default | light | tooltip | `a6DJ.c` | placement side | top | top | ok |
| tooltip--default · Default | light | tooltip | `a6DJ.c` | gap to trigger | 8px | 8px | ok |
| tooltip--default · Default | light | tooltip | `a6DJ.c` | cross axis offset | 0px | 0px | ok |
| tooltip--default · Default | light | trigger | `a6DJ.a` | width | 76px | 75.125px | ok |
| tooltip--default · Default | light | trigger | `a6DJ.a` | height | 40px | 40px | ok |
| tooltip--default · Default | light | trigger | `a6DJ.a` | padding-left | 16px | 16px | ok |
| tooltip--default · Default | light | trigger | `a6DJ.a` | padding-right | 16px | 16px | ok |
| tooltip--default · Default | light | trigger | `a6DJ.a` | border-radius | 6px | 6px | ok |
| tooltip--default · Default | light | trigger | `a6DJ.a` | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| tooltip--default · Default | light | trigger | `a6DJ.a.b` | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| tooltip--default · Default | light | trigger | `a6DJ.a.b` | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| tooltip--default · Default | light | trigger | `a6DJ.a.b` | font-size | 14px | 14px | ok |
| tooltip--default · Default | light | trigger | `a6DJ.a.b` | font-weight | 500 | 500 | ok |
| tooltip--default · Default | light | trigger | `a6DJ.a.b` | line-height | 21px | 21px | ok |
| tooltip--default · Default | light | trigger | `a6DJ.a.b` | text | Export | Export | ok |
| tooltip--long-text · LongText | light | tooltip | `a6DW.c` | width | 320px | 320px | ok |
| tooltip--long-text · LongText | light | tooltip | `a6DW.c` | height | 40px | 40px | ok |
| tooltip--long-text · LongText | light | tooltip | `a6DW.c` | max-width | 320px | 320px | ok |
| tooltip--long-text · LongText | light | tooltip | `a6DW.c` | padding-top | 4px | 4px | ok |
| tooltip--long-text · LongText | light | tooltip | `a6DW.c` | padding-bottom | 4px | 4px | ok |
| tooltip--long-text · LongText | light | tooltip | `a6DW.c` | padding-left | 8px | 8px | ok |
| tooltip--long-text · LongText | light | tooltip | `a6DW.c` | padding-right | 8px | 8px | ok |
| tooltip--long-text · LongText | light | tooltip | `a6DW.c` | border-radius | 6px | 6px | ok |
| tooltip--long-text · LongText | light | tooltip | `a6DW.c` | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| tooltip--long-text · LongText | light | tooltip | `a6DW.c` | border-width | 0px | 0px | ok |
| tooltip--long-text · LongText | light | tooltip | `a6DW.c` | box-shadow | none | none | ok |
| tooltip--long-text · LongText | light | tooltip | `a6DW.d` | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| tooltip--long-text · LongText | light | tooltip | `a6DW.d` | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| tooltip--long-text · LongText | light | tooltip | `a6DW.d` | font-size | 12px | 12px | ok |
| tooltip--long-text · LongText | light | tooltip | `a6DW.d` | font-weight | 400 | 400 | ok |
| tooltip--long-text · LongText | light | tooltip | `a6DW.d` | line-height | 16px | 16px | ok |
| tooltip--long-text · LongText | light | tooltip | `a6DW.d` | text-align | start | start | ok |
| tooltip--long-text · LongText | light | tooltip | `a6DW.d` | lines | 2 | 2 | ok |
| tooltip--long-text · LongText | light | tooltip | `a6DW.d` | text | Archived projects are read only. Restore one from Settings to edit it again. | Archived projects are read only. Restore one from Settings to edit it again. | ok |
| tooltip--long-text · LongText | light | tooltip | `a6DW.c` | placement side | top | top | ok |
| tooltip--long-text · LongText | light | tooltip | `a6DW.c` | gap to trigger | 8px | 8px | ok |
| tooltip--long-text · LongText | light | tooltip | `a6DW.c` | cross axis offset | 0px | 0px | ok |
| tooltip--long-text · LongText | light | trigger | `a6DW.a` | width | 76px | 75.125px | ok |
| tooltip--long-text · LongText | light | trigger | `a6DW.a` | height | 40px | 40px | ok |
| tooltip--long-text · LongText | light | trigger | `a6DW.a` | padding-left | 16px | 16px | ok |
| tooltip--long-text · LongText | light | trigger | `a6DW.a` | padding-right | 16px | 16px | ok |
| tooltip--long-text · LongText | light | trigger | `a6DW.a` | border-radius | 6px | 6px | ok |
| tooltip--long-text · LongText | light | trigger | `a6DW.a` | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| tooltip--long-text · LongText | light | trigger | `a6DW.a.b` | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| tooltip--long-text · LongText | light | trigger | `a6DW.a.b` | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| tooltip--long-text · LongText | light | trigger | `a6DW.a.b` | font-size | 14px | 14px | ok |
| tooltip--long-text · LongText | light | trigger | `a6DW.a.b` | font-weight | 500 | 500 | ok |
| tooltip--long-text · LongText | light | trigger | `a6DW.a.b` | line-height | 21px | 21px | ok |
| tooltip--long-text · LongText | light | trigger | `a6DW.a.b` | text | Export | Export | ok |
| Closed (open false) · Default trigger | light | trigger | `a6DN.a` | width | 76px | 75.125px | ok |
| Closed (open false) · Default trigger | light | trigger | `a6DN.a` | height | 40px | 40px | ok |
| Closed (open false) · Default trigger | light | trigger | `a6DN.a` | padding-left | 16px | 16px | ok |
| Closed (open false) · Default trigger | light | trigger | `a6DN.a` | padding-right | 16px | 16px | ok |
| Closed (open false) · Default trigger | light | trigger | `a6DN.a` | border-radius | 6px | 6px | ok |
| Closed (open false) · Default trigger | light | trigger | `a6DN.a` | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| Closed (open false) · Default trigger | light | trigger | `a6DN.a.b` | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| Closed (open false) · Default trigger | light | trigger | `a6DN.a.b` | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Closed (open false) · Default trigger | light | trigger | `a6DN.a.b` | font-size | 14px | 14px | ok |
| Closed (open false) · Default trigger | light | trigger | `a6DN.a.b` | font-weight | 500 | 500 | ok |
| Closed (open false) · Default trigger | light | trigger | `a6DN.a.b` | line-height | 21px | 21px | ok |
| Closed (open false) · Default trigger | light | trigger | `a6DN.a.b` | text | Export | Export | ok |
| tooltip--default · Default | dark | tooltip | `a6FP.c` | width | 182px | 181.344px | ok |
| tooltip--default · Default | dark | tooltip | `a6FP.c` | height | 24px | 24px | ok |
| tooltip--default · Default | dark | tooltip | `a6FP.c` | max-width | 320px | 320px | ok |
| tooltip--default · Default | dark | tooltip | `a6FP.c` | padding-top | 4px | 4px | ok |
| tooltip--default · Default | dark | tooltip | `a6FP.c` | padding-bottom | 4px | 4px | ok |
| tooltip--default · Default | dark | tooltip | `a6FP.c` | padding-left | 8px | 8px | ok |
| tooltip--default · Default | dark | tooltip | `a6FP.c` | padding-right | 8px | 8px | ok |
| tooltip--default · Default | dark | tooltip | `a6FP.c` | border-radius | 6px | 6px | ok |
| tooltip--default · Default | dark | tooltip | `a6FP.c` | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| tooltip--default · Default | dark | tooltip | `a6FP.c` | border-width | 0px | 0px | ok |
| tooltip--default · Default | dark | tooltip | `a6FP.c` | box-shadow | none | none | ok |
| tooltip--default · Default | dark | tooltip | `a6FP.d` | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| tooltip--default · Default | dark | tooltip | `a6FP.d` | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| tooltip--default · Default | dark | tooltip | `a6FP.d` | font-size | 12px | 12px | ok |
| tooltip--default · Default | dark | tooltip | `a6FP.d` | font-weight | 400 | 400 | ok |
| tooltip--default · Default | dark | tooltip | `a6FP.d` | line-height | 16px | 16px | ok |
| tooltip--default · Default | dark | tooltip | `a6FP.d` | text-align | start | start | ok |
| tooltip--default · Default | dark | tooltip | `a6FP.d` | lines | 1 | 1 | ok |
| tooltip--default · Default | dark | tooltip | `a6FP.d` | text | Download a CSV of this report | Download a CSV of this report | ok |
| tooltip--default · Default | dark | tooltip | `a6FP.c` | placement side | top | top | ok |
| tooltip--default · Default | dark | tooltip | `a6FP.c` | gap to trigger | 8px | 8px | ok |
| tooltip--default · Default | dark | tooltip | `a6FP.c` | cross axis offset | 0px | 0px | ok |
| tooltip--default · Default | dark | trigger | `a6FP.a` | width | 76px | 75.125px | ok |
| tooltip--default · Default | dark | trigger | `a6FP.a` | height | 40px | 40px | ok |
| tooltip--default · Default | dark | trigger | `a6FP.a` | padding-left | 16px | 16px | ok |
| tooltip--default · Default | dark | trigger | `a6FP.a` | padding-right | 16px | 16px | ok |
| tooltip--default · Default | dark | trigger | `a6FP.a` | border-radius | 6px | 6px | ok |
| tooltip--default · Default | dark | trigger | `a6FP.a` | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| tooltip--default · Default | dark | trigger | `a6FP.a.b` | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| tooltip--default · Default | dark | trigger | `a6FP.a.b` | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| tooltip--default · Default | dark | trigger | `a6FP.a.b` | font-size | 14px | 14px | ok |
| tooltip--default · Default | dark | trigger | `a6FP.a.b` | font-weight | 500 | 500 | ok |
| tooltip--default · Default | dark | trigger | `a6FP.a.b` | line-height | 21px | 21px | ok |
| tooltip--default · Default | dark | trigger | `a6FP.a.b` | text | Export | Export | ok |
| tooltip--long-text · LongText | dark | tooltip | `a6G8.c` | width | 320px | 320px | ok |
| tooltip--long-text · LongText | dark | tooltip | `a6G8.c` | height | 40px | 40px | ok |
| tooltip--long-text · LongText | dark | tooltip | `a6G8.c` | max-width | 320px | 320px | ok |
| tooltip--long-text · LongText | dark | tooltip | `a6G8.c` | padding-top | 4px | 4px | ok |
| tooltip--long-text · LongText | dark | tooltip | `a6G8.c` | padding-bottom | 4px | 4px | ok |
| tooltip--long-text · LongText | dark | tooltip | `a6G8.c` | padding-left | 8px | 8px | ok |
| tooltip--long-text · LongText | dark | tooltip | `a6G8.c` | padding-right | 8px | 8px | ok |
| tooltip--long-text · LongText | dark | tooltip | `a6G8.c` | border-radius | 6px | 6px | ok |
| tooltip--long-text · LongText | dark | tooltip | `a6G8.c` | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| tooltip--long-text · LongText | dark | tooltip | `a6G8.c` | border-width | 0px | 0px | ok |
| tooltip--long-text · LongText | dark | tooltip | `a6G8.c` | box-shadow | none | none | ok |
| tooltip--long-text · LongText | dark | tooltip | `a6G8.d` | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| tooltip--long-text · LongText | dark | tooltip | `a6G8.d` | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| tooltip--long-text · LongText | dark | tooltip | `a6G8.d` | font-size | 12px | 12px | ok |
| tooltip--long-text · LongText | dark | tooltip | `a6G8.d` | font-weight | 400 | 400 | ok |
| tooltip--long-text · LongText | dark | tooltip | `a6G8.d` | line-height | 16px | 16px | ok |
| tooltip--long-text · LongText | dark | tooltip | `a6G8.d` | text-align | start | start | ok |
| tooltip--long-text · LongText | dark | tooltip | `a6G8.d` | lines | 2 | 2 | ok |
| tooltip--long-text · LongText | dark | tooltip | `a6G8.d` | text | Archived projects are read only. Restore one from Settings to edit it again. | Archived projects are read only. Restore one from Settings to edit it again. | ok |
| tooltip--long-text · LongText | dark | tooltip | `a6G8.c` | placement side | top | top | ok |
| tooltip--long-text · LongText | dark | tooltip | `a6G8.c` | gap to trigger | 8px | 8px | ok |
| tooltip--long-text · LongText | dark | tooltip | `a6G8.c` | cross axis offset | 0px | 0px | ok |
| tooltip--long-text · LongText | dark | trigger | `a6G8.a` | width | 76px | 75.125px | ok |
| tooltip--long-text · LongText | dark | trigger | `a6G8.a` | height | 40px | 40px | ok |
| tooltip--long-text · LongText | dark | trigger | `a6G8.a` | padding-left | 16px | 16px | ok |
| tooltip--long-text · LongText | dark | trigger | `a6G8.a` | padding-right | 16px | 16px | ok |
| tooltip--long-text · LongText | dark | trigger | `a6G8.a` | border-radius | 6px | 6px | ok |
| tooltip--long-text · LongText | dark | trigger | `a6G8.a` | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| tooltip--long-text · LongText | dark | trigger | `a6G8.a.b` | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| tooltip--long-text · LongText | dark | trigger | `a6G8.a.b` | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| tooltip--long-text · LongText | dark | trigger | `a6G8.a.b` | font-size | 14px | 14px | ok |
| tooltip--long-text · LongText | dark | trigger | `a6G8.a.b` | font-weight | 500 | 500 | ok |
| tooltip--long-text · LongText | dark | trigger | `a6G8.a.b` | line-height | 21px | 21px | ok |
| tooltip--long-text · LongText | dark | trigger | `a6G8.a.b` | text | Export | Export | ok |
| Closed (open false) · Default trigger | dark | trigger | `a6FT.a` | width | 76px | 75.125px | ok |
| Closed (open false) · Default trigger | dark | trigger | `a6FT.a` | height | 40px | 40px | ok |
| Closed (open false) · Default trigger | dark | trigger | `a6FT.a` | padding-left | 16px | 16px | ok |
| Closed (open false) · Default trigger | dark | trigger | `a6FT.a` | padding-right | 16px | 16px | ok |
| Closed (open false) · Default trigger | dark | trigger | `a6FT.a` | border-radius | 6px | 6px | ok |
| Closed (open false) · Default trigger | dark | trigger | `a6FT.a` | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| Closed (open false) · Default trigger | dark | trigger | `a6FT.a.b` | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| Closed (open false) · Default trigger | dark | trigger | `a6FT.a.b` | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| Closed (open false) · Default trigger | dark | trigger | `a6FT.a.b` | font-size | 14px | 14px | ok |
| Closed (open false) · Default trigger | dark | trigger | `a6FT.a.b` | font-weight | 500 | 500 | ok |
| Closed (open false) · Default trigger | dark | trigger | `a6FT.a.b` | line-height | 21px | 21px | ok |
| Closed (open false) · Default trigger | dark | trigger | `a6FT.a.b` | text | Export | Export | ok |
