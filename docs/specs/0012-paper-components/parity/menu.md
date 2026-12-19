# Parity: Menu · spec 0013

Code side: the Menu stories `Default`, `Highlighted`, `Groups`, `LongLabel`, `IndicatorClosed` and `WithIcons` on the deployed `main` Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)). The newest successful `CI` run on `main` has the pinned SHA `5f848de5` as its head, so the measured build is the pin. Each story was opened at 1280 × 720 with `globals=mode:light` and `mode:dark`, after `[role="menu"][data-placement]` appeared (open stories) and the fonts had loaded. A throwaway Playwright script read `getComputedStyle` and `getBoundingClientRect` of the trigger (`[data-scope="menu"][data-part="trigger"]`), the indicator and its `svg`, the list (`[role="menu"]`) and each of its parts, in DOM order (an `ItemGroup`'s parts are read in place of the group).

Paper side: `get_computed_styles` and `get_tree_summary` boxes of each `Menu` instance (component `CaQ`) on the `Library` artboards `Menu` (light) and `Menu · Dark`: the root, its `trigger` slot (`Button` `Ca5`), its content frame and the `MenuItem` (`CaL`), `MenuItemGroupLabel` (`CaN`) and `MenuSeparator` (`CaO`) instances in `children`, plus the `MenuIndicator` (`CaP`) instances beside `IndicatorClosed` and `WithIcons`. Token references were resolved with the `get_tokens` export (`contentHash.tokens` `894f8e09`).

**Normalization**

- Spec 0002 applies: lengths in px within 0.5, and colors compared in OKLCH (L within 0.003, C within 0.002, hue within 1° unless chroma is under 0.01, alpha within 0.01). Font family is compared by its first name.
- Sizes on the Paper side are the whole-pixel boxes `get_tree_summary` reports; text boxes in Paper are whole pixels (trigger 82 against 81.53, `Groups` list 108 against 107.92), within 0.5 px.
- A `%` line height in Paper (the Button label's 150%) is compared as % × font size.
- `shadow.md` has no Paper token: each layer is compared by geometry (x, y, blur, spread) and color. Paper stores the oklch literals as hex (`#1A1D2114`, `#1A1D210F` light; `#00000066`, `#0000004D` dark).
- Placement: the gap is the list's top minus the trigger's bottom (Ark's 8 px gutter), and start alignment is the list's left minus the trigger's left (`bottom-start`).
- `Menu.ItemGroup` is not drawn (see `runs/menu.md`, _Slots and overlays_): its `ItemGroupLabel` and `Item`s are compared in order with the flat `children` of the Paper instance. Its own `gap-1` equals the list's, so the positions are the same.

**Mapping**

| Story | Paper cell (section) |
| --- | --- |
| `Default` | Default (States) |
| `Highlighted` | Highlighted (States): `Duplicate` with `state="hover"` |
| `Groups` | Groups (Content) |
| `LongLabel` | LongLabel (Content) |
| `IndicatorClosed` | IndicatorClosed (Indicator and icons): closed `Menu` plus a `MenuIndicator` beside it |
| `WithIcons` | WithIcons (Indicator and icons): open `Menu` with item icons, plus an open `MenuIndicator` beside it |

**Excluded**

- Paper only chrome: header, section titles, captions, notes, the Props table and the cell frames.
- The list's focus-visible outline: it shows only when the list itself has keyboard focus, which no visual story shows.
- The positioner (`z-50`, `min-w-0!`) and the Portal, which spec 0013 _Overlays_ keeps out of Paper.
- The stories tagged `!visual` (`Keyboard`, `ArrowOpen`, `Pointer`, `KeepOpen`, `OutsideClick`, `Nested`, `Overflow` and `Narrow`): they test behavior and layout limits, not a state a designer draws. (`Nested` is a menu inside a `Dialog`, for Escape handling.)

**Result: 1060 rows (530 light, 530 dark): 1052 `ok`, 8 `deviation`.**

The 8 deviation rows are the trigger width and the indicator position in `IndicatorClosed` and `WithIcons`, in both modes. In code the stories put `Menu.Indicator` inside the trigger's `Button`, after the label, so the trigger is 105.53 px wide and the chevron sits 73.53 px from its start. Paper's `Button` (`Ca5`) takes `children` as a `string` (spec 0012 _Component rules_), so the chevron can't go inside it without an override: the cell draws the `Button` alone (82 px) and a `MenuIndicator` instance beside the `Menu`, 16 px away, with a caption that says so. The indicator itself (16 × 16 px, fill, rotation 0 or 180°) is `ok` in all four places. The fix is a slot after the label on `Button`, a change to another registry component, proposed in `runs/menu.md` (_Findings_). The deviation waits for the maintainer's approval.

**Negative control** (read only, in the comparison input only, no Paper write): the Paper background of `Default`'s list was swapped for `color.bg.subtle` (its `-dark` twin in dark). The comparison reported exactly one new DIFF per mode, beside the 8 deviation rows:

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| menu--default | light | content | background-color | oklch(96.0% 0.005 258.3) | oklch(1 0 260) | DIFF |
| menu--default | dark | content | background-color | oklch(41.1% 0.015 259.8) | oklch(0.3196 0.0121 258.37) | DIFF |

## Rows

Parts are numbered in order inside the list (`item 2 "Duplicate"`); lengths on the code side without a unit are px from `getBoundingClientRect`.

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| menu--default | light | trigger | width | 82px | 81.53125 | ok |
| menu--default | light | trigger | height | 40px | 40 | ok |
| menu--default | light | trigger | padding-left | 16px | 16px | ok |
| menu--default | light | trigger | padding-right | 16px | 16px | ok |
| menu--default | light | trigger | gap | 8px | 8px | ok |
| menu--default | light | trigger | border-top-left-radius | 6px | 6px | ok |
| menu--default | light | trigger | background-color | oklch(96.0% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| menu--default | light | trigger label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--default | light | trigger label | font-size | 14px | 14px | ok |
| menu--default | light | trigger label | font-weight | 500 | 500 | ok |
| menu--default | light | trigger label | line-height | 150% | 21px | ok |
| menu--default | light | trigger label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--default | light | root | gap (content top − trigger bottom) | 8px | 8 | ok |
| menu--default | light | root | start alignment (content left − trigger left) | 0px | -0.234375 | ok |
| menu--default | light | content | width | 96px | 96 | ok |
| menu--default | light | content | height | 155px | 155 | ok |
| menu--default | light | content | padding-top | 4px | 4px | ok |
| menu--default | light | content | padding-right | 4px | 4px | ok |
| menu--default | light | content | padding-bottom | 4px | 4px | ok |
| menu--default | light | content | padding-left | 4px | 4px | ok |
| menu--default | light | content | gap | 4px | 4px | ok |
| menu--default | light | content | min-width | 96px | 96px | ok |
| menu--default | light | content | max-width | 320px | 320px | ok |
| menu--default | light | content | border-top-left-radius | 8px | 8px | ok |
| menu--default | light | content | border-top-width | 1px | 1px | ok |
| menu--default | light | content | border-top-style | solid | solid | ok |
| menu--default | light | content | border-top-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| menu--default | light | content | background-color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--default | light | content | box-shadow layers | 2 | 2 | ok |
| menu--default | light | content | box-shadow 1 geometry | 0 4 8 -2 | 0 4 8 -2 | ok |
| menu--default | light | content | box-shadow 1 color | oklch(22.9% 0.009 255.6 / 0.08) | oklch(23.0% 0.009 260.0 / 0.08) | ok |
| menu--default | light | content | box-shadow 2 geometry | 0 2 4 -2 | 0 2 4 -2 | ok |
| menu--default | light | content | box-shadow 2 color | oklch(22.9% 0.009 255.6 / 0.06) | oklch(23.0% 0.009 260.0 / 0.06) | ok |
| menu--default | light | content | parts (count, in order) | item,item,item,separator,item | item,item,item,separator,item | ok |
| menu--default | light | item 1 "Edit" | width | 86px | 86 | ok |
| menu--default | light | item 1 "Edit" | height | 32px | 32 | ok |
| menu--default | light | item 1 "Edit" | text | Edit | Edit | ok |
| menu--default | light | item 1 "Edit" | padding-top | 4px | 4px | ok |
| menu--default | light | item 1 "Edit" | padding-bottom | 4px | 4px | ok |
| menu--default | light | item 1 "Edit" | padding-left | 8px | 8px | ok |
| menu--default | light | item 1 "Edit" | padding-right | 8px | 8px | ok |
| menu--default | light | item 1 "Edit" | min-height | 32px | 32px | ok |
| menu--default | light | item 1 "Edit" | gap | 8px | 8px | ok |
| menu--default | light | item 1 "Edit" | border-top-left-radius | 6px | 6px | ok |
| menu--default | light | item 1 "Edit" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--default | light | item 1 "Edit" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--default | light | item 1 "Edit" label | font-size | 14px | 14px | ok |
| menu--default | light | item 1 "Edit" label | font-weight | 400 | 400 | ok |
| menu--default | light | item 1 "Edit" label | line-height | 150% | 21px | ok |
| menu--default | light | item 1 "Edit" label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--default | light | item 2 "Duplicate" | width | 86px | 86 | ok |
| menu--default | light | item 2 "Duplicate" | height | 32px | 32 | ok |
| menu--default | light | item 2 "Duplicate" | text | Duplicate | Duplicate | ok |
| menu--default | light | item 2 "Duplicate" | padding-top | 4px | 4px | ok |
| menu--default | light | item 2 "Duplicate" | padding-bottom | 4px | 4px | ok |
| menu--default | light | item 2 "Duplicate" | padding-left | 8px | 8px | ok |
| menu--default | light | item 2 "Duplicate" | padding-right | 8px | 8px | ok |
| menu--default | light | item 2 "Duplicate" | min-height | 32px | 32px | ok |
| menu--default | light | item 2 "Duplicate" | gap | 8px | 8px | ok |
| menu--default | light | item 2 "Duplicate" | border-top-left-radius | 6px | 6px | ok |
| menu--default | light | item 2 "Duplicate" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--default | light | item 2 "Duplicate" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--default | light | item 2 "Duplicate" label | font-size | 14px | 14px | ok |
| menu--default | light | item 2 "Duplicate" label | font-weight | 400 | 400 | ok |
| menu--default | light | item 2 "Duplicate" label | line-height | 150% | 21px | ok |
| menu--default | light | item 2 "Duplicate" label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--default | light | item 3 "Archive" | width | 86px | 86 | ok |
| menu--default | light | item 3 "Archive" | height | 32px | 32 | ok |
| menu--default | light | item 3 "Archive" | text | Archive | Archive | ok |
| menu--default | light | item 3 "Archive" | padding-top | 4px | 4px | ok |
| menu--default | light | item 3 "Archive" | padding-bottom | 4px | 4px | ok |
| menu--default | light | item 3 "Archive" | padding-left | 8px | 8px | ok |
| menu--default | light | item 3 "Archive" | padding-right | 8px | 8px | ok |
| menu--default | light | item 3 "Archive" | min-height | 32px | 32px | ok |
| menu--default | light | item 3 "Archive" | gap | 8px | 8px | ok |
| menu--default | light | item 3 "Archive" | border-top-left-radius | 6px | 6px | ok |
| menu--default | light | item 3 "Archive" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--default | light | item 3 "Archive" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--default | light | item 3 "Archive" label | font-size | 14px | 14px | ok |
| menu--default | light | item 3 "Archive" label | font-weight | 400 | 400 | ok |
| menu--default | light | item 3 "Archive" label | line-height | 150% | 21px | ok |
| menu--default | light | item 3 "Archive" label | color | oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| menu--default | light | separator 4 | width | 94px | 94 | ok |
| menu--default | light | separator 4 | height | 1px | 1 | ok |
| menu--default | light | separator 4 | background-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| menu--default | light | separator 4 | margin-left | -4px | -4px | ok |
| menu--default | light | separator 4 | margin-right | -4px | -4px | ok |
| menu--default | light | item 5 "Delete" | width | 86px | 86 | ok |
| menu--default | light | item 5 "Delete" | height | 32px | 32 | ok |
| menu--default | light | item 5 "Delete" | text | Delete | Delete | ok |
| menu--default | light | item 5 "Delete" | padding-top | 4px | 4px | ok |
| menu--default | light | item 5 "Delete" | padding-bottom | 4px | 4px | ok |
| menu--default | light | item 5 "Delete" | padding-left | 8px | 8px | ok |
| menu--default | light | item 5 "Delete" | padding-right | 8px | 8px | ok |
| menu--default | light | item 5 "Delete" | min-height | 32px | 32px | ok |
| menu--default | light | item 5 "Delete" | gap | 8px | 8px | ok |
| menu--default | light | item 5 "Delete" | border-top-left-radius | 6px | 6px | ok |
| menu--default | light | item 5 "Delete" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--default | light | item 5 "Delete" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--default | light | item 5 "Delete" label | font-size | 14px | 14px | ok |
| menu--default | light | item 5 "Delete" label | font-weight | 400 | 400 | ok |
| menu--default | light | item 5 "Delete" label | line-height | 150% | 21px | ok |
| menu--default | light | item 5 "Delete" label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--highlighted | light | trigger | width | 82px | 81.53125 | ok |
| menu--highlighted | light | trigger | height | 40px | 40 | ok |
| menu--highlighted | light | trigger | padding-left | 16px | 16px | ok |
| menu--highlighted | light | trigger | padding-right | 16px | 16px | ok |
| menu--highlighted | light | trigger | gap | 8px | 8px | ok |
| menu--highlighted | light | trigger | border-top-left-radius | 6px | 6px | ok |
| menu--highlighted | light | trigger | background-color | oklch(96.0% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| menu--highlighted | light | trigger label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--highlighted | light | trigger label | font-size | 14px | 14px | ok |
| menu--highlighted | light | trigger label | font-weight | 500 | 500 | ok |
| menu--highlighted | light | trigger label | line-height | 150% | 21px | ok |
| menu--highlighted | light | trigger label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--highlighted | light | root | gap (content top − trigger bottom) | 8px | 8 | ok |
| menu--highlighted | light | root | start alignment (content left − trigger left) | 0px | -0.234375 | ok |
| menu--highlighted | light | content | width | 96px | 96 | ok |
| menu--highlighted | light | content | height | 155px | 155 | ok |
| menu--highlighted | light | content | padding-top | 4px | 4px | ok |
| menu--highlighted | light | content | padding-right | 4px | 4px | ok |
| menu--highlighted | light | content | padding-bottom | 4px | 4px | ok |
| menu--highlighted | light | content | padding-left | 4px | 4px | ok |
| menu--highlighted | light | content | gap | 4px | 4px | ok |
| menu--highlighted | light | content | min-width | 96px | 96px | ok |
| menu--highlighted | light | content | max-width | 320px | 320px | ok |
| menu--highlighted | light | content | border-top-left-radius | 8px | 8px | ok |
| menu--highlighted | light | content | border-top-width | 1px | 1px | ok |
| menu--highlighted | light | content | border-top-style | solid | solid | ok |
| menu--highlighted | light | content | border-top-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| menu--highlighted | light | content | background-color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--highlighted | light | content | box-shadow layers | 2 | 2 | ok |
| menu--highlighted | light | content | box-shadow 1 geometry | 0 4 8 -2 | 0 4 8 -2 | ok |
| menu--highlighted | light | content | box-shadow 1 color | oklch(22.9% 0.009 255.6 / 0.08) | oklch(23.0% 0.009 260.0 / 0.08) | ok |
| menu--highlighted | light | content | box-shadow 2 geometry | 0 2 4 -2 | 0 2 4 -2 | ok |
| menu--highlighted | light | content | box-shadow 2 color | oklch(22.9% 0.009 255.6 / 0.06) | oklch(23.0% 0.009 260.0 / 0.06) | ok |
| menu--highlighted | light | content | parts (count, in order) | item,item,item,separator,item | item,item,item,separator,item | ok |
| menu--highlighted | light | item 1 "Edit" | width | 86px | 86 | ok |
| menu--highlighted | light | item 1 "Edit" | height | 32px | 32 | ok |
| menu--highlighted | light | item 1 "Edit" | text | Edit | Edit | ok |
| menu--highlighted | light | item 1 "Edit" | padding-top | 4px | 4px | ok |
| menu--highlighted | light | item 1 "Edit" | padding-bottom | 4px | 4px | ok |
| menu--highlighted | light | item 1 "Edit" | padding-left | 8px | 8px | ok |
| menu--highlighted | light | item 1 "Edit" | padding-right | 8px | 8px | ok |
| menu--highlighted | light | item 1 "Edit" | min-height | 32px | 32px | ok |
| menu--highlighted | light | item 1 "Edit" | gap | 8px | 8px | ok |
| menu--highlighted | light | item 1 "Edit" | border-top-left-radius | 6px | 6px | ok |
| menu--highlighted | light | item 1 "Edit" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--highlighted | light | item 1 "Edit" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--highlighted | light | item 1 "Edit" label | font-size | 14px | 14px | ok |
| menu--highlighted | light | item 1 "Edit" label | font-weight | 400 | 400 | ok |
| menu--highlighted | light | item 1 "Edit" label | line-height | 150% | 21px | ok |
| menu--highlighted | light | item 1 "Edit" label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--highlighted | light | item 2 "Duplicate" | width | 86px | 86 | ok |
| menu--highlighted | light | item 2 "Duplicate" | height | 32px | 32 | ok |
| menu--highlighted | light | item 2 "Duplicate" | text | Duplicate | Duplicate | ok |
| menu--highlighted | light | item 2 "Duplicate" | padding-top | 4px | 4px | ok |
| menu--highlighted | light | item 2 "Duplicate" | padding-bottom | 4px | 4px | ok |
| menu--highlighted | light | item 2 "Duplicate" | padding-left | 8px | 8px | ok |
| menu--highlighted | light | item 2 "Duplicate" | padding-right | 8px | 8px | ok |
| menu--highlighted | light | item 2 "Duplicate" | min-height | 32px | 32px | ok |
| menu--highlighted | light | item 2 "Duplicate" | gap | 8px | 8px | ok |
| menu--highlighted | light | item 2 "Duplicate" | border-top-left-radius | 6px | 6px | ok |
| menu--highlighted | light | item 2 "Duplicate" | background-color | oklch(96.0% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| menu--highlighted | light | item 2 "Duplicate" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--highlighted | light | item 2 "Duplicate" label | font-size | 14px | 14px | ok |
| menu--highlighted | light | item 2 "Duplicate" label | font-weight | 400 | 400 | ok |
| menu--highlighted | light | item 2 "Duplicate" label | line-height | 150% | 21px | ok |
| menu--highlighted | light | item 2 "Duplicate" label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--highlighted | light | item 3 "Archive" | width | 86px | 86 | ok |
| menu--highlighted | light | item 3 "Archive" | height | 32px | 32 | ok |
| menu--highlighted | light | item 3 "Archive" | text | Archive | Archive | ok |
| menu--highlighted | light | item 3 "Archive" | padding-top | 4px | 4px | ok |
| menu--highlighted | light | item 3 "Archive" | padding-bottom | 4px | 4px | ok |
| menu--highlighted | light | item 3 "Archive" | padding-left | 8px | 8px | ok |
| menu--highlighted | light | item 3 "Archive" | padding-right | 8px | 8px | ok |
| menu--highlighted | light | item 3 "Archive" | min-height | 32px | 32px | ok |
| menu--highlighted | light | item 3 "Archive" | gap | 8px | 8px | ok |
| menu--highlighted | light | item 3 "Archive" | border-top-left-radius | 6px | 6px | ok |
| menu--highlighted | light | item 3 "Archive" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--highlighted | light | item 3 "Archive" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--highlighted | light | item 3 "Archive" label | font-size | 14px | 14px | ok |
| menu--highlighted | light | item 3 "Archive" label | font-weight | 400 | 400 | ok |
| menu--highlighted | light | item 3 "Archive" label | line-height | 150% | 21px | ok |
| menu--highlighted | light | item 3 "Archive" label | color | oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| menu--highlighted | light | separator 4 | width | 94px | 94 | ok |
| menu--highlighted | light | separator 4 | height | 1px | 1 | ok |
| menu--highlighted | light | separator 4 | background-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| menu--highlighted | light | separator 4 | margin-left | -4px | -4px | ok |
| menu--highlighted | light | separator 4 | margin-right | -4px | -4px | ok |
| menu--highlighted | light | item 5 "Delete" | width | 86px | 86 | ok |
| menu--highlighted | light | item 5 "Delete" | height | 32px | 32 | ok |
| menu--highlighted | light | item 5 "Delete" | text | Delete | Delete | ok |
| menu--highlighted | light | item 5 "Delete" | padding-top | 4px | 4px | ok |
| menu--highlighted | light | item 5 "Delete" | padding-bottom | 4px | 4px | ok |
| menu--highlighted | light | item 5 "Delete" | padding-left | 8px | 8px | ok |
| menu--highlighted | light | item 5 "Delete" | padding-right | 8px | 8px | ok |
| menu--highlighted | light | item 5 "Delete" | min-height | 32px | 32px | ok |
| menu--highlighted | light | item 5 "Delete" | gap | 8px | 8px | ok |
| menu--highlighted | light | item 5 "Delete" | border-top-left-radius | 6px | 6px | ok |
| menu--highlighted | light | item 5 "Delete" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--highlighted | light | item 5 "Delete" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--highlighted | light | item 5 "Delete" label | font-size | 14px | 14px | ok |
| menu--highlighted | light | item 5 "Delete" label | font-weight | 400 | 400 | ok |
| menu--highlighted | light | item 5 "Delete" label | line-height | 150% | 21px | ok |
| menu--highlighted | light | item 5 "Delete" label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--groups | light | trigger | width | 79px | 79 | ok |
| menu--groups | light | trigger | height | 40px | 40 | ok |
| menu--groups | light | trigger | padding-left | 16px | 16px | ok |
| menu--groups | light | trigger | padding-right | 16px | 16px | ok |
| menu--groups | light | trigger | gap | 8px | 8px | ok |
| menu--groups | light | trigger | border-top-left-radius | 6px | 6px | ok |
| menu--groups | light | trigger | background-color | oklch(96.0% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| menu--groups | light | trigger label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--groups | light | trigger label | font-size | 14px | 14px | ok |
| menu--groups | light | trigger label | font-weight | 500 | 500 | ok |
| menu--groups | light | trigger label | line-height | 150% | 21px | ok |
| menu--groups | light | trigger label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--groups | light | root | gap (content top − trigger bottom) | 8px | 8 | ok |
| menu--groups | light | root | start alignment (content left − trigger left) | 0px | 0.5 | ok |
| menu--groups | light | content | width | 108px | 107.921875 | ok |
| menu--groups | light | content | height | 215px | 215 | ok |
| menu--groups | light | content | padding-top | 4px | 4px | ok |
| menu--groups | light | content | padding-right | 4px | 4px | ok |
| menu--groups | light | content | padding-bottom | 4px | 4px | ok |
| menu--groups | light | content | padding-left | 4px | 4px | ok |
| menu--groups | light | content | gap | 4px | 4px | ok |
| menu--groups | light | content | min-width | 96px | 96px | ok |
| menu--groups | light | content | max-width | 320px | 320px | ok |
| menu--groups | light | content | border-top-left-radius | 8px | 8px | ok |
| menu--groups | light | content | border-top-width | 1px | 1px | ok |
| menu--groups | light | content | border-top-style | solid | solid | ok |
| menu--groups | light | content | border-top-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| menu--groups | light | content | background-color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--groups | light | content | box-shadow layers | 2 | 2 | ok |
| menu--groups | light | content | box-shadow 1 geometry | 0 4 8 -2 | 0 4 8 -2 | ok |
| menu--groups | light | content | box-shadow 1 color | oklch(22.9% 0.009 255.6 / 0.08) | oklch(23.0% 0.009 260.0 / 0.08) | ok |
| menu--groups | light | content | box-shadow 2 geometry | 0 2 4 -2 | 0 2 4 -2 | ok |
| menu--groups | light | content | box-shadow 2 color | oklch(22.9% 0.009 255.6 / 0.06) | oklch(23.0% 0.009 260.0 / 0.06) | ok |
| menu--groups | light | content | parts (count, in order) | item-group-label,item,item,separator,item-group-label,item,item | item-group-label,item,item,separator,item-group-label,item,item | ok |
| menu--groups | light | item-group-label 1 "Project" | width | 98px | 97.921875 | ok |
| menu--groups | light | item-group-label 1 "Project" | height | 26px | 26 | ok |
| menu--groups | light | item-group-label 1 "Project" | text | Project | Project | ok |
| menu--groups | light | item-group-label 1 "Project" | padding-top | 4px | 4px | ok |
| menu--groups | light | item-group-label 1 "Project" | padding-bottom | 4px | 4px | ok |
| menu--groups | light | item-group-label 1 "Project" | padding-left | 8px | 8px | ok |
| menu--groups | light | item-group-label 1 "Project" | padding-right | 8px | 8px | ok |
| menu--groups | light | item-group-label 1 "Project" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--groups | light | item-group-label 1 "Project" label | font-size | 12px | 12px | ok |
| menu--groups | light | item-group-label 1 "Project" label | font-weight | 500 | 500 | ok |
| menu--groups | light | item-group-label 1 "Project" label | line-height | 150% | 18px | ok |
| menu--groups | light | item-group-label 1 "Project" label | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| menu--groups | light | item 2 "Rename" | width | 98px | 97.921875 | ok |
| menu--groups | light | item 2 "Rename" | height | 32px | 32 | ok |
| menu--groups | light | item 2 "Rename" | text | Rename | Rename | ok |
| menu--groups | light | item 2 "Rename" | padding-top | 4px | 4px | ok |
| menu--groups | light | item 2 "Rename" | padding-bottom | 4px | 4px | ok |
| menu--groups | light | item 2 "Rename" | padding-left | 8px | 8px | ok |
| menu--groups | light | item 2 "Rename" | padding-right | 8px | 8px | ok |
| menu--groups | light | item 2 "Rename" | min-height | 32px | 32px | ok |
| menu--groups | light | item 2 "Rename" | gap | 8px | 8px | ok |
| menu--groups | light | item 2 "Rename" | border-top-left-radius | 6px | 6px | ok |
| menu--groups | light | item 2 "Rename" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--groups | light | item 2 "Rename" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--groups | light | item 2 "Rename" label | font-size | 14px | 14px | ok |
| menu--groups | light | item 2 "Rename" label | font-weight | 400 | 400 | ok |
| menu--groups | light | item 2 "Rename" label | line-height | 150% | 21px | ok |
| menu--groups | light | item 2 "Rename" label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--groups | light | item 3 "Duplicate" | width | 98px | 97.921875 | ok |
| menu--groups | light | item 3 "Duplicate" | height | 32px | 32 | ok |
| menu--groups | light | item 3 "Duplicate" | text | Duplicate | Duplicate | ok |
| menu--groups | light | item 3 "Duplicate" | padding-top | 4px | 4px | ok |
| menu--groups | light | item 3 "Duplicate" | padding-bottom | 4px | 4px | ok |
| menu--groups | light | item 3 "Duplicate" | padding-left | 8px | 8px | ok |
| menu--groups | light | item 3 "Duplicate" | padding-right | 8px | 8px | ok |
| menu--groups | light | item 3 "Duplicate" | min-height | 32px | 32px | ok |
| menu--groups | light | item 3 "Duplicate" | gap | 8px | 8px | ok |
| menu--groups | light | item 3 "Duplicate" | border-top-left-radius | 6px | 6px | ok |
| menu--groups | light | item 3 "Duplicate" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--groups | light | item 3 "Duplicate" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--groups | light | item 3 "Duplicate" label | font-size | 14px | 14px | ok |
| menu--groups | light | item 3 "Duplicate" label | font-weight | 400 | 400 | ok |
| menu--groups | light | item 3 "Duplicate" label | line-height | 150% | 21px | ok |
| menu--groups | light | item 3 "Duplicate" label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--groups | light | separator 4 | width | 106px | 105.921875 | ok |
| menu--groups | light | separator 4 | height | 1px | 1 | ok |
| menu--groups | light | separator 4 | background-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| menu--groups | light | separator 4 | margin-left | -4px | -4px | ok |
| menu--groups | light | separator 4 | margin-right | -4px | -4px | ok |
| menu--groups | light | item-group-label 5 "Share" | width | 98px | 97.921875 | ok |
| menu--groups | light | item-group-label 5 "Share" | height | 26px | 26 | ok |
| menu--groups | light | item-group-label 5 "Share" | text | Share | Share | ok |
| menu--groups | light | item-group-label 5 "Share" | padding-top | 4px | 4px | ok |
| menu--groups | light | item-group-label 5 "Share" | padding-bottom | 4px | 4px | ok |
| menu--groups | light | item-group-label 5 "Share" | padding-left | 8px | 8px | ok |
| menu--groups | light | item-group-label 5 "Share" | padding-right | 8px | 8px | ok |
| menu--groups | light | item-group-label 5 "Share" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--groups | light | item-group-label 5 "Share" label | font-size | 12px | 12px | ok |
| menu--groups | light | item-group-label 5 "Share" label | font-weight | 500 | 500 | ok |
| menu--groups | light | item-group-label 5 "Share" label | line-height | 150% | 18px | ok |
| menu--groups | light | item-group-label 5 "Share" label | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| menu--groups | light | item 6 "Copy link" | width | 98px | 97.921875 | ok |
| menu--groups | light | item 6 "Copy link" | height | 32px | 32 | ok |
| menu--groups | light | item 6 "Copy link" | text | Copy link | Copy link | ok |
| menu--groups | light | item 6 "Copy link" | padding-top | 4px | 4px | ok |
| menu--groups | light | item 6 "Copy link" | padding-bottom | 4px | 4px | ok |
| menu--groups | light | item 6 "Copy link" | padding-left | 8px | 8px | ok |
| menu--groups | light | item 6 "Copy link" | padding-right | 8px | 8px | ok |
| menu--groups | light | item 6 "Copy link" | min-height | 32px | 32px | ok |
| menu--groups | light | item 6 "Copy link" | gap | 8px | 8px | ok |
| menu--groups | light | item 6 "Copy link" | border-top-left-radius | 6px | 6px | ok |
| menu--groups | light | item 6 "Copy link" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--groups | light | item 6 "Copy link" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--groups | light | item 6 "Copy link" label | font-size | 14px | 14px | ok |
| menu--groups | light | item 6 "Copy link" label | font-weight | 400 | 400 | ok |
| menu--groups | light | item 6 "Copy link" label | line-height | 150% | 21px | ok |
| menu--groups | light | item 6 "Copy link" label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--groups | light | item 7 "Invite people" | width | 98px | 97.921875 | ok |
| menu--groups | light | item 7 "Invite people" | height | 32px | 32 | ok |
| menu--groups | light | item 7 "Invite people" | text | Invite people | Invite people | ok |
| menu--groups | light | item 7 "Invite people" | padding-top | 4px | 4px | ok |
| menu--groups | light | item 7 "Invite people" | padding-bottom | 4px | 4px | ok |
| menu--groups | light | item 7 "Invite people" | padding-left | 8px | 8px | ok |
| menu--groups | light | item 7 "Invite people" | padding-right | 8px | 8px | ok |
| menu--groups | light | item 7 "Invite people" | min-height | 32px | 32px | ok |
| menu--groups | light | item 7 "Invite people" | gap | 8px | 8px | ok |
| menu--groups | light | item 7 "Invite people" | border-top-left-radius | 6px | 6px | ok |
| menu--groups | light | item 7 "Invite people" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--groups | light | item 7 "Invite people" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--groups | light | item 7 "Invite people" label | font-size | 14px | 14px | ok |
| menu--groups | light | item 7 "Invite people" label | font-weight | 400 | 400 | ok |
| menu--groups | light | item 7 "Invite people" label | line-height | 150% | 21px | ok |
| menu--groups | light | item 7 "Invite people" label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--long-label | light | trigger | width | 82px | 81.53125 | ok |
| menu--long-label | light | trigger | height | 40px | 40 | ok |
| menu--long-label | light | trigger | padding-left | 16px | 16px | ok |
| menu--long-label | light | trigger | padding-right | 16px | 16px | ok |
| menu--long-label | light | trigger | gap | 8px | 8px | ok |
| menu--long-label | light | trigger | border-top-left-radius | 6px | 6px | ok |
| menu--long-label | light | trigger | background-color | oklch(96.0% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| menu--long-label | light | trigger label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--long-label | light | trigger label | font-size | 14px | 14px | ok |
| menu--long-label | light | trigger label | font-weight | 500 | 500 | ok |
| menu--long-label | light | trigger label | line-height | 150% | 21px | ok |
| menu--long-label | light | trigger label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--long-label | light | root | gap (content top − trigger bottom) | 8px | 8 | ok |
| menu--long-label | light | root | start alignment (content left − trigger left) | 0px | -0.234375 | ok |
| menu--long-label | light | content | width | 320px | 320 | ok |
| menu--long-label | light | content | height | 173px | 173 | ok |
| menu--long-label | light | content | padding-top | 4px | 4px | ok |
| menu--long-label | light | content | padding-right | 4px | 4px | ok |
| menu--long-label | light | content | padding-bottom | 4px | 4px | ok |
| menu--long-label | light | content | padding-left | 4px | 4px | ok |
| menu--long-label | light | content | gap | 4px | 4px | ok |
| menu--long-label | light | content | min-width | 96px | 96px | ok |
| menu--long-label | light | content | max-width | 320px | 320px | ok |
| menu--long-label | light | content | border-top-left-radius | 8px | 8px | ok |
| menu--long-label | light | content | border-top-width | 1px | 1px | ok |
| menu--long-label | light | content | border-top-style | solid | solid | ok |
| menu--long-label | light | content | border-top-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| menu--long-label | light | content | background-color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--long-label | light | content | box-shadow layers | 2 | 2 | ok |
| menu--long-label | light | content | box-shadow 1 geometry | 0 4 8 -2 | 0 4 8 -2 | ok |
| menu--long-label | light | content | box-shadow 1 color | oklch(22.9% 0.009 255.6 / 0.08) | oklch(23.0% 0.009 260.0 / 0.08) | ok |
| menu--long-label | light | content | box-shadow 2 geometry | 0 2 4 -2 | 0 2 4 -2 | ok |
| menu--long-label | light | content | box-shadow 2 color | oklch(22.9% 0.009 255.6 / 0.06) | oklch(23.0% 0.009 260.0 / 0.06) | ok |
| menu--long-label | light | content | parts (count, in order) | item,item,item,separator,item | item,item,item,separator,item | ok |
| menu--long-label | light | item 1 "Edit the project s" | width | 310px | 310 | ok |
| menu--long-label | light | item 1 "Edit the project s" | height | 50px | 50 | ok |
| menu--long-label | light | item 1 "Edit the project s" | text | Edit the project settings and every member permission at once | Edit the project settings and every member permission at once | ok |
| menu--long-label | light | item 1 "Edit the project s" | padding-top | 4px | 4px | ok |
| menu--long-label | light | item 1 "Edit the project s" | padding-bottom | 4px | 4px | ok |
| menu--long-label | light | item 1 "Edit the project s" | padding-left | 8px | 8px | ok |
| menu--long-label | light | item 1 "Edit the project s" | padding-right | 8px | 8px | ok |
| menu--long-label | light | item 1 "Edit the project s" | min-height | 32px | 32px | ok |
| menu--long-label | light | item 1 "Edit the project s" | gap | 8px | 8px | ok |
| menu--long-label | light | item 1 "Edit the project s" | border-top-left-radius | 6px | 6px | ok |
| menu--long-label | light | item 1 "Edit the project s" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--long-label | light | item 1 "Edit the project s" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--long-label | light | item 1 "Edit the project s" label | font-size | 14px | 14px | ok |
| menu--long-label | light | item 1 "Edit the project s" label | font-weight | 400 | 400 | ok |
| menu--long-label | light | item 1 "Edit the project s" label | line-height | 150% | 21px | ok |
| menu--long-label | light | item 1 "Edit the project s" label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--long-label | light | item 2 "Duplicate" | width | 310px | 310 | ok |
| menu--long-label | light | item 2 "Duplicate" | height | 32px | 32 | ok |
| menu--long-label | light | item 2 "Duplicate" | text | Duplicate | Duplicate | ok |
| menu--long-label | light | item 2 "Duplicate" | padding-top | 4px | 4px | ok |
| menu--long-label | light | item 2 "Duplicate" | padding-bottom | 4px | 4px | ok |
| menu--long-label | light | item 2 "Duplicate" | padding-left | 8px | 8px | ok |
| menu--long-label | light | item 2 "Duplicate" | padding-right | 8px | 8px | ok |
| menu--long-label | light | item 2 "Duplicate" | min-height | 32px | 32px | ok |
| menu--long-label | light | item 2 "Duplicate" | gap | 8px | 8px | ok |
| menu--long-label | light | item 2 "Duplicate" | border-top-left-radius | 6px | 6px | ok |
| menu--long-label | light | item 2 "Duplicate" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--long-label | light | item 2 "Duplicate" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--long-label | light | item 2 "Duplicate" label | font-size | 14px | 14px | ok |
| menu--long-label | light | item 2 "Duplicate" label | font-weight | 400 | 400 | ok |
| menu--long-label | light | item 2 "Duplicate" label | line-height | 150% | 21px | ok |
| menu--long-label | light | item 2 "Duplicate" label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--long-label | light | item 3 "Archive" | width | 310px | 310 | ok |
| menu--long-label | light | item 3 "Archive" | height | 32px | 32 | ok |
| menu--long-label | light | item 3 "Archive" | text | Archive | Archive | ok |
| menu--long-label | light | item 3 "Archive" | padding-top | 4px | 4px | ok |
| menu--long-label | light | item 3 "Archive" | padding-bottom | 4px | 4px | ok |
| menu--long-label | light | item 3 "Archive" | padding-left | 8px | 8px | ok |
| menu--long-label | light | item 3 "Archive" | padding-right | 8px | 8px | ok |
| menu--long-label | light | item 3 "Archive" | min-height | 32px | 32px | ok |
| menu--long-label | light | item 3 "Archive" | gap | 8px | 8px | ok |
| menu--long-label | light | item 3 "Archive" | border-top-left-radius | 6px | 6px | ok |
| menu--long-label | light | item 3 "Archive" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--long-label | light | item 3 "Archive" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--long-label | light | item 3 "Archive" label | font-size | 14px | 14px | ok |
| menu--long-label | light | item 3 "Archive" label | font-weight | 400 | 400 | ok |
| menu--long-label | light | item 3 "Archive" label | line-height | 150% | 21px | ok |
| menu--long-label | light | item 3 "Archive" label | color | oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| menu--long-label | light | separator 4 | width | 318px | 318 | ok |
| menu--long-label | light | separator 4 | height | 1px | 1 | ok |
| menu--long-label | light | separator 4 | background-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| menu--long-label | light | separator 4 | margin-left | -4px | -4px | ok |
| menu--long-label | light | separator 4 | margin-right | -4px | -4px | ok |
| menu--long-label | light | item 5 "Delete" | width | 310px | 310 | ok |
| menu--long-label | light | item 5 "Delete" | height | 32px | 32 | ok |
| menu--long-label | light | item 5 "Delete" | text | Delete | Delete | ok |
| menu--long-label | light | item 5 "Delete" | padding-top | 4px | 4px | ok |
| menu--long-label | light | item 5 "Delete" | padding-bottom | 4px | 4px | ok |
| menu--long-label | light | item 5 "Delete" | padding-left | 8px | 8px | ok |
| menu--long-label | light | item 5 "Delete" | padding-right | 8px | 8px | ok |
| menu--long-label | light | item 5 "Delete" | min-height | 32px | 32px | ok |
| menu--long-label | light | item 5 "Delete" | gap | 8px | 8px | ok |
| menu--long-label | light | item 5 "Delete" | border-top-left-radius | 6px | 6px | ok |
| menu--long-label | light | item 5 "Delete" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--long-label | light | item 5 "Delete" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--long-label | light | item 5 "Delete" label | font-size | 14px | 14px | ok |
| menu--long-label | light | item 5 "Delete" label | font-weight | 400 | 400 | ok |
| menu--long-label | light | item 5 "Delete" label | line-height | 150% | 21px | ok |
| menu--long-label | light | item 5 "Delete" label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--indicator-closed | light | trigger | width | 82px | 105.53125 | deviation |
| menu--indicator-closed | light | trigger | height | 40px | 40 | ok |
| menu--indicator-closed | light | trigger | padding-left | 16px | 16px | ok |
| menu--indicator-closed | light | trigger | padding-right | 16px | 16px | ok |
| menu--indicator-closed | light | trigger | gap | 8px | 8px | ok |
| menu--indicator-closed | light | trigger | border-top-left-radius | 6px | 6px | ok |
| menu--indicator-closed | light | trigger | background-color | oklch(96.0% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| menu--indicator-closed | light | trigger label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--indicator-closed | light | trigger label | font-size | 14px | 14px | ok |
| menu--indicator-closed | light | trigger label | font-weight | 500 | 500 | ok |
| menu--indicator-closed | light | trigger label | line-height | 150% | 21px | ok |
| menu--indicator-closed | light | trigger label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--indicator-closed | light | indicator | width | 16px | 16 | ok |
| menu--indicator-closed | light | indicator | height | 16px | 16 | ok |
| menu--indicator-closed | light | indicator | rotate | none | none | ok |
| menu--indicator-closed | light | indicator | fill | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--indicator-closed | light | indicator | position | beside the Button (16 px gap) | inside the trigger, 73.53125px from its start | deviation |
| menu--with-icons | light | trigger | width | 82px | 105.53125 | deviation |
| menu--with-icons | light | trigger | height | 40px | 40 | ok |
| menu--with-icons | light | trigger | padding-left | 16px | 16px | ok |
| menu--with-icons | light | trigger | padding-right | 16px | 16px | ok |
| menu--with-icons | light | trigger | gap | 8px | 8px | ok |
| menu--with-icons | light | trigger | border-top-left-radius | 6px | 6px | ok |
| menu--with-icons | light | trigger | background-color | oklch(96.0% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| menu--with-icons | light | trigger label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--with-icons | light | trigger label | font-size | 14px | 14px | ok |
| menu--with-icons | light | trigger label | font-weight | 500 | 500 | ok |
| menu--with-icons | light | trigger label | line-height | 150% | 21px | ok |
| menu--with-icons | light | trigger label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--with-icons | light | indicator | width | 16px | 16 | ok |
| menu--with-icons | light | indicator | height | 16px | 16 | ok |
| menu--with-icons | light | indicator | rotate | 180deg | 180deg | ok |
| menu--with-icons | light | indicator | fill | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--with-icons | light | indicator | position | beside the Button (16 px gap) | inside the trigger, 73.53125px from its start | deviation |
| menu--with-icons | light | root | gap (content top − trigger bottom) | 8px | 8 | ok |
| menu--with-icons | light | root | start alignment (content left − trigger left) | 0px | -0.234375 | ok |
| menu--with-icons | light | content | width | 103px | 102.875 | ok |
| menu--with-icons | light | content | height | 78px | 78 | ok |
| menu--with-icons | light | content | padding-top | 4px | 4px | ok |
| menu--with-icons | light | content | padding-right | 4px | 4px | ok |
| menu--with-icons | light | content | padding-bottom | 4px | 4px | ok |
| menu--with-icons | light | content | padding-left | 4px | 4px | ok |
| menu--with-icons | light | content | gap | 4px | 4px | ok |
| menu--with-icons | light | content | min-width | 96px | 96px | ok |
| menu--with-icons | light | content | max-width | 320px | 320px | ok |
| menu--with-icons | light | content | border-top-left-radius | 8px | 8px | ok |
| menu--with-icons | light | content | border-top-width | 1px | 1px | ok |
| menu--with-icons | light | content | border-top-style | solid | solid | ok |
| menu--with-icons | light | content | border-top-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| menu--with-icons | light | content | background-color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--with-icons | light | content | box-shadow layers | 2 | 2 | ok |
| menu--with-icons | light | content | box-shadow 1 geometry | 0 4 8 -2 | 0 4 8 -2 | ok |
| menu--with-icons | light | content | box-shadow 1 color | oklch(22.9% 0.009 255.6 / 0.08) | oklch(23.0% 0.009 260.0 / 0.08) | ok |
| menu--with-icons | light | content | box-shadow 2 geometry | 0 2 4 -2 | 0 2 4 -2 | ok |
| menu--with-icons | light | content | box-shadow 2 color | oklch(22.9% 0.009 255.6 / 0.06) | oklch(23.0% 0.009 260.0 / 0.06) | ok |
| menu--with-icons | light | content | parts (count, in order) | item,item | item,item | ok |
| menu--with-icons | light | item 1 "Approve" | width | 93px | 92.875 | ok |
| menu--with-icons | light | item 1 "Approve" | height | 32px | 32 | ok |
| menu--with-icons | light | item 1 "Approve" | text | Approve | Approve | ok |
| menu--with-icons | light | item 1 "Approve" | padding-top | 4px | 4px | ok |
| menu--with-icons | light | item 1 "Approve" | padding-bottom | 4px | 4px | ok |
| menu--with-icons | light | item 1 "Approve" | padding-left | 8px | 8px | ok |
| menu--with-icons | light | item 1 "Approve" | padding-right | 8px | 8px | ok |
| menu--with-icons | light | item 1 "Approve" | min-height | 32px | 32px | ok |
| menu--with-icons | light | item 1 "Approve" | gap | 8px | 8px | ok |
| menu--with-icons | light | item 1 "Approve" | border-top-left-radius | 6px | 6px | ok |
| menu--with-icons | light | item 1 "Approve" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--with-icons | light | item 1 "Approve" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--with-icons | light | item 1 "Approve" label | font-size | 14px | 14px | ok |
| menu--with-icons | light | item 1 "Approve" label | font-weight | 400 | 400 | ok |
| menu--with-icons | light | item 1 "Approve" label | line-height | 150% | 21px | ok |
| menu--with-icons | light | item 1 "Approve" label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--with-icons | light | item 1 "Approve" icon | width | 16px | 16 | ok |
| menu--with-icons | light | item 1 "Approve" icon | height | 16px | 16 | ok |
| menu--with-icons | light | item 1 "Approve" icon | fill | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--with-icons | light | item 2 "Reject" | width | 93px | 92.875 | ok |
| menu--with-icons | light | item 2 "Reject" | height | 32px | 32 | ok |
| menu--with-icons | light | item 2 "Reject" | text | Reject | Reject | ok |
| menu--with-icons | light | item 2 "Reject" | padding-top | 4px | 4px | ok |
| menu--with-icons | light | item 2 "Reject" | padding-bottom | 4px | 4px | ok |
| menu--with-icons | light | item 2 "Reject" | padding-left | 8px | 8px | ok |
| menu--with-icons | light | item 2 "Reject" | padding-right | 8px | 8px | ok |
| menu--with-icons | light | item 2 "Reject" | min-height | 32px | 32px | ok |
| menu--with-icons | light | item 2 "Reject" | gap | 8px | 8px | ok |
| menu--with-icons | light | item 2 "Reject" | border-top-left-radius | 6px | 6px | ok |
| menu--with-icons | light | item 2 "Reject" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--with-icons | light | item 2 "Reject" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--with-icons | light | item 2 "Reject" label | font-size | 14px | 14px | ok |
| menu--with-icons | light | item 2 "Reject" label | font-weight | 400 | 400 | ok |
| menu--with-icons | light | item 2 "Reject" label | line-height | 150% | 21px | ok |
| menu--with-icons | light | item 2 "Reject" label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--with-icons | light | item 2 "Reject" icon | width | 16px | 16 | ok |
| menu--with-icons | light | item 2 "Reject" icon | height | 16px | 16 | ok |
| menu--with-icons | light | item 2 "Reject" icon | fill | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| menu--default | dark | trigger | width | 82px | 81.53125 | ok |
| menu--default | dark | trigger | height | 40px | 40 | ok |
| menu--default | dark | trigger | padding-left | 16px | 16px | ok |
| menu--default | dark | trigger | padding-right | 16px | 16px | ok |
| menu--default | dark | trigger | gap | 8px | 8px | ok |
| menu--default | dark | trigger | border-top-left-radius | 6px | 6px | ok |
| menu--default | dark | trigger | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| menu--default | dark | trigger label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--default | dark | trigger label | font-size | 14px | 14px | ok |
| menu--default | dark | trigger label | font-weight | 500 | 500 | ok |
| menu--default | dark | trigger label | line-height | 150% | 21px | ok |
| menu--default | dark | trigger label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--default | dark | root | gap (content top − trigger bottom) | 8px | 8 | ok |
| menu--default | dark | root | start alignment (content left − trigger left) | 0px | -0.234375 | ok |
| menu--default | dark | content | width | 96px | 96 | ok |
| menu--default | dark | content | height | 155px | 155 | ok |
| menu--default | dark | content | padding-top | 4px | 4px | ok |
| menu--default | dark | content | padding-right | 4px | 4px | ok |
| menu--default | dark | content | padding-bottom | 4px | 4px | ok |
| menu--default | dark | content | padding-left | 4px | 4px | ok |
| menu--default | dark | content | gap | 4px | 4px | ok |
| menu--default | dark | content | min-width | 96px | 96px | ok |
| menu--default | dark | content | max-width | 320px | 320px | ok |
| menu--default | dark | content | border-top-left-radius | 8px | 8px | ok |
| menu--default | dark | content | border-top-width | 1px | 1px | ok |
| menu--default | dark | content | border-top-style | solid | solid | ok |
| menu--default | dark | content | border-top-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| menu--default | dark | content | background-color | oklch(32.0% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| menu--default | dark | content | box-shadow layers | 2 | 2 | ok |
| menu--default | dark | content | box-shadow 1 geometry | 0 4 8 -2 | 0 4 8 -2 | ok |
| menu--default | dark | content | box-shadow 1 color | oklch(0.0% 0.000 0.0 / 0.40) | oklch(0.0% 0.000 0.0 / 0.40) | ok |
| menu--default | dark | content | box-shadow 2 geometry | 0 2 4 -2 | 0 2 4 -2 | ok |
| menu--default | dark | content | box-shadow 2 color | oklch(0.0% 0.000 0.0 / 0.30) | oklch(0.0% 0.000 0.0 / 0.30) | ok |
| menu--default | dark | content | parts (count, in order) | item,item,item,separator,item | item,item,item,separator,item | ok |
| menu--default | dark | item 1 "Edit" | width | 86px | 86 | ok |
| menu--default | dark | item 1 "Edit" | height | 32px | 32 | ok |
| menu--default | dark | item 1 "Edit" | text | Edit | Edit | ok |
| menu--default | dark | item 1 "Edit" | padding-top | 4px | 4px | ok |
| menu--default | dark | item 1 "Edit" | padding-bottom | 4px | 4px | ok |
| menu--default | dark | item 1 "Edit" | padding-left | 8px | 8px | ok |
| menu--default | dark | item 1 "Edit" | padding-right | 8px | 8px | ok |
| menu--default | dark | item 1 "Edit" | min-height | 32px | 32px | ok |
| menu--default | dark | item 1 "Edit" | gap | 8px | 8px | ok |
| menu--default | dark | item 1 "Edit" | border-top-left-radius | 6px | 6px | ok |
| menu--default | dark | item 1 "Edit" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--default | dark | item 1 "Edit" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--default | dark | item 1 "Edit" label | font-size | 14px | 14px | ok |
| menu--default | dark | item 1 "Edit" label | font-weight | 400 | 400 | ok |
| menu--default | dark | item 1 "Edit" label | line-height | 150% | 21px | ok |
| menu--default | dark | item 1 "Edit" label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--default | dark | item 2 "Duplicate" | width | 86px | 86 | ok |
| menu--default | dark | item 2 "Duplicate" | height | 32px | 32 | ok |
| menu--default | dark | item 2 "Duplicate" | text | Duplicate | Duplicate | ok |
| menu--default | dark | item 2 "Duplicate" | padding-top | 4px | 4px | ok |
| menu--default | dark | item 2 "Duplicate" | padding-bottom | 4px | 4px | ok |
| menu--default | dark | item 2 "Duplicate" | padding-left | 8px | 8px | ok |
| menu--default | dark | item 2 "Duplicate" | padding-right | 8px | 8px | ok |
| menu--default | dark | item 2 "Duplicate" | min-height | 32px | 32px | ok |
| menu--default | dark | item 2 "Duplicate" | gap | 8px | 8px | ok |
| menu--default | dark | item 2 "Duplicate" | border-top-left-radius | 6px | 6px | ok |
| menu--default | dark | item 2 "Duplicate" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--default | dark | item 2 "Duplicate" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--default | dark | item 2 "Duplicate" label | font-size | 14px | 14px | ok |
| menu--default | dark | item 2 "Duplicate" label | font-weight | 400 | 400 | ok |
| menu--default | dark | item 2 "Duplicate" label | line-height | 150% | 21px | ok |
| menu--default | dark | item 2 "Duplicate" label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--default | dark | item 3 "Archive" | width | 86px | 86 | ok |
| menu--default | dark | item 3 "Archive" | height | 32px | 32 | ok |
| menu--default | dark | item 3 "Archive" | text | Archive | Archive | ok |
| menu--default | dark | item 3 "Archive" | padding-top | 4px | 4px | ok |
| menu--default | dark | item 3 "Archive" | padding-bottom | 4px | 4px | ok |
| menu--default | dark | item 3 "Archive" | padding-left | 8px | 8px | ok |
| menu--default | dark | item 3 "Archive" | padding-right | 8px | 8px | ok |
| menu--default | dark | item 3 "Archive" | min-height | 32px | 32px | ok |
| menu--default | dark | item 3 "Archive" | gap | 8px | 8px | ok |
| menu--default | dark | item 3 "Archive" | border-top-left-radius | 6px | 6px | ok |
| menu--default | dark | item 3 "Archive" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--default | dark | item 3 "Archive" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--default | dark | item 3 "Archive" label | font-size | 14px | 14px | ok |
| menu--default | dark | item 3 "Archive" label | font-weight | 400 | 400 | ok |
| menu--default | dark | item 3 "Archive" label | line-height | 150% | 21px | ok |
| menu--default | dark | item 3 "Archive" label | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| menu--default | dark | separator 4 | width | 94px | 94 | ok |
| menu--default | dark | separator 4 | height | 1px | 1 | ok |
| menu--default | dark | separator 4 | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| menu--default | dark | separator 4 | margin-left | -4px | -4px | ok |
| menu--default | dark | separator 4 | margin-right | -4px | -4px | ok |
| menu--default | dark | item 5 "Delete" | width | 86px | 86 | ok |
| menu--default | dark | item 5 "Delete" | height | 32px | 32 | ok |
| menu--default | dark | item 5 "Delete" | text | Delete | Delete | ok |
| menu--default | dark | item 5 "Delete" | padding-top | 4px | 4px | ok |
| menu--default | dark | item 5 "Delete" | padding-bottom | 4px | 4px | ok |
| menu--default | dark | item 5 "Delete" | padding-left | 8px | 8px | ok |
| menu--default | dark | item 5 "Delete" | padding-right | 8px | 8px | ok |
| menu--default | dark | item 5 "Delete" | min-height | 32px | 32px | ok |
| menu--default | dark | item 5 "Delete" | gap | 8px | 8px | ok |
| menu--default | dark | item 5 "Delete" | border-top-left-radius | 6px | 6px | ok |
| menu--default | dark | item 5 "Delete" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--default | dark | item 5 "Delete" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--default | dark | item 5 "Delete" label | font-size | 14px | 14px | ok |
| menu--default | dark | item 5 "Delete" label | font-weight | 400 | 400 | ok |
| menu--default | dark | item 5 "Delete" label | line-height | 150% | 21px | ok |
| menu--default | dark | item 5 "Delete" label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--highlighted | dark | trigger | width | 82px | 81.53125 | ok |
| menu--highlighted | dark | trigger | height | 40px | 40 | ok |
| menu--highlighted | dark | trigger | padding-left | 16px | 16px | ok |
| menu--highlighted | dark | trigger | padding-right | 16px | 16px | ok |
| menu--highlighted | dark | trigger | gap | 8px | 8px | ok |
| menu--highlighted | dark | trigger | border-top-left-radius | 6px | 6px | ok |
| menu--highlighted | dark | trigger | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| menu--highlighted | dark | trigger label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--highlighted | dark | trigger label | font-size | 14px | 14px | ok |
| menu--highlighted | dark | trigger label | font-weight | 500 | 500 | ok |
| menu--highlighted | dark | trigger label | line-height | 150% | 21px | ok |
| menu--highlighted | dark | trigger label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--highlighted | dark | root | gap (content top − trigger bottom) | 8px | 8 | ok |
| menu--highlighted | dark | root | start alignment (content left − trigger left) | 0px | -0.234375 | ok |
| menu--highlighted | dark | content | width | 96px | 96 | ok |
| menu--highlighted | dark | content | height | 155px | 155 | ok |
| menu--highlighted | dark | content | padding-top | 4px | 4px | ok |
| menu--highlighted | dark | content | padding-right | 4px | 4px | ok |
| menu--highlighted | dark | content | padding-bottom | 4px | 4px | ok |
| menu--highlighted | dark | content | padding-left | 4px | 4px | ok |
| menu--highlighted | dark | content | gap | 4px | 4px | ok |
| menu--highlighted | dark | content | min-width | 96px | 96px | ok |
| menu--highlighted | dark | content | max-width | 320px | 320px | ok |
| menu--highlighted | dark | content | border-top-left-radius | 8px | 8px | ok |
| menu--highlighted | dark | content | border-top-width | 1px | 1px | ok |
| menu--highlighted | dark | content | border-top-style | solid | solid | ok |
| menu--highlighted | dark | content | border-top-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| menu--highlighted | dark | content | background-color | oklch(32.0% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| menu--highlighted | dark | content | box-shadow layers | 2 | 2 | ok |
| menu--highlighted | dark | content | box-shadow 1 geometry | 0 4 8 -2 | 0 4 8 -2 | ok |
| menu--highlighted | dark | content | box-shadow 1 color | oklch(0.0% 0.000 0.0 / 0.40) | oklch(0.0% 0.000 0.0 / 0.40) | ok |
| menu--highlighted | dark | content | box-shadow 2 geometry | 0 2 4 -2 | 0 2 4 -2 | ok |
| menu--highlighted | dark | content | box-shadow 2 color | oklch(0.0% 0.000 0.0 / 0.30) | oklch(0.0% 0.000 0.0 / 0.30) | ok |
| menu--highlighted | dark | content | parts (count, in order) | item,item,item,separator,item | item,item,item,separator,item | ok |
| menu--highlighted | dark | item 1 "Edit" | width | 86px | 86 | ok |
| menu--highlighted | dark | item 1 "Edit" | height | 32px | 32 | ok |
| menu--highlighted | dark | item 1 "Edit" | text | Edit | Edit | ok |
| menu--highlighted | dark | item 1 "Edit" | padding-top | 4px | 4px | ok |
| menu--highlighted | dark | item 1 "Edit" | padding-bottom | 4px | 4px | ok |
| menu--highlighted | dark | item 1 "Edit" | padding-left | 8px | 8px | ok |
| menu--highlighted | dark | item 1 "Edit" | padding-right | 8px | 8px | ok |
| menu--highlighted | dark | item 1 "Edit" | min-height | 32px | 32px | ok |
| menu--highlighted | dark | item 1 "Edit" | gap | 8px | 8px | ok |
| menu--highlighted | dark | item 1 "Edit" | border-top-left-radius | 6px | 6px | ok |
| menu--highlighted | dark | item 1 "Edit" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--highlighted | dark | item 1 "Edit" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--highlighted | dark | item 1 "Edit" label | font-size | 14px | 14px | ok |
| menu--highlighted | dark | item 1 "Edit" label | font-weight | 400 | 400 | ok |
| menu--highlighted | dark | item 1 "Edit" label | line-height | 150% | 21px | ok |
| menu--highlighted | dark | item 1 "Edit" label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--highlighted | dark | item 2 "Duplicate" | width | 86px | 86 | ok |
| menu--highlighted | dark | item 2 "Duplicate" | height | 32px | 32 | ok |
| menu--highlighted | dark | item 2 "Duplicate" | text | Duplicate | Duplicate | ok |
| menu--highlighted | dark | item 2 "Duplicate" | padding-top | 4px | 4px | ok |
| menu--highlighted | dark | item 2 "Duplicate" | padding-bottom | 4px | 4px | ok |
| menu--highlighted | dark | item 2 "Duplicate" | padding-left | 8px | 8px | ok |
| menu--highlighted | dark | item 2 "Duplicate" | padding-right | 8px | 8px | ok |
| menu--highlighted | dark | item 2 "Duplicate" | min-height | 32px | 32px | ok |
| menu--highlighted | dark | item 2 "Duplicate" | gap | 8px | 8px | ok |
| menu--highlighted | dark | item 2 "Duplicate" | border-top-left-radius | 6px | 6px | ok |
| menu--highlighted | dark | item 2 "Duplicate" | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| menu--highlighted | dark | item 2 "Duplicate" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--highlighted | dark | item 2 "Duplicate" label | font-size | 14px | 14px | ok |
| menu--highlighted | dark | item 2 "Duplicate" label | font-weight | 400 | 400 | ok |
| menu--highlighted | dark | item 2 "Duplicate" label | line-height | 150% | 21px | ok |
| menu--highlighted | dark | item 2 "Duplicate" label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--highlighted | dark | item 3 "Archive" | width | 86px | 86 | ok |
| menu--highlighted | dark | item 3 "Archive" | height | 32px | 32 | ok |
| menu--highlighted | dark | item 3 "Archive" | text | Archive | Archive | ok |
| menu--highlighted | dark | item 3 "Archive" | padding-top | 4px | 4px | ok |
| menu--highlighted | dark | item 3 "Archive" | padding-bottom | 4px | 4px | ok |
| menu--highlighted | dark | item 3 "Archive" | padding-left | 8px | 8px | ok |
| menu--highlighted | dark | item 3 "Archive" | padding-right | 8px | 8px | ok |
| menu--highlighted | dark | item 3 "Archive" | min-height | 32px | 32px | ok |
| menu--highlighted | dark | item 3 "Archive" | gap | 8px | 8px | ok |
| menu--highlighted | dark | item 3 "Archive" | border-top-left-radius | 6px | 6px | ok |
| menu--highlighted | dark | item 3 "Archive" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--highlighted | dark | item 3 "Archive" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--highlighted | dark | item 3 "Archive" label | font-size | 14px | 14px | ok |
| menu--highlighted | dark | item 3 "Archive" label | font-weight | 400 | 400 | ok |
| menu--highlighted | dark | item 3 "Archive" label | line-height | 150% | 21px | ok |
| menu--highlighted | dark | item 3 "Archive" label | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| menu--highlighted | dark | separator 4 | width | 94px | 94 | ok |
| menu--highlighted | dark | separator 4 | height | 1px | 1 | ok |
| menu--highlighted | dark | separator 4 | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| menu--highlighted | dark | separator 4 | margin-left | -4px | -4px | ok |
| menu--highlighted | dark | separator 4 | margin-right | -4px | -4px | ok |
| menu--highlighted | dark | item 5 "Delete" | width | 86px | 86 | ok |
| menu--highlighted | dark | item 5 "Delete" | height | 32px | 32 | ok |
| menu--highlighted | dark | item 5 "Delete" | text | Delete | Delete | ok |
| menu--highlighted | dark | item 5 "Delete" | padding-top | 4px | 4px | ok |
| menu--highlighted | dark | item 5 "Delete" | padding-bottom | 4px | 4px | ok |
| menu--highlighted | dark | item 5 "Delete" | padding-left | 8px | 8px | ok |
| menu--highlighted | dark | item 5 "Delete" | padding-right | 8px | 8px | ok |
| menu--highlighted | dark | item 5 "Delete" | min-height | 32px | 32px | ok |
| menu--highlighted | dark | item 5 "Delete" | gap | 8px | 8px | ok |
| menu--highlighted | dark | item 5 "Delete" | border-top-left-radius | 6px | 6px | ok |
| menu--highlighted | dark | item 5 "Delete" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--highlighted | dark | item 5 "Delete" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--highlighted | dark | item 5 "Delete" label | font-size | 14px | 14px | ok |
| menu--highlighted | dark | item 5 "Delete" label | font-weight | 400 | 400 | ok |
| menu--highlighted | dark | item 5 "Delete" label | line-height | 150% | 21px | ok |
| menu--highlighted | dark | item 5 "Delete" label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--groups | dark | trigger | width | 79px | 79 | ok |
| menu--groups | dark | trigger | height | 40px | 40 | ok |
| menu--groups | dark | trigger | padding-left | 16px | 16px | ok |
| menu--groups | dark | trigger | padding-right | 16px | 16px | ok |
| menu--groups | dark | trigger | gap | 8px | 8px | ok |
| menu--groups | dark | trigger | border-top-left-radius | 6px | 6px | ok |
| menu--groups | dark | trigger | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| menu--groups | dark | trigger label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--groups | dark | trigger label | font-size | 14px | 14px | ok |
| menu--groups | dark | trigger label | font-weight | 500 | 500 | ok |
| menu--groups | dark | trigger label | line-height | 150% | 21px | ok |
| menu--groups | dark | trigger label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--groups | dark | root | gap (content top − trigger bottom) | 8px | 8 | ok |
| menu--groups | dark | root | start alignment (content left − trigger left) | 0px | 0.5 | ok |
| menu--groups | dark | content | width | 108px | 107.921875 | ok |
| menu--groups | dark | content | height | 215px | 215 | ok |
| menu--groups | dark | content | padding-top | 4px | 4px | ok |
| menu--groups | dark | content | padding-right | 4px | 4px | ok |
| menu--groups | dark | content | padding-bottom | 4px | 4px | ok |
| menu--groups | dark | content | padding-left | 4px | 4px | ok |
| menu--groups | dark | content | gap | 4px | 4px | ok |
| menu--groups | dark | content | min-width | 96px | 96px | ok |
| menu--groups | dark | content | max-width | 320px | 320px | ok |
| menu--groups | dark | content | border-top-left-radius | 8px | 8px | ok |
| menu--groups | dark | content | border-top-width | 1px | 1px | ok |
| menu--groups | dark | content | border-top-style | solid | solid | ok |
| menu--groups | dark | content | border-top-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| menu--groups | dark | content | background-color | oklch(32.0% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| menu--groups | dark | content | box-shadow layers | 2 | 2 | ok |
| menu--groups | dark | content | box-shadow 1 geometry | 0 4 8 -2 | 0 4 8 -2 | ok |
| menu--groups | dark | content | box-shadow 1 color | oklch(0.0% 0.000 0.0 / 0.40) | oklch(0.0% 0.000 0.0 / 0.40) | ok |
| menu--groups | dark | content | box-shadow 2 geometry | 0 2 4 -2 | 0 2 4 -2 | ok |
| menu--groups | dark | content | box-shadow 2 color | oklch(0.0% 0.000 0.0 / 0.30) | oklch(0.0% 0.000 0.0 / 0.30) | ok |
| menu--groups | dark | content | parts (count, in order) | item-group-label,item,item,separator,item-group-label,item,item | item-group-label,item,item,separator,item-group-label,item,item | ok |
| menu--groups | dark | item-group-label 1 "Project" | width | 98px | 97.921875 | ok |
| menu--groups | dark | item-group-label 1 "Project" | height | 26px | 26 | ok |
| menu--groups | dark | item-group-label 1 "Project" | text | Project | Project | ok |
| menu--groups | dark | item-group-label 1 "Project" | padding-top | 4px | 4px | ok |
| menu--groups | dark | item-group-label 1 "Project" | padding-bottom | 4px | 4px | ok |
| menu--groups | dark | item-group-label 1 "Project" | padding-left | 8px | 8px | ok |
| menu--groups | dark | item-group-label 1 "Project" | padding-right | 8px | 8px | ok |
| menu--groups | dark | item-group-label 1 "Project" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--groups | dark | item-group-label 1 "Project" label | font-size | 12px | 12px | ok |
| menu--groups | dark | item-group-label 1 "Project" label | font-weight | 500 | 500 | ok |
| menu--groups | dark | item-group-label 1 "Project" label | line-height | 150% | 18px | ok |
| menu--groups | dark | item-group-label 1 "Project" label | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| menu--groups | dark | item 2 "Rename" | width | 98px | 97.921875 | ok |
| menu--groups | dark | item 2 "Rename" | height | 32px | 32 | ok |
| menu--groups | dark | item 2 "Rename" | text | Rename | Rename | ok |
| menu--groups | dark | item 2 "Rename" | padding-top | 4px | 4px | ok |
| menu--groups | dark | item 2 "Rename" | padding-bottom | 4px | 4px | ok |
| menu--groups | dark | item 2 "Rename" | padding-left | 8px | 8px | ok |
| menu--groups | dark | item 2 "Rename" | padding-right | 8px | 8px | ok |
| menu--groups | dark | item 2 "Rename" | min-height | 32px | 32px | ok |
| menu--groups | dark | item 2 "Rename" | gap | 8px | 8px | ok |
| menu--groups | dark | item 2 "Rename" | border-top-left-radius | 6px | 6px | ok |
| menu--groups | dark | item 2 "Rename" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--groups | dark | item 2 "Rename" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--groups | dark | item 2 "Rename" label | font-size | 14px | 14px | ok |
| menu--groups | dark | item 2 "Rename" label | font-weight | 400 | 400 | ok |
| menu--groups | dark | item 2 "Rename" label | line-height | 150% | 21px | ok |
| menu--groups | dark | item 2 "Rename" label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--groups | dark | item 3 "Duplicate" | width | 98px | 97.921875 | ok |
| menu--groups | dark | item 3 "Duplicate" | height | 32px | 32 | ok |
| menu--groups | dark | item 3 "Duplicate" | text | Duplicate | Duplicate | ok |
| menu--groups | dark | item 3 "Duplicate" | padding-top | 4px | 4px | ok |
| menu--groups | dark | item 3 "Duplicate" | padding-bottom | 4px | 4px | ok |
| menu--groups | dark | item 3 "Duplicate" | padding-left | 8px | 8px | ok |
| menu--groups | dark | item 3 "Duplicate" | padding-right | 8px | 8px | ok |
| menu--groups | dark | item 3 "Duplicate" | min-height | 32px | 32px | ok |
| menu--groups | dark | item 3 "Duplicate" | gap | 8px | 8px | ok |
| menu--groups | dark | item 3 "Duplicate" | border-top-left-radius | 6px | 6px | ok |
| menu--groups | dark | item 3 "Duplicate" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--groups | dark | item 3 "Duplicate" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--groups | dark | item 3 "Duplicate" label | font-size | 14px | 14px | ok |
| menu--groups | dark | item 3 "Duplicate" label | font-weight | 400 | 400 | ok |
| menu--groups | dark | item 3 "Duplicate" label | line-height | 150% | 21px | ok |
| menu--groups | dark | item 3 "Duplicate" label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--groups | dark | separator 4 | width | 106px | 105.921875 | ok |
| menu--groups | dark | separator 4 | height | 1px | 1 | ok |
| menu--groups | dark | separator 4 | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| menu--groups | dark | separator 4 | margin-left | -4px | -4px | ok |
| menu--groups | dark | separator 4 | margin-right | -4px | -4px | ok |
| menu--groups | dark | item-group-label 5 "Share" | width | 98px | 97.921875 | ok |
| menu--groups | dark | item-group-label 5 "Share" | height | 26px | 26 | ok |
| menu--groups | dark | item-group-label 5 "Share" | text | Share | Share | ok |
| menu--groups | dark | item-group-label 5 "Share" | padding-top | 4px | 4px | ok |
| menu--groups | dark | item-group-label 5 "Share" | padding-bottom | 4px | 4px | ok |
| menu--groups | dark | item-group-label 5 "Share" | padding-left | 8px | 8px | ok |
| menu--groups | dark | item-group-label 5 "Share" | padding-right | 8px | 8px | ok |
| menu--groups | dark | item-group-label 5 "Share" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--groups | dark | item-group-label 5 "Share" label | font-size | 12px | 12px | ok |
| menu--groups | dark | item-group-label 5 "Share" label | font-weight | 500 | 500 | ok |
| menu--groups | dark | item-group-label 5 "Share" label | line-height | 150% | 18px | ok |
| menu--groups | dark | item-group-label 5 "Share" label | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| menu--groups | dark | item 6 "Copy link" | width | 98px | 97.921875 | ok |
| menu--groups | dark | item 6 "Copy link" | height | 32px | 32 | ok |
| menu--groups | dark | item 6 "Copy link" | text | Copy link | Copy link | ok |
| menu--groups | dark | item 6 "Copy link" | padding-top | 4px | 4px | ok |
| menu--groups | dark | item 6 "Copy link" | padding-bottom | 4px | 4px | ok |
| menu--groups | dark | item 6 "Copy link" | padding-left | 8px | 8px | ok |
| menu--groups | dark | item 6 "Copy link" | padding-right | 8px | 8px | ok |
| menu--groups | dark | item 6 "Copy link" | min-height | 32px | 32px | ok |
| menu--groups | dark | item 6 "Copy link" | gap | 8px | 8px | ok |
| menu--groups | dark | item 6 "Copy link" | border-top-left-radius | 6px | 6px | ok |
| menu--groups | dark | item 6 "Copy link" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--groups | dark | item 6 "Copy link" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--groups | dark | item 6 "Copy link" label | font-size | 14px | 14px | ok |
| menu--groups | dark | item 6 "Copy link" label | font-weight | 400 | 400 | ok |
| menu--groups | dark | item 6 "Copy link" label | line-height | 150% | 21px | ok |
| menu--groups | dark | item 6 "Copy link" label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--groups | dark | item 7 "Invite people" | width | 98px | 97.921875 | ok |
| menu--groups | dark | item 7 "Invite people" | height | 32px | 32 | ok |
| menu--groups | dark | item 7 "Invite people" | text | Invite people | Invite people | ok |
| menu--groups | dark | item 7 "Invite people" | padding-top | 4px | 4px | ok |
| menu--groups | dark | item 7 "Invite people" | padding-bottom | 4px | 4px | ok |
| menu--groups | dark | item 7 "Invite people" | padding-left | 8px | 8px | ok |
| menu--groups | dark | item 7 "Invite people" | padding-right | 8px | 8px | ok |
| menu--groups | dark | item 7 "Invite people" | min-height | 32px | 32px | ok |
| menu--groups | dark | item 7 "Invite people" | gap | 8px | 8px | ok |
| menu--groups | dark | item 7 "Invite people" | border-top-left-radius | 6px | 6px | ok |
| menu--groups | dark | item 7 "Invite people" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--groups | dark | item 7 "Invite people" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--groups | dark | item 7 "Invite people" label | font-size | 14px | 14px | ok |
| menu--groups | dark | item 7 "Invite people" label | font-weight | 400 | 400 | ok |
| menu--groups | dark | item 7 "Invite people" label | line-height | 150% | 21px | ok |
| menu--groups | dark | item 7 "Invite people" label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--long-label | dark | trigger | width | 82px | 81.53125 | ok |
| menu--long-label | dark | trigger | height | 40px | 40 | ok |
| menu--long-label | dark | trigger | padding-left | 16px | 16px | ok |
| menu--long-label | dark | trigger | padding-right | 16px | 16px | ok |
| menu--long-label | dark | trigger | gap | 8px | 8px | ok |
| menu--long-label | dark | trigger | border-top-left-radius | 6px | 6px | ok |
| menu--long-label | dark | trigger | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| menu--long-label | dark | trigger label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--long-label | dark | trigger label | font-size | 14px | 14px | ok |
| menu--long-label | dark | trigger label | font-weight | 500 | 500 | ok |
| menu--long-label | dark | trigger label | line-height | 150% | 21px | ok |
| menu--long-label | dark | trigger label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--long-label | dark | root | gap (content top − trigger bottom) | 8px | 8 | ok |
| menu--long-label | dark | root | start alignment (content left − trigger left) | 0px | -0.234375 | ok |
| menu--long-label | dark | content | width | 320px | 320 | ok |
| menu--long-label | dark | content | height | 173px | 173 | ok |
| menu--long-label | dark | content | padding-top | 4px | 4px | ok |
| menu--long-label | dark | content | padding-right | 4px | 4px | ok |
| menu--long-label | dark | content | padding-bottom | 4px | 4px | ok |
| menu--long-label | dark | content | padding-left | 4px | 4px | ok |
| menu--long-label | dark | content | gap | 4px | 4px | ok |
| menu--long-label | dark | content | min-width | 96px | 96px | ok |
| menu--long-label | dark | content | max-width | 320px | 320px | ok |
| menu--long-label | dark | content | border-top-left-radius | 8px | 8px | ok |
| menu--long-label | dark | content | border-top-width | 1px | 1px | ok |
| menu--long-label | dark | content | border-top-style | solid | solid | ok |
| menu--long-label | dark | content | border-top-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| menu--long-label | dark | content | background-color | oklch(32.0% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| menu--long-label | dark | content | box-shadow layers | 2 | 2 | ok |
| menu--long-label | dark | content | box-shadow 1 geometry | 0 4 8 -2 | 0 4 8 -2 | ok |
| menu--long-label | dark | content | box-shadow 1 color | oklch(0.0% 0.000 0.0 / 0.40) | oklch(0.0% 0.000 0.0 / 0.40) | ok |
| menu--long-label | dark | content | box-shadow 2 geometry | 0 2 4 -2 | 0 2 4 -2 | ok |
| menu--long-label | dark | content | box-shadow 2 color | oklch(0.0% 0.000 0.0 / 0.30) | oklch(0.0% 0.000 0.0 / 0.30) | ok |
| menu--long-label | dark | content | parts (count, in order) | item,item,item,separator,item | item,item,item,separator,item | ok |
| menu--long-label | dark | item 1 "Edit the project s" | width | 310px | 310 | ok |
| menu--long-label | dark | item 1 "Edit the project s" | height | 50px | 50 | ok |
| menu--long-label | dark | item 1 "Edit the project s" | text | Edit the project settings and every member permission at once | Edit the project settings and every member permission at once | ok |
| menu--long-label | dark | item 1 "Edit the project s" | padding-top | 4px | 4px | ok |
| menu--long-label | dark | item 1 "Edit the project s" | padding-bottom | 4px | 4px | ok |
| menu--long-label | dark | item 1 "Edit the project s" | padding-left | 8px | 8px | ok |
| menu--long-label | dark | item 1 "Edit the project s" | padding-right | 8px | 8px | ok |
| menu--long-label | dark | item 1 "Edit the project s" | min-height | 32px | 32px | ok |
| menu--long-label | dark | item 1 "Edit the project s" | gap | 8px | 8px | ok |
| menu--long-label | dark | item 1 "Edit the project s" | border-top-left-radius | 6px | 6px | ok |
| menu--long-label | dark | item 1 "Edit the project s" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--long-label | dark | item 1 "Edit the project s" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--long-label | dark | item 1 "Edit the project s" label | font-size | 14px | 14px | ok |
| menu--long-label | dark | item 1 "Edit the project s" label | font-weight | 400 | 400 | ok |
| menu--long-label | dark | item 1 "Edit the project s" label | line-height | 150% | 21px | ok |
| menu--long-label | dark | item 1 "Edit the project s" label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--long-label | dark | item 2 "Duplicate" | width | 310px | 310 | ok |
| menu--long-label | dark | item 2 "Duplicate" | height | 32px | 32 | ok |
| menu--long-label | dark | item 2 "Duplicate" | text | Duplicate | Duplicate | ok |
| menu--long-label | dark | item 2 "Duplicate" | padding-top | 4px | 4px | ok |
| menu--long-label | dark | item 2 "Duplicate" | padding-bottom | 4px | 4px | ok |
| menu--long-label | dark | item 2 "Duplicate" | padding-left | 8px | 8px | ok |
| menu--long-label | dark | item 2 "Duplicate" | padding-right | 8px | 8px | ok |
| menu--long-label | dark | item 2 "Duplicate" | min-height | 32px | 32px | ok |
| menu--long-label | dark | item 2 "Duplicate" | gap | 8px | 8px | ok |
| menu--long-label | dark | item 2 "Duplicate" | border-top-left-radius | 6px | 6px | ok |
| menu--long-label | dark | item 2 "Duplicate" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--long-label | dark | item 2 "Duplicate" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--long-label | dark | item 2 "Duplicate" label | font-size | 14px | 14px | ok |
| menu--long-label | dark | item 2 "Duplicate" label | font-weight | 400 | 400 | ok |
| menu--long-label | dark | item 2 "Duplicate" label | line-height | 150% | 21px | ok |
| menu--long-label | dark | item 2 "Duplicate" label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--long-label | dark | item 3 "Archive" | width | 310px | 310 | ok |
| menu--long-label | dark | item 3 "Archive" | height | 32px | 32 | ok |
| menu--long-label | dark | item 3 "Archive" | text | Archive | Archive | ok |
| menu--long-label | dark | item 3 "Archive" | padding-top | 4px | 4px | ok |
| menu--long-label | dark | item 3 "Archive" | padding-bottom | 4px | 4px | ok |
| menu--long-label | dark | item 3 "Archive" | padding-left | 8px | 8px | ok |
| menu--long-label | dark | item 3 "Archive" | padding-right | 8px | 8px | ok |
| menu--long-label | dark | item 3 "Archive" | min-height | 32px | 32px | ok |
| menu--long-label | dark | item 3 "Archive" | gap | 8px | 8px | ok |
| menu--long-label | dark | item 3 "Archive" | border-top-left-radius | 6px | 6px | ok |
| menu--long-label | dark | item 3 "Archive" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--long-label | dark | item 3 "Archive" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--long-label | dark | item 3 "Archive" label | font-size | 14px | 14px | ok |
| menu--long-label | dark | item 3 "Archive" label | font-weight | 400 | 400 | ok |
| menu--long-label | dark | item 3 "Archive" label | line-height | 150% | 21px | ok |
| menu--long-label | dark | item 3 "Archive" label | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| menu--long-label | dark | separator 4 | width | 318px | 318 | ok |
| menu--long-label | dark | separator 4 | height | 1px | 1 | ok |
| menu--long-label | dark | separator 4 | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| menu--long-label | dark | separator 4 | margin-left | -4px | -4px | ok |
| menu--long-label | dark | separator 4 | margin-right | -4px | -4px | ok |
| menu--long-label | dark | item 5 "Delete" | width | 310px | 310 | ok |
| menu--long-label | dark | item 5 "Delete" | height | 32px | 32 | ok |
| menu--long-label | dark | item 5 "Delete" | text | Delete | Delete | ok |
| menu--long-label | dark | item 5 "Delete" | padding-top | 4px | 4px | ok |
| menu--long-label | dark | item 5 "Delete" | padding-bottom | 4px | 4px | ok |
| menu--long-label | dark | item 5 "Delete" | padding-left | 8px | 8px | ok |
| menu--long-label | dark | item 5 "Delete" | padding-right | 8px | 8px | ok |
| menu--long-label | dark | item 5 "Delete" | min-height | 32px | 32px | ok |
| menu--long-label | dark | item 5 "Delete" | gap | 8px | 8px | ok |
| menu--long-label | dark | item 5 "Delete" | border-top-left-radius | 6px | 6px | ok |
| menu--long-label | dark | item 5 "Delete" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--long-label | dark | item 5 "Delete" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--long-label | dark | item 5 "Delete" label | font-size | 14px | 14px | ok |
| menu--long-label | dark | item 5 "Delete" label | font-weight | 400 | 400 | ok |
| menu--long-label | dark | item 5 "Delete" label | line-height | 150% | 21px | ok |
| menu--long-label | dark | item 5 "Delete" label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--indicator-closed | dark | trigger | width | 82px | 105.53125 | deviation |
| menu--indicator-closed | dark | trigger | height | 40px | 40 | ok |
| menu--indicator-closed | dark | trigger | padding-left | 16px | 16px | ok |
| menu--indicator-closed | dark | trigger | padding-right | 16px | 16px | ok |
| menu--indicator-closed | dark | trigger | gap | 8px | 8px | ok |
| menu--indicator-closed | dark | trigger | border-top-left-radius | 6px | 6px | ok |
| menu--indicator-closed | dark | trigger | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| menu--indicator-closed | dark | trigger label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--indicator-closed | dark | trigger label | font-size | 14px | 14px | ok |
| menu--indicator-closed | dark | trigger label | font-weight | 500 | 500 | ok |
| menu--indicator-closed | dark | trigger label | line-height | 150% | 21px | ok |
| menu--indicator-closed | dark | trigger label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--indicator-closed | dark | indicator | width | 16px | 16 | ok |
| menu--indicator-closed | dark | indicator | height | 16px | 16 | ok |
| menu--indicator-closed | dark | indicator | rotate | none | none | ok |
| menu--indicator-closed | dark | indicator | fill | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--indicator-closed | dark | indicator | position | beside the Button (16 px gap) | inside the trigger, 73.53125px from its start | deviation |
| menu--with-icons | dark | trigger | width | 82px | 105.53125 | deviation |
| menu--with-icons | dark | trigger | height | 40px | 40 | ok |
| menu--with-icons | dark | trigger | padding-left | 16px | 16px | ok |
| menu--with-icons | dark | trigger | padding-right | 16px | 16px | ok |
| menu--with-icons | dark | trigger | gap | 8px | 8px | ok |
| menu--with-icons | dark | trigger | border-top-left-radius | 6px | 6px | ok |
| menu--with-icons | dark | trigger | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| menu--with-icons | dark | trigger label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--with-icons | dark | trigger label | font-size | 14px | 14px | ok |
| menu--with-icons | dark | trigger label | font-weight | 500 | 500 | ok |
| menu--with-icons | dark | trigger label | line-height | 150% | 21px | ok |
| menu--with-icons | dark | trigger label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--with-icons | dark | indicator | width | 16px | 16 | ok |
| menu--with-icons | dark | indicator | height | 16px | 16 | ok |
| menu--with-icons | dark | indicator | rotate | 180deg | 180deg | ok |
| menu--with-icons | dark | indicator | fill | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--with-icons | dark | indicator | position | beside the Button (16 px gap) | inside the trigger, 73.53125px from its start | deviation |
| menu--with-icons | dark | root | gap (content top − trigger bottom) | 8px | 8 | ok |
| menu--with-icons | dark | root | start alignment (content left − trigger left) | 0px | -0.234375 | ok |
| menu--with-icons | dark | content | width | 103px | 102.875 | ok |
| menu--with-icons | dark | content | height | 78px | 78 | ok |
| menu--with-icons | dark | content | padding-top | 4px | 4px | ok |
| menu--with-icons | dark | content | padding-right | 4px | 4px | ok |
| menu--with-icons | dark | content | padding-bottom | 4px | 4px | ok |
| menu--with-icons | dark | content | padding-left | 4px | 4px | ok |
| menu--with-icons | dark | content | gap | 4px | 4px | ok |
| menu--with-icons | dark | content | min-width | 96px | 96px | ok |
| menu--with-icons | dark | content | max-width | 320px | 320px | ok |
| menu--with-icons | dark | content | border-top-left-radius | 8px | 8px | ok |
| menu--with-icons | dark | content | border-top-width | 1px | 1px | ok |
| menu--with-icons | dark | content | border-top-style | solid | solid | ok |
| menu--with-icons | dark | content | border-top-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| menu--with-icons | dark | content | background-color | oklch(32.0% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| menu--with-icons | dark | content | box-shadow layers | 2 | 2 | ok |
| menu--with-icons | dark | content | box-shadow 1 geometry | 0 4 8 -2 | 0 4 8 -2 | ok |
| menu--with-icons | dark | content | box-shadow 1 color | oklch(0.0% 0.000 0.0 / 0.40) | oklch(0.0% 0.000 0.0 / 0.40) | ok |
| menu--with-icons | dark | content | box-shadow 2 geometry | 0 2 4 -2 | 0 2 4 -2 | ok |
| menu--with-icons | dark | content | box-shadow 2 color | oklch(0.0% 0.000 0.0 / 0.30) | oklch(0.0% 0.000 0.0 / 0.30) | ok |
| menu--with-icons | dark | content | parts (count, in order) | item,item | item,item | ok |
| menu--with-icons | dark | item 1 "Approve" | width | 93px | 92.875 | ok |
| menu--with-icons | dark | item 1 "Approve" | height | 32px | 32 | ok |
| menu--with-icons | dark | item 1 "Approve" | text | Approve | Approve | ok |
| menu--with-icons | dark | item 1 "Approve" | padding-top | 4px | 4px | ok |
| menu--with-icons | dark | item 1 "Approve" | padding-bottom | 4px | 4px | ok |
| menu--with-icons | dark | item 1 "Approve" | padding-left | 8px | 8px | ok |
| menu--with-icons | dark | item 1 "Approve" | padding-right | 8px | 8px | ok |
| menu--with-icons | dark | item 1 "Approve" | min-height | 32px | 32px | ok |
| menu--with-icons | dark | item 1 "Approve" | gap | 8px | 8px | ok |
| menu--with-icons | dark | item 1 "Approve" | border-top-left-radius | 6px | 6px | ok |
| menu--with-icons | dark | item 1 "Approve" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--with-icons | dark | item 1 "Approve" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--with-icons | dark | item 1 "Approve" label | font-size | 14px | 14px | ok |
| menu--with-icons | dark | item 1 "Approve" label | font-weight | 400 | 400 | ok |
| menu--with-icons | dark | item 1 "Approve" label | line-height | 150% | 21px | ok |
| menu--with-icons | dark | item 1 "Approve" label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--with-icons | dark | item 1 "Approve" icon | width | 16px | 16 | ok |
| menu--with-icons | dark | item 1 "Approve" icon | height | 16px | 16 | ok |
| menu--with-icons | dark | item 1 "Approve" icon | fill | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--with-icons | dark | item 2 "Reject" | width | 93px | 92.875 | ok |
| menu--with-icons | dark | item 2 "Reject" | height | 32px | 32 | ok |
| menu--with-icons | dark | item 2 "Reject" | text | Reject | Reject | ok |
| menu--with-icons | dark | item 2 "Reject" | padding-top | 4px | 4px | ok |
| menu--with-icons | dark | item 2 "Reject" | padding-bottom | 4px | 4px | ok |
| menu--with-icons | dark | item 2 "Reject" | padding-left | 8px | 8px | ok |
| menu--with-icons | dark | item 2 "Reject" | padding-right | 8px | 8px | ok |
| menu--with-icons | dark | item 2 "Reject" | min-height | 32px | 32px | ok |
| menu--with-icons | dark | item 2 "Reject" | gap | 8px | 8px | ok |
| menu--with-icons | dark | item 2 "Reject" | border-top-left-radius | 6px | 6px | ok |
| menu--with-icons | dark | item 2 "Reject" | background-color | transparent | rgba(0, 0, 0, 0) | ok |
| menu--with-icons | dark | item 2 "Reject" label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| menu--with-icons | dark | item 2 "Reject" label | font-size | 14px | 14px | ok |
| menu--with-icons | dark | item 2 "Reject" label | font-weight | 400 | 400 | ok |
| menu--with-icons | dark | item 2 "Reject" label | line-height | 150% | 21px | ok |
| menu--with-icons | dark | item 2 "Reject" label | color | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
| menu--with-icons | dark | item 2 "Reject" icon | width | 16px | 16 | ok |
| menu--with-icons | dark | item 2 "Reject" icon | height | 16px | 16 | ok |
| menu--with-icons | dark | item 2 "Reject" icon | fill | oklch(100.0% 0.000 0.0) | oklch(1 0 260) | ok |
