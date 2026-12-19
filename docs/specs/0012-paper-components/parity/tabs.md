# Parity: Tabs · spec 0013

Code side: the 11 Tabs stories (`Line`, `Enclosed`, `Small`, `Large`, `Vertical`, `VerticalEnclosed`, `VerticalTallPanel`, `SecondSelected`, `Hover`, `FocusVisible`, `ManualActivation`) on the deployed `main` Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)). The newest successful `CI` run on `main` has the pinned SHA `5f848de5` as its head, so the measured build is the pin. Each story was opened at 1280 × 720 with `globals=mode:light` and `mode:dark`, after the play function finished and the fonts loaded. A throwaway Playwright script read `getComputedStyle` and `getBoundingClientRect` of every `[data-scope="tabs"]` root, its list, its triggers, the visible content and its paragraphs. Paper side: `get_computed_styles` of each `Tabs` instance (component `CaC`), its list, `Rule`, content, panel text, each `TabsTrigger` (`CaB`) and its `Label`, plus the `get_tree_summary` boxes, on the `Library` artboards `Tabs` (light) and `Tabs · Dark`. Token references were resolved with the `get_tokens` export (`contentHash.tokens` `894f8e09`).

**Normalization**

- Spec 0002 applies: lengths in px within 0.5, and colors compared in OKLCH (L within 0.003, C within 0.002, hue within 1° unless chroma is under 0.01). Font family is compared by its first name.
- A `%` line height in Paper (150%) is compared as % × font size.
- `shadow.sm` is stored by Paper as 8 bit hex (`#1A1D210F`, `#0000004D`). Its color is compared within one 8 bit step: L within 0.006, C within 0.004, alpha within 0.005. Offsets and blur are compared exactly.
- `transparent`, `#00000000` and `rgba(0, 0, 0, 0)` are the same color. A missing Paper property is its CSS initial value (no padding, no border, no shadow, no outline).
- `justify-content` and `align-self`: `flex-start`, `start` and Chrome's `flow-start` (what `justify-start` and `self-start` compute to) are the same; `auto` in a flex parent is `stretch`.
- **The list rule:** code draws it as the list's `border-bottom` (`border-right` when vertical), 1 px `color.border.default`, and pulls each trigger 1 px over it (`-mb-px`, `-mr-px`). Paper draws it as an absolute `Rule` layer, 1 px at the list's bottom (right) edge, under the triggers (`zIndex: 1`). The rows compare the rule width and color with the list border, its edge, and that each trigger's outer edge sits on the list's outer edge (code: trigger box end minus list box end, 0; Paper: the trigger fills the list). For `enclosed`, code has no list border and Paper's `Rule` is transparent: both are width 0.
- The label color is compared with the code trigger's `color` (the text inherits it in code; in Paper the `Label` span carries it).

**Mapping**

Each story maps to the cell with the same caption; `Hover`, `FocusVisible` and `VerticalTallPanel` have two roots each (line, enclosed) and two cells. The `Sizes` section's `md` cell is compared with `Line` again. `ManualActivation` and both `VerticalTallPanel` cells pass their own `TabsTrigger` instances and paragraphs in the slots; the other cells use the component's default slots.

| Cell | Light instance | Dark instance |
| --- | --- | --- |
| Line | `a6PB` | `a7EW` |
| Enclosed | `a6PE` | `a7EZ` |
| Hover · line / enclosed | `a772` / `a775` | `a7FG` / `a7FJ` |
| FocusVisible · line / enclosed | `a77N` / `a77Q` | `a7FZ` / `a7G2` |
| SecondSelected | `a77V` | `a7GP` |
| ManualActivation | `a77Y` | `a7GS` |
| Vertical | `a78T` | `a7HG` |
| VerticalEnclosed | `a78W` | `a7HJ` |
| VerticalTallPanel · line / enclosed | `a78Z` / `a7A8` | `a7IW` / `a7IZ` |
| Small / Line (Sizes, md) / Large | `a7BO` / `a7BR` / `a7BU` | `a7KB` / `a7KE` / `a7KH` |

**Excluded**

- Paper only chrome: header, section titles and notes, captions, Props table and note.
- Widths that follow from text: trigger widths, the enclosed list's width (Paper sizes text boxes to whole pixels: 384 against 381.52), and in the vertical cells the list width and so the content width (118 against 117.36, 370 against 370.64). Heights and the widths that don't hug text (root 512, the line list 512, the horizontal content 512) are compared.

**Result: 1216 rows (608 light, 608 dark), all `ok`.** A `Triggers ×4` row checks the four triggers in order (Tokens, Components, Patterns, Archive; `×2` is Tokens, Components) and is `ok` only when each one is; the rows hold 2564 single checks.

**Negative control** (read only, in the comparison input only, no Paper write): the selected trigger's Paper indicator color was swapped from `color.action.primary.bg` to `color.border.default` (their `-dark` twins in dark). The comparison reported a DIFF on every cell with a selected `line` trigger, 10 per mode, and nothing else:

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| Line | light | Triggers ×4 | border-bottom-color | oklch(0.869 0.011 261.8) / transparent / transparent / transparent | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | DIFF |
| Hover · line | light | Triggers ×4 | border-bottom-color | oklch(0.869 0.011 261.8) / transparent / transparent / transparent | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | DIFF |
| FocusVisible · line | light | Triggers ×4 | border-bottom-color | oklch(0.869 0.011 261.8) / transparent / transparent / transparent | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | DIFF |
| SecondSelected | light | Triggers ×4 | border-bottom-color | transparent / oklch(0.869 0.011 261.8) / transparent / transparent | transparent / oklch(0.533 0.193 258.1) / transparent / transparent | DIFF |
| ManualActivation | light | Triggers ×4 | border-bottom-color | oklch(0.869 0.011 261.8) / transparent / transparent / transparent | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | DIFF |
| Vertical | light | Triggers ×4 | border-right-color | oklch(0.869 0.011 261.8) / transparent / transparent / transparent | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | DIFF |
| VerticalTallPanel · line | light | Triggers ×2 | border-right-color | oklch(0.869 0.011 261.8) / transparent | oklch(0.533 0.193 258.1) / transparent | DIFF |
| Small | light | Triggers ×4 | border-bottom-color | oklch(0.869 0.011 261.8) / transparent / transparent / transparent | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | DIFF |
| Line (Sizes, md) | light | Triggers ×4 | border-bottom-color | oklch(0.869 0.011 261.8) / transparent / transparent / transparent | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | DIFF |
| Large | light | Triggers ×4 | border-bottom-color | oklch(0.869 0.011 261.8) / transparent / transparent / transparent | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | DIFF |
| Line | dark | Triggers ×4 | border-bottom-color | oklch(0.411 0.015 259.8) / transparent / transparent / transparent | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | DIFF |
| Hover · line | dark | Triggers ×4 | border-bottom-color | oklch(0.411 0.015 259.8) / transparent / transparent / transparent | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | DIFF |
| FocusVisible · line | dark | Triggers ×4 | border-bottom-color | oklch(0.411 0.015 259.8) / transparent / transparent / transparent | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | DIFF |
| SecondSelected | dark | Triggers ×4 | border-bottom-color | transparent / oklch(0.411 0.015 259.8) / transparent / transparent | transparent / oklch(0.730 0.141 258.0) / transparent / transparent | DIFF |
| ManualActivation | dark | Triggers ×4 | border-bottom-color | oklch(0.411 0.015 259.8) / transparent / transparent / transparent | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | DIFF |
| Vertical | dark | Triggers ×4 | border-right-color | oklch(0.411 0.015 259.8) / transparent / transparent / transparent | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | DIFF |
| VerticalTallPanel · line | dark | Triggers ×2 | border-right-color | oklch(0.411 0.015 259.8) / transparent | oklch(0.730 0.141 258.0) / transparent | DIFF |
| Small | dark | Triggers ×4 | border-bottom-color | oklch(0.411 0.015 259.8) / transparent / transparent / transparent | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | DIFF |
| Line (Sizes, md) | dark | Triggers ×4 | border-bottom-color | oklch(0.411 0.015 259.8) / transparent / transparent / transparent | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | DIFF |
| Large | dark | Triggers ×4 | border-bottom-color | oklch(0.411 0.015 259.8) / transparent / transparent / transparent | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | DIFF |

## Rows

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| Line | light | Root | flex-direction | column | column | ok |
| Line | light | Root | gap | 16 | 16 | ok |
| Line | light | Root | width | 512 | 512 | ok |
| Line | light | Root | height (box) | 98 | 98 | ok |
| Line | light | List | height (box) | 40 | 40 | ok |
| Line | light | List | width (box) | 512 | 512 | ok |
| Line | light | List | align-self | stretch | stretch | ok |
| Line | light | List | gap | 0 | 0 | ok |
| Line | light | List | padding | 0 | 0 | ok |
| Line | light | List | background | transparent | transparent | ok |
| Line | light | List | radius | 0 | 0 | ok |
| Line | light | Rule | width (list border) | 1 | 1 | ok |
| Line | light | Rule | color | oklch(0.869 0.011 261.8) | oklch(0.869 0.011 261.8) | ok |
| Line | light | Rule | edge | bottom 0px | bottom border | ok |
| Line | light | List | trigger count | 4 | 4 | ok |
| Line | light | Triggers ×4 | height | 40 | 40 | ok |
| Line | light | Triggers ×4 | height (box) | 40 | 40 | ok |
| Line | light | Triggers ×4 | padding-inline | 16 | 16 | ok |
| Line | light | Triggers ×4 | gap | 8 | 8 | ok |
| Line | light | Triggers ×4 | justify-content | center | center | ok |
| Line | light | Triggers ×4 | radius TL/TR/BR/BL | 6/6/0/0 | 6/6/0/0 | ok |
| Line | light | Triggers ×4 | border-bottom-width | 2 | 2 | ok |
| Line | light | Triggers ×4 | border-bottom-color | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | ok |
| Line | light | Triggers ×4 | outer edge vs list edge | 0 | 0 | ok |
| Line | light | Triggers ×4 | background | transparent | transparent | ok |
| Line | light | Triggers ×4 | box-shadow | none | none | ok |
| Line | light | Triggers ×4 | outline | none | none | ok |
| Line | light | Triggers ×4 | label color | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) / oklch(0.504 0.015 255.6) / oklch(0.687 0.015 254.6) | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) / oklch(0.504 0.015 255.6) / oklch(0.687 0.015 254.6) | ok |
| Line | light | Triggers ×4 | font-size | 14 | 14 | ok |
| Line | light | Triggers ×4 | font-weight | 500 | 500 | ok |
| Line | light | Triggers ×4 | line-height | 21 | 21 | ok |
| Line | light | Triggers ×4 | font-family | Geist | Geist | ok |
| Line | light | Content | height (box) | 42 | 42 | ok |
| Line | light | Content | width (box) | 512 | 512 | ok |
| Line | light | Content | radius | 6 | 6 | ok |
| Line | light | Content | outline | none | none | ok |
| Line | light | Content | paragraphs | 1 | 1 | ok |
| Line | light | Content | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | ok |
| Line | light | Content | font-size | 14 | 14 | ok |
| Line | light | Content | line-height | 21 | 21 | ok |
| Enclosed | light | Root | flex-direction | column | column | ok |
| Enclosed | light | Root | gap | 16 | 16 | ok |
| Enclosed | light | Root | width | 512 | 512 | ok |
| Enclosed | light | Root | height (box) | 106 | 106 | ok |
| Enclosed | light | List | height (box) | 48 | 48 | ok |
| Enclosed | light | List | align-self | start | start | ok |
| Enclosed | light | List | gap | 4 | 4 | ok |
| Enclosed | light | List | padding | 4 | 4 | ok |
| Enclosed | light | List | background | oklch(0.960 0.005 258.3) | oklch(0.961 0.005 258.3) | ok |
| Enclosed | light | List | radius | 6 | 6 | ok |
| Enclosed | light | Rule | width (list border) | 0 | 0 | ok |
| Enclosed | light | Rule | edge | bottom 0px | bottom border | ok |
| Enclosed | light | List | trigger count | 4 | 4 | ok |
| Enclosed | light | Triggers ×4 | height | 40 | 40 | ok |
| Enclosed | light | Triggers ×4 | height (box) | 40 | 40 | ok |
| Enclosed | light | Triggers ×4 | padding-inline | 16 | 16 | ok |
| Enclosed | light | Triggers ×4 | gap | 8 | 8 | ok |
| Enclosed | light | Triggers ×4 | justify-content | center | center | ok |
| Enclosed | light | Triggers ×4 | radius TL/TR/BR/BL | 6/6/6/6 | 6/6/6/6 | ok |
| Enclosed | light | Triggers ×4 | border-bottom-width | 0 | 0 | ok |
| Enclosed | light | Triggers ×4 | background | oklch(1.000 0.000 0.0) / transparent / transparent / transparent | oklch(1.000 0.000 260.0) / transparent / transparent / transparent | ok |
| Enclosed | light | Triggers ×4 | box-shadow | oklch(0.229 0.009 255.6 / 0.059) 0 1 2 0 / none / none / none | oklch(0.230 0.009 260.0 / 0.060) 0 1 2 0 / none / none / none | ok |
| Enclosed | light | Triggers ×4 | outline | none | none | ok |
| Enclosed | light | Triggers ×4 | label color | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) / oklch(0.504 0.015 255.6) / oklch(0.687 0.015 254.6) | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) / oklch(0.504 0.015 255.6) / oklch(0.687 0.015 254.6) | ok |
| Enclosed | light | Triggers ×4 | font-size | 14 | 14 | ok |
| Enclosed | light | Triggers ×4 | font-weight | 500 | 500 | ok |
| Enclosed | light | Triggers ×4 | line-height | 21 | 21 | ok |
| Enclosed | light | Triggers ×4 | font-family | Geist | Geist | ok |
| Enclosed | light | Content | height (box) | 42 | 42 | ok |
| Enclosed | light | Content | width (box) | 512 | 512 | ok |
| Enclosed | light | Content | radius | 6 | 6 | ok |
| Enclosed | light | Content | outline | none | none | ok |
| Enclosed | light | Content | paragraphs | 1 | 1 | ok |
| Enclosed | light | Content | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | ok |
| Enclosed | light | Content | font-size | 14 | 14 | ok |
| Enclosed | light | Content | line-height | 21 | 21 | ok |
| Hover · line | light | Root | flex-direction | column | column | ok |
| Hover · line | light | Root | gap | 16 | 16 | ok |
| Hover · line | light | Root | width | 512 | 512 | ok |
| Hover · line | light | Root | height (box) | 98 | 98 | ok |
| Hover · line | light | List | height (box) | 40 | 40 | ok |
| Hover · line | light | List | width (box) | 512 | 512 | ok |
| Hover · line | light | List | align-self | stretch | stretch | ok |
| Hover · line | light | List | gap | 0 | 0 | ok |
| Hover · line | light | List | padding | 0 | 0 | ok |
| Hover · line | light | List | background | transparent | transparent | ok |
| Hover · line | light | List | radius | 0 | 0 | ok |
| Hover · line | light | Rule | width (list border) | 1 | 1 | ok |
| Hover · line | light | Rule | color | oklch(0.869 0.011 261.8) | oklch(0.869 0.011 261.8) | ok |
| Hover · line | light | Rule | edge | bottom 0px | bottom border | ok |
| Hover · line | light | List | trigger count | 4 | 4 | ok |
| Hover · line | light | Triggers ×4 | height | 40 | 40 | ok |
| Hover · line | light | Triggers ×4 | height (box) | 40 | 40 | ok |
| Hover · line | light | Triggers ×4 | padding-inline | 16 | 16 | ok |
| Hover · line | light | Triggers ×4 | gap | 8 | 8 | ok |
| Hover · line | light | Triggers ×4 | justify-content | center | center | ok |
| Hover · line | light | Triggers ×4 | radius TL/TR/BR/BL | 6/6/0/0 | 6/6/0/0 | ok |
| Hover · line | light | Triggers ×4 | border-bottom-width | 2 | 2 | ok |
| Hover · line | light | Triggers ×4 | border-bottom-color | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | ok |
| Hover · line | light | Triggers ×4 | outer edge vs list edge | 0 | 0 | ok |
| Hover · line | light | Triggers ×4 | background | transparent | transparent | ok |
| Hover · line | light | Triggers ×4 | box-shadow | none | none | ok |
| Hover · line | light | Triggers ×4 | outline | none | none | ok |
| Hover · line | light | Triggers ×4 | label color | oklch(0.229 0.009 255.6) / oklch(0.229 0.009 255.6) / oklch(0.229 0.009 255.6) / oklch(0.687 0.015 254.6) | oklch(0.229 0.009 255.6) / oklch(0.229 0.009 255.6) / oklch(0.229 0.009 255.6) / oklch(0.687 0.015 254.6) | ok |
| Hover · line | light | Triggers ×4 | font-size | 14 | 14 | ok |
| Hover · line | light | Triggers ×4 | font-weight | 500 | 500 | ok |
| Hover · line | light | Triggers ×4 | line-height | 21 | 21 | ok |
| Hover · line | light | Triggers ×4 | font-family | Geist | Geist | ok |
| Hover · line | light | Content | height (box) | 42 | 42 | ok |
| Hover · line | light | Content | width (box) | 512 | 512 | ok |
| Hover · line | light | Content | radius | 6 | 6 | ok |
| Hover · line | light | Content | outline | none | none | ok |
| Hover · line | light | Content | paragraphs | 1 | 1 | ok |
| Hover · line | light | Content | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | ok |
| Hover · line | light | Content | font-size | 14 | 14 | ok |
| Hover · line | light | Content | line-height | 21 | 21 | ok |
| Hover · enclosed | light | Root | flex-direction | column | column | ok |
| Hover · enclosed | light | Root | gap | 16 | 16 | ok |
| Hover · enclosed | light | Root | width | 512 | 512 | ok |
| Hover · enclosed | light | Root | height (box) | 106 | 106 | ok |
| Hover · enclosed | light | List | height (box) | 48 | 48 | ok |
| Hover · enclosed | light | List | align-self | start | start | ok |
| Hover · enclosed | light | List | gap | 4 | 4 | ok |
| Hover · enclosed | light | List | padding | 4 | 4 | ok |
| Hover · enclosed | light | List | background | oklch(0.960 0.005 258.3) | oklch(0.961 0.005 258.3) | ok |
| Hover · enclosed | light | List | radius | 6 | 6 | ok |
| Hover · enclosed | light | Rule | width (list border) | 0 | 0 | ok |
| Hover · enclosed | light | Rule | edge | bottom 0px | bottom border | ok |
| Hover · enclosed | light | List | trigger count | 4 | 4 | ok |
| Hover · enclosed | light | Triggers ×4 | height | 40 | 40 | ok |
| Hover · enclosed | light | Triggers ×4 | height (box) | 40 | 40 | ok |
| Hover · enclosed | light | Triggers ×4 | padding-inline | 16 | 16 | ok |
| Hover · enclosed | light | Triggers ×4 | gap | 8 | 8 | ok |
| Hover · enclosed | light | Triggers ×4 | justify-content | center | center | ok |
| Hover · enclosed | light | Triggers ×4 | radius TL/TR/BR/BL | 6/6/6/6 | 6/6/6/6 | ok |
| Hover · enclosed | light | Triggers ×4 | border-bottom-width | 0 | 0 | ok |
| Hover · enclosed | light | Triggers ×4 | background | oklch(1.000 0.000 0.0) / transparent / transparent / transparent | oklch(1.000 0.000 260.0) / transparent / transparent / transparent | ok |
| Hover · enclosed | light | Triggers ×4 | box-shadow | oklch(0.229 0.009 255.6 / 0.059) 0 1 2 0 / none / none / none | oklch(0.230 0.009 260.0 / 0.060) 0 1 2 0 / none / none / none | ok |
| Hover · enclosed | light | Triggers ×4 | outline | none | none | ok |
| Hover · enclosed | light | Triggers ×4 | label color | oklch(0.229 0.009 255.6) / oklch(0.229 0.009 255.6) / oklch(0.229 0.009 255.6) / oklch(0.687 0.015 254.6) | oklch(0.229 0.009 255.6) / oklch(0.229 0.009 255.6) / oklch(0.229 0.009 255.6) / oklch(0.687 0.015 254.6) | ok |
| Hover · enclosed | light | Triggers ×4 | font-size | 14 | 14 | ok |
| Hover · enclosed | light | Triggers ×4 | font-weight | 500 | 500 | ok |
| Hover · enclosed | light | Triggers ×4 | line-height | 21 | 21 | ok |
| Hover · enclosed | light | Triggers ×4 | font-family | Geist | Geist | ok |
| Hover · enclosed | light | Content | height (box) | 42 | 42 | ok |
| Hover · enclosed | light | Content | width (box) | 512 | 512 | ok |
| Hover · enclosed | light | Content | radius | 6 | 6 | ok |
| Hover · enclosed | light | Content | outline | none | none | ok |
| Hover · enclosed | light | Content | paragraphs | 1 | 1 | ok |
| Hover · enclosed | light | Content | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | ok |
| Hover · enclosed | light | Content | font-size | 14 | 14 | ok |
| Hover · enclosed | light | Content | line-height | 21 | 21 | ok |
| FocusVisible · line | light | Root | flex-direction | column | column | ok |
| FocusVisible · line | light | Root | gap | 16 | 16 | ok |
| FocusVisible · line | light | Root | width | 512 | 512 | ok |
| FocusVisible · line | light | Root | height (box) | 98 | 98 | ok |
| FocusVisible · line | light | List | height (box) | 40 | 40 | ok |
| FocusVisible · line | light | List | width (box) | 512 | 512 | ok |
| FocusVisible · line | light | List | align-self | stretch | stretch | ok |
| FocusVisible · line | light | List | gap | 0 | 0 | ok |
| FocusVisible · line | light | List | padding | 0 | 0 | ok |
| FocusVisible · line | light | List | background | transparent | transparent | ok |
| FocusVisible · line | light | List | radius | 0 | 0 | ok |
| FocusVisible · line | light | Rule | width (list border) | 1 | 1 | ok |
| FocusVisible · line | light | Rule | color | oklch(0.869 0.011 261.8) | oklch(0.869 0.011 261.8) | ok |
| FocusVisible · line | light | Rule | edge | bottom 0px | bottom border | ok |
| FocusVisible · line | light | List | trigger count | 4 | 4 | ok |
| FocusVisible · line | light | Triggers ×4 | height | 40 | 40 | ok |
| FocusVisible · line | light | Triggers ×4 | height (box) | 40 | 40 | ok |
| FocusVisible · line | light | Triggers ×4 | padding-inline | 16 | 16 | ok |
| FocusVisible · line | light | Triggers ×4 | gap | 8 | 8 | ok |
| FocusVisible · line | light | Triggers ×4 | justify-content | center | center | ok |
| FocusVisible · line | light | Triggers ×4 | radius TL/TR/BR/BL | 6/6/0/0 | 6/6/0/0 | ok |
| FocusVisible · line | light | Triggers ×4 | border-bottom-width | 2 | 2 | ok |
| FocusVisible · line | light | Triggers ×4 | border-bottom-color | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | ok |
| FocusVisible · line | light | Triggers ×4 | outer edge vs list edge | 0 | 0 | ok |
| FocusVisible · line | light | Triggers ×4 | background | transparent | transparent | ok |
| FocusVisible · line | light | Triggers ×4 | box-shadow | none | none | ok |
| FocusVisible · line | light | Triggers ×4 | outline | 2px solid oklch(0.629 0.201 258.1), offset 2px | 2px solid oklch(0.629 0.201 258.1), offset 2px | ok |
| FocusVisible · line | light | Triggers ×4 | label color | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) / oklch(0.504 0.015 255.6) / oklch(0.687 0.015 254.6) | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) / oklch(0.504 0.015 255.6) / oklch(0.687 0.015 254.6) | ok |
| FocusVisible · line | light | Triggers ×4 | font-size | 14 | 14 | ok |
| FocusVisible · line | light | Triggers ×4 | font-weight | 500 | 500 | ok |
| FocusVisible · line | light | Triggers ×4 | line-height | 21 | 21 | ok |
| FocusVisible · line | light | Triggers ×4 | font-family | Geist | Geist | ok |
| FocusVisible · line | light | Content | height (box) | 42 | 42 | ok |
| FocusVisible · line | light | Content | width (box) | 512 | 512 | ok |
| FocusVisible · line | light | Content | radius | 6 | 6 | ok |
| FocusVisible · line | light | Content | outline | 2px solid oklch(0.629 0.201 258.1), offset 2px | 2px solid oklch(0.629 0.201 258.1), offset 2px | ok |
| FocusVisible · line | light | Content | paragraphs | 1 | 1 | ok |
| FocusVisible · line | light | Content | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | ok |
| FocusVisible · line | light | Content | font-size | 14 | 14 | ok |
| FocusVisible · line | light | Content | line-height | 21 | 21 | ok |
| FocusVisible · enclosed | light | Root | flex-direction | column | column | ok |
| FocusVisible · enclosed | light | Root | gap | 16 | 16 | ok |
| FocusVisible · enclosed | light | Root | width | 512 | 512 | ok |
| FocusVisible · enclosed | light | Root | height (box) | 106 | 106 | ok |
| FocusVisible · enclosed | light | List | height (box) | 48 | 48 | ok |
| FocusVisible · enclosed | light | List | align-self | start | start | ok |
| FocusVisible · enclosed | light | List | gap | 4 | 4 | ok |
| FocusVisible · enclosed | light | List | padding | 4 | 4 | ok |
| FocusVisible · enclosed | light | List | background | oklch(0.960 0.005 258.3) | oklch(0.961 0.005 258.3) | ok |
| FocusVisible · enclosed | light | List | radius | 6 | 6 | ok |
| FocusVisible · enclosed | light | Rule | width (list border) | 0 | 0 | ok |
| FocusVisible · enclosed | light | Rule | edge | bottom 0px | bottom border | ok |
| FocusVisible · enclosed | light | List | trigger count | 4 | 4 | ok |
| FocusVisible · enclosed | light | Triggers ×4 | height | 40 | 40 | ok |
| FocusVisible · enclosed | light | Triggers ×4 | height (box) | 40 | 40 | ok |
| FocusVisible · enclosed | light | Triggers ×4 | padding-inline | 16 | 16 | ok |
| FocusVisible · enclosed | light | Triggers ×4 | gap | 8 | 8 | ok |
| FocusVisible · enclosed | light | Triggers ×4 | justify-content | center | center | ok |
| FocusVisible · enclosed | light | Triggers ×4 | radius TL/TR/BR/BL | 6/6/6/6 | 6/6/6/6 | ok |
| FocusVisible · enclosed | light | Triggers ×4 | border-bottom-width | 0 | 0 | ok |
| FocusVisible · enclosed | light | Triggers ×4 | background | oklch(1.000 0.000 0.0) / transparent / transparent / transparent | oklch(1.000 0.000 260.0) / transparent / transparent / transparent | ok |
| FocusVisible · enclosed | light | Triggers ×4 | box-shadow | oklch(0.229 0.009 255.6 / 0.059) 0 1 2 0 / none / none / none | oklch(0.230 0.009 260.0 / 0.060) 0 1 2 0 / none / none / none | ok |
| FocusVisible · enclosed | light | Triggers ×4 | outline | 2px solid oklch(0.629 0.201 258.1), offset 2px | 2px solid oklch(0.629 0.201 258.1), offset 2px | ok |
| FocusVisible · enclosed | light | Triggers ×4 | label color | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) / oklch(0.504 0.015 255.6) / oklch(0.687 0.015 254.6) | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) / oklch(0.504 0.015 255.6) / oklch(0.687 0.015 254.6) | ok |
| FocusVisible · enclosed | light | Triggers ×4 | font-size | 14 | 14 | ok |
| FocusVisible · enclosed | light | Triggers ×4 | font-weight | 500 | 500 | ok |
| FocusVisible · enclosed | light | Triggers ×4 | line-height | 21 | 21 | ok |
| FocusVisible · enclosed | light | Triggers ×4 | font-family | Geist | Geist | ok |
| FocusVisible · enclosed | light | Content | height (box) | 42 | 42 | ok |
| FocusVisible · enclosed | light | Content | width (box) | 512 | 512 | ok |
| FocusVisible · enclosed | light | Content | radius | 6 | 6 | ok |
| FocusVisible · enclosed | light | Content | outline | 2px solid oklch(0.629 0.201 258.1), offset 2px | 2px solid oklch(0.629 0.201 258.1), offset 2px | ok |
| FocusVisible · enclosed | light | Content | paragraphs | 1 | 1 | ok |
| FocusVisible · enclosed | light | Content | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | ok |
| FocusVisible · enclosed | light | Content | font-size | 14 | 14 | ok |
| FocusVisible · enclosed | light | Content | line-height | 21 | 21 | ok |
| SecondSelected | light | Root | flex-direction | column | column | ok |
| SecondSelected | light | Root | gap | 16 | 16 | ok |
| SecondSelected | light | Root | width | 512 | 512 | ok |
| SecondSelected | light | Root | height (box) | 77 | 77 | ok |
| SecondSelected | light | List | height (box) | 40 | 40 | ok |
| SecondSelected | light | List | width (box) | 512 | 512 | ok |
| SecondSelected | light | List | align-self | stretch | stretch | ok |
| SecondSelected | light | List | gap | 0 | 0 | ok |
| SecondSelected | light | List | padding | 0 | 0 | ok |
| SecondSelected | light | List | background | transparent | transparent | ok |
| SecondSelected | light | List | radius | 0 | 0 | ok |
| SecondSelected | light | Rule | width (list border) | 1 | 1 | ok |
| SecondSelected | light | Rule | color | oklch(0.869 0.011 261.8) | oklch(0.869 0.011 261.8) | ok |
| SecondSelected | light | Rule | edge | bottom 0px | bottom border | ok |
| SecondSelected | light | List | trigger count | 4 | 4 | ok |
| SecondSelected | light | Triggers ×4 | height | 40 | 40 | ok |
| SecondSelected | light | Triggers ×4 | height (box) | 40 | 40 | ok |
| SecondSelected | light | Triggers ×4 | padding-inline | 16 | 16 | ok |
| SecondSelected | light | Triggers ×4 | gap | 8 | 8 | ok |
| SecondSelected | light | Triggers ×4 | justify-content | center | center | ok |
| SecondSelected | light | Triggers ×4 | radius TL/TR/BR/BL | 6/6/0/0 | 6/6/0/0 | ok |
| SecondSelected | light | Triggers ×4 | border-bottom-width | 2 | 2 | ok |
| SecondSelected | light | Triggers ×4 | border-bottom-color | transparent / oklch(0.533 0.193 258.1) / transparent / transparent | transparent / oklch(0.533 0.193 258.1) / transparent / transparent | ok |
| SecondSelected | light | Triggers ×4 | outer edge vs list edge | 0 | 0 | ok |
| SecondSelected | light | Triggers ×4 | background | transparent | transparent | ok |
| SecondSelected | light | Triggers ×4 | box-shadow | none | none | ok |
| SecondSelected | light | Triggers ×4 | outline | none | none | ok |
| SecondSelected | light | Triggers ×4 | label color | oklch(0.504 0.015 255.6) / oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) / oklch(0.687 0.015 254.6) | oklch(0.504 0.015 255.6) / oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) / oklch(0.687 0.015 254.6) | ok |
| SecondSelected | light | Triggers ×4 | font-size | 14 | 14 | ok |
| SecondSelected | light | Triggers ×4 | font-weight | 500 | 500 | ok |
| SecondSelected | light | Triggers ×4 | line-height | 21 | 21 | ok |
| SecondSelected | light | Triggers ×4 | font-family | Geist | Geist | ok |
| SecondSelected | light | Content | height (box) | 21 | 21 | ok |
| SecondSelected | light | Content | width (box) | 512 | 512 | ok |
| SecondSelected | light | Content | radius | 6 | 6 | ok |
| SecondSelected | light | Content | outline | none | none | ok |
| SecondSelected | light | Content | paragraphs | 1 | 1 | ok |
| SecondSelected | light | Content | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | ok |
| SecondSelected | light | Content | font-size | 14 | 14 | ok |
| SecondSelected | light | Content | line-height | 21 | 21 | ok |
| ManualActivation | light | Root | flex-direction | column | column | ok |
| ManualActivation | light | Root | gap | 16 | 16 | ok |
| ManualActivation | light | Root | width | 512 | 512 | ok |
| ManualActivation | light | Root | height (box) | 98 | 98 | ok |
| ManualActivation | light | List | height (box) | 40 | 40 | ok |
| ManualActivation | light | List | width (box) | 512 | 512 | ok |
| ManualActivation | light | List | align-self | stretch | stretch | ok |
| ManualActivation | light | List | gap | 0 | 0 | ok |
| ManualActivation | light | List | padding | 0 | 0 | ok |
| ManualActivation | light | List | background | transparent | transparent | ok |
| ManualActivation | light | List | radius | 0 | 0 | ok |
| ManualActivation | light | Rule | width (list border) | 1 | 1 | ok |
| ManualActivation | light | Rule | color | oklch(0.869 0.011 261.8) | oklch(0.869 0.011 261.8) | ok |
| ManualActivation | light | Rule | edge | bottom 0px | bottom border | ok |
| ManualActivation | light | List | trigger count | 4 | 4 | ok |
| ManualActivation | light | Triggers ×4 | height | 40 | 40 | ok |
| ManualActivation | light | Triggers ×4 | height (box) | 40 | 40 | ok |
| ManualActivation | light | Triggers ×4 | padding-inline | 16 | 16 | ok |
| ManualActivation | light | Triggers ×4 | gap | 8 | 8 | ok |
| ManualActivation | light | Triggers ×4 | justify-content | center | center | ok |
| ManualActivation | light | Triggers ×4 | radius TL/TR/BR/BL | 6/6/0/0 | 6/6/0/0 | ok |
| ManualActivation | light | Triggers ×4 | border-bottom-width | 2 | 2 | ok |
| ManualActivation | light | Triggers ×4 | border-bottom-color | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | ok |
| ManualActivation | light | Triggers ×4 | outer edge vs list edge | 0 | 0 | ok |
| ManualActivation | light | Triggers ×4 | background | transparent | transparent | ok |
| ManualActivation | light | Triggers ×4 | box-shadow | none | none | ok |
| ManualActivation | light | Triggers ×4 | outline | none / 2px solid oklch(0.629 0.201 258.1), offset 2px / none / none | none / 2px solid oklch(0.629 0.201 258.1), offset 2px / none / none | ok |
| ManualActivation | light | Triggers ×4 | label color | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) / oklch(0.504 0.015 255.6) / oklch(0.687 0.015 254.6) | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) / oklch(0.504 0.015 255.6) / oklch(0.687 0.015 254.6) | ok |
| ManualActivation | light | Triggers ×4 | font-size | 14 | 14 | ok |
| ManualActivation | light | Triggers ×4 | font-weight | 500 | 500 | ok |
| ManualActivation | light | Triggers ×4 | line-height | 21 | 21 | ok |
| ManualActivation | light | Triggers ×4 | font-family | Geist | Geist | ok |
| ManualActivation | light | Content | height (box) | 42 | 42 | ok |
| ManualActivation | light | Content | width (box) | 512 | 512 | ok |
| ManualActivation | light | Content | radius | 6 | 6 | ok |
| ManualActivation | light | Content | outline | none | none | ok |
| ManualActivation | light | Content | paragraphs | 1 | 1 | ok |
| ManualActivation | light | Content | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | ok |
| ManualActivation | light | Content | font-size | 14 | 14 | ok |
| ManualActivation | light | Content | line-height | 21 | 21 | ok |
| Vertical | light | Root | flex-direction | row | row | ok |
| Vertical | light | Root | gap | 24 | 24 | ok |
| Vertical | light | Root | width | 512 | 512 | ok |
| Vertical | light | Root | height (box) | 160 | 160 | ok |
| Vertical | light | List | height (box) | 160 | 160 | ok |
| Vertical | light | List | align-self | stretch | stretch | ok |
| Vertical | light | List | gap | 0 | 0 | ok |
| Vertical | light | List | padding | 0 | 0 | ok |
| Vertical | light | List | background | transparent | transparent | ok |
| Vertical | light | List | radius | 0 | 0 | ok |
| Vertical | light | Rule | width (list border) | 1 | 1 | ok |
| Vertical | light | Rule | color | oklch(0.869 0.011 261.8) | oklch(0.869 0.011 261.8) | ok |
| Vertical | light | Rule | edge | right 0px | right border | ok |
| Vertical | light | List | trigger count | 4 | 4 | ok |
| Vertical | light | Triggers ×4 | height | 40 | 40 | ok |
| Vertical | light | Triggers ×4 | height (box) | 40 | 40 | ok |
| Vertical | light | Triggers ×4 | padding-inline | 16 | 16 | ok |
| Vertical | light | Triggers ×4 | gap | 8 | 8 | ok |
| Vertical | light | Triggers ×4 | justify-content | start | flow-start | ok |
| Vertical | light | Triggers ×4 | radius TL/TR/BR/BL | 6/0/0/6 | 6/0/0/6 | ok |
| Vertical | light | Triggers ×4 | border-right-width | 2 | 2 | ok |
| Vertical | light | Triggers ×4 | border-right-color | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | ok |
| Vertical | light | Triggers ×4 | outer edge vs list edge | 0 | 0 | ok |
| Vertical | light | Triggers ×4 | background | transparent | transparent | ok |
| Vertical | light | Triggers ×4 | box-shadow | none | none | ok |
| Vertical | light | Triggers ×4 | outline | none | none | ok |
| Vertical | light | Triggers ×4 | label color | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) / oklch(0.504 0.015 255.6) / oklch(0.687 0.015 254.6) | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) / oklch(0.504 0.015 255.6) / oklch(0.687 0.015 254.6) | ok |
| Vertical | light | Triggers ×4 | font-size | 14 | 14 | ok |
| Vertical | light | Triggers ×4 | font-weight | 500 | 500 | ok |
| Vertical | light | Triggers ×4 | line-height | 21 | 21 | ok |
| Vertical | light | Triggers ×4 | font-family | Geist | Geist | ok |
| Vertical | light | Content | height (box) | 160 | 160 | ok |
| Vertical | light | Content | radius | 6 | 6 | ok |
| Vertical | light | Content | outline | none | none | ok |
| Vertical | light | Content | paragraphs | 1 | 1 | ok |
| Vertical | light | Content | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | ok |
| Vertical | light | Content | font-size | 14 | 14 | ok |
| Vertical | light | Content | line-height | 21 | 21 | ok |
| VerticalEnclosed | light | Root | flex-direction | row | row | ok |
| VerticalEnclosed | light | Root | gap | 24 | 24 | ok |
| VerticalEnclosed | light | Root | width | 512 | 512 | ok |
| VerticalEnclosed | light | Root | height (box) | 180 | 180 | ok |
| VerticalEnclosed | light | List | height (box) | 180 | 180 | ok |
| VerticalEnclosed | light | List | align-self | start | start | ok |
| VerticalEnclosed | light | List | gap | 4 | 4 | ok |
| VerticalEnclosed | light | List | padding | 4 | 4 | ok |
| VerticalEnclosed | light | List | background | oklch(0.960 0.005 258.3) | oklch(0.961 0.005 258.3) | ok |
| VerticalEnclosed | light | List | radius | 6 | 6 | ok |
| VerticalEnclosed | light | Rule | width (list border) | 0 | 0 | ok |
| VerticalEnclosed | light | Rule | edge | right 0px | right border | ok |
| VerticalEnclosed | light | List | trigger count | 4 | 4 | ok |
| VerticalEnclosed | light | Triggers ×4 | height | 40 | 40 | ok |
| VerticalEnclosed | light | Triggers ×4 | height (box) | 40 | 40 | ok |
| VerticalEnclosed | light | Triggers ×4 | padding-inline | 16 | 16 | ok |
| VerticalEnclosed | light | Triggers ×4 | gap | 8 | 8 | ok |
| VerticalEnclosed | light | Triggers ×4 | justify-content | start | flow-start | ok |
| VerticalEnclosed | light | Triggers ×4 | radius TL/TR/BR/BL | 6/6/6/6 | 6/6/6/6 | ok |
| VerticalEnclosed | light | Triggers ×4 | border-right-width | 0 | 0 | ok |
| VerticalEnclosed | light | Triggers ×4 | background | oklch(1.000 0.000 0.0) / transparent / transparent / transparent | oklch(1.000 0.000 260.0) / transparent / transparent / transparent | ok |
| VerticalEnclosed | light | Triggers ×4 | box-shadow | oklch(0.229 0.009 255.6 / 0.059) 0 1 2 0 / none / none / none | oklch(0.230 0.009 260.0 / 0.060) 0 1 2 0 / none / none / none | ok |
| VerticalEnclosed | light | Triggers ×4 | outline | none | none | ok |
| VerticalEnclosed | light | Triggers ×4 | label color | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) / oklch(0.504 0.015 255.6) / oklch(0.687 0.015 254.6) | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) / oklch(0.504 0.015 255.6) / oklch(0.687 0.015 254.6) | ok |
| VerticalEnclosed | light | Triggers ×4 | font-size | 14 | 14 | ok |
| VerticalEnclosed | light | Triggers ×4 | font-weight | 500 | 500 | ok |
| VerticalEnclosed | light | Triggers ×4 | line-height | 21 | 21 | ok |
| VerticalEnclosed | light | Triggers ×4 | font-family | Geist | Geist | ok |
| VerticalEnclosed | light | Content | height (box) | 180 | 180 | ok |
| VerticalEnclosed | light | Content | radius | 6 | 6 | ok |
| VerticalEnclosed | light | Content | outline | none | none | ok |
| VerticalEnclosed | light | Content | paragraphs | 1 | 1 | ok |
| VerticalEnclosed | light | Content | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | ok |
| VerticalEnclosed | light | Content | font-size | 14 | 14 | ok |
| VerticalEnclosed | light | Content | line-height | 21 | 21 | ok |
| VerticalTallPanel · line | light | Root | flex-direction | row | row | ok |
| VerticalTallPanel · line | light | Root | gap | 24 | 24 | ok |
| VerticalTallPanel · line | light | Root | width | 512 | 512 | ok |
| VerticalTallPanel · line | light | Root | height (box) | 189 | 189 | ok |
| VerticalTallPanel · line | light | List | height (box) | 189 | 189 | ok |
| VerticalTallPanel · line | light | List | align-self | stretch | stretch | ok |
| VerticalTallPanel · line | light | List | gap | 0 | 0 | ok |
| VerticalTallPanel · line | light | List | padding | 0 | 0 | ok |
| VerticalTallPanel · line | light | List | background | transparent | transparent | ok |
| VerticalTallPanel · line | light | List | radius | 0 | 0 | ok |
| VerticalTallPanel · line | light | Rule | width (list border) | 1 | 1 | ok |
| VerticalTallPanel · line | light | Rule | color | oklch(0.869 0.011 261.8) | oklch(0.869 0.011 261.8) | ok |
| VerticalTallPanel · line | light | Rule | edge | right 0px | right border | ok |
| VerticalTallPanel · line | light | List | trigger count | 2 | 2 | ok |
| VerticalTallPanel · line | light | Triggers ×2 | height | 40 | 40 | ok |
| VerticalTallPanel · line | light | Triggers ×2 | height (box) | 40 | 40 | ok |
| VerticalTallPanel · line | light | Triggers ×2 | padding-inline | 16 | 16 | ok |
| VerticalTallPanel · line | light | Triggers ×2 | gap | 8 | 8 | ok |
| VerticalTallPanel · line | light | Triggers ×2 | justify-content | start | flow-start | ok |
| VerticalTallPanel · line | light | Triggers ×2 | radius TL/TR/BR/BL | 6/0/0/6 | 6/0/0/6 | ok |
| VerticalTallPanel · line | light | Triggers ×2 | border-right-width | 2 | 2 | ok |
| VerticalTallPanel · line | light | Triggers ×2 | border-right-color | oklch(0.533 0.193 258.1) / transparent | oklch(0.533 0.193 258.1) / transparent | ok |
| VerticalTallPanel · line | light | Triggers ×2 | outer edge vs list edge | 0 | 0 | ok |
| VerticalTallPanel · line | light | Triggers ×2 | background | transparent | transparent | ok |
| VerticalTallPanel · line | light | Triggers ×2 | box-shadow | none | none | ok |
| VerticalTallPanel · line | light | Triggers ×2 | outline | none | none | ok |
| VerticalTallPanel · line | light | Triggers ×2 | label color | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) | ok |
| VerticalTallPanel · line | light | Triggers ×2 | font-size | 14 | 14 | ok |
| VerticalTallPanel · line | light | Triggers ×2 | font-weight | 500 | 500 | ok |
| VerticalTallPanel · line | light | Triggers ×2 | line-height | 21 | 21 | ok |
| VerticalTallPanel · line | light | Triggers ×2 | font-family | Geist | Geist | ok |
| VerticalTallPanel · line | light | Content | height (box) | 189 | 189 | ok |
| VerticalTallPanel · line | light | Content | radius | 6 | 6 | ok |
| VerticalTallPanel · line | light | Content | outline | none | none | ok |
| VerticalTallPanel · line | light | Content | paragraphs | 5 | 5 | ok |
| VerticalTallPanel · line | light | Content p1 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | ok |
| VerticalTallPanel · line | light | Content p1 | font-size | 14 | 14 | ok |
| VerticalTallPanel · line | light | Content p1 | line-height | 21 | 21 | ok |
| VerticalTallPanel · line | light | Content p1 | height (box) | 42 | 42 | ok |
| VerticalTallPanel · line | light | Content p2 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | ok |
| VerticalTallPanel · line | light | Content p2 | font-size | 14 | 14 | ok |
| VerticalTallPanel · line | light | Content p2 | line-height | 21 | 21 | ok |
| VerticalTallPanel · line | light | Content p2 | height (box) | 42 | 42 | ok |
| VerticalTallPanel · line | light | Content p3 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | ok |
| VerticalTallPanel · line | light | Content p3 | font-size | 14 | 14 | ok |
| VerticalTallPanel · line | light | Content p3 | line-height | 21 | 21 | ok |
| VerticalTallPanel · line | light | Content p3 | height (box) | 42 | 42 | ok |
| VerticalTallPanel · line | light | Content p4 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | ok |
| VerticalTallPanel · line | light | Content p4 | font-size | 14 | 14 | ok |
| VerticalTallPanel · line | light | Content p4 | line-height | 21 | 21 | ok |
| VerticalTallPanel · line | light | Content p4 | height (box) | 21 | 21 | ok |
| VerticalTallPanel · line | light | Content p5 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | ok |
| VerticalTallPanel · line | light | Content p5 | font-size | 14 | 14 | ok |
| VerticalTallPanel · line | light | Content p5 | line-height | 21 | 21 | ok |
| VerticalTallPanel · line | light | Content p5 | height (box) | 42 | 42 | ok |
| VerticalTallPanel · enclosed | light | Root | flex-direction | row | row | ok |
| VerticalTallPanel · enclosed | light | Root | gap | 24 | 24 | ok |
| VerticalTallPanel · enclosed | light | Root | width | 512 | 512 | ok |
| VerticalTallPanel · enclosed | light | Root | height (box) | 189 | 189 | ok |
| VerticalTallPanel · enclosed | light | List | height (box) | 92 | 92 | ok |
| VerticalTallPanel · enclosed | light | List | align-self | start | start | ok |
| VerticalTallPanel · enclosed | light | List | gap | 4 | 4 | ok |
| VerticalTallPanel · enclosed | light | List | padding | 4 | 4 | ok |
| VerticalTallPanel · enclosed | light | List | background | oklch(0.960 0.005 258.3) | oklch(0.961 0.005 258.3) | ok |
| VerticalTallPanel · enclosed | light | List | radius | 6 | 6 | ok |
| VerticalTallPanel · enclosed | light | Rule | width (list border) | 0 | 0 | ok |
| VerticalTallPanel · enclosed | light | Rule | edge | right 0px | right border | ok |
| VerticalTallPanel · enclosed | light | List | trigger count | 2 | 2 | ok |
| VerticalTallPanel · enclosed | light | Triggers ×2 | height | 40 | 40 | ok |
| VerticalTallPanel · enclosed | light | Triggers ×2 | height (box) | 40 | 40 | ok |
| VerticalTallPanel · enclosed | light | Triggers ×2 | padding-inline | 16 | 16 | ok |
| VerticalTallPanel · enclosed | light | Triggers ×2 | gap | 8 | 8 | ok |
| VerticalTallPanel · enclosed | light | Triggers ×2 | justify-content | start | flow-start | ok |
| VerticalTallPanel · enclosed | light | Triggers ×2 | radius TL/TR/BR/BL | 6/6/6/6 | 6/6/6/6 | ok |
| VerticalTallPanel · enclosed | light | Triggers ×2 | border-right-width | 0 | 0 | ok |
| VerticalTallPanel · enclosed | light | Triggers ×2 | background | oklch(1.000 0.000 0.0) / transparent | oklch(1.000 0.000 260.0) / transparent | ok |
| VerticalTallPanel · enclosed | light | Triggers ×2 | box-shadow | oklch(0.229 0.009 255.6 / 0.059) 0 1 2 0 / none | oklch(0.230 0.009 260.0 / 0.060) 0 1 2 0 / none | ok |
| VerticalTallPanel · enclosed | light | Triggers ×2 | outline | none | none | ok |
| VerticalTallPanel · enclosed | light | Triggers ×2 | label color | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) | ok |
| VerticalTallPanel · enclosed | light | Triggers ×2 | font-size | 14 | 14 | ok |
| VerticalTallPanel · enclosed | light | Triggers ×2 | font-weight | 500 | 500 | ok |
| VerticalTallPanel · enclosed | light | Triggers ×2 | line-height | 21 | 21 | ok |
| VerticalTallPanel · enclosed | light | Triggers ×2 | font-family | Geist | Geist | ok |
| VerticalTallPanel · enclosed | light | Content | height (box) | 189 | 189 | ok |
| VerticalTallPanel · enclosed | light | Content | radius | 6 | 6 | ok |
| VerticalTallPanel · enclosed | light | Content | outline | none | none | ok |
| VerticalTallPanel · enclosed | light | Content | paragraphs | 5 | 5 | ok |
| VerticalTallPanel · enclosed | light | Content p1 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | ok |
| VerticalTallPanel · enclosed | light | Content p1 | font-size | 14 | 14 | ok |
| VerticalTallPanel · enclosed | light | Content p1 | line-height | 21 | 21 | ok |
| VerticalTallPanel · enclosed | light | Content p1 | height (box) | 42 | 42 | ok |
| VerticalTallPanel · enclosed | light | Content p2 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | ok |
| VerticalTallPanel · enclosed | light | Content p2 | font-size | 14 | 14 | ok |
| VerticalTallPanel · enclosed | light | Content p2 | line-height | 21 | 21 | ok |
| VerticalTallPanel · enclosed | light | Content p2 | height (box) | 42 | 42 | ok |
| VerticalTallPanel · enclosed | light | Content p3 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | ok |
| VerticalTallPanel · enclosed | light | Content p3 | font-size | 14 | 14 | ok |
| VerticalTallPanel · enclosed | light | Content p3 | line-height | 21 | 21 | ok |
| VerticalTallPanel · enclosed | light | Content p3 | height (box) | 42 | 42 | ok |
| VerticalTallPanel · enclosed | light | Content p4 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | ok |
| VerticalTallPanel · enclosed | light | Content p4 | font-size | 14 | 14 | ok |
| VerticalTallPanel · enclosed | light | Content p4 | line-height | 21 | 21 | ok |
| VerticalTallPanel · enclosed | light | Content p4 | height (box) | 21 | 21 | ok |
| VerticalTallPanel · enclosed | light | Content p5 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | ok |
| VerticalTallPanel · enclosed | light | Content p5 | font-size | 14 | 14 | ok |
| VerticalTallPanel · enclosed | light | Content p5 | line-height | 21 | 21 | ok |
| VerticalTallPanel · enclosed | light | Content p5 | height (box) | 42 | 42 | ok |
| Small | light | Root | flex-direction | column | column | ok |
| Small | light | Root | gap | 16 | 16 | ok |
| Small | light | Root | width | 512 | 512 | ok |
| Small | light | Root | height (box) | 90 | 90 | ok |
| Small | light | List | height (box) | 32 | 32 | ok |
| Small | light | List | width (box) | 512 | 512 | ok |
| Small | light | List | align-self | stretch | stretch | ok |
| Small | light | List | gap | 0 | 0 | ok |
| Small | light | List | padding | 0 | 0 | ok |
| Small | light | List | background | transparent | transparent | ok |
| Small | light | List | radius | 0 | 0 | ok |
| Small | light | Rule | width (list border) | 1 | 1 | ok |
| Small | light | Rule | color | oklch(0.869 0.011 261.8) | oklch(0.869 0.011 261.8) | ok |
| Small | light | Rule | edge | bottom 0px | bottom border | ok |
| Small | light | List | trigger count | 4 | 4 | ok |
| Small | light | Triggers ×4 | height | 32 | 32 | ok |
| Small | light | Triggers ×4 | height (box) | 32 | 32 | ok |
| Small | light | Triggers ×4 | padding-inline | 12 | 12 | ok |
| Small | light | Triggers ×4 | gap | 8 | 8 | ok |
| Small | light | Triggers ×4 | justify-content | center | center | ok |
| Small | light | Triggers ×4 | radius TL/TR/BR/BL | 6/6/0/0 | 6/6/0/0 | ok |
| Small | light | Triggers ×4 | border-bottom-width | 2 | 2 | ok |
| Small | light | Triggers ×4 | border-bottom-color | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | ok |
| Small | light | Triggers ×4 | outer edge vs list edge | 0 | 0 | ok |
| Small | light | Triggers ×4 | background | transparent | transparent | ok |
| Small | light | Triggers ×4 | box-shadow | none | none | ok |
| Small | light | Triggers ×4 | outline | none | none | ok |
| Small | light | Triggers ×4 | label color | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) / oklch(0.504 0.015 255.6) / oklch(0.687 0.015 254.6) | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) / oklch(0.504 0.015 255.6) / oklch(0.687 0.015 254.6) | ok |
| Small | light | Triggers ×4 | font-size | 14 | 14 | ok |
| Small | light | Triggers ×4 | font-weight | 500 | 500 | ok |
| Small | light | Triggers ×4 | line-height | 21 | 21 | ok |
| Small | light | Triggers ×4 | font-family | Geist | Geist | ok |
| Small | light | Content | height (box) | 42 | 42 | ok |
| Small | light | Content | width (box) | 512 | 512 | ok |
| Small | light | Content | radius | 6 | 6 | ok |
| Small | light | Content | outline | none | none | ok |
| Small | light | Content | paragraphs | 1 | 1 | ok |
| Small | light | Content | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | ok |
| Small | light | Content | font-size | 14 | 14 | ok |
| Small | light | Content | line-height | 21 | 21 | ok |
| Line (Sizes, md) | light | Root | flex-direction | column | column | ok |
| Line (Sizes, md) | light | Root | gap | 16 | 16 | ok |
| Line (Sizes, md) | light | Root | width | 512 | 512 | ok |
| Line (Sizes, md) | light | Root | height (box) | 98 | 98 | ok |
| Line (Sizes, md) | light | List | height (box) | 40 | 40 | ok |
| Line (Sizes, md) | light | List | width (box) | 512 | 512 | ok |
| Line (Sizes, md) | light | List | align-self | stretch | stretch | ok |
| Line (Sizes, md) | light | List | gap | 0 | 0 | ok |
| Line (Sizes, md) | light | List | padding | 0 | 0 | ok |
| Line (Sizes, md) | light | List | background | transparent | transparent | ok |
| Line (Sizes, md) | light | List | radius | 0 | 0 | ok |
| Line (Sizes, md) | light | Rule | width (list border) | 1 | 1 | ok |
| Line (Sizes, md) | light | Rule | color | oklch(0.869 0.011 261.8) | oklch(0.869 0.011 261.8) | ok |
| Line (Sizes, md) | light | Rule | edge | bottom 0px | bottom border | ok |
| Line (Sizes, md) | light | List | trigger count | 4 | 4 | ok |
| Line (Sizes, md) | light | Triggers ×4 | height | 40 | 40 | ok |
| Line (Sizes, md) | light | Triggers ×4 | height (box) | 40 | 40 | ok |
| Line (Sizes, md) | light | Triggers ×4 | padding-inline | 16 | 16 | ok |
| Line (Sizes, md) | light | Triggers ×4 | gap | 8 | 8 | ok |
| Line (Sizes, md) | light | Triggers ×4 | justify-content | center | center | ok |
| Line (Sizes, md) | light | Triggers ×4 | radius TL/TR/BR/BL | 6/6/0/0 | 6/6/0/0 | ok |
| Line (Sizes, md) | light | Triggers ×4 | border-bottom-width | 2 | 2 | ok |
| Line (Sizes, md) | light | Triggers ×4 | border-bottom-color | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | ok |
| Line (Sizes, md) | light | Triggers ×4 | outer edge vs list edge | 0 | 0 | ok |
| Line (Sizes, md) | light | Triggers ×4 | background | transparent | transparent | ok |
| Line (Sizes, md) | light | Triggers ×4 | box-shadow | none | none | ok |
| Line (Sizes, md) | light | Triggers ×4 | outline | none | none | ok |
| Line (Sizes, md) | light | Triggers ×4 | label color | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) / oklch(0.504 0.015 255.6) / oklch(0.687 0.015 254.6) | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) / oklch(0.504 0.015 255.6) / oklch(0.687 0.015 254.6) | ok |
| Line (Sizes, md) | light | Triggers ×4 | font-size | 14 | 14 | ok |
| Line (Sizes, md) | light | Triggers ×4 | font-weight | 500 | 500 | ok |
| Line (Sizes, md) | light | Triggers ×4 | line-height | 21 | 21 | ok |
| Line (Sizes, md) | light | Triggers ×4 | font-family | Geist | Geist | ok |
| Line (Sizes, md) | light | Content | height (box) | 42 | 42 | ok |
| Line (Sizes, md) | light | Content | width (box) | 512 | 512 | ok |
| Line (Sizes, md) | light | Content | radius | 6 | 6 | ok |
| Line (Sizes, md) | light | Content | outline | none | none | ok |
| Line (Sizes, md) | light | Content | paragraphs | 1 | 1 | ok |
| Line (Sizes, md) | light | Content | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | ok |
| Line (Sizes, md) | light | Content | font-size | 14 | 14 | ok |
| Line (Sizes, md) | light | Content | line-height | 21 | 21 | ok |
| Large | light | Root | flex-direction | column | column | ok |
| Large | light | Root | gap | 16 | 16 | ok |
| Large | light | Root | width | 512 | 512 | ok |
| Large | light | Root | height (box) | 106 | 106 | ok |
| Large | light | List | height (box) | 48 | 48 | ok |
| Large | light | List | width (box) | 512 | 512 | ok |
| Large | light | List | align-self | stretch | stretch | ok |
| Large | light | List | gap | 0 | 0 | ok |
| Large | light | List | padding | 0 | 0 | ok |
| Large | light | List | background | transparent | transparent | ok |
| Large | light | List | radius | 0 | 0 | ok |
| Large | light | Rule | width (list border) | 1 | 1 | ok |
| Large | light | Rule | color | oklch(0.869 0.011 261.8) | oklch(0.869 0.011 261.8) | ok |
| Large | light | Rule | edge | bottom 0px | bottom border | ok |
| Large | light | List | trigger count | 4 | 4 | ok |
| Large | light | Triggers ×4 | height | 48 | 48 | ok |
| Large | light | Triggers ×4 | height (box) | 48 | 48 | ok |
| Large | light | Triggers ×4 | padding-inline | 20 | 20 | ok |
| Large | light | Triggers ×4 | gap | 8 | 8 | ok |
| Large | light | Triggers ×4 | justify-content | center | center | ok |
| Large | light | Triggers ×4 | radius TL/TR/BR/BL | 6/6/0/0 | 6/6/0/0 | ok |
| Large | light | Triggers ×4 | border-bottom-width | 2 | 2 | ok |
| Large | light | Triggers ×4 | border-bottom-color | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | oklch(0.533 0.193 258.1) / transparent / transparent / transparent | ok |
| Large | light | Triggers ×4 | outer edge vs list edge | 0 | 0 | ok |
| Large | light | Triggers ×4 | background | transparent | transparent | ok |
| Large | light | Triggers ×4 | box-shadow | none | none | ok |
| Large | light | Triggers ×4 | outline | none | none | ok |
| Large | light | Triggers ×4 | label color | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) / oklch(0.504 0.015 255.6) / oklch(0.687 0.015 254.6) | oklch(0.229 0.009 255.6) / oklch(0.504 0.015 255.6) / oklch(0.504 0.015 255.6) / oklch(0.687 0.015 254.6) | ok |
| Large | light | Triggers ×4 | font-size | 16 | 16 | ok |
| Large | light | Triggers ×4 | font-weight | 500 | 500 | ok |
| Large | light | Triggers ×4 | line-height | 24 | 24 | ok |
| Large | light | Triggers ×4 | font-family | Geist | Geist | ok |
| Large | light | Content | height (box) | 42 | 42 | ok |
| Large | light | Content | width (box) | 512 | 512 | ok |
| Large | light | Content | radius | 6 | 6 | ok |
| Large | light | Content | outline | none | none | ok |
| Large | light | Content | paragraphs | 1 | 1 | ok |
| Large | light | Content | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | ok |
| Large | light | Content | font-size | 14 | 14 | ok |
| Large | light | Content | line-height | 21 | 21 | ok |
| Line | dark | Root | flex-direction | column | column | ok |
| Line | dark | Root | gap | 16 | 16 | ok |
| Line | dark | Root | width | 512 | 512 | ok |
| Line | dark | Root | height (box) | 98 | 98 | ok |
| Line | dark | List | height (box) | 40 | 40 | ok |
| Line | dark | List | width (box) | 512 | 512 | ok |
| Line | dark | List | align-self | stretch | stretch | ok |
| Line | dark | List | gap | 0 | 0 | ok |
| Line | dark | List | padding | 0 | 0 | ok |
| Line | dark | List | background | transparent | transparent | ok |
| Line | dark | List | radius | 0 | 0 | ok |
| Line | dark | Rule | width (list border) | 1 | 1 | ok |
| Line | dark | Rule | color | oklch(0.411 0.015 259.8) | oklch(0.411 0.015 259.8) | ok |
| Line | dark | Rule | edge | bottom 0px | bottom border | ok |
| Line | dark | List | trigger count | 4 | 4 | ok |
| Line | dark | Triggers ×4 | height | 40 | 40 | ok |
| Line | dark | Triggers ×4 | height (box) | 40 | 40 | ok |
| Line | dark | Triggers ×4 | padding-inline | 16 | 16 | ok |
| Line | dark | Triggers ×4 | gap | 8 | 8 | ok |
| Line | dark | Triggers ×4 | justify-content | center | center | ok |
| Line | dark | Triggers ×4 | radius TL/TR/BR/BL | 6/6/0/0 | 6/6/0/0 | ok |
| Line | dark | Triggers ×4 | border-bottom-width | 2 | 2 | ok |
| Line | dark | Triggers ×4 | border-bottom-color | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | ok |
| Line | dark | Triggers ×4 | outer edge vs list edge | 0 | 0 | ok |
| Line | dark | Triggers ×4 | background | transparent | transparent | ok |
| Line | dark | Triggers ×4 | box-shadow | none | none | ok |
| Line | dark | Triggers ×4 | outline | none | none | ok |
| Line | dark | Triggers ×4 | label color | oklch(1.000 0.000 0.0) / oklch(0.869 0.011 261.8) / oklch(0.869 0.011 261.8) / oklch(0.504 0.015 255.6) | oklch(1.000 0.000 260.0) / oklch(0.869 0.011 261.8) / oklch(0.869 0.011 261.8) / oklch(0.504 0.015 255.6) | ok |
| Line | dark | Triggers ×4 | font-size | 14 | 14 | ok |
| Line | dark | Triggers ×4 | font-weight | 500 | 500 | ok |
| Line | dark | Triggers ×4 | line-height | 21 | 21 | ok |
| Line | dark | Triggers ×4 | font-family | Geist | Geist | ok |
| Line | dark | Content | height (box) | 42 | 42 | ok |
| Line | dark | Content | width (box) | 512 | 512 | ok |
| Line | dark | Content | radius | 6 | 6 | ok |
| Line | dark | Content | outline | none | none | ok |
| Line | dark | Content | paragraphs | 1 | 1 | ok |
| Line | dark | Content | color | oklch(1.000 0.000 0.0) | oklch(1.000 0.000 260.0) | ok |
| Line | dark | Content | font-size | 14 | 14 | ok |
| Line | dark | Content | line-height | 21 | 21 | ok |
| Enclosed | dark | Root | flex-direction | column | column | ok |
| Enclosed | dark | Root | gap | 16 | 16 | ok |
| Enclosed | dark | Root | width | 512 | 512 | ok |
| Enclosed | dark | Root | height (box) | 106 | 106 | ok |
| Enclosed | dark | List | height (box) | 48 | 48 | ok |
| Enclosed | dark | List | align-self | start | start | ok |
| Enclosed | dark | List | gap | 4 | 4 | ok |
| Enclosed | dark | List | padding | 4 | 4 | ok |
| Enclosed | dark | List | background | oklch(0.411 0.015 259.8) | oklch(0.411 0.015 259.8) | ok |
| Enclosed | dark | List | radius | 6 | 6 | ok |
| Enclosed | dark | Rule | width (list border) | 0 | 0 | ok |
| Enclosed | dark | Rule | edge | bottom 0px | bottom border | ok |
| Enclosed | dark | List | trigger count | 4 | 4 | ok |
| Enclosed | dark | Triggers ×4 | height | 40 | 40 | ok |
| Enclosed | dark | Triggers ×4 | height (box) | 40 | 40 | ok |
| Enclosed | dark | Triggers ×4 | padding-inline | 16 | 16 | ok |
| Enclosed | dark | Triggers ×4 | gap | 8 | 8 | ok |
| Enclosed | dark | Triggers ×4 | justify-content | center | center | ok |
| Enclosed | dark | Triggers ×4 | radius TL/TR/BR/BL | 6/6/6/6 | 6/6/6/6 | ok |
| Enclosed | dark | Triggers ×4 | border-bottom-width | 0 | 0 | ok |
| Enclosed | dark | Triggers ×4 | background | oklch(0.320 0.012 258.4) / transparent / transparent / transparent | oklch(0.320 0.012 258.4) / transparent / transparent / transparent | ok |
| Enclosed | dark | Triggers ×4 | box-shadow | oklch(0.000 0.000 0.0 / 0.302) 0 1 2 0 / none / none / none | oklch(0.000 0.000 0.0 / 0.300) 0 1 2 0 / none / none / none | ok |
| Enclosed | dark | Triggers ×4 | outline | none | none | ok |
| Enclosed | dark | Triggers ×4 | label color | oklch(1.000 0.000 0.0) / oklch(0.869 0.011 261.8) / oklch(0.869 0.011 261.8) / oklch(0.504 0.015 255.6) | oklch(1.000 0.000 260.0) / oklch(0.869 0.011 261.8) / oklch(0.869 0.011 261.8) / oklch(0.504 0.015 255.6) | ok |
| Enclosed | dark | Triggers ×4 | font-size | 14 | 14 | ok |
| Enclosed | dark | Triggers ×4 | font-weight | 500 | 500 | ok |
| Enclosed | dark | Triggers ×4 | line-height | 21 | 21 | ok |
| Enclosed | dark | Triggers ×4 | font-family | Geist | Geist | ok |
| Enclosed | dark | Content | height (box) | 42 | 42 | ok |
| Enclosed | dark | Content | width (box) | 512 | 512 | ok |
| Enclosed | dark | Content | radius | 6 | 6 | ok |
| Enclosed | dark | Content | outline | none | none | ok |
| Enclosed | dark | Content | paragraphs | 1 | 1 | ok |
| Enclosed | dark | Content | color | oklch(1.000 0.000 0.0) | oklch(1.000 0.000 260.0) | ok |
| Enclosed | dark | Content | font-size | 14 | 14 | ok |
| Enclosed | dark | Content | line-height | 21 | 21 | ok |
| Hover · line | dark | Root | flex-direction | column | column | ok |
| Hover · line | dark | Root | gap | 16 | 16 | ok |
| Hover · line | dark | Root | width | 512 | 512 | ok |
| Hover · line | dark | Root | height (box) | 98 | 98 | ok |
| Hover · line | dark | List | height (box) | 40 | 40 | ok |
| Hover · line | dark | List | width (box) | 512 | 512 | ok |
| Hover · line | dark | List | align-self | stretch | stretch | ok |
| Hover · line | dark | List | gap | 0 | 0 | ok |
| Hover · line | dark | List | padding | 0 | 0 | ok |
| Hover · line | dark | List | background | transparent | transparent | ok |
| Hover · line | dark | List | radius | 0 | 0 | ok |
| Hover · line | dark | Rule | width (list border) | 1 | 1 | ok |
| Hover · line | dark | Rule | color | oklch(0.411 0.015 259.8) | oklch(0.411 0.015 259.8) | ok |
| Hover · line | dark | Rule | edge | bottom 0px | bottom border | ok |
| Hover · line | dark | List | trigger count | 4 | 4 | ok |
| Hover · line | dark | Triggers ×4 | height | 40 | 40 | ok |
| Hover · line | dark | Triggers ×4 | height (box) | 40 | 40 | ok |
| Hover · line | dark | Triggers ×4 | padding-inline | 16 | 16 | ok |
| Hover · line | dark | Triggers ×4 | gap | 8 | 8 | ok |
| Hover · line | dark | Triggers ×4 | justify-content | center | center | ok |
| Hover · line | dark | Triggers ×4 | radius TL/TR/BR/BL | 6/6/0/0 | 6/6/0/0 | ok |
| Hover · line | dark | Triggers ×4 | border-bottom-width | 2 | 2 | ok |
| Hover · line | dark | Triggers ×4 | border-bottom-color | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | ok |
| Hover · line | dark | Triggers ×4 | outer edge vs list edge | 0 | 0 | ok |
| Hover · line | dark | Triggers ×4 | background | transparent | transparent | ok |
| Hover · line | dark | Triggers ×4 | box-shadow | none | none | ok |
| Hover · line | dark | Triggers ×4 | outline | none | none | ok |
| Hover · line | dark | Triggers ×4 | label color | oklch(1.000 0.000 0.0) / oklch(1.000 0.000 0.0) / oklch(1.000 0.000 0.0) / oklch(0.504 0.015 255.6) | oklch(1.000 0.000 260.0) / oklch(1.000 0.000 260.0) / oklch(1.000 0.000 260.0) / oklch(0.504 0.015 255.6) | ok |
| Hover · line | dark | Triggers ×4 | font-size | 14 | 14 | ok |
| Hover · line | dark | Triggers ×4 | font-weight | 500 | 500 | ok |
| Hover · line | dark | Triggers ×4 | line-height | 21 | 21 | ok |
| Hover · line | dark | Triggers ×4 | font-family | Geist | Geist | ok |
| Hover · line | dark | Content | height (box) | 42 | 42 | ok |
| Hover · line | dark | Content | width (box) | 512 | 512 | ok |
| Hover · line | dark | Content | radius | 6 | 6 | ok |
| Hover · line | dark | Content | outline | none | none | ok |
| Hover · line | dark | Content | paragraphs | 1 | 1 | ok |
| Hover · line | dark | Content | color | oklch(1.000 0.000 0.0) | oklch(1.000 0.000 260.0) | ok |
| Hover · line | dark | Content | font-size | 14 | 14 | ok |
| Hover · line | dark | Content | line-height | 21 | 21 | ok |
| Hover · enclosed | dark | Root | flex-direction | column | column | ok |
| Hover · enclosed | dark | Root | gap | 16 | 16 | ok |
| Hover · enclosed | dark | Root | width | 512 | 512 | ok |
| Hover · enclosed | dark | Root | height (box) | 106 | 106 | ok |
| Hover · enclosed | dark | List | height (box) | 48 | 48 | ok |
| Hover · enclosed | dark | List | align-self | start | start | ok |
| Hover · enclosed | dark | List | gap | 4 | 4 | ok |
| Hover · enclosed | dark | List | padding | 4 | 4 | ok |
| Hover · enclosed | dark | List | background | oklch(0.411 0.015 259.8) | oklch(0.411 0.015 259.8) | ok |
| Hover · enclosed | dark | List | radius | 6 | 6 | ok |
| Hover · enclosed | dark | Rule | width (list border) | 0 | 0 | ok |
| Hover · enclosed | dark | Rule | edge | bottom 0px | bottom border | ok |
| Hover · enclosed | dark | List | trigger count | 4 | 4 | ok |
| Hover · enclosed | dark | Triggers ×4 | height | 40 | 40 | ok |
| Hover · enclosed | dark | Triggers ×4 | height (box) | 40 | 40 | ok |
| Hover · enclosed | dark | Triggers ×4 | padding-inline | 16 | 16 | ok |
| Hover · enclosed | dark | Triggers ×4 | gap | 8 | 8 | ok |
| Hover · enclosed | dark | Triggers ×4 | justify-content | center | center | ok |
| Hover · enclosed | dark | Triggers ×4 | radius TL/TR/BR/BL | 6/6/6/6 | 6/6/6/6 | ok |
| Hover · enclosed | dark | Triggers ×4 | border-bottom-width | 0 | 0 | ok |
| Hover · enclosed | dark | Triggers ×4 | background | oklch(0.320 0.012 258.4) / transparent / transparent / transparent | oklch(0.320 0.012 258.4) / transparent / transparent / transparent | ok |
| Hover · enclosed | dark | Triggers ×4 | box-shadow | oklch(0.000 0.000 0.0 / 0.302) 0 1 2 0 / none / none / none | oklch(0.000 0.000 0.0 / 0.300) 0 1 2 0 / none / none / none | ok |
| Hover · enclosed | dark | Triggers ×4 | outline | none | none | ok |
| Hover · enclosed | dark | Triggers ×4 | label color | oklch(1.000 0.000 0.0) / oklch(1.000 0.000 0.0) / oklch(1.000 0.000 0.0) / oklch(0.504 0.015 255.6) | oklch(1.000 0.000 260.0) / oklch(1.000 0.000 260.0) / oklch(1.000 0.000 260.0) / oklch(0.504 0.015 255.6) | ok |
| Hover · enclosed | dark | Triggers ×4 | font-size | 14 | 14 | ok |
| Hover · enclosed | dark | Triggers ×4 | font-weight | 500 | 500 | ok |
| Hover · enclosed | dark | Triggers ×4 | line-height | 21 | 21 | ok |
| Hover · enclosed | dark | Triggers ×4 | font-family | Geist | Geist | ok |
| Hover · enclosed | dark | Content | height (box) | 42 | 42 | ok |
| Hover · enclosed | dark | Content | width (box) | 512 | 512 | ok |
| Hover · enclosed | dark | Content | radius | 6 | 6 | ok |
| Hover · enclosed | dark | Content | outline | none | none | ok |
| Hover · enclosed | dark | Content | paragraphs | 1 | 1 | ok |
| Hover · enclosed | dark | Content | color | oklch(1.000 0.000 0.0) | oklch(1.000 0.000 260.0) | ok |
| Hover · enclosed | dark | Content | font-size | 14 | 14 | ok |
| Hover · enclosed | dark | Content | line-height | 21 | 21 | ok |
| FocusVisible · line | dark | Root | flex-direction | column | column | ok |
| FocusVisible · line | dark | Root | gap | 16 | 16 | ok |
| FocusVisible · line | dark | Root | width | 512 | 512 | ok |
| FocusVisible · line | dark | Root | height (box) | 98 | 98 | ok |
| FocusVisible · line | dark | List | height (box) | 40 | 40 | ok |
| FocusVisible · line | dark | List | width (box) | 512 | 512 | ok |
| FocusVisible · line | dark | List | align-self | stretch | stretch | ok |
| FocusVisible · line | dark | List | gap | 0 | 0 | ok |
| FocusVisible · line | dark | List | padding | 0 | 0 | ok |
| FocusVisible · line | dark | List | background | transparent | transparent | ok |
| FocusVisible · line | dark | List | radius | 0 | 0 | ok |
| FocusVisible · line | dark | Rule | width (list border) | 1 | 1 | ok |
| FocusVisible · line | dark | Rule | color | oklch(0.411 0.015 259.8) | oklch(0.411 0.015 259.8) | ok |
| FocusVisible · line | dark | Rule | edge | bottom 0px | bottom border | ok |
| FocusVisible · line | dark | List | trigger count | 4 | 4 | ok |
| FocusVisible · line | dark | Triggers ×4 | height | 40 | 40 | ok |
| FocusVisible · line | dark | Triggers ×4 | height (box) | 40 | 40 | ok |
| FocusVisible · line | dark | Triggers ×4 | padding-inline | 16 | 16 | ok |
| FocusVisible · line | dark | Triggers ×4 | gap | 8 | 8 | ok |
| FocusVisible · line | dark | Triggers ×4 | justify-content | center | center | ok |
| FocusVisible · line | dark | Triggers ×4 | radius TL/TR/BR/BL | 6/6/0/0 | 6/6/0/0 | ok |
| FocusVisible · line | dark | Triggers ×4 | border-bottom-width | 2 | 2 | ok |
| FocusVisible · line | dark | Triggers ×4 | border-bottom-color | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | ok |
| FocusVisible · line | dark | Triggers ×4 | outer edge vs list edge | 0 | 0 | ok |
| FocusVisible · line | dark | Triggers ×4 | background | transparent | transparent | ok |
| FocusVisible · line | dark | Triggers ×4 | box-shadow | none | none | ok |
| FocusVisible · line | dark | Triggers ×4 | outline | 2px solid oklch(0.730 0.141 258.0), offset 2px | 2px solid oklch(0.730 0.141 258.0), offset 2px | ok |
| FocusVisible · line | dark | Triggers ×4 | label color | oklch(1.000 0.000 0.0) / oklch(0.869 0.011 261.8) / oklch(0.869 0.011 261.8) / oklch(0.504 0.015 255.6) | oklch(1.000 0.000 260.0) / oklch(0.869 0.011 261.8) / oklch(0.869 0.011 261.8) / oklch(0.504 0.015 255.6) | ok |
| FocusVisible · line | dark | Triggers ×4 | font-size | 14 | 14 | ok |
| FocusVisible · line | dark | Triggers ×4 | font-weight | 500 | 500 | ok |
| FocusVisible · line | dark | Triggers ×4 | line-height | 21 | 21 | ok |
| FocusVisible · line | dark | Triggers ×4 | font-family | Geist | Geist | ok |
| FocusVisible · line | dark | Content | height (box) | 42 | 42 | ok |
| FocusVisible · line | dark | Content | width (box) | 512 | 512 | ok |
| FocusVisible · line | dark | Content | radius | 6 | 6 | ok |
| FocusVisible · line | dark | Content | outline | 2px solid oklch(0.730 0.141 258.0), offset 2px | 2px solid oklch(0.730 0.141 258.0), offset 2px | ok |
| FocusVisible · line | dark | Content | paragraphs | 1 | 1 | ok |
| FocusVisible · line | dark | Content | color | oklch(1.000 0.000 0.0) | oklch(1.000 0.000 260.0) | ok |
| FocusVisible · line | dark | Content | font-size | 14 | 14 | ok |
| FocusVisible · line | dark | Content | line-height | 21 | 21 | ok |
| FocusVisible · enclosed | dark | Root | flex-direction | column | column | ok |
| FocusVisible · enclosed | dark | Root | gap | 16 | 16 | ok |
| FocusVisible · enclosed | dark | Root | width | 512 | 512 | ok |
| FocusVisible · enclosed | dark | Root | height (box) | 106 | 106 | ok |
| FocusVisible · enclosed | dark | List | height (box) | 48 | 48 | ok |
| FocusVisible · enclosed | dark | List | align-self | start | start | ok |
| FocusVisible · enclosed | dark | List | gap | 4 | 4 | ok |
| FocusVisible · enclosed | dark | List | padding | 4 | 4 | ok |
| FocusVisible · enclosed | dark | List | background | oklch(0.411 0.015 259.8) | oklch(0.411 0.015 259.8) | ok |
| FocusVisible · enclosed | dark | List | radius | 6 | 6 | ok |
| FocusVisible · enclosed | dark | Rule | width (list border) | 0 | 0 | ok |
| FocusVisible · enclosed | dark | Rule | edge | bottom 0px | bottom border | ok |
| FocusVisible · enclosed | dark | List | trigger count | 4 | 4 | ok |
| FocusVisible · enclosed | dark | Triggers ×4 | height | 40 | 40 | ok |
| FocusVisible · enclosed | dark | Triggers ×4 | height (box) | 40 | 40 | ok |
| FocusVisible · enclosed | dark | Triggers ×4 | padding-inline | 16 | 16 | ok |
| FocusVisible · enclosed | dark | Triggers ×4 | gap | 8 | 8 | ok |
| FocusVisible · enclosed | dark | Triggers ×4 | justify-content | center | center | ok |
| FocusVisible · enclosed | dark | Triggers ×4 | radius TL/TR/BR/BL | 6/6/6/6 | 6/6/6/6 | ok |
| FocusVisible · enclosed | dark | Triggers ×4 | border-bottom-width | 0 | 0 | ok |
| FocusVisible · enclosed | dark | Triggers ×4 | background | oklch(0.320 0.012 258.4) / transparent / transparent / transparent | oklch(0.320 0.012 258.4) / transparent / transparent / transparent | ok |
| FocusVisible · enclosed | dark | Triggers ×4 | box-shadow | oklch(0.000 0.000 0.0 / 0.302) 0 1 2 0 / none / none / none | oklch(0.000 0.000 0.0 / 0.300) 0 1 2 0 / none / none / none | ok |
| FocusVisible · enclosed | dark | Triggers ×4 | outline | 2px solid oklch(0.730 0.141 258.0), offset 2px | 2px solid oklch(0.730 0.141 258.0), offset 2px | ok |
| FocusVisible · enclosed | dark | Triggers ×4 | label color | oklch(1.000 0.000 0.0) / oklch(0.869 0.011 261.8) / oklch(0.869 0.011 261.8) / oklch(0.504 0.015 255.6) | oklch(1.000 0.000 260.0) / oklch(0.869 0.011 261.8) / oklch(0.869 0.011 261.8) / oklch(0.504 0.015 255.6) | ok |
| FocusVisible · enclosed | dark | Triggers ×4 | font-size | 14 | 14 | ok |
| FocusVisible · enclosed | dark | Triggers ×4 | font-weight | 500 | 500 | ok |
| FocusVisible · enclosed | dark | Triggers ×4 | line-height | 21 | 21 | ok |
| FocusVisible · enclosed | dark | Triggers ×4 | font-family | Geist | Geist | ok |
| FocusVisible · enclosed | dark | Content | height (box) | 42 | 42 | ok |
| FocusVisible · enclosed | dark | Content | width (box) | 512 | 512 | ok |
| FocusVisible · enclosed | dark | Content | radius | 6 | 6 | ok |
| FocusVisible · enclosed | dark | Content | outline | 2px solid oklch(0.730 0.141 258.0), offset 2px | 2px solid oklch(0.730 0.141 258.0), offset 2px | ok |
| FocusVisible · enclosed | dark | Content | paragraphs | 1 | 1 | ok |
| FocusVisible · enclosed | dark | Content | color | oklch(1.000 0.000 0.0) | oklch(1.000 0.000 260.0) | ok |
| FocusVisible · enclosed | dark | Content | font-size | 14 | 14 | ok |
| FocusVisible · enclosed | dark | Content | line-height | 21 | 21 | ok |
| SecondSelected | dark | Root | flex-direction | column | column | ok |
| SecondSelected | dark | Root | gap | 16 | 16 | ok |
| SecondSelected | dark | Root | width | 512 | 512 | ok |
| SecondSelected | dark | Root | height (box) | 77 | 77 | ok |
| SecondSelected | dark | List | height (box) | 40 | 40 | ok |
| SecondSelected | dark | List | width (box) | 512 | 512 | ok |
| SecondSelected | dark | List | align-self | stretch | stretch | ok |
| SecondSelected | dark | List | gap | 0 | 0 | ok |
| SecondSelected | dark | List | padding | 0 | 0 | ok |
| SecondSelected | dark | List | background | transparent | transparent | ok |
| SecondSelected | dark | List | radius | 0 | 0 | ok |
| SecondSelected | dark | Rule | width (list border) | 1 | 1 | ok |
| SecondSelected | dark | Rule | color | oklch(0.411 0.015 259.8) | oklch(0.411 0.015 259.8) | ok |
| SecondSelected | dark | Rule | edge | bottom 0px | bottom border | ok |
| SecondSelected | dark | List | trigger count | 4 | 4 | ok |
| SecondSelected | dark | Triggers ×4 | height | 40 | 40 | ok |
| SecondSelected | dark | Triggers ×4 | height (box) | 40 | 40 | ok |
| SecondSelected | dark | Triggers ×4 | padding-inline | 16 | 16 | ok |
| SecondSelected | dark | Triggers ×4 | gap | 8 | 8 | ok |
| SecondSelected | dark | Triggers ×4 | justify-content | center | center | ok |
| SecondSelected | dark | Triggers ×4 | radius TL/TR/BR/BL | 6/6/0/0 | 6/6/0/0 | ok |
| SecondSelected | dark | Triggers ×4 | border-bottom-width | 2 | 2 | ok |
| SecondSelected | dark | Triggers ×4 | border-bottom-color | transparent / oklch(0.730 0.141 258.0) / transparent / transparent | transparent / oklch(0.730 0.141 258.0) / transparent / transparent | ok |
| SecondSelected | dark | Triggers ×4 | outer edge vs list edge | 0 | 0 | ok |
| SecondSelected | dark | Triggers ×4 | background | transparent | transparent | ok |
| SecondSelected | dark | Triggers ×4 | box-shadow | none | none | ok |
| SecondSelected | dark | Triggers ×4 | outline | none | none | ok |
| SecondSelected | dark | Triggers ×4 | label color | oklch(0.869 0.011 261.8) / oklch(1.000 0.000 0.0) / oklch(0.869 0.011 261.8) / oklch(0.504 0.015 255.6) | oklch(0.869 0.011 261.8) / oklch(1.000 0.000 260.0) / oklch(0.869 0.011 261.8) / oklch(0.504 0.015 255.6) | ok |
| SecondSelected | dark | Triggers ×4 | font-size | 14 | 14 | ok |
| SecondSelected | dark | Triggers ×4 | font-weight | 500 | 500 | ok |
| SecondSelected | dark | Triggers ×4 | line-height | 21 | 21 | ok |
| SecondSelected | dark | Triggers ×4 | font-family | Geist | Geist | ok |
| SecondSelected | dark | Content | height (box) | 21 | 21 | ok |
| SecondSelected | dark | Content | width (box) | 512 | 512 | ok |
| SecondSelected | dark | Content | radius | 6 | 6 | ok |
| SecondSelected | dark | Content | outline | none | none | ok |
| SecondSelected | dark | Content | paragraphs | 1 | 1 | ok |
| SecondSelected | dark | Content | color | oklch(1.000 0.000 0.0) | oklch(1.000 0.000 260.0) | ok |
| SecondSelected | dark | Content | font-size | 14 | 14 | ok |
| SecondSelected | dark | Content | line-height | 21 | 21 | ok |
| ManualActivation | dark | Root | flex-direction | column | column | ok |
| ManualActivation | dark | Root | gap | 16 | 16 | ok |
| ManualActivation | dark | Root | width | 512 | 512 | ok |
| ManualActivation | dark | Root | height (box) | 98 | 98 | ok |
| ManualActivation | dark | List | height (box) | 40 | 40 | ok |
| ManualActivation | dark | List | width (box) | 512 | 512 | ok |
| ManualActivation | dark | List | align-self | stretch | stretch | ok |
| ManualActivation | dark | List | gap | 0 | 0 | ok |
| ManualActivation | dark | List | padding | 0 | 0 | ok |
| ManualActivation | dark | List | background | transparent | transparent | ok |
| ManualActivation | dark | List | radius | 0 | 0 | ok |
| ManualActivation | dark | Rule | width (list border) | 1 | 1 | ok |
| ManualActivation | dark | Rule | color | oklch(0.411 0.015 259.8) | oklch(0.411 0.015 259.8) | ok |
| ManualActivation | dark | Rule | edge | bottom 0px | bottom border | ok |
| ManualActivation | dark | List | trigger count | 4 | 4 | ok |
| ManualActivation | dark | Triggers ×4 | height | 40 | 40 | ok |
| ManualActivation | dark | Triggers ×4 | height (box) | 40 | 40 | ok |
| ManualActivation | dark | Triggers ×4 | padding-inline | 16 | 16 | ok |
| ManualActivation | dark | Triggers ×4 | gap | 8 | 8 | ok |
| ManualActivation | dark | Triggers ×4 | justify-content | center | center | ok |
| ManualActivation | dark | Triggers ×4 | radius TL/TR/BR/BL | 6/6/0/0 | 6/6/0/0 | ok |
| ManualActivation | dark | Triggers ×4 | border-bottom-width | 2 | 2 | ok |
| ManualActivation | dark | Triggers ×4 | border-bottom-color | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | ok |
| ManualActivation | dark | Triggers ×4 | outer edge vs list edge | 0 | 0 | ok |
| ManualActivation | dark | Triggers ×4 | background | transparent | transparent | ok |
| ManualActivation | dark | Triggers ×4 | box-shadow | none | none | ok |
| ManualActivation | dark | Triggers ×4 | outline | none / 2px solid oklch(0.730 0.141 258.0), offset 2px / none / none | none / 2px solid oklch(0.730 0.141 258.0), offset 2px / none / none | ok |
| ManualActivation | dark | Triggers ×4 | label color | oklch(1.000 0.000 0.0) / oklch(0.869 0.011 261.8) / oklch(0.869 0.011 261.8) / oklch(0.504 0.015 255.6) | oklch(1.000 0.000 260.0) / oklch(0.869 0.011 261.8) / oklch(0.869 0.011 261.8) / oklch(0.504 0.015 255.6) | ok |
| ManualActivation | dark | Triggers ×4 | font-size | 14 | 14 | ok |
| ManualActivation | dark | Triggers ×4 | font-weight | 500 | 500 | ok |
| ManualActivation | dark | Triggers ×4 | line-height | 21 | 21 | ok |
| ManualActivation | dark | Triggers ×4 | font-family | Geist | Geist | ok |
| ManualActivation | dark | Content | height (box) | 42 | 42 | ok |
| ManualActivation | dark | Content | width (box) | 512 | 512 | ok |
| ManualActivation | dark | Content | radius | 6 | 6 | ok |
| ManualActivation | dark | Content | outline | none | none | ok |
| ManualActivation | dark | Content | paragraphs | 1 | 1 | ok |
| ManualActivation | dark | Content | color | oklch(1.000 0.000 0.0) | oklch(1.000 0.000 260.0) | ok |
| ManualActivation | dark | Content | font-size | 14 | 14 | ok |
| ManualActivation | dark | Content | line-height | 21 | 21 | ok |
| Vertical | dark | Root | flex-direction | row | row | ok |
| Vertical | dark | Root | gap | 24 | 24 | ok |
| Vertical | dark | Root | width | 512 | 512 | ok |
| Vertical | dark | Root | height (box) | 160 | 160 | ok |
| Vertical | dark | List | height (box) | 160 | 160 | ok |
| Vertical | dark | List | align-self | stretch | stretch | ok |
| Vertical | dark | List | gap | 0 | 0 | ok |
| Vertical | dark | List | padding | 0 | 0 | ok |
| Vertical | dark | List | background | transparent | transparent | ok |
| Vertical | dark | List | radius | 0 | 0 | ok |
| Vertical | dark | Rule | width (list border) | 1 | 1 | ok |
| Vertical | dark | Rule | color | oklch(0.411 0.015 259.8) | oklch(0.411 0.015 259.8) | ok |
| Vertical | dark | Rule | edge | right 0px | right border | ok |
| Vertical | dark | List | trigger count | 4 | 4 | ok |
| Vertical | dark | Triggers ×4 | height | 40 | 40 | ok |
| Vertical | dark | Triggers ×4 | height (box) | 40 | 40 | ok |
| Vertical | dark | Triggers ×4 | padding-inline | 16 | 16 | ok |
| Vertical | dark | Triggers ×4 | gap | 8 | 8 | ok |
| Vertical | dark | Triggers ×4 | justify-content | start | flow-start | ok |
| Vertical | dark | Triggers ×4 | radius TL/TR/BR/BL | 6/0/0/6 | 6/0/0/6 | ok |
| Vertical | dark | Triggers ×4 | border-right-width | 2 | 2 | ok |
| Vertical | dark | Triggers ×4 | border-right-color | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | ok |
| Vertical | dark | Triggers ×4 | outer edge vs list edge | 0 | 0 | ok |
| Vertical | dark | Triggers ×4 | background | transparent | transparent | ok |
| Vertical | dark | Triggers ×4 | box-shadow | none | none | ok |
| Vertical | dark | Triggers ×4 | outline | none | none | ok |
| Vertical | dark | Triggers ×4 | label color | oklch(1.000 0.000 0.0) / oklch(0.869 0.011 261.8) / oklch(0.869 0.011 261.8) / oklch(0.504 0.015 255.6) | oklch(1.000 0.000 260.0) / oklch(0.869 0.011 261.8) / oklch(0.869 0.011 261.8) / oklch(0.504 0.015 255.6) | ok |
| Vertical | dark | Triggers ×4 | font-size | 14 | 14 | ok |
| Vertical | dark | Triggers ×4 | font-weight | 500 | 500 | ok |
| Vertical | dark | Triggers ×4 | line-height | 21 | 21 | ok |
| Vertical | dark | Triggers ×4 | font-family | Geist | Geist | ok |
| Vertical | dark | Content | height (box) | 160 | 160 | ok |
| Vertical | dark | Content | radius | 6 | 6 | ok |
| Vertical | dark | Content | outline | none | none | ok |
| Vertical | dark | Content | paragraphs | 1 | 1 | ok |
| Vertical | dark | Content | color | oklch(1.000 0.000 0.0) | oklch(1.000 0.000 260.0) | ok |
| Vertical | dark | Content | font-size | 14 | 14 | ok |
| Vertical | dark | Content | line-height | 21 | 21 | ok |
| VerticalEnclosed | dark | Root | flex-direction | row | row | ok |
| VerticalEnclosed | dark | Root | gap | 24 | 24 | ok |
| VerticalEnclosed | dark | Root | width | 512 | 512 | ok |
| VerticalEnclosed | dark | Root | height (box) | 180 | 180 | ok |
| VerticalEnclosed | dark | List | height (box) | 180 | 180 | ok |
| VerticalEnclosed | dark | List | align-self | start | start | ok |
| VerticalEnclosed | dark | List | gap | 4 | 4 | ok |
| VerticalEnclosed | dark | List | padding | 4 | 4 | ok |
| VerticalEnclosed | dark | List | background | oklch(0.411 0.015 259.8) | oklch(0.411 0.015 259.8) | ok |
| VerticalEnclosed | dark | List | radius | 6 | 6 | ok |
| VerticalEnclosed | dark | Rule | width (list border) | 0 | 0 | ok |
| VerticalEnclosed | dark | Rule | edge | right 0px | right border | ok |
| VerticalEnclosed | dark | List | trigger count | 4 | 4 | ok |
| VerticalEnclosed | dark | Triggers ×4 | height | 40 | 40 | ok |
| VerticalEnclosed | dark | Triggers ×4 | height (box) | 40 | 40 | ok |
| VerticalEnclosed | dark | Triggers ×4 | padding-inline | 16 | 16 | ok |
| VerticalEnclosed | dark | Triggers ×4 | gap | 8 | 8 | ok |
| VerticalEnclosed | dark | Triggers ×4 | justify-content | start | flow-start | ok |
| VerticalEnclosed | dark | Triggers ×4 | radius TL/TR/BR/BL | 6/6/6/6 | 6/6/6/6 | ok |
| VerticalEnclosed | dark | Triggers ×4 | border-right-width | 0 | 0 | ok |
| VerticalEnclosed | dark | Triggers ×4 | background | oklch(0.320 0.012 258.4) / transparent / transparent / transparent | oklch(0.320 0.012 258.4) / transparent / transparent / transparent | ok |
| VerticalEnclosed | dark | Triggers ×4 | box-shadow | oklch(0.000 0.000 0.0 / 0.302) 0 1 2 0 / none / none / none | oklch(0.000 0.000 0.0 / 0.300) 0 1 2 0 / none / none / none | ok |
| VerticalEnclosed | dark | Triggers ×4 | outline | none | none | ok |
| VerticalEnclosed | dark | Triggers ×4 | label color | oklch(1.000 0.000 0.0) / oklch(0.869 0.011 261.8) / oklch(0.869 0.011 261.8) / oklch(0.504 0.015 255.6) | oklch(1.000 0.000 260.0) / oklch(0.869 0.011 261.8) / oklch(0.869 0.011 261.8) / oklch(0.504 0.015 255.6) | ok |
| VerticalEnclosed | dark | Triggers ×4 | font-size | 14 | 14 | ok |
| VerticalEnclosed | dark | Triggers ×4 | font-weight | 500 | 500 | ok |
| VerticalEnclosed | dark | Triggers ×4 | line-height | 21 | 21 | ok |
| VerticalEnclosed | dark | Triggers ×4 | font-family | Geist | Geist | ok |
| VerticalEnclosed | dark | Content | height (box) | 180 | 180 | ok |
| VerticalEnclosed | dark | Content | radius | 6 | 6 | ok |
| VerticalEnclosed | dark | Content | outline | none | none | ok |
| VerticalEnclosed | dark | Content | paragraphs | 1 | 1 | ok |
| VerticalEnclosed | dark | Content | color | oklch(1.000 0.000 0.0) | oklch(1.000 0.000 260.0) | ok |
| VerticalEnclosed | dark | Content | font-size | 14 | 14 | ok |
| VerticalEnclosed | dark | Content | line-height | 21 | 21 | ok |
| VerticalTallPanel · line | dark | Root | flex-direction | row | row | ok |
| VerticalTallPanel · line | dark | Root | gap | 24 | 24 | ok |
| VerticalTallPanel · line | dark | Root | width | 512 | 512 | ok |
| VerticalTallPanel · line | dark | Root | height (box) | 189 | 189 | ok |
| VerticalTallPanel · line | dark | List | height (box) | 189 | 189 | ok |
| VerticalTallPanel · line | dark | List | align-self | stretch | stretch | ok |
| VerticalTallPanel · line | dark | List | gap | 0 | 0 | ok |
| VerticalTallPanel · line | dark | List | padding | 0 | 0 | ok |
| VerticalTallPanel · line | dark | List | background | transparent | transparent | ok |
| VerticalTallPanel · line | dark | List | radius | 0 | 0 | ok |
| VerticalTallPanel · line | dark | Rule | width (list border) | 1 | 1 | ok |
| VerticalTallPanel · line | dark | Rule | color | oklch(0.411 0.015 259.8) | oklch(0.411 0.015 259.8) | ok |
| VerticalTallPanel · line | dark | Rule | edge | right 0px | right border | ok |
| VerticalTallPanel · line | dark | List | trigger count | 2 | 2 | ok |
| VerticalTallPanel · line | dark | Triggers ×2 | height | 40 | 40 | ok |
| VerticalTallPanel · line | dark | Triggers ×2 | height (box) | 40 | 40 | ok |
| VerticalTallPanel · line | dark | Triggers ×2 | padding-inline | 16 | 16 | ok |
| VerticalTallPanel · line | dark | Triggers ×2 | gap | 8 | 8 | ok |
| VerticalTallPanel · line | dark | Triggers ×2 | justify-content | start | flow-start | ok |
| VerticalTallPanel · line | dark | Triggers ×2 | radius TL/TR/BR/BL | 6/0/0/6 | 6/0/0/6 | ok |
| VerticalTallPanel · line | dark | Triggers ×2 | border-right-width | 2 | 2 | ok |
| VerticalTallPanel · line | dark | Triggers ×2 | border-right-color | oklch(0.730 0.141 258.0) / transparent | oklch(0.730 0.141 258.0) / transparent | ok |
| VerticalTallPanel · line | dark | Triggers ×2 | outer edge vs list edge | 0 | 0 | ok |
| VerticalTallPanel · line | dark | Triggers ×2 | background | transparent | transparent | ok |
| VerticalTallPanel · line | dark | Triggers ×2 | box-shadow | none | none | ok |
| VerticalTallPanel · line | dark | Triggers ×2 | outline | none | none | ok |
| VerticalTallPanel · line | dark | Triggers ×2 | label color | oklch(1.000 0.000 0.0) / oklch(0.869 0.011 261.8) | oklch(1.000 0.000 260.0) / oklch(0.869 0.011 261.8) | ok |
| VerticalTallPanel · line | dark | Triggers ×2 | font-size | 14 | 14 | ok |
| VerticalTallPanel · line | dark | Triggers ×2 | font-weight | 500 | 500 | ok |
| VerticalTallPanel · line | dark | Triggers ×2 | line-height | 21 | 21 | ok |
| VerticalTallPanel · line | dark | Triggers ×2 | font-family | Geist | Geist | ok |
| VerticalTallPanel · line | dark | Content | height (box) | 189 | 189 | ok |
| VerticalTallPanel · line | dark | Content | radius | 6 | 6 | ok |
| VerticalTallPanel · line | dark | Content | outline | none | none | ok |
| VerticalTallPanel · line | dark | Content | paragraphs | 5 | 5 | ok |
| VerticalTallPanel · line | dark | Content p1 | color | oklch(1.000 0.000 0.0) | oklch(1.000 0.000 260.0) | ok |
| VerticalTallPanel · line | dark | Content p1 | font-size | 14 | 14 | ok |
| VerticalTallPanel · line | dark | Content p1 | line-height | 21 | 21 | ok |
| VerticalTallPanel · line | dark | Content p1 | height (box) | 42 | 42 | ok |
| VerticalTallPanel · line | dark | Content p2 | color | oklch(1.000 0.000 0.0) | oklch(1.000 0.000 260.0) | ok |
| VerticalTallPanel · line | dark | Content p2 | font-size | 14 | 14 | ok |
| VerticalTallPanel · line | dark | Content p2 | line-height | 21 | 21 | ok |
| VerticalTallPanel · line | dark | Content p2 | height (box) | 42 | 42 | ok |
| VerticalTallPanel · line | dark | Content p3 | color | oklch(1.000 0.000 0.0) | oklch(1.000 0.000 260.0) | ok |
| VerticalTallPanel · line | dark | Content p3 | font-size | 14 | 14 | ok |
| VerticalTallPanel · line | dark | Content p3 | line-height | 21 | 21 | ok |
| VerticalTallPanel · line | dark | Content p3 | height (box) | 42 | 42 | ok |
| VerticalTallPanel · line | dark | Content p4 | color | oklch(1.000 0.000 0.0) | oklch(1.000 0.000 260.0) | ok |
| VerticalTallPanel · line | dark | Content p4 | font-size | 14 | 14 | ok |
| VerticalTallPanel · line | dark | Content p4 | line-height | 21 | 21 | ok |
| VerticalTallPanel · line | dark | Content p4 | height (box) | 21 | 21 | ok |
| VerticalTallPanel · line | dark | Content p5 | color | oklch(1.000 0.000 0.0) | oklch(1.000 0.000 260.0) | ok |
| VerticalTallPanel · line | dark | Content p5 | font-size | 14 | 14 | ok |
| VerticalTallPanel · line | dark | Content p5 | line-height | 21 | 21 | ok |
| VerticalTallPanel · line | dark | Content p5 | height (box) | 42 | 42 | ok |
| VerticalTallPanel · enclosed | dark | Root | flex-direction | row | row | ok |
| VerticalTallPanel · enclosed | dark | Root | gap | 24 | 24 | ok |
| VerticalTallPanel · enclosed | dark | Root | width | 512 | 512 | ok |
| VerticalTallPanel · enclosed | dark | Root | height (box) | 189 | 189 | ok |
| VerticalTallPanel · enclosed | dark | List | height (box) | 92 | 92 | ok |
| VerticalTallPanel · enclosed | dark | List | align-self | start | start | ok |
| VerticalTallPanel · enclosed | dark | List | gap | 4 | 4 | ok |
| VerticalTallPanel · enclosed | dark | List | padding | 4 | 4 | ok |
| VerticalTallPanel · enclosed | dark | List | background | oklch(0.411 0.015 259.8) | oklch(0.411 0.015 259.8) | ok |
| VerticalTallPanel · enclosed | dark | List | radius | 6 | 6 | ok |
| VerticalTallPanel · enclosed | dark | Rule | width (list border) | 0 | 0 | ok |
| VerticalTallPanel · enclosed | dark | Rule | edge | right 0px | right border | ok |
| VerticalTallPanel · enclosed | dark | List | trigger count | 2 | 2 | ok |
| VerticalTallPanel · enclosed | dark | Triggers ×2 | height | 40 | 40 | ok |
| VerticalTallPanel · enclosed | dark | Triggers ×2 | height (box) | 40 | 40 | ok |
| VerticalTallPanel · enclosed | dark | Triggers ×2 | padding-inline | 16 | 16 | ok |
| VerticalTallPanel · enclosed | dark | Triggers ×2 | gap | 8 | 8 | ok |
| VerticalTallPanel · enclosed | dark | Triggers ×2 | justify-content | start | flow-start | ok |
| VerticalTallPanel · enclosed | dark | Triggers ×2 | radius TL/TR/BR/BL | 6/6/6/6 | 6/6/6/6 | ok |
| VerticalTallPanel · enclosed | dark | Triggers ×2 | border-right-width | 0 | 0 | ok |
| VerticalTallPanel · enclosed | dark | Triggers ×2 | background | oklch(0.320 0.012 258.4) / transparent | oklch(0.320 0.012 258.4) / transparent | ok |
| VerticalTallPanel · enclosed | dark | Triggers ×2 | box-shadow | oklch(0.000 0.000 0.0 / 0.302) 0 1 2 0 / none | oklch(0.000 0.000 0.0 / 0.300) 0 1 2 0 / none | ok |
| VerticalTallPanel · enclosed | dark | Triggers ×2 | outline | none | none | ok |
| VerticalTallPanel · enclosed | dark | Triggers ×2 | label color | oklch(1.000 0.000 0.0) / oklch(0.869 0.011 261.8) | oklch(1.000 0.000 260.0) / oklch(0.869 0.011 261.8) | ok |
| VerticalTallPanel · enclosed | dark | Triggers ×2 | font-size | 14 | 14 | ok |
| VerticalTallPanel · enclosed | dark | Triggers ×2 | font-weight | 500 | 500 | ok |
| VerticalTallPanel · enclosed | dark | Triggers ×2 | line-height | 21 | 21 | ok |
| VerticalTallPanel · enclosed | dark | Triggers ×2 | font-family | Geist | Geist | ok |
| VerticalTallPanel · enclosed | dark | Content | height (box) | 189 | 189 | ok |
| VerticalTallPanel · enclosed | dark | Content | radius | 6 | 6 | ok |
| VerticalTallPanel · enclosed | dark | Content | outline | none | none | ok |
| VerticalTallPanel · enclosed | dark | Content | paragraphs | 5 | 5 | ok |
| VerticalTallPanel · enclosed | dark | Content p1 | color | oklch(1.000 0.000 0.0) | oklch(1.000 0.000 260.0) | ok |
| VerticalTallPanel · enclosed | dark | Content p1 | font-size | 14 | 14 | ok |
| VerticalTallPanel · enclosed | dark | Content p1 | line-height | 21 | 21 | ok |
| VerticalTallPanel · enclosed | dark | Content p1 | height (box) | 42 | 42 | ok |
| VerticalTallPanel · enclosed | dark | Content p2 | color | oklch(1.000 0.000 0.0) | oklch(1.000 0.000 260.0) | ok |
| VerticalTallPanel · enclosed | dark | Content p2 | font-size | 14 | 14 | ok |
| VerticalTallPanel · enclosed | dark | Content p2 | line-height | 21 | 21 | ok |
| VerticalTallPanel · enclosed | dark | Content p2 | height (box) | 42 | 42 | ok |
| VerticalTallPanel · enclosed | dark | Content p3 | color | oklch(1.000 0.000 0.0) | oklch(1.000 0.000 260.0) | ok |
| VerticalTallPanel · enclosed | dark | Content p3 | font-size | 14 | 14 | ok |
| VerticalTallPanel · enclosed | dark | Content p3 | line-height | 21 | 21 | ok |
| VerticalTallPanel · enclosed | dark | Content p3 | height (box) | 42 | 42 | ok |
| VerticalTallPanel · enclosed | dark | Content p4 | color | oklch(1.000 0.000 0.0) | oklch(1.000 0.000 260.0) | ok |
| VerticalTallPanel · enclosed | dark | Content p4 | font-size | 14 | 14 | ok |
| VerticalTallPanel · enclosed | dark | Content p4 | line-height | 21 | 21 | ok |
| VerticalTallPanel · enclosed | dark | Content p4 | height (box) | 21 | 21 | ok |
| VerticalTallPanel · enclosed | dark | Content p5 | color | oklch(1.000 0.000 0.0) | oklch(1.000 0.000 260.0) | ok |
| VerticalTallPanel · enclosed | dark | Content p5 | font-size | 14 | 14 | ok |
| VerticalTallPanel · enclosed | dark | Content p5 | line-height | 21 | 21 | ok |
| VerticalTallPanel · enclosed | dark | Content p5 | height (box) | 42 | 42 | ok |
| Small | dark | Root | flex-direction | column | column | ok |
| Small | dark | Root | gap | 16 | 16 | ok |
| Small | dark | Root | width | 512 | 512 | ok |
| Small | dark | Root | height (box) | 90 | 90 | ok |
| Small | dark | List | height (box) | 32 | 32 | ok |
| Small | dark | List | width (box) | 512 | 512 | ok |
| Small | dark | List | align-self | stretch | stretch | ok |
| Small | dark | List | gap | 0 | 0 | ok |
| Small | dark | List | padding | 0 | 0 | ok |
| Small | dark | List | background | transparent | transparent | ok |
| Small | dark | List | radius | 0 | 0 | ok |
| Small | dark | Rule | width (list border) | 1 | 1 | ok |
| Small | dark | Rule | color | oklch(0.411 0.015 259.8) | oklch(0.411 0.015 259.8) | ok |
| Small | dark | Rule | edge | bottom 0px | bottom border | ok |
| Small | dark | List | trigger count | 4 | 4 | ok |
| Small | dark | Triggers ×4 | height | 32 | 32 | ok |
| Small | dark | Triggers ×4 | height (box) | 32 | 32 | ok |
| Small | dark | Triggers ×4 | padding-inline | 12 | 12 | ok |
| Small | dark | Triggers ×4 | gap | 8 | 8 | ok |
| Small | dark | Triggers ×4 | justify-content | center | center | ok |
| Small | dark | Triggers ×4 | radius TL/TR/BR/BL | 6/6/0/0 | 6/6/0/0 | ok |
| Small | dark | Triggers ×4 | border-bottom-width | 2 | 2 | ok |
| Small | dark | Triggers ×4 | border-bottom-color | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | ok |
| Small | dark | Triggers ×4 | outer edge vs list edge | 0 | 0 | ok |
| Small | dark | Triggers ×4 | background | transparent | transparent | ok |
| Small | dark | Triggers ×4 | box-shadow | none | none | ok |
| Small | dark | Triggers ×4 | outline | none | none | ok |
| Small | dark | Triggers ×4 | label color | oklch(1.000 0.000 0.0) / oklch(0.869 0.011 261.8) / oklch(0.869 0.011 261.8) / oklch(0.504 0.015 255.6) | oklch(1.000 0.000 260.0) / oklch(0.869 0.011 261.8) / oklch(0.869 0.011 261.8) / oklch(0.504 0.015 255.6) | ok |
| Small | dark | Triggers ×4 | font-size | 14 | 14 | ok |
| Small | dark | Triggers ×4 | font-weight | 500 | 500 | ok |
| Small | dark | Triggers ×4 | line-height | 21 | 21 | ok |
| Small | dark | Triggers ×4 | font-family | Geist | Geist | ok |
| Small | dark | Content | height (box) | 42 | 42 | ok |
| Small | dark | Content | width (box) | 512 | 512 | ok |
| Small | dark | Content | radius | 6 | 6 | ok |
| Small | dark | Content | outline | none | none | ok |
| Small | dark | Content | paragraphs | 1 | 1 | ok |
| Small | dark | Content | color | oklch(1.000 0.000 0.0) | oklch(1.000 0.000 260.0) | ok |
| Small | dark | Content | font-size | 14 | 14 | ok |
| Small | dark | Content | line-height | 21 | 21 | ok |
| Line (Sizes, md) | dark | Root | flex-direction | column | column | ok |
| Line (Sizes, md) | dark | Root | gap | 16 | 16 | ok |
| Line (Sizes, md) | dark | Root | width | 512 | 512 | ok |
| Line (Sizes, md) | dark | Root | height (box) | 98 | 98 | ok |
| Line (Sizes, md) | dark | List | height (box) | 40 | 40 | ok |
| Line (Sizes, md) | dark | List | width (box) | 512 | 512 | ok |
| Line (Sizes, md) | dark | List | align-self | stretch | stretch | ok |
| Line (Sizes, md) | dark | List | gap | 0 | 0 | ok |
| Line (Sizes, md) | dark | List | padding | 0 | 0 | ok |
| Line (Sizes, md) | dark | List | background | transparent | transparent | ok |
| Line (Sizes, md) | dark | List | radius | 0 | 0 | ok |
| Line (Sizes, md) | dark | Rule | width (list border) | 1 | 1 | ok |
| Line (Sizes, md) | dark | Rule | color | oklch(0.411 0.015 259.8) | oklch(0.411 0.015 259.8) | ok |
| Line (Sizes, md) | dark | Rule | edge | bottom 0px | bottom border | ok |
| Line (Sizes, md) | dark | List | trigger count | 4 | 4 | ok |
| Line (Sizes, md) | dark | Triggers ×4 | height | 40 | 40 | ok |
| Line (Sizes, md) | dark | Triggers ×4 | height (box) | 40 | 40 | ok |
| Line (Sizes, md) | dark | Triggers ×4 | padding-inline | 16 | 16 | ok |
| Line (Sizes, md) | dark | Triggers ×4 | gap | 8 | 8 | ok |
| Line (Sizes, md) | dark | Triggers ×4 | justify-content | center | center | ok |
| Line (Sizes, md) | dark | Triggers ×4 | radius TL/TR/BR/BL | 6/6/0/0 | 6/6/0/0 | ok |
| Line (Sizes, md) | dark | Triggers ×4 | border-bottom-width | 2 | 2 | ok |
| Line (Sizes, md) | dark | Triggers ×4 | border-bottom-color | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | ok |
| Line (Sizes, md) | dark | Triggers ×4 | outer edge vs list edge | 0 | 0 | ok |
| Line (Sizes, md) | dark | Triggers ×4 | background | transparent | transparent | ok |
| Line (Sizes, md) | dark | Triggers ×4 | box-shadow | none | none | ok |
| Line (Sizes, md) | dark | Triggers ×4 | outline | none | none | ok |
| Line (Sizes, md) | dark | Triggers ×4 | label color | oklch(1.000 0.000 0.0) / oklch(0.869 0.011 261.8) / oklch(0.869 0.011 261.8) / oklch(0.504 0.015 255.6) | oklch(1.000 0.000 260.0) / oklch(0.869 0.011 261.8) / oklch(0.869 0.011 261.8) / oklch(0.504 0.015 255.6) | ok |
| Line (Sizes, md) | dark | Triggers ×4 | font-size | 14 | 14 | ok |
| Line (Sizes, md) | dark | Triggers ×4 | font-weight | 500 | 500 | ok |
| Line (Sizes, md) | dark | Triggers ×4 | line-height | 21 | 21 | ok |
| Line (Sizes, md) | dark | Triggers ×4 | font-family | Geist | Geist | ok |
| Line (Sizes, md) | dark | Content | height (box) | 42 | 42 | ok |
| Line (Sizes, md) | dark | Content | width (box) | 512 | 512 | ok |
| Line (Sizes, md) | dark | Content | radius | 6 | 6 | ok |
| Line (Sizes, md) | dark | Content | outline | none | none | ok |
| Line (Sizes, md) | dark | Content | paragraphs | 1 | 1 | ok |
| Line (Sizes, md) | dark | Content | color | oklch(1.000 0.000 0.0) | oklch(1.000 0.000 260.0) | ok |
| Line (Sizes, md) | dark | Content | font-size | 14 | 14 | ok |
| Line (Sizes, md) | dark | Content | line-height | 21 | 21 | ok |
| Large | dark | Root | flex-direction | column | column | ok |
| Large | dark | Root | gap | 16 | 16 | ok |
| Large | dark | Root | width | 512 | 512 | ok |
| Large | dark | Root | height (box) | 106 | 106 | ok |
| Large | dark | List | height (box) | 48 | 48 | ok |
| Large | dark | List | width (box) | 512 | 512 | ok |
| Large | dark | List | align-self | stretch | stretch | ok |
| Large | dark | List | gap | 0 | 0 | ok |
| Large | dark | List | padding | 0 | 0 | ok |
| Large | dark | List | background | transparent | transparent | ok |
| Large | dark | List | radius | 0 | 0 | ok |
| Large | dark | Rule | width (list border) | 1 | 1 | ok |
| Large | dark | Rule | color | oklch(0.411 0.015 259.8) | oklch(0.411 0.015 259.8) | ok |
| Large | dark | Rule | edge | bottom 0px | bottom border | ok |
| Large | dark | List | trigger count | 4 | 4 | ok |
| Large | dark | Triggers ×4 | height | 48 | 48 | ok |
| Large | dark | Triggers ×4 | height (box) | 48 | 48 | ok |
| Large | dark | Triggers ×4 | padding-inline | 20 | 20 | ok |
| Large | dark | Triggers ×4 | gap | 8 | 8 | ok |
| Large | dark | Triggers ×4 | justify-content | center | center | ok |
| Large | dark | Triggers ×4 | radius TL/TR/BR/BL | 6/6/0/0 | 6/6/0/0 | ok |
| Large | dark | Triggers ×4 | border-bottom-width | 2 | 2 | ok |
| Large | dark | Triggers ×4 | border-bottom-color | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | oklch(0.730 0.141 258.0) / transparent / transparent / transparent | ok |
| Large | dark | Triggers ×4 | outer edge vs list edge | 0 | 0 | ok |
| Large | dark | Triggers ×4 | background | transparent | transparent | ok |
| Large | dark | Triggers ×4 | box-shadow | none | none | ok |
| Large | dark | Triggers ×4 | outline | none | none | ok |
| Large | dark | Triggers ×4 | label color | oklch(1.000 0.000 0.0) / oklch(0.869 0.011 261.8) / oklch(0.869 0.011 261.8) / oklch(0.504 0.015 255.6) | oklch(1.000 0.000 260.0) / oklch(0.869 0.011 261.8) / oklch(0.869 0.011 261.8) / oklch(0.504 0.015 255.6) | ok |
| Large | dark | Triggers ×4 | font-size | 16 | 16 | ok |
| Large | dark | Triggers ×4 | font-weight | 500 | 500 | ok |
| Large | dark | Triggers ×4 | line-height | 24 | 24 | ok |
| Large | dark | Triggers ×4 | font-family | Geist | Geist | ok |
| Large | dark | Content | height (box) | 42 | 42 | ok |
| Large | dark | Content | width (box) | 512 | 512 | ok |
| Large | dark | Content | radius | 6 | 6 | ok |
| Large | dark | Content | outline | none | none | ok |
| Large | dark | Content | paragraphs | 1 | 1 | ok |
| Large | dark | Content | color | oklch(1.000 0.000 0.0) | oklch(1.000 0.000 260.0) | ok |
| Large | dark | Content | font-size | 14 | 14 | ok |
| Large | dark | Content | line-height | 21 | 21 | ok |
