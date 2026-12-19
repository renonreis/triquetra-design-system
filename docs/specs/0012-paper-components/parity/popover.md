# Parity: Popover · spec 0013

Code side: the visual Popover stories (`Default`, `Top`, `WithForm`, `BodyOnly`) on the published Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)), in light and dark (`globals=mode:<mode>`), 1280 × 800 viewport, after the story's `play` finished and the fonts loaded. The newest successful `CI` run on `main` was at the pin itself (`5f848de5`), so the published build is the pin. Parts are found as spec 0008 _Procedure_ step 4 says: `[data-scope="popover"][data-part]` for the trigger, content, title, description and close trigger. Header, body and footer are the content's element children, in order. Positions are taken from `getBoundingClientRect` relative to the panel's border box.

Paper side: `get_computed_styles` and `get_node_info` of the `Popover` instances (component `CaE`) and their `Button` instances (`Ca5`) on the `Library` artboards `Popover` (light) and `Popover · Dark`. Tokens are resolved with the run's `get_tokens` export (`contentHash.tokens` `894f8e09`). Every color in the dark computed styles is the light name plus `-dark`, checked by the binding audit in [runs/popover.md](../../0013-paper-catalog-rollout/runs/popover.md). Geometry is the same in both modes. Offsets are world coordinates minus the panel's.

Mapping from story to Paper cell:

- `Default` → the Default instance.
- `Top` → the Default instance. The panel and its parts are the same; the placement side is not drawn (spec 0013 _Overlays_: positioning is behavior, and the component draws the default side).
- `WithForm` → the WithForm instance, whose body slot holds the Field stand-in.
- `BodyOnly` → the BodyOnly instance.

A part a story does not render gets one `present` row.

Normalization: spec 0002's rules. Lengths are in px, rounded to 0.5. Colors are compared in OKLCH: L and C within 0.0006 (3 decimals), hue within 0.06 when chroma is 0.02 or more, alpha to 2 decimals; `transparent` equals any color at alpha 0. A `%` line height is that percentage of the font size. Font family is compared by its first name. `justify-content` `flex-end`, `flow-end` and `end` are equal: the footer is a row that is not reversed, in LTR.

Shadows are compared layer by layer, without Tailwind's four transparent zero layers (ring and inset placeholders). Paper stores the shadow literal as 8-bit hex (`#1A1D2114`), so a shadow's L and C get 0.005 of tolerance and its hue 2°. Its alpha and lengths are still exact.

Excluded: Paper-only chrome (stage, captions, the Top note), button widths and exact text box widths. Text widths differ by subpixel rounding: Paper rounds label boxes to whole px, the browser does not. Button height, padding, colors and type are compared. Also excluded: the close button's hover and focus (no story shows them, spec 0008 _State inventory_) and the trigger wrapper frame Paper draws around the slot, which has no box of its own.

**Result: 614 rows (307 light, 307 dark): 612 `ok` and 2 `not drawn`.** The 2 `not drawn` rows are the `Top` placement side, one per mode. They are not a difference between the code and the component: spec 0013 leaves placement out of Paper. See _Findings_ in the runs file.

**Negative control** (spec 0008 _Parity_; read only, in the comparison input only): the Paper background of the `Default` panel was replaced with the value of `color.bg.inverse`. The swap was applied to the `Default` cell only, and the comparison reported exactly one DIFF per mode:

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| popover--default · Default | light | panel | background-color | oklch(0.2290 0.0090 255.60) | oklch(1.0000 0.0000 260.00) | DIFF |
| popover--default · Default | dark | panel | background-color | oklch(1.0000 0.0000 0.00) | oklch(0.3196 0.0121 258.37) | DIFF |

## Rows

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| popover--default · Default | light | panel | width | 320px | 320px | ok |
| popover--default · Default | light | panel | height | 148px | 148px | ok |
| popover--default · Default | light | panel | padding-top | 16px | 16px | ok |
| popover--default · Default | light | panel | padding-right | 16px | 16px | ok |
| popover--default · Default | light | panel | padding-bottom | 16px | 16px | ok |
| popover--default · Default | light | panel | padding-left | 16px | 16px | ok |
| popover--default · Default | light | panel | gap | 16px | 16px | ok |
| popover--default · Default | light | panel | border-radius | 8px | 8px | ok |
| popover--default · Default | light | panel | background-color | oklch(1.0000 0.0000 0.00) | oklch(1.0000 0.0000 260.00) | ok |
| popover--default · Default | light | panel | border-color | oklch(0.8690 0.0110 261.80) | oklch(0.8689 0.0106 261.79) | ok |
| popover--default · Default | light | panel | border-top-width | 1px | 1px | ok |
| popover--default · Default | light | panel | border-right-width | 1px | 1px | ok |
| popover--default · Default | light | panel | border-bottom-width | 1px | 1px | ok |
| popover--default · Default | light | panel | border-left-width | 1px | 1px | ok |
| popover--default · Default | light | panel | box-shadow | oklch(0.2293 0.0090 255.60 / 0.08) 0 4 8 -2 · oklch(0.2293 0.0090 255.60 / 0.06) 0 2 4 -2 | oklch(0.2300 0.0090 260.00 / 0.08) 0 4 8 -2 · oklch(0.2300 0.0090 260.00 / 0.06) 0 2 4 -2 | ok |
| popover--default · Default | light | panel | placement side | bottom | bottom | ok |
| popover--default · Default | light | panel | gap to trigger | 8px | 8px | ok |
| popover--default · Default | light | panel | cross axis offset | 0px | 0px | ok |
| popover--default · Default | light | header | x in panel | 17px | 17px | ok |
| popover--default · Default | light | header | y in panel | 17px | 17px | ok |
| popover--default · Default | light | header | width | 286px | 286px | ok |
| popover--default · Default | light | header | height | 66px | 66px | ok |
| popover--default · Default | light | header | gap | 4px | 4px | ok |
| popover--default · Default | light | header | padding-right | 32px | 32px | ok |
| popover--default · Default | light | title | color | oklch(0.2290 0.0090 255.60) | oklch(0.2293 0.0090 255.60) | ok |
| popover--default · Default | light | title | font-family | Geist | Geist | ok |
| popover--default · Default | light | title | font-size | 16px | 16px | ok |
| popover--default · Default | light | title | font-weight | 600 | 600 | ok |
| popover--default · Default | light | title | line-height | 20px | 20px | ok |
| popover--default · Default | light | title | lines | 1 | 1 | ok |
| popover--default · Default | light | title | x in panel | 17px | 17px | ok |
| popover--default · Default | light | title | y in panel | 17px | 17px | ok |
| popover--default · Default | light | title | text | Share project | Share project | ok |
| popover--default · Default | light | description | color | oklch(0.5040 0.0150 255.60) | oklch(0.5043 0.0147 255.57) | ok |
| popover--default · Default | light | description | font-family | Geist | Geist | ok |
| popover--default · Default | light | description | font-size | 14px | 14px | ok |
| popover--default · Default | light | description | font-weight | 400 | 400 | ok |
| popover--default · Default | light | description | line-height | 21px | 21px | ok |
| popover--default · Default | light | description | lines | 2 | 2 | ok |
| popover--default · Default | light | description | x in panel | 17px | 17px | ok |
| popover--default · Default | light | description | y in panel | 41px | 41px | ok |
| popover--default · Default | light | description | text | Anyone with the link can view this project. | Anyone with the link can view this project. | ok |
| popover--default · Default | light | body | present | no | no | ok |
| popover--default · Default | light | footer | x in panel | 17px | 17px | ok |
| popover--default · Default | light | footer | y in panel | 99px | 99px | ok |
| popover--default · Default | light | footer | height | 32px | 32px | ok |
| popover--default · Default | light | footer | gap | 12px | 12px | ok |
| popover--default · Default | light | footer | justify-content | end | end | ok |
| popover--default · Default | light | footer | flex-wrap | wrap | wrap | ok |
| popover--default · Default | light | close trigger | x in panel | 279px | 279px | ok |
| popover--default · Default | light | close trigger | y in panel | 9px | 9px | ok |
| popover--default · Default | light | close trigger | width | 32px | 32px | ok |
| popover--default · Default | light | close trigger | height | 32px | 32px | ok |
| popover--default · Default | light | close trigger | border-radius | 6px | 6px | ok |
| popover--default · Default | light | close trigger | background-color | oklch(0.0000 0.0000 0.00 / 0.00) | oklch(0.0000 0.0000 0.00 / 0.00) | ok |
| popover--default · Default | light | close icon | width | 16px | 16px | ok |
| popover--default · Default | light | close icon | height | 16px | 16px | ok |
| popover--default · Default | light | close icon | x in panel | 287px | 287px | ok |
| popover--default · Default | light | close icon | y in panel | 17px | 17px | ok |
| popover--default · Default | light | close icon | fill | oklch(0.5040 0.0150 255.60) | oklch(0.5043 0.0147 255.57) | ok |
| popover--default · Default | light | close icon | path | close-line | close-line | ok |
| popover--default · Default | light | trigger | height | 40px | 40px | ok |
| popover--default · Default | light | trigger | padding-left | 16px | 16px | ok |
| popover--default · Default | light | trigger | padding-right | 16px | 16px | ok |
| popover--default · Default | light | trigger | border-radius | 6px | 6px | ok |
| popover--default · Default | light | trigger | background-color | oklch(0.9600 0.0050 258.30) | oklch(0.9605 0.0046 258.32) | ok |
| popover--default · Default | light | trigger | border-width | 0px | 0px | ok |
| popover--default · Default | light | trigger | color | oklch(0.2290 0.0090 255.60) | oklch(0.2293 0.0090 255.60) | ok |
| popover--default · Default | light | trigger | font-size | 14px | 14px | ok |
| popover--default · Default | light | trigger | font-weight | 500 | 500 | ok |
| popover--default · Default | light | trigger | label | Share | Share | ok |
| popover--default · Default | light | footer buttons | count | 1 | 1 | ok |
| popover--default · Default | light | button "Copy link" | height | 32px | 32px | ok |
| popover--default · Default | light | button "Copy link" | padding-left | 12px | 12px | ok |
| popover--default · Default | light | button "Copy link" | padding-right | 12px | 12px | ok |
| popover--default · Default | light | button "Copy link" | border-radius | 6px | 6px | ok |
| popover--default · Default | light | button "Copy link" | background-color | oklch(0.5330 0.1930 258.10) | oklch(0.5328 0.1929 258.10) | ok |
| popover--default · Default | light | button "Copy link" | border-width | 0px | 0px | ok |
| popover--default · Default | light | button "Copy link" | color | oklch(1.0000 0.0000 0.00) | oklch(1.0000 0.0000 260.00) | ok |
| popover--default · Default | light | button "Copy link" | font-size | 14px | 14px | ok |
| popover--default · Default | light | button "Copy link" | font-weight | 500 | 500 | ok |
| popover--default · Default | light | button "Copy link" | label | Copy link | Copy link | ok |
| popover--default · Default | dark | panel | width | 320px | 320px | ok |
| popover--default · Default | dark | panel | height | 148px | 148px | ok |
| popover--default · Default | dark | panel | padding-top | 16px | 16px | ok |
| popover--default · Default | dark | panel | padding-right | 16px | 16px | ok |
| popover--default · Default | dark | panel | padding-bottom | 16px | 16px | ok |
| popover--default · Default | dark | panel | padding-left | 16px | 16px | ok |
| popover--default · Default | dark | panel | gap | 16px | 16px | ok |
| popover--default · Default | dark | panel | border-radius | 8px | 8px | ok |
| popover--default · Default | dark | panel | background-color | oklch(0.3200 0.0120 258.40) | oklch(0.3196 0.0121 258.37) | ok |
| popover--default · Default | dark | panel | border-color | oklch(0.4110 0.0150 259.80) | oklch(0.4112 0.0149 259.82) | ok |
| popover--default · Default | dark | panel | border-top-width | 1px | 1px | ok |
| popover--default · Default | dark | panel | border-right-width | 1px | 1px | ok |
| popover--default · Default | dark | panel | border-bottom-width | 1px | 1px | ok |
| popover--default · Default | dark | panel | border-left-width | 1px | 1px | ok |
| popover--default · Default | dark | panel | box-shadow | oklch(0.0000 0.0000 0.00 / 0.40) 0 4 8 -2 · oklch(0.0000 0.0000 0.00 / 0.30) 0 2 4 -2 | oklch(0.0000 0.0000 0.00 / 0.40) 0 4 8 -2 · oklch(0.0000 0.0000 0.00 / 0.30) 0 2 4 -2 | ok |
| popover--default · Default | dark | panel | placement side | bottom | bottom | ok |
| popover--default · Default | dark | panel | gap to trigger | 8px | 8px | ok |
| popover--default · Default | dark | panel | cross axis offset | 0px | 0px | ok |
| popover--default · Default | dark | header | x in panel | 17px | 17px | ok |
| popover--default · Default | dark | header | y in panel | 17px | 17px | ok |
| popover--default · Default | dark | header | width | 286px | 286px | ok |
| popover--default · Default | dark | header | height | 66px | 66px | ok |
| popover--default · Default | dark | header | gap | 4px | 4px | ok |
| popover--default · Default | dark | header | padding-right | 32px | 32px | ok |
| popover--default · Default | dark | title | color | oklch(1.0000 0.0000 0.00) | oklch(1.0000 0.0000 260.00) | ok |
| popover--default · Default | dark | title | font-family | Geist | Geist | ok |
| popover--default · Default | dark | title | font-size | 16px | 16px | ok |
| popover--default · Default | dark | title | font-weight | 600 | 600 | ok |
| popover--default · Default | dark | title | line-height | 20px | 20px | ok |
| popover--default · Default | dark | title | lines | 1 | 1 | ok |
| popover--default · Default | dark | title | x in panel | 17px | 17px | ok |
| popover--default · Default | dark | title | y in panel | 17px | 17px | ok |
| popover--default · Default | dark | title | text | Share project | Share project | ok |
| popover--default · Default | dark | description | color | oklch(0.8690 0.0110 261.80) | oklch(0.8689 0.0106 261.79) | ok |
| popover--default · Default | dark | description | font-family | Geist | Geist | ok |
| popover--default · Default | dark | description | font-size | 14px | 14px | ok |
| popover--default · Default | dark | description | font-weight | 400 | 400 | ok |
| popover--default · Default | dark | description | line-height | 21px | 21px | ok |
| popover--default · Default | dark | description | lines | 2 | 2 | ok |
| popover--default · Default | dark | description | x in panel | 17px | 17px | ok |
| popover--default · Default | dark | description | y in panel | 41px | 41px | ok |
| popover--default · Default | dark | description | text | Anyone with the link can view this project. | Anyone with the link can view this project. | ok |
| popover--default · Default | dark | body | present | no | no | ok |
| popover--default · Default | dark | footer | x in panel | 17px | 17px | ok |
| popover--default · Default | dark | footer | y in panel | 99px | 99px | ok |
| popover--default · Default | dark | footer | height | 32px | 32px | ok |
| popover--default · Default | dark | footer | gap | 12px | 12px | ok |
| popover--default · Default | dark | footer | justify-content | end | end | ok |
| popover--default · Default | dark | footer | flex-wrap | wrap | wrap | ok |
| popover--default · Default | dark | close trigger | x in panel | 279px | 279px | ok |
| popover--default · Default | dark | close trigger | y in panel | 9px | 9px | ok |
| popover--default · Default | dark | close trigger | width | 32px | 32px | ok |
| popover--default · Default | dark | close trigger | height | 32px | 32px | ok |
| popover--default · Default | dark | close trigger | border-radius | 6px | 6px | ok |
| popover--default · Default | dark | close trigger | background-color | oklch(0.0000 0.0000 0.00 / 0.00) | oklch(0.0000 0.0000 0.00 / 0.00) | ok |
| popover--default · Default | dark | close icon | width | 16px | 16px | ok |
| popover--default · Default | dark | close icon | height | 16px | 16px | ok |
| popover--default · Default | dark | close icon | x in panel | 287px | 287px | ok |
| popover--default · Default | dark | close icon | y in panel | 17px | 17px | ok |
| popover--default · Default | dark | close icon | fill | oklch(0.8690 0.0110 261.80) | oklch(0.8689 0.0106 261.79) | ok |
| popover--default · Default | dark | close icon | path | close-line | close-line | ok |
| popover--default · Default | dark | trigger | height | 40px | 40px | ok |
| popover--default · Default | dark | trigger | padding-left | 16px | 16px | ok |
| popover--default · Default | dark | trigger | padding-right | 16px | 16px | ok |
| popover--default · Default | dark | trigger | border-radius | 6px | 6px | ok |
| popover--default · Default | dark | trigger | background-color | oklch(0.4110 0.0150 259.80) | oklch(0.4112 0.0149 259.82) | ok |
| popover--default · Default | dark | trigger | border-width | 0px | 0px | ok |
| popover--default · Default | dark | trigger | color | oklch(1.0000 0.0000 0.00) | oklch(1.0000 0.0000 260.00) | ok |
| popover--default · Default | dark | trigger | font-size | 14px | 14px | ok |
| popover--default · Default | dark | trigger | font-weight | 500 | 500 | ok |
| popover--default · Default | dark | trigger | label | Share | Share | ok |
| popover--default · Default | dark | footer buttons | count | 1 | 1 | ok |
| popover--default · Default | dark | button "Copy link" | height | 32px | 32px | ok |
| popover--default · Default | dark | button "Copy link" | padding-left | 12px | 12px | ok |
| popover--default · Default | dark | button "Copy link" | padding-right | 12px | 12px | ok |
| popover--default · Default | dark | button "Copy link" | border-radius | 6px | 6px | ok |
| popover--default · Default | dark | button "Copy link" | background-color | oklch(0.7300 0.1410 258.00) | oklch(0.7300 0.1410 258.00) | ok |
| popover--default · Default | dark | button "Copy link" | border-width | 0px | 0px | ok |
| popover--default · Default | dark | button "Copy link" | color | oklch(0.2290 0.0090 255.60) | oklch(0.2293 0.0090 255.60) | ok |
| popover--default · Default | dark | button "Copy link" | font-size | 14px | 14px | ok |
| popover--default · Default | dark | button "Copy link" | font-weight | 500 | 500 | ok |
| popover--default · Default | dark | button "Copy link" | label | Copy link | Copy link | ok |
| popover--top · Default (Top not drawn) | light | panel | width | 320px | 320px | ok |
| popover--top · Default (Top not drawn) | light | panel | height | 148px | 148px | ok |
| popover--top · Default (Top not drawn) | light | panel | padding-top | 16px | 16px | ok |
| popover--top · Default (Top not drawn) | light | panel | padding-right | 16px | 16px | ok |
| popover--top · Default (Top not drawn) | light | panel | padding-bottom | 16px | 16px | ok |
| popover--top · Default (Top not drawn) | light | panel | padding-left | 16px | 16px | ok |
| popover--top · Default (Top not drawn) | light | panel | gap | 16px | 16px | ok |
| popover--top · Default (Top not drawn) | light | panel | border-radius | 8px | 8px | ok |
| popover--top · Default (Top not drawn) | light | panel | background-color | oklch(1.0000 0.0000 0.00) | oklch(1.0000 0.0000 260.00) | ok |
| popover--top · Default (Top not drawn) | light | panel | border-color | oklch(0.8690 0.0110 261.80) | oklch(0.8689 0.0106 261.79) | ok |
| popover--top · Default (Top not drawn) | light | panel | border-top-width | 1px | 1px | ok |
| popover--top · Default (Top not drawn) | light | panel | border-right-width | 1px | 1px | ok |
| popover--top · Default (Top not drawn) | light | panel | border-bottom-width | 1px | 1px | ok |
| popover--top · Default (Top not drawn) | light | panel | border-left-width | 1px | 1px | ok |
| popover--top · Default (Top not drawn) | light | panel | box-shadow | oklch(0.2293 0.0090 255.60 / 0.08) 0 4 8 -2 · oklch(0.2293 0.0090 255.60 / 0.06) 0 2 4 -2 | oklch(0.2300 0.0090 260.00 / 0.08) 0 4 8 -2 · oklch(0.2300 0.0090 260.00 / 0.06) 0 2 4 -2 | ok |
| popover--top · Default (Top not drawn) | light | panel | placement side | bottom | top | not drawn (spec 0013 Overlays) |
| popover--top · Default (Top not drawn) | light | panel | gap to trigger | 8px | 8px | ok |
| popover--top · Default (Top not drawn) | light | panel | cross axis offset | 0px | 0px | ok |
| popover--top · Default (Top not drawn) | light | header | x in panel | 17px | 17px | ok |
| popover--top · Default (Top not drawn) | light | header | y in panel | 17px | 17px | ok |
| popover--top · Default (Top not drawn) | light | header | width | 286px | 286px | ok |
| popover--top · Default (Top not drawn) | light | header | height | 66px | 66px | ok |
| popover--top · Default (Top not drawn) | light | header | gap | 4px | 4px | ok |
| popover--top · Default (Top not drawn) | light | header | padding-right | 32px | 32px | ok |
| popover--top · Default (Top not drawn) | light | title | color | oklch(0.2290 0.0090 255.60) | oklch(0.2293 0.0090 255.60) | ok |
| popover--top · Default (Top not drawn) | light | title | font-family | Geist | Geist | ok |
| popover--top · Default (Top not drawn) | light | title | font-size | 16px | 16px | ok |
| popover--top · Default (Top not drawn) | light | title | font-weight | 600 | 600 | ok |
| popover--top · Default (Top not drawn) | light | title | line-height | 20px | 20px | ok |
| popover--top · Default (Top not drawn) | light | title | lines | 1 | 1 | ok |
| popover--top · Default (Top not drawn) | light | title | x in panel | 17px | 17px | ok |
| popover--top · Default (Top not drawn) | light | title | y in panel | 17px | 17px | ok |
| popover--top · Default (Top not drawn) | light | title | text | Share project | Share project | ok |
| popover--top · Default (Top not drawn) | light | description | color | oklch(0.5040 0.0150 255.60) | oklch(0.5043 0.0147 255.57) | ok |
| popover--top · Default (Top not drawn) | light | description | font-family | Geist | Geist | ok |
| popover--top · Default (Top not drawn) | light | description | font-size | 14px | 14px | ok |
| popover--top · Default (Top not drawn) | light | description | font-weight | 400 | 400 | ok |
| popover--top · Default (Top not drawn) | light | description | line-height | 21px | 21px | ok |
| popover--top · Default (Top not drawn) | light | description | lines | 2 | 2 | ok |
| popover--top · Default (Top not drawn) | light | description | x in panel | 17px | 17px | ok |
| popover--top · Default (Top not drawn) | light | description | y in panel | 41px | 41px | ok |
| popover--top · Default (Top not drawn) | light | description | text | Anyone with the link can view this project. | Anyone with the link can view this project. | ok |
| popover--top · Default (Top not drawn) | light | body | present | no | no | ok |
| popover--top · Default (Top not drawn) | light | footer | x in panel | 17px | 17px | ok |
| popover--top · Default (Top not drawn) | light | footer | y in panel | 99px | 99px | ok |
| popover--top · Default (Top not drawn) | light | footer | height | 32px | 32px | ok |
| popover--top · Default (Top not drawn) | light | footer | gap | 12px | 12px | ok |
| popover--top · Default (Top not drawn) | light | footer | justify-content | end | end | ok |
| popover--top · Default (Top not drawn) | light | footer | flex-wrap | wrap | wrap | ok |
| popover--top · Default (Top not drawn) | light | close trigger | x in panel | 279px | 279px | ok |
| popover--top · Default (Top not drawn) | light | close trigger | y in panel | 9px | 9px | ok |
| popover--top · Default (Top not drawn) | light | close trigger | width | 32px | 32px | ok |
| popover--top · Default (Top not drawn) | light | close trigger | height | 32px | 32px | ok |
| popover--top · Default (Top not drawn) | light | close trigger | border-radius | 6px | 6px | ok |
| popover--top · Default (Top not drawn) | light | close trigger | background-color | oklch(0.0000 0.0000 0.00 / 0.00) | oklch(0.0000 0.0000 0.00 / 0.00) | ok |
| popover--top · Default (Top not drawn) | light | close icon | width | 16px | 16px | ok |
| popover--top · Default (Top not drawn) | light | close icon | height | 16px | 16px | ok |
| popover--top · Default (Top not drawn) | light | close icon | x in panel | 287px | 287px | ok |
| popover--top · Default (Top not drawn) | light | close icon | y in panel | 17px | 17px | ok |
| popover--top · Default (Top not drawn) | light | close icon | fill | oklch(0.5040 0.0150 255.60) | oklch(0.5043 0.0147 255.57) | ok |
| popover--top · Default (Top not drawn) | light | close icon | path | close-line | close-line | ok |
| popover--top · Default (Top not drawn) | light | trigger | height | 40px | 40px | ok |
| popover--top · Default (Top not drawn) | light | trigger | padding-left | 16px | 16px | ok |
| popover--top · Default (Top not drawn) | light | trigger | padding-right | 16px | 16px | ok |
| popover--top · Default (Top not drawn) | light | trigger | border-radius | 6px | 6px | ok |
| popover--top · Default (Top not drawn) | light | trigger | background-color | oklch(0.9600 0.0050 258.30) | oklch(0.9605 0.0046 258.32) | ok |
| popover--top · Default (Top not drawn) | light | trigger | border-width | 0px | 0px | ok |
| popover--top · Default (Top not drawn) | light | trigger | color | oklch(0.2290 0.0090 255.60) | oklch(0.2293 0.0090 255.60) | ok |
| popover--top · Default (Top not drawn) | light | trigger | font-size | 14px | 14px | ok |
| popover--top · Default (Top not drawn) | light | trigger | font-weight | 500 | 500 | ok |
| popover--top · Default (Top not drawn) | light | trigger | label | Share | Share | ok |
| popover--top · Default (Top not drawn) | light | footer buttons | count | 1 | 1 | ok |
| popover--top · Default (Top not drawn) | light | button "Copy link" | height | 32px | 32px | ok |
| popover--top · Default (Top not drawn) | light | button "Copy link" | padding-left | 12px | 12px | ok |
| popover--top · Default (Top not drawn) | light | button "Copy link" | padding-right | 12px | 12px | ok |
| popover--top · Default (Top not drawn) | light | button "Copy link" | border-radius | 6px | 6px | ok |
| popover--top · Default (Top not drawn) | light | button "Copy link" | background-color | oklch(0.5330 0.1930 258.10) | oklch(0.5328 0.1929 258.10) | ok |
| popover--top · Default (Top not drawn) | light | button "Copy link" | border-width | 0px | 0px | ok |
| popover--top · Default (Top not drawn) | light | button "Copy link" | color | oklch(1.0000 0.0000 0.00) | oklch(1.0000 0.0000 260.00) | ok |
| popover--top · Default (Top not drawn) | light | button "Copy link" | font-size | 14px | 14px | ok |
| popover--top · Default (Top not drawn) | light | button "Copy link" | font-weight | 500 | 500 | ok |
| popover--top · Default (Top not drawn) | light | button "Copy link" | label | Copy link | Copy link | ok |
| popover--top · Default (Top not drawn) | dark | panel | width | 320px | 320px | ok |
| popover--top · Default (Top not drawn) | dark | panel | height | 148px | 148px | ok |
| popover--top · Default (Top not drawn) | dark | panel | padding-top | 16px | 16px | ok |
| popover--top · Default (Top not drawn) | dark | panel | padding-right | 16px | 16px | ok |
| popover--top · Default (Top not drawn) | dark | panel | padding-bottom | 16px | 16px | ok |
| popover--top · Default (Top not drawn) | dark | panel | padding-left | 16px | 16px | ok |
| popover--top · Default (Top not drawn) | dark | panel | gap | 16px | 16px | ok |
| popover--top · Default (Top not drawn) | dark | panel | border-radius | 8px | 8px | ok |
| popover--top · Default (Top not drawn) | dark | panel | background-color | oklch(0.3200 0.0120 258.40) | oklch(0.3196 0.0121 258.37) | ok |
| popover--top · Default (Top not drawn) | dark | panel | border-color | oklch(0.4110 0.0150 259.80) | oklch(0.4112 0.0149 259.82) | ok |
| popover--top · Default (Top not drawn) | dark | panel | border-top-width | 1px | 1px | ok |
| popover--top · Default (Top not drawn) | dark | panel | border-right-width | 1px | 1px | ok |
| popover--top · Default (Top not drawn) | dark | panel | border-bottom-width | 1px | 1px | ok |
| popover--top · Default (Top not drawn) | dark | panel | border-left-width | 1px | 1px | ok |
| popover--top · Default (Top not drawn) | dark | panel | box-shadow | oklch(0.0000 0.0000 0.00 / 0.40) 0 4 8 -2 · oklch(0.0000 0.0000 0.00 / 0.30) 0 2 4 -2 | oklch(0.0000 0.0000 0.00 / 0.40) 0 4 8 -2 · oklch(0.0000 0.0000 0.00 / 0.30) 0 2 4 -2 | ok |
| popover--top · Default (Top not drawn) | dark | panel | placement side | bottom | top | not drawn (spec 0013 Overlays) |
| popover--top · Default (Top not drawn) | dark | panel | gap to trigger | 8px | 8px | ok |
| popover--top · Default (Top not drawn) | dark | panel | cross axis offset | 0px | 0px | ok |
| popover--top · Default (Top not drawn) | dark | header | x in panel | 17px | 17px | ok |
| popover--top · Default (Top not drawn) | dark | header | y in panel | 17px | 17px | ok |
| popover--top · Default (Top not drawn) | dark | header | width | 286px | 286px | ok |
| popover--top · Default (Top not drawn) | dark | header | height | 66px | 66px | ok |
| popover--top · Default (Top not drawn) | dark | header | gap | 4px | 4px | ok |
| popover--top · Default (Top not drawn) | dark | header | padding-right | 32px | 32px | ok |
| popover--top · Default (Top not drawn) | dark | title | color | oklch(1.0000 0.0000 0.00) | oklch(1.0000 0.0000 260.00) | ok |
| popover--top · Default (Top not drawn) | dark | title | font-family | Geist | Geist | ok |
| popover--top · Default (Top not drawn) | dark | title | font-size | 16px | 16px | ok |
| popover--top · Default (Top not drawn) | dark | title | font-weight | 600 | 600 | ok |
| popover--top · Default (Top not drawn) | dark | title | line-height | 20px | 20px | ok |
| popover--top · Default (Top not drawn) | dark | title | lines | 1 | 1 | ok |
| popover--top · Default (Top not drawn) | dark | title | x in panel | 17px | 17px | ok |
| popover--top · Default (Top not drawn) | dark | title | y in panel | 17px | 17px | ok |
| popover--top · Default (Top not drawn) | dark | title | text | Share project | Share project | ok |
| popover--top · Default (Top not drawn) | dark | description | color | oklch(0.8690 0.0110 261.80) | oklch(0.8689 0.0106 261.79) | ok |
| popover--top · Default (Top not drawn) | dark | description | font-family | Geist | Geist | ok |
| popover--top · Default (Top not drawn) | dark | description | font-size | 14px | 14px | ok |
| popover--top · Default (Top not drawn) | dark | description | font-weight | 400 | 400 | ok |
| popover--top · Default (Top not drawn) | dark | description | line-height | 21px | 21px | ok |
| popover--top · Default (Top not drawn) | dark | description | lines | 2 | 2 | ok |
| popover--top · Default (Top not drawn) | dark | description | x in panel | 17px | 17px | ok |
| popover--top · Default (Top not drawn) | dark | description | y in panel | 41px | 41px | ok |
| popover--top · Default (Top not drawn) | dark | description | text | Anyone with the link can view this project. | Anyone with the link can view this project. | ok |
| popover--top · Default (Top not drawn) | dark | body | present | no | no | ok |
| popover--top · Default (Top not drawn) | dark | footer | x in panel | 17px | 17px | ok |
| popover--top · Default (Top not drawn) | dark | footer | y in panel | 99px | 99px | ok |
| popover--top · Default (Top not drawn) | dark | footer | height | 32px | 32px | ok |
| popover--top · Default (Top not drawn) | dark | footer | gap | 12px | 12px | ok |
| popover--top · Default (Top not drawn) | dark | footer | justify-content | end | end | ok |
| popover--top · Default (Top not drawn) | dark | footer | flex-wrap | wrap | wrap | ok |
| popover--top · Default (Top not drawn) | dark | close trigger | x in panel | 279px | 279px | ok |
| popover--top · Default (Top not drawn) | dark | close trigger | y in panel | 9px | 9px | ok |
| popover--top · Default (Top not drawn) | dark | close trigger | width | 32px | 32px | ok |
| popover--top · Default (Top not drawn) | dark | close trigger | height | 32px | 32px | ok |
| popover--top · Default (Top not drawn) | dark | close trigger | border-radius | 6px | 6px | ok |
| popover--top · Default (Top not drawn) | dark | close trigger | background-color | oklch(0.0000 0.0000 0.00 / 0.00) | oklch(0.0000 0.0000 0.00 / 0.00) | ok |
| popover--top · Default (Top not drawn) | dark | close icon | width | 16px | 16px | ok |
| popover--top · Default (Top not drawn) | dark | close icon | height | 16px | 16px | ok |
| popover--top · Default (Top not drawn) | dark | close icon | x in panel | 287px | 287px | ok |
| popover--top · Default (Top not drawn) | dark | close icon | y in panel | 17px | 17px | ok |
| popover--top · Default (Top not drawn) | dark | close icon | fill | oklch(0.8690 0.0110 261.80) | oklch(0.8689 0.0106 261.79) | ok |
| popover--top · Default (Top not drawn) | dark | close icon | path | close-line | close-line | ok |
| popover--top · Default (Top not drawn) | dark | trigger | height | 40px | 40px | ok |
| popover--top · Default (Top not drawn) | dark | trigger | padding-left | 16px | 16px | ok |
| popover--top · Default (Top not drawn) | dark | trigger | padding-right | 16px | 16px | ok |
| popover--top · Default (Top not drawn) | dark | trigger | border-radius | 6px | 6px | ok |
| popover--top · Default (Top not drawn) | dark | trigger | background-color | oklch(0.4110 0.0150 259.80) | oklch(0.4112 0.0149 259.82) | ok |
| popover--top · Default (Top not drawn) | dark | trigger | border-width | 0px | 0px | ok |
| popover--top · Default (Top not drawn) | dark | trigger | color | oklch(1.0000 0.0000 0.00) | oklch(1.0000 0.0000 260.00) | ok |
| popover--top · Default (Top not drawn) | dark | trigger | font-size | 14px | 14px | ok |
| popover--top · Default (Top not drawn) | dark | trigger | font-weight | 500 | 500 | ok |
| popover--top · Default (Top not drawn) | dark | trigger | label | Share | Share | ok |
| popover--top · Default (Top not drawn) | dark | footer buttons | count | 1 | 1 | ok |
| popover--top · Default (Top not drawn) | dark | button "Copy link" | height | 32px | 32px | ok |
| popover--top · Default (Top not drawn) | dark | button "Copy link" | padding-left | 12px | 12px | ok |
| popover--top · Default (Top not drawn) | dark | button "Copy link" | padding-right | 12px | 12px | ok |
| popover--top · Default (Top not drawn) | dark | button "Copy link" | border-radius | 6px | 6px | ok |
| popover--top · Default (Top not drawn) | dark | button "Copy link" | background-color | oklch(0.7300 0.1410 258.00) | oklch(0.7300 0.1410 258.00) | ok |
| popover--top · Default (Top not drawn) | dark | button "Copy link" | border-width | 0px | 0px | ok |
| popover--top · Default (Top not drawn) | dark | button "Copy link" | color | oklch(0.2290 0.0090 255.60) | oklch(0.2293 0.0090 255.60) | ok |
| popover--top · Default (Top not drawn) | dark | button "Copy link" | font-size | 14px | 14px | ok |
| popover--top · Default (Top not drawn) | dark | button "Copy link" | font-weight | 500 | 500 | ok |
| popover--top · Default (Top not drawn) | dark | button "Copy link" | label | Copy link | Copy link | ok |
| popover--with-form · WithForm | light | panel | width | 320px | 320px | ok |
| popover--with-form · WithForm | light | panel | height | 187px | 187px | ok |
| popover--with-form · WithForm | light | panel | padding-top | 16px | 16px | ok |
| popover--with-form · WithForm | light | panel | padding-right | 16px | 16px | ok |
| popover--with-form · WithForm | light | panel | padding-bottom | 16px | 16px | ok |
| popover--with-form · WithForm | light | panel | padding-left | 16px | 16px | ok |
| popover--with-form · WithForm | light | panel | gap | 16px | 16px | ok |
| popover--with-form · WithForm | light | panel | border-radius | 8px | 8px | ok |
| popover--with-form · WithForm | light | panel | background-color | oklch(1.0000 0.0000 0.00) | oklch(1.0000 0.0000 260.00) | ok |
| popover--with-form · WithForm | light | panel | border-color | oklch(0.8690 0.0110 261.80) | oklch(0.8689 0.0106 261.79) | ok |
| popover--with-form · WithForm | light | panel | border-top-width | 1px | 1px | ok |
| popover--with-form · WithForm | light | panel | border-right-width | 1px | 1px | ok |
| popover--with-form · WithForm | light | panel | border-bottom-width | 1px | 1px | ok |
| popover--with-form · WithForm | light | panel | border-left-width | 1px | 1px | ok |
| popover--with-form · WithForm | light | panel | box-shadow | oklch(0.2293 0.0090 255.60 / 0.08) 0 4 8 -2 · oklch(0.2293 0.0090 255.60 / 0.06) 0 2 4 -2 | oklch(0.2300 0.0090 260.00 / 0.08) 0 4 8 -2 · oklch(0.2300 0.0090 260.00 / 0.06) 0 2 4 -2 | ok |
| popover--with-form · WithForm | light | panel | placement side | bottom | bottom | ok |
| popover--with-form · WithForm | light | panel | gap to trigger | 8px | 8px | ok |
| popover--with-form · WithForm | light | panel | cross axis offset | 0px | 0px | ok |
| popover--with-form · WithForm | light | header | x in panel | 17px | 17px | ok |
| popover--with-form · WithForm | light | header | y in panel | 17px | 17px | ok |
| popover--with-form · WithForm | light | header | width | 286px | 286px | ok |
| popover--with-form · WithForm | light | header | height | 20px | 20px | ok |
| popover--with-form · WithForm | light | header | gap | 4px | 4px | ok |
| popover--with-form · WithForm | light | header | padding-right | 32px | 32px | ok |
| popover--with-form · WithForm | light | title | color | oklch(0.2290 0.0090 255.60) | oklch(0.2293 0.0090 255.60) | ok |
| popover--with-form · WithForm | light | title | font-family | Geist | Geist | ok |
| popover--with-form · WithForm | light | title | font-size | 16px | 16px | ok |
| popover--with-form · WithForm | light | title | font-weight | 600 | 600 | ok |
| popover--with-form · WithForm | light | title | line-height | 20px | 20px | ok |
| popover--with-form · WithForm | light | title | lines | 1 | 1 | ok |
| popover--with-form · WithForm | light | title | x in panel | 17px | 17px | ok |
| popover--with-form · WithForm | light | title | y in panel | 17px | 17px | ok |
| popover--with-form · WithForm | light | title | text | Rename project | Rename project | ok |
| popover--with-form · WithForm | light | description | present | no | no | ok |
| popover--with-form · WithForm | light | body | x in panel | 17px | 17px | ok |
| popover--with-form · WithForm | light | body | y in panel | 53px | 53px | ok |
| popover--with-form · WithForm | light | body | width | 286px | 286px | ok |
| popover--with-form · WithForm | light | body | height | 69px | 69px | ok |
| popover--with-form · WithForm | light | footer | x in panel | 17px | 17px | ok |
| popover--with-form · WithForm | light | footer | y in panel | 138px | 138px | ok |
| popover--with-form · WithForm | light | footer | height | 32px | 32px | ok |
| popover--with-form · WithForm | light | footer | gap | 12px | 12px | ok |
| popover--with-form · WithForm | light | footer | justify-content | end | end | ok |
| popover--with-form · WithForm | light | footer | flex-wrap | wrap | wrap | ok |
| popover--with-form · WithForm | light | close trigger | present | no | no | ok |
| popover--with-form · WithForm | light | trigger | height | 40px | 40px | ok |
| popover--with-form · WithForm | light | trigger | padding-left | 16px | 16px | ok |
| popover--with-form · WithForm | light | trigger | padding-right | 16px | 16px | ok |
| popover--with-form · WithForm | light | trigger | border-radius | 6px | 6px | ok |
| popover--with-form · WithForm | light | trigger | background-color | oklch(0.9600 0.0050 258.30) | oklch(0.9605 0.0046 258.32) | ok |
| popover--with-form · WithForm | light | trigger | border-width | 0px | 0px | ok |
| popover--with-form · WithForm | light | trigger | color | oklch(0.2290 0.0090 255.60) | oklch(0.2293 0.0090 255.60) | ok |
| popover--with-form · WithForm | light | trigger | font-size | 14px | 14px | ok |
| popover--with-form · WithForm | light | trigger | font-weight | 500 | 500 | ok |
| popover--with-form · WithForm | light | trigger | label | Rename | Rename | ok |
| popover--with-form · WithForm | light | footer buttons | count | 2 | 2 | ok |
| popover--with-form · WithForm | light | button "Cancel" | height | 32px | 32px | ok |
| popover--with-form · WithForm | light | button "Cancel" | padding-left | 12px | 12px | ok |
| popover--with-form · WithForm | light | button "Cancel" | padding-right | 12px | 12px | ok |
| popover--with-form · WithForm | light | button "Cancel" | border-radius | 6px | 6px | ok |
| popover--with-form · WithForm | light | button "Cancel" | background-color | oklch(0.0000 0.0000 0.00 / 0.00) | oklch(0.0000 0.0000 0.00 / 0.00) | ok |
| popover--with-form · WithForm | light | button "Cancel" | border-width | 0px | 0px | ok |
| popover--with-form · WithForm | light | button "Cancel" | color | oklch(0.2290 0.0090 255.60) | oklch(0.2293 0.0090 255.60) | ok |
| popover--with-form · WithForm | light | button "Cancel" | font-size | 14px | 14px | ok |
| popover--with-form · WithForm | light | button "Cancel" | font-weight | 500 | 500 | ok |
| popover--with-form · WithForm | light | button "Cancel" | label | Cancel | Cancel | ok |
| popover--with-form · WithForm | light | button "Save" | height | 32px | 32px | ok |
| popover--with-form · WithForm | light | button "Save" | padding-left | 12px | 12px | ok |
| popover--with-form · WithForm | light | button "Save" | padding-right | 12px | 12px | ok |
| popover--with-form · WithForm | light | button "Save" | border-radius | 6px | 6px | ok |
| popover--with-form · WithForm | light | button "Save" | background-color | oklch(0.5330 0.1930 258.10) | oklch(0.5328 0.1929 258.10) | ok |
| popover--with-form · WithForm | light | button "Save" | border-width | 0px | 0px | ok |
| popover--with-form · WithForm | light | button "Save" | color | oklch(1.0000 0.0000 0.00) | oklch(1.0000 0.0000 260.00) | ok |
| popover--with-form · WithForm | light | button "Save" | font-size | 14px | 14px | ok |
| popover--with-form · WithForm | light | button "Save" | font-weight | 500 | 500 | ok |
| popover--with-form · WithForm | light | button "Save" | label | Save | Save | ok |
| popover--with-form · WithForm | light | field label | color | oklch(0.2290 0.0090 255.60) | oklch(0.2293 0.0090 255.60) | ok |
| popover--with-form · WithForm | light | field label | font-family | Geist | Geist | ok |
| popover--with-form · WithForm | light | field label | font-size | 14px | 14px | ok |
| popover--with-form · WithForm | light | field label | font-weight | 500 | 500 | ok |
| popover--with-form · WithForm | light | field label | line-height | 21px | 21px | ok |
| popover--with-form · WithForm | light | field label | lines | 1 | 1 | ok |
| popover--with-form · WithForm | light | field label | x in panel | 17px | 17px | ok |
| popover--with-form · WithForm | light | field label | y in panel | 53px | 53px | ok |
| popover--with-form · WithForm | light | field | gap | 8px | 8px | ok |
| popover--with-form · WithForm | light | input | x in panel | 17px | 17px | ok |
| popover--with-form · WithForm | light | input | y in panel | 82px | 82px | ok |
| popover--with-form · WithForm | light | input | width | 286px | 286px | ok |
| popover--with-form · WithForm | light | input | height | 40px | 40px | ok |
| popover--with-form · WithForm | light | input | padding-left | 12px | 12px | ok |
| popover--with-form · WithForm | light | input | padding-right | 12px | 12px | ok |
| popover--with-form · WithForm | light | input | border-radius | 6px | 6px | ok |
| popover--with-form · WithForm | light | input | border-width | 1px | 1px | ok |
| popover--with-form · WithForm | light | input | border-color | oklch(0.5940 0.0150 258.40) | oklch(0.5944 0.0155 258.36) | ok |
| popover--with-form · WithForm | light | input | background-color | oklch(1.0000 0.0000 0.00) | oklch(1.0000 0.0000 260.00) | ok |
| popover--with-form · WithForm | light | input value | color | oklch(0.2290 0.0090 255.60) | oklch(0.2293 0.0090 255.60) | ok |
| popover--with-form · WithForm | light | input value | font-family | Geist | Geist | ok |
| popover--with-form · WithForm | light | input value | font-size | 14px | 14px | ok |
| popover--with-form · WithForm | light | input value | font-weight | 400 | 400 | ok |
| popover--with-form · WithForm | light | input value | line-height | 21px | 21px | ok |
| popover--with-form · WithForm | dark | panel | width | 320px | 320px | ok |
| popover--with-form · WithForm | dark | panel | height | 187px | 187px | ok |
| popover--with-form · WithForm | dark | panel | padding-top | 16px | 16px | ok |
| popover--with-form · WithForm | dark | panel | padding-right | 16px | 16px | ok |
| popover--with-form · WithForm | dark | panel | padding-bottom | 16px | 16px | ok |
| popover--with-form · WithForm | dark | panel | padding-left | 16px | 16px | ok |
| popover--with-form · WithForm | dark | panel | gap | 16px | 16px | ok |
| popover--with-form · WithForm | dark | panel | border-radius | 8px | 8px | ok |
| popover--with-form · WithForm | dark | panel | background-color | oklch(0.3200 0.0120 258.40) | oklch(0.3196 0.0121 258.37) | ok |
| popover--with-form · WithForm | dark | panel | border-color | oklch(0.4110 0.0150 259.80) | oklch(0.4112 0.0149 259.82) | ok |
| popover--with-form · WithForm | dark | panel | border-top-width | 1px | 1px | ok |
| popover--with-form · WithForm | dark | panel | border-right-width | 1px | 1px | ok |
| popover--with-form · WithForm | dark | panel | border-bottom-width | 1px | 1px | ok |
| popover--with-form · WithForm | dark | panel | border-left-width | 1px | 1px | ok |
| popover--with-form · WithForm | dark | panel | box-shadow | oklch(0.0000 0.0000 0.00 / 0.40) 0 4 8 -2 · oklch(0.0000 0.0000 0.00 / 0.30) 0 2 4 -2 | oklch(0.0000 0.0000 0.00 / 0.40) 0 4 8 -2 · oklch(0.0000 0.0000 0.00 / 0.30) 0 2 4 -2 | ok |
| popover--with-form · WithForm | dark | panel | placement side | bottom | bottom | ok |
| popover--with-form · WithForm | dark | panel | gap to trigger | 8px | 8px | ok |
| popover--with-form · WithForm | dark | panel | cross axis offset | 0px | 0px | ok |
| popover--with-form · WithForm | dark | header | x in panel | 17px | 17px | ok |
| popover--with-form · WithForm | dark | header | y in panel | 17px | 17px | ok |
| popover--with-form · WithForm | dark | header | width | 286px | 286px | ok |
| popover--with-form · WithForm | dark | header | height | 20px | 20px | ok |
| popover--with-form · WithForm | dark | header | gap | 4px | 4px | ok |
| popover--with-form · WithForm | dark | header | padding-right | 32px | 32px | ok |
| popover--with-form · WithForm | dark | title | color | oklch(1.0000 0.0000 0.00) | oklch(1.0000 0.0000 260.00) | ok |
| popover--with-form · WithForm | dark | title | font-family | Geist | Geist | ok |
| popover--with-form · WithForm | dark | title | font-size | 16px | 16px | ok |
| popover--with-form · WithForm | dark | title | font-weight | 600 | 600 | ok |
| popover--with-form · WithForm | dark | title | line-height | 20px | 20px | ok |
| popover--with-form · WithForm | dark | title | lines | 1 | 1 | ok |
| popover--with-form · WithForm | dark | title | x in panel | 17px | 17px | ok |
| popover--with-form · WithForm | dark | title | y in panel | 17px | 17px | ok |
| popover--with-form · WithForm | dark | title | text | Rename project | Rename project | ok |
| popover--with-form · WithForm | dark | description | present | no | no | ok |
| popover--with-form · WithForm | dark | body | x in panel | 17px | 17px | ok |
| popover--with-form · WithForm | dark | body | y in panel | 53px | 53px | ok |
| popover--with-form · WithForm | dark | body | width | 286px | 286px | ok |
| popover--with-form · WithForm | dark | body | height | 69px | 69px | ok |
| popover--with-form · WithForm | dark | footer | x in panel | 17px | 17px | ok |
| popover--with-form · WithForm | dark | footer | y in panel | 138px | 138px | ok |
| popover--with-form · WithForm | dark | footer | height | 32px | 32px | ok |
| popover--with-form · WithForm | dark | footer | gap | 12px | 12px | ok |
| popover--with-form · WithForm | dark | footer | justify-content | end | end | ok |
| popover--with-form · WithForm | dark | footer | flex-wrap | wrap | wrap | ok |
| popover--with-form · WithForm | dark | close trigger | present | no | no | ok |
| popover--with-form · WithForm | dark | trigger | height | 40px | 40px | ok |
| popover--with-form · WithForm | dark | trigger | padding-left | 16px | 16px | ok |
| popover--with-form · WithForm | dark | trigger | padding-right | 16px | 16px | ok |
| popover--with-form · WithForm | dark | trigger | border-radius | 6px | 6px | ok |
| popover--with-form · WithForm | dark | trigger | background-color | oklch(0.4110 0.0150 259.80) | oklch(0.4112 0.0149 259.82) | ok |
| popover--with-form · WithForm | dark | trigger | border-width | 0px | 0px | ok |
| popover--with-form · WithForm | dark | trigger | color | oklch(1.0000 0.0000 0.00) | oklch(1.0000 0.0000 260.00) | ok |
| popover--with-form · WithForm | dark | trigger | font-size | 14px | 14px | ok |
| popover--with-form · WithForm | dark | trigger | font-weight | 500 | 500 | ok |
| popover--with-form · WithForm | dark | trigger | label | Rename | Rename | ok |
| popover--with-form · WithForm | dark | footer buttons | count | 2 | 2 | ok |
| popover--with-form · WithForm | dark | button "Cancel" | height | 32px | 32px | ok |
| popover--with-form · WithForm | dark | button "Cancel" | padding-left | 12px | 12px | ok |
| popover--with-form · WithForm | dark | button "Cancel" | padding-right | 12px | 12px | ok |
| popover--with-form · WithForm | dark | button "Cancel" | border-radius | 6px | 6px | ok |
| popover--with-form · WithForm | dark | button "Cancel" | background-color | oklch(0.0000 0.0000 0.00 / 0.00) | oklch(0.0000 0.0000 0.00 / 0.00) | ok |
| popover--with-form · WithForm | dark | button "Cancel" | border-width | 0px | 0px | ok |
| popover--with-form · WithForm | dark | button "Cancel" | color | oklch(1.0000 0.0000 0.00) | oklch(1.0000 0.0000 260.00) | ok |
| popover--with-form · WithForm | dark | button "Cancel" | font-size | 14px | 14px | ok |
| popover--with-form · WithForm | dark | button "Cancel" | font-weight | 500 | 500 | ok |
| popover--with-form · WithForm | dark | button "Cancel" | label | Cancel | Cancel | ok |
| popover--with-form · WithForm | dark | button "Save" | height | 32px | 32px | ok |
| popover--with-form · WithForm | dark | button "Save" | padding-left | 12px | 12px | ok |
| popover--with-form · WithForm | dark | button "Save" | padding-right | 12px | 12px | ok |
| popover--with-form · WithForm | dark | button "Save" | border-radius | 6px | 6px | ok |
| popover--with-form · WithForm | dark | button "Save" | background-color | oklch(0.7300 0.1410 258.00) | oklch(0.7300 0.1410 258.00) | ok |
| popover--with-form · WithForm | dark | button "Save" | border-width | 0px | 0px | ok |
| popover--with-form · WithForm | dark | button "Save" | color | oklch(0.2290 0.0090 255.60) | oklch(0.2293 0.0090 255.60) | ok |
| popover--with-form · WithForm | dark | button "Save" | font-size | 14px | 14px | ok |
| popover--with-form · WithForm | dark | button "Save" | font-weight | 500 | 500 | ok |
| popover--with-form · WithForm | dark | button "Save" | label | Save | Save | ok |
| popover--with-form · WithForm | dark | field label | color | oklch(1.0000 0.0000 0.00) | oklch(1.0000 0.0000 260.00) | ok |
| popover--with-form · WithForm | dark | field label | font-family | Geist | Geist | ok |
| popover--with-form · WithForm | dark | field label | font-size | 14px | 14px | ok |
| popover--with-form · WithForm | dark | field label | font-weight | 500 | 500 | ok |
| popover--with-form · WithForm | dark | field label | line-height | 21px | 21px | ok |
| popover--with-form · WithForm | dark | field label | lines | 1 | 1 | ok |
| popover--with-form · WithForm | dark | field label | x in panel | 17px | 17px | ok |
| popover--with-form · WithForm | dark | field label | y in panel | 53px | 53px | ok |
| popover--with-form · WithForm | dark | field | gap | 8px | 8px | ok |
| popover--with-form · WithForm | dark | input | x in panel | 17px | 17px | ok |
| popover--with-form · WithForm | dark | input | y in panel | 82px | 82px | ok |
| popover--with-form · WithForm | dark | input | width | 286px | 286px | ok |
| popover--with-form · WithForm | dark | input | height | 40px | 40px | ok |
| popover--with-form · WithForm | dark | input | padding-left | 12px | 12px | ok |
| popover--with-form · WithForm | dark | input | padding-right | 12px | 12px | ok |
| popover--with-form · WithForm | dark | input | border-radius | 6px | 6px | ok |
| popover--with-form · WithForm | dark | input | border-width | 1px | 1px | ok |
| popover--with-form · WithForm | dark | input | border-color | oklch(0.5940 0.0150 258.40) | oklch(0.5944 0.0155 258.36) | ok |
| popover--with-form · WithForm | dark | input | background-color | oklch(0.3200 0.0120 258.40) | oklch(0.3196 0.0121 258.37) | ok |
| popover--with-form · WithForm | dark | input value | color | oklch(1.0000 0.0000 0.00) | oklch(1.0000 0.0000 260.00) | ok |
| popover--with-form · WithForm | dark | input value | font-family | Geist | Geist | ok |
| popover--with-form · WithForm | dark | input value | font-size | 14px | 14px | ok |
| popover--with-form · WithForm | dark | input value | font-weight | 400 | 400 | ok |
| popover--with-form · WithForm | dark | input value | line-height | 21px | 21px | ok |
| popover--body-only · BodyOnly | light | panel | width | 320px | 320px | ok |
| popover--body-only · BodyOnly | light | panel | height | 76px | 76px | ok |
| popover--body-only · BodyOnly | light | panel | padding-top | 16px | 16px | ok |
| popover--body-only · BodyOnly | light | panel | padding-right | 16px | 16px | ok |
| popover--body-only · BodyOnly | light | panel | padding-bottom | 16px | 16px | ok |
| popover--body-only · BodyOnly | light | panel | padding-left | 16px | 16px | ok |
| popover--body-only · BodyOnly | light | panel | gap | 16px | 16px | ok |
| popover--body-only · BodyOnly | light | panel | border-radius | 8px | 8px | ok |
| popover--body-only · BodyOnly | light | panel | background-color | oklch(1.0000 0.0000 0.00) | oklch(1.0000 0.0000 260.00) | ok |
| popover--body-only · BodyOnly | light | panel | border-color | oklch(0.8690 0.0110 261.80) | oklch(0.8689 0.0106 261.79) | ok |
| popover--body-only · BodyOnly | light | panel | border-top-width | 1px | 1px | ok |
| popover--body-only · BodyOnly | light | panel | border-right-width | 1px | 1px | ok |
| popover--body-only · BodyOnly | light | panel | border-bottom-width | 1px | 1px | ok |
| popover--body-only · BodyOnly | light | panel | border-left-width | 1px | 1px | ok |
| popover--body-only · BodyOnly | light | panel | box-shadow | oklch(0.2293 0.0090 255.60 / 0.08) 0 4 8 -2 · oklch(0.2293 0.0090 255.60 / 0.06) 0 2 4 -2 | oklch(0.2300 0.0090 260.00 / 0.08) 0 4 8 -2 · oklch(0.2300 0.0090 260.00 / 0.06) 0 2 4 -2 | ok |
| popover--body-only · BodyOnly | light | panel | placement side | bottom | bottom | ok |
| popover--body-only · BodyOnly | light | panel | gap to trigger | 8px | 8px | ok |
| popover--body-only · BodyOnly | light | panel | cross axis offset | 0px | 0px | ok |
| popover--body-only · BodyOnly | light | body | x in panel | 17px | 17px | ok |
| popover--body-only · BodyOnly | light | body | y in panel | 17px | 17px | ok |
| popover--body-only · BodyOnly | light | body | width | 286px | 286px | ok |
| popover--body-only · BodyOnly | light | body | height | 42px | 42px | ok |
| popover--body-only · BodyOnly | light | body text | color | oklch(0.2290 0.0090 255.60) | oklch(0.2293 0.0090 255.60) | ok |
| popover--body-only · BodyOnly | light | body text | font-family | Geist | Geist | ok |
| popover--body-only · BodyOnly | light | body text | font-size | 14px | 14px | ok |
| popover--body-only · BodyOnly | light | body text | font-weight | 400 | 400 | ok |
| popover--body-only · BodyOnly | light | body text | line-height | 21px | 21px | ok |
| popover--body-only · BodyOnly | light | body text | lines | 2 | 2 | ok |
| popover--body-only · BodyOnly | light | body text | x in panel | 17px | 17px | ok |
| popover--body-only · BodyOnly | light | body text | y in panel | 17px | 17px | ok |
| popover--body-only · BodyOnly | light | footer | present | no | no | ok |
| popover--body-only · BodyOnly | light | close trigger | present | no | no | ok |
| popover--body-only · BodyOnly | light | trigger | height | 40px | 40px | ok |
| popover--body-only · BodyOnly | light | trigger | padding-left | 16px | 16px | ok |
| popover--body-only · BodyOnly | light | trigger | padding-right | 16px | 16px | ok |
| popover--body-only · BodyOnly | light | trigger | border-radius | 6px | 6px | ok |
| popover--body-only · BodyOnly | light | trigger | background-color | oklch(0.9600 0.0050 258.30) | oklch(0.9605 0.0046 258.32) | ok |
| popover--body-only · BodyOnly | light | trigger | border-width | 0px | 0px | ok |
| popover--body-only · BodyOnly | light | trigger | color | oklch(0.2290 0.0090 255.60) | oklch(0.2293 0.0090 255.60) | ok |
| popover--body-only · BodyOnly | light | trigger | font-size | 14px | 14px | ok |
| popover--body-only · BodyOnly | light | trigger | font-weight | 500 | 500 | ok |
| popover--body-only · BodyOnly | light | trigger | label | About quotas | About quotas | ok |
| popover--body-only · BodyOnly | light | footer buttons | count | 0 | 0 | ok |
| popover--body-only · BodyOnly | dark | panel | width | 320px | 320px | ok |
| popover--body-only · BodyOnly | dark | panel | height | 76px | 76px | ok |
| popover--body-only · BodyOnly | dark | panel | padding-top | 16px | 16px | ok |
| popover--body-only · BodyOnly | dark | panel | padding-right | 16px | 16px | ok |
| popover--body-only · BodyOnly | dark | panel | padding-bottom | 16px | 16px | ok |
| popover--body-only · BodyOnly | dark | panel | padding-left | 16px | 16px | ok |
| popover--body-only · BodyOnly | dark | panel | gap | 16px | 16px | ok |
| popover--body-only · BodyOnly | dark | panel | border-radius | 8px | 8px | ok |
| popover--body-only · BodyOnly | dark | panel | background-color | oklch(0.3200 0.0120 258.40) | oklch(0.3196 0.0121 258.37) | ok |
| popover--body-only · BodyOnly | dark | panel | border-color | oklch(0.4110 0.0150 259.80) | oklch(0.4112 0.0149 259.82) | ok |
| popover--body-only · BodyOnly | dark | panel | border-top-width | 1px | 1px | ok |
| popover--body-only · BodyOnly | dark | panel | border-right-width | 1px | 1px | ok |
| popover--body-only · BodyOnly | dark | panel | border-bottom-width | 1px | 1px | ok |
| popover--body-only · BodyOnly | dark | panel | border-left-width | 1px | 1px | ok |
| popover--body-only · BodyOnly | dark | panel | box-shadow | oklch(0.0000 0.0000 0.00 / 0.40) 0 4 8 -2 · oklch(0.0000 0.0000 0.00 / 0.30) 0 2 4 -2 | oklch(0.0000 0.0000 0.00 / 0.40) 0 4 8 -2 · oklch(0.0000 0.0000 0.00 / 0.30) 0 2 4 -2 | ok |
| popover--body-only · BodyOnly | dark | panel | placement side | bottom | bottom | ok |
| popover--body-only · BodyOnly | dark | panel | gap to trigger | 8px | 8px | ok |
| popover--body-only · BodyOnly | dark | panel | cross axis offset | 0px | 0px | ok |
| popover--body-only · BodyOnly | dark | body | x in panel | 17px | 17px | ok |
| popover--body-only · BodyOnly | dark | body | y in panel | 17px | 17px | ok |
| popover--body-only · BodyOnly | dark | body | width | 286px | 286px | ok |
| popover--body-only · BodyOnly | dark | body | height | 42px | 42px | ok |
| popover--body-only · BodyOnly | dark | body text | color | oklch(1.0000 0.0000 0.00) | oklch(1.0000 0.0000 260.00) | ok |
| popover--body-only · BodyOnly | dark | body text | font-family | Geist | Geist | ok |
| popover--body-only · BodyOnly | dark | body text | font-size | 14px | 14px | ok |
| popover--body-only · BodyOnly | dark | body text | font-weight | 400 | 400 | ok |
| popover--body-only · BodyOnly | dark | body text | line-height | 21px | 21px | ok |
| popover--body-only · BodyOnly | dark | body text | lines | 2 | 2 | ok |
| popover--body-only · BodyOnly | dark | body text | x in panel | 17px | 17px | ok |
| popover--body-only · BodyOnly | dark | body text | y in panel | 17px | 17px | ok |
| popover--body-only · BodyOnly | dark | footer | present | no | no | ok |
| popover--body-only · BodyOnly | dark | close trigger | present | no | no | ok |
| popover--body-only · BodyOnly | dark | trigger | height | 40px | 40px | ok |
| popover--body-only · BodyOnly | dark | trigger | padding-left | 16px | 16px | ok |
| popover--body-only · BodyOnly | dark | trigger | padding-right | 16px | 16px | ok |
| popover--body-only · BodyOnly | dark | trigger | border-radius | 6px | 6px | ok |
| popover--body-only · BodyOnly | dark | trigger | background-color | oklch(0.4110 0.0150 259.80) | oklch(0.4112 0.0149 259.82) | ok |
| popover--body-only · BodyOnly | dark | trigger | border-width | 0px | 0px | ok |
| popover--body-only · BodyOnly | dark | trigger | color | oklch(1.0000 0.0000 0.00) | oklch(1.0000 0.0000 260.00) | ok |
| popover--body-only · BodyOnly | dark | trigger | font-size | 14px | 14px | ok |
| popover--body-only · BodyOnly | dark | trigger | font-weight | 500 | 500 | ok |
| popover--body-only · BodyOnly | dark | trigger | label | About quotas | About quotas | ok |
| popover--body-only · BodyOnly | dark | footer buttons | count | 0 | 0 | ok |
