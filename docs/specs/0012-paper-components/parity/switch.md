# Parity: Switch · spec 0013

Code side: the Switch stories (`Default`, `Checked`, `Sizes`, `Hover`, `CheckedHover`, `FocusVisible`, `Invalid`, `InvalidFocusVisible`, `Disabled`, `DisabledChecked`, `ReadOnly`, `InField`) on the published Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)), light and dark (`globals=mode:<mode>`). The newest successful `CI` run on `main` (`6fa64bd0`) has an empty diff to the pinned SHA `5f848de5` for `packages/react/src/components/switch/` and `packages/react/tokens/`. A headless Chromium (Playwright) loaded each story's iframe, let its `play` run, waited for the 150 ms transitions, and read `getComputedStyle` and the bounding boxes of `Switch.Root`, `Switch.Control`, `Switch.Thumb` and `Switch.Label`. Ark's `data-*` attributes were read too, to confirm each state (`data-hover`, `data-focus-visible`, `data-invalid`, `data-disabled`, `data-readonly`, `data-state`).

Paper side: `get_computed_styles` of each `Switch` instance (component `CaA`), its `Control`, `Thumb` and `Label`, plus their positions from `get_children`, on the `Library` artboards `Switch` (light) and `Switch · Dark`. Token references are resolved with the `get_tokens` export of the run (`contentHash.tokens` `894f8e09`).

Mapping from Paper cell to story:

- Each story cell maps to its story, row 0.
- `Sizes` maps to rows 0 to 5 (sm off, sm on, md off, md on, lg off, lg on).
- `InField` maps to the switch inside the field. Helper text and error text belong to `Field`, which the wave 2 Field run draws.
- The four synthesized cells of the drawn artboard are measured on code too:
  - **Checked + Tab focus:** `FocusVisible`, then `Space`.
  - **Checked + invalid:** `Invalid`, then `Tab`, `Space`, blur.
  - **Checked + invalid + Tab focus:** `InvalidFocusVisible`, then `Space`.
  - **Default + readOnly:** `Checked` with the URL args `defaultChecked:!false;readOnly:!true`.

Rows per cell: root gap; control width, height, padding (4 sides), radius, background, outline style (plus width, offset and color when solid); thumb width, height, radius, background, shadow, offset in the control (x, y); label color, font family, size, weight, line height and its offset in the root (control width + gap).

Normalization (spec 0002):

- Lengths are in px, rounded to 0.5.
- Colors are compared as OKLCH: L and C to 3 decimals, hue to 0.1°, ignored below 0.002 chroma; alpha to 2 decimals.
- The thumb position stands in for code's `translate-x`. Paper uses `justifyContent: flex-end` while checked, and code uses `translate-x-3` or `translate-x-4`; both are compared as the thumb's offset in the control.
- Shadows are compared layer by layer. Tailwind's four empty ring layers (`rgba(0, 0, 0, 0) 0 0 0 0`) are dropped. Paper stores the `shadow.sm` literal as 8-bit hex with alpha and drops the zero spread, so its color is compared on L, C (0.01) and alpha (2 decimals).
- Font family is compared by first family name.

Label text was checked from the tree summary: "Email notifications", "Size sm"… "Size lg, on" and "Share usage data", all equal to the stories.

**Result: 1008 rows (504 light, 504 dark), all `ok`.**

**Negative control** (read only, in the comparison input only): the Paper track background of the `Default` cell was replaced with the value of `color.action.primary.bg`. The comparison reported exactly one DIFF per mode:

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| switch--default · Default · off · rest | light | control | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5944 0.0155 258.36) | DIFF |
| switch--default · Default · off · rest | dark | control | background-color | oklch(73% 0.141 258) | oklch(0.5944 0.0155 258.36) | DIFF |

## Rows

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| switch--default · Default · off · rest | light | root | gap | 8px | 8px | ok |
| switch--default · Default · off · rest | light | control | width | 40px | 40px | ok |
| switch--default · Default · off · rest | light | control | height | 24px | 24px | ok |
| switch--default · Default · off · rest | light | control | padding-top | 4px | 4px | ok |
| switch--default · Default · off · rest | light | control | padding-right | 4px | 4px | ok |
| switch--default · Default · off · rest | light | control | padding-bottom | 4px | 4px | ok |
| switch--default · Default · off · rest | light | control | padding-left | 4px | 4px | ok |
| switch--default · Default · off · rest | light | control | border-radius | 9999px | 9999px | ok |
| switch--default · Default · off · rest | light | control | background-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| switch--default · Default · off · rest | light | control | outline-style | none | none | ok |
| switch--default · Default · off · rest | light | thumb | width | 16px | 16px | ok |
| switch--default · Default · off · rest | light | thumb | height | 16px | 16px | ok |
| switch--default · Default · off · rest | light | thumb | border-radius | 9999px | 9999px | ok |
| switch--default · Default · off · rest | light | thumb | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--default · Default · off · rest | light | thumb | box-shadow | #1A1D210F 0px 1px 2px | oklch(0.23 0.009 260 / 0.06) 0px 1px 2px 0px | ok |
| switch--default · Default · off · rest | light | thumb | offset-x (in control) | 4px | 4px | ok |
| switch--default · Default · off · rest | light | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--default · Default · off · rest | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--default · Default · off · rest | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--default · Default · off · rest | light | label | font-size | 14px | 14px | ok |
| switch--default · Default · off · rest | light | label | font-weight | 400 | 400 | ok |
| switch--default · Default · off · rest | light | label | line-height | 24px | 24px | ok |
| switch--default · Default · off · rest | light | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--default · Default · off · rest | dark | root | gap | 8px | 8px | ok |
| switch--default · Default · off · rest | dark | control | width | 40px | 40px | ok |
| switch--default · Default · off · rest | dark | control | height | 24px | 24px | ok |
| switch--default · Default · off · rest | dark | control | padding-top | 4px | 4px | ok |
| switch--default · Default · off · rest | dark | control | padding-right | 4px | 4px | ok |
| switch--default · Default · off · rest | dark | control | padding-bottom | 4px | 4px | ok |
| switch--default · Default · off · rest | dark | control | padding-left | 4px | 4px | ok |
| switch--default · Default · off · rest | dark | control | border-radius | 9999px | 9999px | ok |
| switch--default · Default · off · rest | dark | control | background-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| switch--default · Default · off · rest | dark | control | outline-style | none | none | ok |
| switch--default · Default · off · rest | dark | thumb | width | 16px | 16px | ok |
| switch--default · Default · off · rest | dark | thumb | height | 16px | 16px | ok |
| switch--default · Default · off · rest | dark | thumb | border-radius | 9999px | 9999px | ok |
| switch--default · Default · off · rest | dark | thumb | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| switch--default · Default · off · rest | dark | thumb | box-shadow | #0000004D 0px 1px 2px | oklch(0 0 0 / 0.3) 0px 1px 2px 0px | ok |
| switch--default · Default · off · rest | dark | thumb | offset-x (in control) | 4px | 4px | ok |
| switch--default · Default · off · rest | dark | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--default · Default · off · rest | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--default · Default · off · rest | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--default · Default · off · rest | dark | label | font-size | 14px | 14px | ok |
| switch--default · Default · off · rest | dark | label | font-weight | 400 | 400 | ok |
| switch--default · Default · off · rest | dark | label | line-height | 24px | 24px | ok |
| switch--default · Default · off · rest | dark | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--checked · Checked · on · rest | light | root | gap | 8px | 8px | ok |
| switch--checked · Checked · on · rest | light | control | width | 40px | 40px | ok |
| switch--checked · Checked · on · rest | light | control | height | 24px | 24px | ok |
| switch--checked · Checked · on · rest | light | control | padding-top | 4px | 4px | ok |
| switch--checked · Checked · on · rest | light | control | padding-right | 4px | 4px | ok |
| switch--checked · Checked · on · rest | light | control | padding-bottom | 4px | 4px | ok |
| switch--checked · Checked · on · rest | light | control | padding-left | 4px | 4px | ok |
| switch--checked · Checked · on · rest | light | control | border-radius | 9999px | 9999px | ok |
| switch--checked · Checked · on · rest | light | control | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| switch--checked · Checked · on · rest | light | control | outline-style | none | none | ok |
| switch--checked · Checked · on · rest | light | thumb | width | 16px | 16px | ok |
| switch--checked · Checked · on · rest | light | thumb | height | 16px | 16px | ok |
| switch--checked · Checked · on · rest | light | thumb | border-radius | 9999px | 9999px | ok |
| switch--checked · Checked · on · rest | light | thumb | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--checked · Checked · on · rest | light | thumb | box-shadow | #1A1D210F 0px 1px 2px | oklch(0.23 0.009 260 / 0.06) 0px 1px 2px 0px | ok |
| switch--checked · Checked · on · rest | light | thumb | offset-x (in control) | 20px | 20px | ok |
| switch--checked · Checked · on · rest | light | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--checked · Checked · on · rest | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--checked · Checked · on · rest | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--checked · Checked · on · rest | light | label | font-size | 14px | 14px | ok |
| switch--checked · Checked · on · rest | light | label | font-weight | 400 | 400 | ok |
| switch--checked · Checked · on · rest | light | label | line-height | 24px | 24px | ok |
| switch--checked · Checked · on · rest | light | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--checked · Checked · on · rest | dark | root | gap | 8px | 8px | ok |
| switch--checked · Checked · on · rest | dark | control | width | 40px | 40px | ok |
| switch--checked · Checked · on · rest | dark | control | height | 24px | 24px | ok |
| switch--checked · Checked · on · rest | dark | control | padding-top | 4px | 4px | ok |
| switch--checked · Checked · on · rest | dark | control | padding-right | 4px | 4px | ok |
| switch--checked · Checked · on · rest | dark | control | padding-bottom | 4px | 4px | ok |
| switch--checked · Checked · on · rest | dark | control | padding-left | 4px | 4px | ok |
| switch--checked · Checked · on · rest | dark | control | border-radius | 9999px | 9999px | ok |
| switch--checked · Checked · on · rest | dark | control | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| switch--checked · Checked · on · rest | dark | control | outline-style | none | none | ok |
| switch--checked · Checked · on · rest | dark | thumb | width | 16px | 16px | ok |
| switch--checked · Checked · on · rest | dark | thumb | height | 16px | 16px | ok |
| switch--checked · Checked · on · rest | dark | thumb | border-radius | 9999px | 9999px | ok |
| switch--checked · Checked · on · rest | dark | thumb | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--checked · Checked · on · rest | dark | thumb | box-shadow | #0000004D 0px 1px 2px | oklch(0 0 0 / 0.3) 0px 1px 2px 0px | ok |
| switch--checked · Checked · on · rest | dark | thumb | offset-x (in control) | 20px | 20px | ok |
| switch--checked · Checked · on · rest | dark | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--checked · Checked · on · rest | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--checked · Checked · on · rest | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--checked · Checked · on · rest | dark | label | font-size | 14px | 14px | ok |
| switch--checked · Checked · on · rest | dark | label | font-weight | 400 | 400 | ok |
| switch--checked · Checked · on · rest | dark | label | line-height | 24px | 24px | ok |
| switch--checked · Checked · on · rest | dark | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--hover · Hover · off · hover | light | root | gap | 8px | 8px | ok |
| switch--hover · Hover · off · hover | light | control | width | 40px | 40px | ok |
| switch--hover · Hover · off · hover | light | control | height | 24px | 24px | ok |
| switch--hover · Hover · off · hover | light | control | padding-top | 4px | 4px | ok |
| switch--hover · Hover · off · hover | light | control | padding-right | 4px | 4px | ok |
| switch--hover · Hover · off · hover | light | control | padding-bottom | 4px | 4px | ok |
| switch--hover · Hover · off · hover | light | control | padding-left | 4px | 4px | ok |
| switch--hover · Hover · off · hover | light | control | border-radius | 9999px | 9999px | ok |
| switch--hover · Hover · off · hover | light | control | background-color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| switch--hover · Hover · off · hover | light | control | outline-style | none | none | ok |
| switch--hover · Hover · off · hover | light | thumb | width | 16px | 16px | ok |
| switch--hover · Hover · off · hover | light | thumb | height | 16px | 16px | ok |
| switch--hover · Hover · off · hover | light | thumb | border-radius | 9999px | 9999px | ok |
| switch--hover · Hover · off · hover | light | thumb | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--hover · Hover · off · hover | light | thumb | box-shadow | #1A1D210F 0px 1px 2px | oklch(0.23 0.009 260 / 0.06) 0px 1px 2px 0px | ok |
| switch--hover · Hover · off · hover | light | thumb | offset-x (in control) | 4px | 4px | ok |
| switch--hover · Hover · off · hover | light | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--hover · Hover · off · hover | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--hover · Hover · off · hover | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--hover · Hover · off · hover | light | label | font-size | 14px | 14px | ok |
| switch--hover · Hover · off · hover | light | label | font-weight | 400 | 400 | ok |
| switch--hover · Hover · off · hover | light | label | line-height | 24px | 24px | ok |
| switch--hover · Hover · off · hover | light | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--hover · Hover · off · hover | dark | root | gap | 8px | 8px | ok |
| switch--hover · Hover · off · hover | dark | control | width | 40px | 40px | ok |
| switch--hover · Hover · off · hover | dark | control | height | 24px | 24px | ok |
| switch--hover · Hover · off · hover | dark | control | padding-top | 4px | 4px | ok |
| switch--hover · Hover · off · hover | dark | control | padding-right | 4px | 4px | ok |
| switch--hover · Hover · off · hover | dark | control | padding-bottom | 4px | 4px | ok |
| switch--hover · Hover · off · hover | dark | control | padding-left | 4px | 4px | ok |
| switch--hover · Hover · off · hover | dark | control | border-radius | 9999px | 9999px | ok |
| switch--hover · Hover · off · hover | dark | control | background-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| switch--hover · Hover · off · hover | dark | control | outline-style | none | none | ok |
| switch--hover · Hover · off · hover | dark | thumb | width | 16px | 16px | ok |
| switch--hover · Hover · off · hover | dark | thumb | height | 16px | 16px | ok |
| switch--hover · Hover · off · hover | dark | thumb | border-radius | 9999px | 9999px | ok |
| switch--hover · Hover · off · hover | dark | thumb | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| switch--hover · Hover · off · hover | dark | thumb | box-shadow | #0000004D 0px 1px 2px | oklch(0 0 0 / 0.3) 0px 1px 2px 0px | ok |
| switch--hover · Hover · off · hover | dark | thumb | offset-x (in control) | 4px | 4px | ok |
| switch--hover · Hover · off · hover | dark | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--hover · Hover · off · hover | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--hover · Hover · off · hover | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--hover · Hover · off · hover | dark | label | font-size | 14px | 14px | ok |
| switch--hover · Hover · off · hover | dark | label | font-weight | 400 | 400 | ok |
| switch--hover · Hover · off · hover | dark | label | line-height | 24px | 24px | ok |
| switch--hover · Hover · off · hover | dark | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--checked-hover · CheckedHover · on · hover | light | root | gap | 8px | 8px | ok |
| switch--checked-hover · CheckedHover · on · hover | light | control | width | 40px | 40px | ok |
| switch--checked-hover · CheckedHover · on · hover | light | control | height | 24px | 24px | ok |
| switch--checked-hover · CheckedHover · on · hover | light | control | padding-top | 4px | 4px | ok |
| switch--checked-hover · CheckedHover · on · hover | light | control | padding-right | 4px | 4px | ok |
| switch--checked-hover · CheckedHover · on · hover | light | control | padding-bottom | 4px | 4px | ok |
| switch--checked-hover · CheckedHover · on · hover | light | control | padding-left | 4px | 4px | ok |
| switch--checked-hover · CheckedHover · on · hover | light | control | border-radius | 9999px | 9999px | ok |
| switch--checked-hover · CheckedHover · on · hover | light | control | background-color | oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| switch--checked-hover · CheckedHover · on · hover | light | control | outline-style | none | none | ok |
| switch--checked-hover · CheckedHover · on · hover | light | thumb | width | 16px | 16px | ok |
| switch--checked-hover · CheckedHover · on · hover | light | thumb | height | 16px | 16px | ok |
| switch--checked-hover · CheckedHover · on · hover | light | thumb | border-radius | 9999px | 9999px | ok |
| switch--checked-hover · CheckedHover · on · hover | light | thumb | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--checked-hover · CheckedHover · on · hover | light | thumb | box-shadow | #1A1D210F 0px 1px 2px | oklch(0.23 0.009 260 / 0.06) 0px 1px 2px 0px | ok |
| switch--checked-hover · CheckedHover · on · hover | light | thumb | offset-x (in control) | 20px | 20px | ok |
| switch--checked-hover · CheckedHover · on · hover | light | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--checked-hover · CheckedHover · on · hover | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--checked-hover · CheckedHover · on · hover | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--checked-hover · CheckedHover · on · hover | light | label | font-size | 14px | 14px | ok |
| switch--checked-hover · CheckedHover · on · hover | light | label | font-weight | 400 | 400 | ok |
| switch--checked-hover · CheckedHover · on · hover | light | label | line-height | 24px | 24px | ok |
| switch--checked-hover · CheckedHover · on · hover | light | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--checked-hover · CheckedHover · on · hover | dark | root | gap | 8px | 8px | ok |
| switch--checked-hover · CheckedHover · on · hover | dark | control | width | 40px | 40px | ok |
| switch--checked-hover · CheckedHover · on · hover | dark | control | height | 24px | 24px | ok |
| switch--checked-hover · CheckedHover · on · hover | dark | control | padding-top | 4px | 4px | ok |
| switch--checked-hover · CheckedHover · on · hover | dark | control | padding-right | 4px | 4px | ok |
| switch--checked-hover · CheckedHover · on · hover | dark | control | padding-bottom | 4px | 4px | ok |
| switch--checked-hover · CheckedHover · on · hover | dark | control | padding-left | 4px | 4px | ok |
| switch--checked-hover · CheckedHover · on · hover | dark | control | border-radius | 9999px | 9999px | ok |
| switch--checked-hover · CheckedHover · on · hover | dark | control | background-color | oklch(79.5% 0.104 258) | oklch(0.7947 0.1043 257.99) | ok |
| switch--checked-hover · CheckedHover · on · hover | dark | control | outline-style | none | none | ok |
| switch--checked-hover · CheckedHover · on · hover | dark | thumb | width | 16px | 16px | ok |
| switch--checked-hover · CheckedHover · on · hover | dark | thumb | height | 16px | 16px | ok |
| switch--checked-hover · CheckedHover · on · hover | dark | thumb | border-radius | 9999px | 9999px | ok |
| switch--checked-hover · CheckedHover · on · hover | dark | thumb | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--checked-hover · CheckedHover · on · hover | dark | thumb | box-shadow | #0000004D 0px 1px 2px | oklch(0 0 0 / 0.3) 0px 1px 2px 0px | ok |
| switch--checked-hover · CheckedHover · on · hover | dark | thumb | offset-x (in control) | 20px | 20px | ok |
| switch--checked-hover · CheckedHover · on · hover | dark | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--checked-hover · CheckedHover · on · hover | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--checked-hover · CheckedHover · on · hover | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--checked-hover · CheckedHover · on · hover | dark | label | font-size | 14px | 14px | ok |
| switch--checked-hover · CheckedHover · on · hover | dark | label | font-weight | 400 | 400 | ok |
| switch--checked-hover · CheckedHover · on · hover | dark | label | line-height | 24px | 24px | ok |
| switch--checked-hover · CheckedHover · on · hover | dark | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | root | gap | 8px | 8px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | control | width | 40px | 40px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | control | height | 24px | 24px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | control | padding-top | 4px | 4px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | control | padding-right | 4px | 4px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | control | padding-bottom | 4px | 4px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | control | padding-left | 4px | 4px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | control | border-radius | 9999px | 9999px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | control | background-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | control | outline-style | solid | solid | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | control | outline-width | 2px | 2px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | control | outline-offset | 2px | 2px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | control | outline-color | oklch(62.9% 0.201 258.1) | oklch(0.6292 0.2008 258.08) | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | thumb | width | 16px | 16px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | thumb | height | 16px | 16px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | thumb | border-radius | 9999px | 9999px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | thumb | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | thumb | box-shadow | #1A1D210F 0px 1px 2px | oklch(0.23 0.009 260 / 0.06) 0px 1px 2px 0px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | thumb | offset-x (in control) | 4px | 4px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | label | font-size | 14px | 14px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | label | font-weight | 400 | 400 | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | label | line-height | 24px | 24px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | light | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | root | gap | 8px | 8px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | control | width | 40px | 40px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | control | height | 24px | 24px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | control | padding-top | 4px | 4px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | control | padding-right | 4px | 4px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | control | padding-bottom | 4px | 4px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | control | padding-left | 4px | 4px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | control | border-radius | 9999px | 9999px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | control | background-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | control | outline-style | solid | solid | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | control | outline-width | 2px | 2px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | control | outline-offset | 2px | 2px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | control | outline-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | thumb | width | 16px | 16px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | thumb | height | 16px | 16px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | thumb | border-radius | 9999px | 9999px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | thumb | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | thumb | box-shadow | #0000004D 0px 1px 2px | oklch(0 0 0 / 0.3) 0px 1px 2px 0px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | thumb | offset-x (in control) | 4px | 4px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | label | font-size | 14px | 14px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | label | font-weight | 400 | 400 | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | label | line-height | 24px | 24px | ok |
| switch--focus-visible · FocusVisible · off · focus-visible | dark | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | root | gap | 8px | 8px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | control | width | 40px | 40px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | control | height | 24px | 24px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | control | padding-top | 4px | 4px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | control | padding-right | 4px | 4px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | control | padding-bottom | 4px | 4px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | control | padding-left | 4px | 4px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | control | border-radius | 9999px | 9999px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | control | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | control | outline-style | solid | solid | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | control | outline-width | 2px | 2px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | control | outline-offset | 2px | 2px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | control | outline-color | oklch(62.9% 0.201 258.1) | oklch(0.6292 0.2008 258.08) | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | thumb | width | 16px | 16px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | thumb | height | 16px | 16px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | thumb | border-radius | 9999px | 9999px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | thumb | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | thumb | box-shadow | #1A1D210F 0px 1px 2px | oklch(0.23 0.009 260 / 0.06) 0px 1px 2px 0px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | thumb | offset-x (in control) | 20px | 20px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | label | font-size | 14px | 14px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | label | font-weight | 400 | 400 | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | label | line-height | 24px | 24px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | light | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | root | gap | 8px | 8px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | control | width | 40px | 40px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | control | height | 24px | 24px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | control | padding-top | 4px | 4px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | control | padding-right | 4px | 4px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | control | padding-bottom | 4px | 4px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | control | padding-left | 4px | 4px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | control | border-radius | 9999px | 9999px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | control | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | control | outline-style | solid | solid | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | control | outline-width | 2px | 2px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | control | outline-offset | 2px | 2px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | control | outline-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | thumb | width | 16px | 16px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | thumb | height | 16px | 16px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | thumb | border-radius | 9999px | 9999px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | thumb | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | thumb | box-shadow | #0000004D 0px 1px 2px | oklch(0 0 0 / 0.3) 0px 1px 2px 0px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | thumb | offset-x (in control) | 20px | 20px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | label | font-size | 14px | 14px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | label | font-weight | 400 | 400 | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | label | line-height | 24px | 24px | ok |
| switch--focus-visible · synth Checked + Tab focus (FocusVisible, then Space) | dark | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--invalid · Invalid · off | light | root | gap | 8px | 8px | ok |
| switch--invalid · Invalid · off | light | control | width | 40px | 40px | ok |
| switch--invalid · Invalid · off | light | control | height | 24px | 24px | ok |
| switch--invalid · Invalid · off | light | control | padding-top | 4px | 4px | ok |
| switch--invalid · Invalid · off | light | control | padding-right | 4px | 4px | ok |
| switch--invalid · Invalid · off | light | control | padding-bottom | 4px | 4px | ok |
| switch--invalid · Invalid · off | light | control | padding-left | 4px | 4px | ok |
| switch--invalid · Invalid · off | light | control | border-radius | 9999px | 9999px | ok |
| switch--invalid · Invalid · off | light | control | background-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| switch--invalid · Invalid · off | light | control | outline-style | solid | solid | ok |
| switch--invalid · Invalid · off | light | control | outline-width | 1px | 1px | ok |
| switch--invalid · Invalid · off | light | control | outline-offset | 2px | 2px | ok |
| switch--invalid · Invalid · off | light | control | outline-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| switch--invalid · Invalid · off | light | thumb | width | 16px | 16px | ok |
| switch--invalid · Invalid · off | light | thumb | height | 16px | 16px | ok |
| switch--invalid · Invalid · off | light | thumb | border-radius | 9999px | 9999px | ok |
| switch--invalid · Invalid · off | light | thumb | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--invalid · Invalid · off | light | thumb | box-shadow | #1A1D210F 0px 1px 2px | oklch(0.23 0.009 260 / 0.06) 0px 1px 2px 0px | ok |
| switch--invalid · Invalid · off | light | thumb | offset-x (in control) | 4px | 4px | ok |
| switch--invalid · Invalid · off | light | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--invalid · Invalid · off | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--invalid · Invalid · off | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--invalid · Invalid · off | light | label | font-size | 14px | 14px | ok |
| switch--invalid · Invalid · off | light | label | font-weight | 400 | 400 | ok |
| switch--invalid · Invalid · off | light | label | line-height | 24px | 24px | ok |
| switch--invalid · Invalid · off | light | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--invalid · Invalid · off | dark | root | gap | 8px | 8px | ok |
| switch--invalid · Invalid · off | dark | control | width | 40px | 40px | ok |
| switch--invalid · Invalid · off | dark | control | height | 24px | 24px | ok |
| switch--invalid · Invalid · off | dark | control | padding-top | 4px | 4px | ok |
| switch--invalid · Invalid · off | dark | control | padding-right | 4px | 4px | ok |
| switch--invalid · Invalid · off | dark | control | padding-bottom | 4px | 4px | ok |
| switch--invalid · Invalid · off | dark | control | padding-left | 4px | 4px | ok |
| switch--invalid · Invalid · off | dark | control | border-radius | 9999px | 9999px | ok |
| switch--invalid · Invalid · off | dark | control | background-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| switch--invalid · Invalid · off | dark | control | outline-style | solid | solid | ok |
| switch--invalid · Invalid · off | dark | control | outline-width | 1px | 1px | ok |
| switch--invalid · Invalid · off | dark | control | outline-offset | 2px | 2px | ok |
| switch--invalid · Invalid · off | dark | control | outline-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| switch--invalid · Invalid · off | dark | thumb | width | 16px | 16px | ok |
| switch--invalid · Invalid · off | dark | thumb | height | 16px | 16px | ok |
| switch--invalid · Invalid · off | dark | thumb | border-radius | 9999px | 9999px | ok |
| switch--invalid · Invalid · off | dark | thumb | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| switch--invalid · Invalid · off | dark | thumb | box-shadow | #0000004D 0px 1px 2px | oklch(0 0 0 / 0.3) 0px 1px 2px 0px | ok |
| switch--invalid · Invalid · off | dark | thumb | offset-x (in control) | 4px | 4px | ok |
| switch--invalid · Invalid · off | dark | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--invalid · Invalid · off | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--invalid · Invalid · off | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--invalid · Invalid · off | dark | label | font-size | 14px | 14px | ok |
| switch--invalid · Invalid · off | dark | label | font-weight | 400 | 400 | ok |
| switch--invalid · Invalid · off | dark | label | line-height | 24px | 24px | ok |
| switch--invalid · Invalid · off | dark | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | root | gap | 8px | 8px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | control | width | 40px | 40px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | control | height | 24px | 24px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | control | padding-top | 4px | 4px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | control | padding-right | 4px | 4px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | control | padding-bottom | 4px | 4px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | control | padding-left | 4px | 4px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | control | border-radius | 9999px | 9999px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | control | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | control | outline-style | solid | solid | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | control | outline-width | 1px | 1px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | control | outline-offset | 2px | 2px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | control | outline-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | thumb | width | 16px | 16px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | thumb | height | 16px | 16px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | thumb | border-radius | 9999px | 9999px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | thumb | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | thumb | box-shadow | #1A1D210F 0px 1px 2px | oklch(0.23 0.009 260 / 0.06) 0px 1px 2px 0px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | thumb | offset-x (in control) | 20px | 20px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | label | font-size | 14px | 14px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | label | font-weight | 400 | 400 | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | label | line-height | 24px | 24px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | light | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | root | gap | 8px | 8px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | control | width | 40px | 40px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | control | height | 24px | 24px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | control | padding-top | 4px | 4px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | control | padding-right | 4px | 4px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | control | padding-bottom | 4px | 4px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | control | padding-left | 4px | 4px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | control | border-radius | 9999px | 9999px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | control | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | control | outline-style | solid | solid | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | control | outline-width | 1px | 1px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | control | outline-offset | 2px | 2px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | control | outline-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | thumb | width | 16px | 16px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | thumb | height | 16px | 16px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | thumb | border-radius | 9999px | 9999px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | thumb | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | thumb | box-shadow | #0000004D 0px 1px 2px | oklch(0 0 0 / 0.3) 0px 1px 2px 0px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | thumb | offset-x (in control) | 20px | 20px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | label | font-size | 14px | 14px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | label | font-weight | 400 | 400 | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | label | line-height | 24px | 24px | ok |
| switch--invalid · synth Checked + invalid (Invalid, Tab, Space, blur) | dark | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | root | gap | 8px | 8px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | control | width | 40px | 40px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | control | height | 24px | 24px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | control | padding-top | 4px | 4px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | control | padding-right | 4px | 4px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | control | padding-bottom | 4px | 4px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | control | padding-left | 4px | 4px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | control | border-radius | 9999px | 9999px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | control | background-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | control | outline-style | solid | solid | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | control | outline-width | 2px | 2px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | control | outline-offset | 2px | 2px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | control | outline-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | thumb | width | 16px | 16px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | thumb | height | 16px | 16px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | thumb | border-radius | 9999px | 9999px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | thumb | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | thumb | box-shadow | #1A1D210F 0px 1px 2px | oklch(0.23 0.009 260 / 0.06) 0px 1px 2px 0px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | thumb | offset-x (in control) | 4px | 4px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | label | font-size | 14px | 14px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | label | font-weight | 400 | 400 | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | label | line-height | 24px | 24px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | light | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | root | gap | 8px | 8px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | control | width | 40px | 40px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | control | height | 24px | 24px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | control | padding-top | 4px | 4px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | control | padding-right | 4px | 4px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | control | padding-bottom | 4px | 4px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | control | padding-left | 4px | 4px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | control | border-radius | 9999px | 9999px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | control | background-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | control | outline-style | solid | solid | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | control | outline-width | 2px | 2px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | control | outline-offset | 2px | 2px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | control | outline-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | thumb | width | 16px | 16px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | thumb | height | 16px | 16px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | thumb | border-radius | 9999px | 9999px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | thumb | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | thumb | box-shadow | #0000004D 0px 1px 2px | oklch(0 0 0 / 0.3) 0px 1px 2px 0px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | thumb | offset-x (in control) | 4px | 4px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | label | font-size | 14px | 14px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | label | font-weight | 400 | 400 | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | label | line-height | 24px | 24px | ok |
| switch--invalid-focus-visible · InvalidFocusVisible · off | dark | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | root | gap | 8px | 8px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | control | width | 40px | 40px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | control | height | 24px | 24px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | control | padding-top | 4px | 4px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | control | padding-right | 4px | 4px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | control | padding-bottom | 4px | 4px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | control | padding-left | 4px | 4px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | control | border-radius | 9999px | 9999px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | control | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | control | outline-style | solid | solid | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | control | outline-width | 2px | 2px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | control | outline-offset | 2px | 2px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | control | outline-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | thumb | width | 16px | 16px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | thumb | height | 16px | 16px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | thumb | border-radius | 9999px | 9999px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | thumb | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | thumb | box-shadow | #1A1D210F 0px 1px 2px | oklch(0.23 0.009 260 / 0.06) 0px 1px 2px 0px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | thumb | offset-x (in control) | 20px | 20px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | label | font-size | 14px | 14px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | label | font-weight | 400 | 400 | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | label | line-height | 24px | 24px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | light | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | root | gap | 8px | 8px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | control | width | 40px | 40px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | control | height | 24px | 24px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | control | padding-top | 4px | 4px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | control | padding-right | 4px | 4px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | control | padding-bottom | 4px | 4px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | control | padding-left | 4px | 4px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | control | border-radius | 9999px | 9999px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | control | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | control | outline-style | solid | solid | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | control | outline-width | 2px | 2px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | control | outline-offset | 2px | 2px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | control | outline-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | thumb | width | 16px | 16px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | thumb | height | 16px | 16px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | thumb | border-radius | 9999px | 9999px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | thumb | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | thumb | box-shadow | #0000004D 0px 1px 2px | oklch(0 0 0 / 0.3) 0px 1px 2px 0px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | thumb | offset-x (in control) | 20px | 20px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | label | font-size | 14px | 14px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | label | font-weight | 400 | 400 | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | label | line-height | 24px | 24px | ok |
| switch--invalid-focus-visible · synth Checked + invalid + Tab focus (InvalidFocusVisible, then Space) | dark | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--disabled · Disabled · off | light | root | gap | 8px | 8px | ok |
| switch--disabled · Disabled · off | light | control | width | 40px | 40px | ok |
| switch--disabled · Disabled · off | light | control | height | 24px | 24px | ok |
| switch--disabled · Disabled · off | light | control | padding-top | 4px | 4px | ok |
| switch--disabled · Disabled · off | light | control | padding-right | 4px | 4px | ok |
| switch--disabled · Disabled · off | light | control | padding-bottom | 4px | 4px | ok |
| switch--disabled · Disabled · off | light | control | padding-left | 4px | 4px | ok |
| switch--disabled · Disabled · off | light | control | border-radius | 9999px | 9999px | ok |
| switch--disabled · Disabled · off | light | control | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| switch--disabled · Disabled · off | light | control | outline-style | none | none | ok |
| switch--disabled · Disabled · off | light | thumb | width | 16px | 16px | ok |
| switch--disabled · Disabled · off | light | thumb | height | 16px | 16px | ok |
| switch--disabled · Disabled · off | light | thumb | border-radius | 9999px | 9999px | ok |
| switch--disabled · Disabled · off | light | thumb | background-color | oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| switch--disabled · Disabled · off | light | thumb | box-shadow | none | none | ok |
| switch--disabled · Disabled · off | light | thumb | offset-x (in control) | 4px | 4px | ok |
| switch--disabled · Disabled · off | light | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--disabled · Disabled · off | light | label | color | oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| switch--disabled · Disabled · off | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--disabled · Disabled · off | light | label | font-size | 14px | 14px | ok |
| switch--disabled · Disabled · off | light | label | font-weight | 400 | 400 | ok |
| switch--disabled · Disabled · off | light | label | line-height | 24px | 24px | ok |
| switch--disabled · Disabled · off | light | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--disabled · Disabled · off | dark | root | gap | 8px | 8px | ok |
| switch--disabled · Disabled · off | dark | control | width | 40px | 40px | ok |
| switch--disabled · Disabled · off | dark | control | height | 24px | 24px | ok |
| switch--disabled · Disabled · off | dark | control | padding-top | 4px | 4px | ok |
| switch--disabled · Disabled · off | dark | control | padding-right | 4px | 4px | ok |
| switch--disabled · Disabled · off | dark | control | padding-bottom | 4px | 4px | ok |
| switch--disabled · Disabled · off | dark | control | padding-left | 4px | 4px | ok |
| switch--disabled · Disabled · off | dark | control | border-radius | 9999px | 9999px | ok |
| switch--disabled · Disabled · off | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| switch--disabled · Disabled · off | dark | control | outline-style | none | none | ok |
| switch--disabled · Disabled · off | dark | thumb | width | 16px | 16px | ok |
| switch--disabled · Disabled · off | dark | thumb | height | 16px | 16px | ok |
| switch--disabled · Disabled · off | dark | thumb | border-radius | 9999px | 9999px | ok |
| switch--disabled · Disabled · off | dark | thumb | background-color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| switch--disabled · Disabled · off | dark | thumb | box-shadow | none | none | ok |
| switch--disabled · Disabled · off | dark | thumb | offset-x (in control) | 4px | 4px | ok |
| switch--disabled · Disabled · off | dark | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--disabled · Disabled · off | dark | label | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| switch--disabled · Disabled · off | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--disabled · Disabled · off | dark | label | font-size | 14px | 14px | ok |
| switch--disabled · Disabled · off | dark | label | font-weight | 400 | 400 | ok |
| switch--disabled · Disabled · off | dark | label | line-height | 24px | 24px | ok |
| switch--disabled · Disabled · off | dark | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--disabled-checked · DisabledChecked · on | light | root | gap | 8px | 8px | ok |
| switch--disabled-checked · DisabledChecked · on | light | control | width | 40px | 40px | ok |
| switch--disabled-checked · DisabledChecked · on | light | control | height | 24px | 24px | ok |
| switch--disabled-checked · DisabledChecked · on | light | control | padding-top | 4px | 4px | ok |
| switch--disabled-checked · DisabledChecked · on | light | control | padding-right | 4px | 4px | ok |
| switch--disabled-checked · DisabledChecked · on | light | control | padding-bottom | 4px | 4px | ok |
| switch--disabled-checked · DisabledChecked · on | light | control | padding-left | 4px | 4px | ok |
| switch--disabled-checked · DisabledChecked · on | light | control | border-radius | 9999px | 9999px | ok |
| switch--disabled-checked · DisabledChecked · on | light | control | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| switch--disabled-checked · DisabledChecked · on | light | control | outline-style | none | none | ok |
| switch--disabled-checked · DisabledChecked · on | light | thumb | width | 16px | 16px | ok |
| switch--disabled-checked · DisabledChecked · on | light | thumb | height | 16px | 16px | ok |
| switch--disabled-checked · DisabledChecked · on | light | thumb | border-radius | 9999px | 9999px | ok |
| switch--disabled-checked · DisabledChecked · on | light | thumb | background-color | oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| switch--disabled-checked · DisabledChecked · on | light | thumb | box-shadow | none | none | ok |
| switch--disabled-checked · DisabledChecked · on | light | thumb | offset-x (in control) | 20px | 20px | ok |
| switch--disabled-checked · DisabledChecked · on | light | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--disabled-checked · DisabledChecked · on | light | label | color | oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| switch--disabled-checked · DisabledChecked · on | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--disabled-checked · DisabledChecked · on | light | label | font-size | 14px | 14px | ok |
| switch--disabled-checked · DisabledChecked · on | light | label | font-weight | 400 | 400 | ok |
| switch--disabled-checked · DisabledChecked · on | light | label | line-height | 24px | 24px | ok |
| switch--disabled-checked · DisabledChecked · on | light | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--disabled-checked · DisabledChecked · on | dark | root | gap | 8px | 8px | ok |
| switch--disabled-checked · DisabledChecked · on | dark | control | width | 40px | 40px | ok |
| switch--disabled-checked · DisabledChecked · on | dark | control | height | 24px | 24px | ok |
| switch--disabled-checked · DisabledChecked · on | dark | control | padding-top | 4px | 4px | ok |
| switch--disabled-checked · DisabledChecked · on | dark | control | padding-right | 4px | 4px | ok |
| switch--disabled-checked · DisabledChecked · on | dark | control | padding-bottom | 4px | 4px | ok |
| switch--disabled-checked · DisabledChecked · on | dark | control | padding-left | 4px | 4px | ok |
| switch--disabled-checked · DisabledChecked · on | dark | control | border-radius | 9999px | 9999px | ok |
| switch--disabled-checked · DisabledChecked · on | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| switch--disabled-checked · DisabledChecked · on | dark | control | outline-style | none | none | ok |
| switch--disabled-checked · DisabledChecked · on | dark | thumb | width | 16px | 16px | ok |
| switch--disabled-checked · DisabledChecked · on | dark | thumb | height | 16px | 16px | ok |
| switch--disabled-checked · DisabledChecked · on | dark | thumb | border-radius | 9999px | 9999px | ok |
| switch--disabled-checked · DisabledChecked · on | dark | thumb | background-color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| switch--disabled-checked · DisabledChecked · on | dark | thumb | box-shadow | none | none | ok |
| switch--disabled-checked · DisabledChecked · on | dark | thumb | offset-x (in control) | 20px | 20px | ok |
| switch--disabled-checked · DisabledChecked · on | dark | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--disabled-checked · DisabledChecked · on | dark | label | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| switch--disabled-checked · DisabledChecked · on | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--disabled-checked · DisabledChecked · on | dark | label | font-size | 14px | 14px | ok |
| switch--disabled-checked · DisabledChecked · on | dark | label | font-weight | 400 | 400 | ok |
| switch--disabled-checked · DisabledChecked · on | dark | label | line-height | 24px | 24px | ok |
| switch--disabled-checked · DisabledChecked · on | dark | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | light | root | gap | 8px | 8px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | light | control | width | 40px | 40px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | light | control | height | 24px | 24px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | light | control | padding-top | 4px | 4px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | light | control | padding-right | 4px | 4px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | light | control | padding-bottom | 4px | 4px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | light | control | padding-left | 4px | 4px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | light | control | border-radius | 9999px | 9999px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | light | control | background-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| switch--checked · synth Default + readOnly (Checked with args) | light | control | outline-style | none | none | ok |
| switch--checked · synth Default + readOnly (Checked with args) | light | thumb | width | 16px | 16px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | light | thumb | height | 16px | 16px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | light | thumb | border-radius | 9999px | 9999px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | light | thumb | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--checked · synth Default + readOnly (Checked with args) | light | thumb | box-shadow | #1A1D210F 0px 1px 2px | oklch(0.23 0.009 260 / 0.06) 0px 1px 2px 0px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | light | thumb | offset-x (in control) | 4px | 4px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | light | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--checked · synth Default + readOnly (Checked with args) | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--checked · synth Default + readOnly (Checked with args) | light | label | font-size | 14px | 14px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | light | label | font-weight | 400 | 400 | ok |
| switch--checked · synth Default + readOnly (Checked with args) | light | label | line-height | 24px | 24px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | light | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | dark | root | gap | 8px | 8px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | dark | control | width | 40px | 40px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | dark | control | height | 24px | 24px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | dark | control | padding-top | 4px | 4px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | dark | control | padding-right | 4px | 4px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | dark | control | padding-bottom | 4px | 4px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | dark | control | padding-left | 4px | 4px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | dark | control | border-radius | 9999px | 9999px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | dark | control | background-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| switch--checked · synth Default + readOnly (Checked with args) | dark | control | outline-style | none | none | ok |
| switch--checked · synth Default + readOnly (Checked with args) | dark | thumb | width | 16px | 16px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | dark | thumb | height | 16px | 16px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | dark | thumb | border-radius | 9999px | 9999px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | dark | thumb | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| switch--checked · synth Default + readOnly (Checked with args) | dark | thumb | box-shadow | #0000004D 0px 1px 2px | oklch(0 0 0 / 0.3) 0px 1px 2px 0px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | dark | thumb | offset-x (in control) | 4px | 4px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | dark | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--checked · synth Default + readOnly (Checked with args) | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--checked · synth Default + readOnly (Checked with args) | dark | label | font-size | 14px | 14px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | dark | label | font-weight | 400 | 400 | ok |
| switch--checked · synth Default + readOnly (Checked with args) | dark | label | line-height | 24px | 24px | ok |
| switch--checked · synth Default + readOnly (Checked with args) | dark | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--read-only · ReadOnly · on | light | root | gap | 8px | 8px | ok |
| switch--read-only · ReadOnly · on | light | control | width | 40px | 40px | ok |
| switch--read-only · ReadOnly · on | light | control | height | 24px | 24px | ok |
| switch--read-only · ReadOnly · on | light | control | padding-top | 4px | 4px | ok |
| switch--read-only · ReadOnly · on | light | control | padding-right | 4px | 4px | ok |
| switch--read-only · ReadOnly · on | light | control | padding-bottom | 4px | 4px | ok |
| switch--read-only · ReadOnly · on | light | control | padding-left | 4px | 4px | ok |
| switch--read-only · ReadOnly · on | light | control | border-radius | 9999px | 9999px | ok |
| switch--read-only · ReadOnly · on | light | control | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| switch--read-only · ReadOnly · on | light | control | outline-style | none | none | ok |
| switch--read-only · ReadOnly · on | light | thumb | width | 16px | 16px | ok |
| switch--read-only · ReadOnly · on | light | thumb | height | 16px | 16px | ok |
| switch--read-only · ReadOnly · on | light | thumb | border-radius | 9999px | 9999px | ok |
| switch--read-only · ReadOnly · on | light | thumb | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--read-only · ReadOnly · on | light | thumb | box-shadow | #1A1D210F 0px 1px 2px | oklch(0.23 0.009 260 / 0.06) 0px 1px 2px 0px | ok |
| switch--read-only · ReadOnly · on | light | thumb | offset-x (in control) | 20px | 20px | ok |
| switch--read-only · ReadOnly · on | light | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--read-only · ReadOnly · on | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--read-only · ReadOnly · on | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--read-only · ReadOnly · on | light | label | font-size | 14px | 14px | ok |
| switch--read-only · ReadOnly · on | light | label | font-weight | 400 | 400 | ok |
| switch--read-only · ReadOnly · on | light | label | line-height | 24px | 24px | ok |
| switch--read-only · ReadOnly · on | light | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--read-only · ReadOnly · on | dark | root | gap | 8px | 8px | ok |
| switch--read-only · ReadOnly · on | dark | control | width | 40px | 40px | ok |
| switch--read-only · ReadOnly · on | dark | control | height | 24px | 24px | ok |
| switch--read-only · ReadOnly · on | dark | control | padding-top | 4px | 4px | ok |
| switch--read-only · ReadOnly · on | dark | control | padding-right | 4px | 4px | ok |
| switch--read-only · ReadOnly · on | dark | control | padding-bottom | 4px | 4px | ok |
| switch--read-only · ReadOnly · on | dark | control | padding-left | 4px | 4px | ok |
| switch--read-only · ReadOnly · on | dark | control | border-radius | 9999px | 9999px | ok |
| switch--read-only · ReadOnly · on | dark | control | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| switch--read-only · ReadOnly · on | dark | control | outline-style | none | none | ok |
| switch--read-only · ReadOnly · on | dark | thumb | width | 16px | 16px | ok |
| switch--read-only · ReadOnly · on | dark | thumb | height | 16px | 16px | ok |
| switch--read-only · ReadOnly · on | dark | thumb | border-radius | 9999px | 9999px | ok |
| switch--read-only · ReadOnly · on | dark | thumb | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--read-only · ReadOnly · on | dark | thumb | box-shadow | #0000004D 0px 1px 2px | oklch(0 0 0 / 0.3) 0px 1px 2px 0px | ok |
| switch--read-only · ReadOnly · on | dark | thumb | offset-x (in control) | 20px | 20px | ok |
| switch--read-only · ReadOnly · on | dark | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--read-only · ReadOnly · on | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--read-only · ReadOnly · on | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--read-only · ReadOnly · on | dark | label | font-size | 14px | 14px | ok |
| switch--read-only · ReadOnly · on | dark | label | font-weight | 400 | 400 | ok |
| switch--read-only · ReadOnly · on | dark | label | line-height | 24px | 24px | ok |
| switch--read-only · ReadOnly · on | dark | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--sizes · Sizes · sm off | light | root | gap | 8px | 8px | ok |
| switch--sizes · Sizes · sm off | light | control | width | 32px | 32px | ok |
| switch--sizes · Sizes · sm off | light | control | height | 20px | 20px | ok |
| switch--sizes · Sizes · sm off | light | control | padding-top | 4px | 4px | ok |
| switch--sizes · Sizes · sm off | light | control | padding-right | 4px | 4px | ok |
| switch--sizes · Sizes · sm off | light | control | padding-bottom | 4px | 4px | ok |
| switch--sizes · Sizes · sm off | light | control | padding-left | 4px | 4px | ok |
| switch--sizes · Sizes · sm off | light | control | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · sm off | light | control | background-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| switch--sizes · Sizes · sm off | light | control | outline-style | none | none | ok |
| switch--sizes · Sizes · sm off | light | thumb | width | 12px | 12px | ok |
| switch--sizes · Sizes · sm off | light | thumb | height | 12px | 12px | ok |
| switch--sizes · Sizes · sm off | light | thumb | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · sm off | light | thumb | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--sizes · Sizes · sm off | light | thumb | box-shadow | #1A1D210F 0px 1px 2px | oklch(0.23 0.009 260 / 0.06) 0px 1px 2px 0px | ok |
| switch--sizes · Sizes · sm off | light | thumb | offset-x (in control) | 4px | 4px | ok |
| switch--sizes · Sizes · sm off | light | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--sizes · Sizes · sm off | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--sizes · Sizes · sm off | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--sizes · Sizes · sm off | light | label | font-size | 14px | 14px | ok |
| switch--sizes · Sizes · sm off | light | label | font-weight | 400 | 400 | ok |
| switch--sizes · Sizes · sm off | light | label | line-height | 20px | 20px | ok |
| switch--sizes · Sizes · sm off | light | label | offset-x (in root) | 40px | 40.0px | ok |
| switch--sizes · Sizes · sm off | dark | root | gap | 8px | 8px | ok |
| switch--sizes · Sizes · sm off | dark | control | width | 32px | 32px | ok |
| switch--sizes · Sizes · sm off | dark | control | height | 20px | 20px | ok |
| switch--sizes · Sizes · sm off | dark | control | padding-top | 4px | 4px | ok |
| switch--sizes · Sizes · sm off | dark | control | padding-right | 4px | 4px | ok |
| switch--sizes · Sizes · sm off | dark | control | padding-bottom | 4px | 4px | ok |
| switch--sizes · Sizes · sm off | dark | control | padding-left | 4px | 4px | ok |
| switch--sizes · Sizes · sm off | dark | control | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · sm off | dark | control | background-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| switch--sizes · Sizes · sm off | dark | control | outline-style | none | none | ok |
| switch--sizes · Sizes · sm off | dark | thumb | width | 12px | 12px | ok |
| switch--sizes · Sizes · sm off | dark | thumb | height | 12px | 12px | ok |
| switch--sizes · Sizes · sm off | dark | thumb | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · sm off | dark | thumb | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| switch--sizes · Sizes · sm off | dark | thumb | box-shadow | #0000004D 0px 1px 2px | oklch(0 0 0 / 0.3) 0px 1px 2px 0px | ok |
| switch--sizes · Sizes · sm off | dark | thumb | offset-x (in control) | 4px | 4px | ok |
| switch--sizes · Sizes · sm off | dark | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--sizes · Sizes · sm off | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--sizes · Sizes · sm off | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--sizes · Sizes · sm off | dark | label | font-size | 14px | 14px | ok |
| switch--sizes · Sizes · sm off | dark | label | font-weight | 400 | 400 | ok |
| switch--sizes · Sizes · sm off | dark | label | line-height | 20px | 20px | ok |
| switch--sizes · Sizes · sm off | dark | label | offset-x (in root) | 40px | 40.0px | ok |
| switch--sizes · Sizes · sm on | light | root | gap | 8px | 8px | ok |
| switch--sizes · Sizes · sm on | light | control | width | 32px | 32px | ok |
| switch--sizes · Sizes · sm on | light | control | height | 20px | 20px | ok |
| switch--sizes · Sizes · sm on | light | control | padding-top | 4px | 4px | ok |
| switch--sizes · Sizes · sm on | light | control | padding-right | 4px | 4px | ok |
| switch--sizes · Sizes · sm on | light | control | padding-bottom | 4px | 4px | ok |
| switch--sizes · Sizes · sm on | light | control | padding-left | 4px | 4px | ok |
| switch--sizes · Sizes · sm on | light | control | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · sm on | light | control | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| switch--sizes · Sizes · sm on | light | control | outline-style | none | none | ok |
| switch--sizes · Sizes · sm on | light | thumb | width | 12px | 12px | ok |
| switch--sizes · Sizes · sm on | light | thumb | height | 12px | 12px | ok |
| switch--sizes · Sizes · sm on | light | thumb | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · sm on | light | thumb | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--sizes · Sizes · sm on | light | thumb | box-shadow | #1A1D210F 0px 1px 2px | oklch(0.23 0.009 260 / 0.06) 0px 1px 2px 0px | ok |
| switch--sizes · Sizes · sm on | light | thumb | offset-x (in control) | 16px | 16px | ok |
| switch--sizes · Sizes · sm on | light | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--sizes · Sizes · sm on | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--sizes · Sizes · sm on | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--sizes · Sizes · sm on | light | label | font-size | 14px | 14px | ok |
| switch--sizes · Sizes · sm on | light | label | font-weight | 400 | 400 | ok |
| switch--sizes · Sizes · sm on | light | label | line-height | 20px | 20px | ok |
| switch--sizes · Sizes · sm on | light | label | offset-x (in root) | 40px | 40.0px | ok |
| switch--sizes · Sizes · sm on | dark | root | gap | 8px | 8px | ok |
| switch--sizes · Sizes · sm on | dark | control | width | 32px | 32px | ok |
| switch--sizes · Sizes · sm on | dark | control | height | 20px | 20px | ok |
| switch--sizes · Sizes · sm on | dark | control | padding-top | 4px | 4px | ok |
| switch--sizes · Sizes · sm on | dark | control | padding-right | 4px | 4px | ok |
| switch--sizes · Sizes · sm on | dark | control | padding-bottom | 4px | 4px | ok |
| switch--sizes · Sizes · sm on | dark | control | padding-left | 4px | 4px | ok |
| switch--sizes · Sizes · sm on | dark | control | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · sm on | dark | control | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| switch--sizes · Sizes · sm on | dark | control | outline-style | none | none | ok |
| switch--sizes · Sizes · sm on | dark | thumb | width | 12px | 12px | ok |
| switch--sizes · Sizes · sm on | dark | thumb | height | 12px | 12px | ok |
| switch--sizes · Sizes · sm on | dark | thumb | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · sm on | dark | thumb | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--sizes · Sizes · sm on | dark | thumb | box-shadow | #0000004D 0px 1px 2px | oklch(0 0 0 / 0.3) 0px 1px 2px 0px | ok |
| switch--sizes · Sizes · sm on | dark | thumb | offset-x (in control) | 16px | 16px | ok |
| switch--sizes · Sizes · sm on | dark | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--sizes · Sizes · sm on | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--sizes · Sizes · sm on | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--sizes · Sizes · sm on | dark | label | font-size | 14px | 14px | ok |
| switch--sizes · Sizes · sm on | dark | label | font-weight | 400 | 400 | ok |
| switch--sizes · Sizes · sm on | dark | label | line-height | 20px | 20px | ok |
| switch--sizes · Sizes · sm on | dark | label | offset-x (in root) | 40px | 40.0px | ok |
| switch--sizes · Sizes · md off | light | root | gap | 8px | 8px | ok |
| switch--sizes · Sizes · md off | light | control | width | 40px | 40px | ok |
| switch--sizes · Sizes · md off | light | control | height | 24px | 24px | ok |
| switch--sizes · Sizes · md off | light | control | padding-top | 4px | 4px | ok |
| switch--sizes · Sizes · md off | light | control | padding-right | 4px | 4px | ok |
| switch--sizes · Sizes · md off | light | control | padding-bottom | 4px | 4px | ok |
| switch--sizes · Sizes · md off | light | control | padding-left | 4px | 4px | ok |
| switch--sizes · Sizes · md off | light | control | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · md off | light | control | background-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| switch--sizes · Sizes · md off | light | control | outline-style | none | none | ok |
| switch--sizes · Sizes · md off | light | thumb | width | 16px | 16px | ok |
| switch--sizes · Sizes · md off | light | thumb | height | 16px | 16px | ok |
| switch--sizes · Sizes · md off | light | thumb | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · md off | light | thumb | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--sizes · Sizes · md off | light | thumb | box-shadow | #1A1D210F 0px 1px 2px | oklch(0.23 0.009 260 / 0.06) 0px 1px 2px 0px | ok |
| switch--sizes · Sizes · md off | light | thumb | offset-x (in control) | 4px | 4px | ok |
| switch--sizes · Sizes · md off | light | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--sizes · Sizes · md off | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--sizes · Sizes · md off | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--sizes · Sizes · md off | light | label | font-size | 14px | 14px | ok |
| switch--sizes · Sizes · md off | light | label | font-weight | 400 | 400 | ok |
| switch--sizes · Sizes · md off | light | label | line-height | 24px | 24px | ok |
| switch--sizes · Sizes · md off | light | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--sizes · Sizes · md off | dark | root | gap | 8px | 8px | ok |
| switch--sizes · Sizes · md off | dark | control | width | 40px | 40px | ok |
| switch--sizes · Sizes · md off | dark | control | height | 24px | 24px | ok |
| switch--sizes · Sizes · md off | dark | control | padding-top | 4px | 4px | ok |
| switch--sizes · Sizes · md off | dark | control | padding-right | 4px | 4px | ok |
| switch--sizes · Sizes · md off | dark | control | padding-bottom | 4px | 4px | ok |
| switch--sizes · Sizes · md off | dark | control | padding-left | 4px | 4px | ok |
| switch--sizes · Sizes · md off | dark | control | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · md off | dark | control | background-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| switch--sizes · Sizes · md off | dark | control | outline-style | none | none | ok |
| switch--sizes · Sizes · md off | dark | thumb | width | 16px | 16px | ok |
| switch--sizes · Sizes · md off | dark | thumb | height | 16px | 16px | ok |
| switch--sizes · Sizes · md off | dark | thumb | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · md off | dark | thumb | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| switch--sizes · Sizes · md off | dark | thumb | box-shadow | #0000004D 0px 1px 2px | oklch(0 0 0 / 0.3) 0px 1px 2px 0px | ok |
| switch--sizes · Sizes · md off | dark | thumb | offset-x (in control) | 4px | 4px | ok |
| switch--sizes · Sizes · md off | dark | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--sizes · Sizes · md off | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--sizes · Sizes · md off | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--sizes · Sizes · md off | dark | label | font-size | 14px | 14px | ok |
| switch--sizes · Sizes · md off | dark | label | font-weight | 400 | 400 | ok |
| switch--sizes · Sizes · md off | dark | label | line-height | 24px | 24px | ok |
| switch--sizes · Sizes · md off | dark | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--sizes · Sizes · md on | light | root | gap | 8px | 8px | ok |
| switch--sizes · Sizes · md on | light | control | width | 40px | 40px | ok |
| switch--sizes · Sizes · md on | light | control | height | 24px | 24px | ok |
| switch--sizes · Sizes · md on | light | control | padding-top | 4px | 4px | ok |
| switch--sizes · Sizes · md on | light | control | padding-right | 4px | 4px | ok |
| switch--sizes · Sizes · md on | light | control | padding-bottom | 4px | 4px | ok |
| switch--sizes · Sizes · md on | light | control | padding-left | 4px | 4px | ok |
| switch--sizes · Sizes · md on | light | control | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · md on | light | control | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| switch--sizes · Sizes · md on | light | control | outline-style | none | none | ok |
| switch--sizes · Sizes · md on | light | thumb | width | 16px | 16px | ok |
| switch--sizes · Sizes · md on | light | thumb | height | 16px | 16px | ok |
| switch--sizes · Sizes · md on | light | thumb | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · md on | light | thumb | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--sizes · Sizes · md on | light | thumb | box-shadow | #1A1D210F 0px 1px 2px | oklch(0.23 0.009 260 / 0.06) 0px 1px 2px 0px | ok |
| switch--sizes · Sizes · md on | light | thumb | offset-x (in control) | 20px | 20px | ok |
| switch--sizes · Sizes · md on | light | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--sizes · Sizes · md on | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--sizes · Sizes · md on | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--sizes · Sizes · md on | light | label | font-size | 14px | 14px | ok |
| switch--sizes · Sizes · md on | light | label | font-weight | 400 | 400 | ok |
| switch--sizes · Sizes · md on | light | label | line-height | 24px | 24px | ok |
| switch--sizes · Sizes · md on | light | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--sizes · Sizes · md on | dark | root | gap | 8px | 8px | ok |
| switch--sizes · Sizes · md on | dark | control | width | 40px | 40px | ok |
| switch--sizes · Sizes · md on | dark | control | height | 24px | 24px | ok |
| switch--sizes · Sizes · md on | dark | control | padding-top | 4px | 4px | ok |
| switch--sizes · Sizes · md on | dark | control | padding-right | 4px | 4px | ok |
| switch--sizes · Sizes · md on | dark | control | padding-bottom | 4px | 4px | ok |
| switch--sizes · Sizes · md on | dark | control | padding-left | 4px | 4px | ok |
| switch--sizes · Sizes · md on | dark | control | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · md on | dark | control | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| switch--sizes · Sizes · md on | dark | control | outline-style | none | none | ok |
| switch--sizes · Sizes · md on | dark | thumb | width | 16px | 16px | ok |
| switch--sizes · Sizes · md on | dark | thumb | height | 16px | 16px | ok |
| switch--sizes · Sizes · md on | dark | thumb | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · md on | dark | thumb | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--sizes · Sizes · md on | dark | thumb | box-shadow | #0000004D 0px 1px 2px | oklch(0 0 0 / 0.3) 0px 1px 2px 0px | ok |
| switch--sizes · Sizes · md on | dark | thumb | offset-x (in control) | 20px | 20px | ok |
| switch--sizes · Sizes · md on | dark | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--sizes · Sizes · md on | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--sizes · Sizes · md on | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--sizes · Sizes · md on | dark | label | font-size | 14px | 14px | ok |
| switch--sizes · Sizes · md on | dark | label | font-weight | 400 | 400 | ok |
| switch--sizes · Sizes · md on | dark | label | line-height | 24px | 24px | ok |
| switch--sizes · Sizes · md on | dark | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--sizes · Sizes · lg off | light | root | gap | 8px | 8px | ok |
| switch--sizes · Sizes · lg off | light | control | width | 48px | 48px | ok |
| switch--sizes · Sizes · lg off | light | control | height | 32px | 32px | ok |
| switch--sizes · Sizes · lg off | light | control | padding-top | 4px | 4px | ok |
| switch--sizes · Sizes · lg off | light | control | padding-right | 4px | 4px | ok |
| switch--sizes · Sizes · lg off | light | control | padding-bottom | 4px | 4px | ok |
| switch--sizes · Sizes · lg off | light | control | padding-left | 4px | 4px | ok |
| switch--sizes · Sizes · lg off | light | control | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · lg off | light | control | background-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| switch--sizes · Sizes · lg off | light | control | outline-style | none | none | ok |
| switch--sizes · Sizes · lg off | light | thumb | width | 24px | 24px | ok |
| switch--sizes · Sizes · lg off | light | thumb | height | 24px | 24px | ok |
| switch--sizes · Sizes · lg off | light | thumb | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · lg off | light | thumb | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--sizes · Sizes · lg off | light | thumb | box-shadow | #1A1D210F 0px 1px 2px | oklch(0.23 0.009 260 / 0.06) 0px 1px 2px 0px | ok |
| switch--sizes · Sizes · lg off | light | thumb | offset-x (in control) | 4px | 4px | ok |
| switch--sizes · Sizes · lg off | light | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--sizes · Sizes · lg off | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--sizes · Sizes · lg off | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--sizes · Sizes · lg off | light | label | font-size | 16px | 16px | ok |
| switch--sizes · Sizes · lg off | light | label | font-weight | 400 | 400 | ok |
| switch--sizes · Sizes · lg off | light | label | line-height | 32px | 32px | ok |
| switch--sizes · Sizes · lg off | light | label | offset-x (in root) | 56px | 56.0px | ok |
| switch--sizes · Sizes · lg off | dark | root | gap | 8px | 8px | ok |
| switch--sizes · Sizes · lg off | dark | control | width | 48px | 48px | ok |
| switch--sizes · Sizes · lg off | dark | control | height | 32px | 32px | ok |
| switch--sizes · Sizes · lg off | dark | control | padding-top | 4px | 4px | ok |
| switch--sizes · Sizes · lg off | dark | control | padding-right | 4px | 4px | ok |
| switch--sizes · Sizes · lg off | dark | control | padding-bottom | 4px | 4px | ok |
| switch--sizes · Sizes · lg off | dark | control | padding-left | 4px | 4px | ok |
| switch--sizes · Sizes · lg off | dark | control | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · lg off | dark | control | background-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| switch--sizes · Sizes · lg off | dark | control | outline-style | none | none | ok |
| switch--sizes · Sizes · lg off | dark | thumb | width | 24px | 24px | ok |
| switch--sizes · Sizes · lg off | dark | thumb | height | 24px | 24px | ok |
| switch--sizes · Sizes · lg off | dark | thumb | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · lg off | dark | thumb | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| switch--sizes · Sizes · lg off | dark | thumb | box-shadow | #0000004D 0px 1px 2px | oklch(0 0 0 / 0.3) 0px 1px 2px 0px | ok |
| switch--sizes · Sizes · lg off | dark | thumb | offset-x (in control) | 4px | 4px | ok |
| switch--sizes · Sizes · lg off | dark | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--sizes · Sizes · lg off | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--sizes · Sizes · lg off | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--sizes · Sizes · lg off | dark | label | font-size | 16px | 16px | ok |
| switch--sizes · Sizes · lg off | dark | label | font-weight | 400 | 400 | ok |
| switch--sizes · Sizes · lg off | dark | label | line-height | 32px | 32px | ok |
| switch--sizes · Sizes · lg off | dark | label | offset-x (in root) | 56px | 56.0px | ok |
| switch--sizes · Sizes · lg on | light | root | gap | 8px | 8px | ok |
| switch--sizes · Sizes · lg on | light | control | width | 48px | 48px | ok |
| switch--sizes · Sizes · lg on | light | control | height | 32px | 32px | ok |
| switch--sizes · Sizes · lg on | light | control | padding-top | 4px | 4px | ok |
| switch--sizes · Sizes · lg on | light | control | padding-right | 4px | 4px | ok |
| switch--sizes · Sizes · lg on | light | control | padding-bottom | 4px | 4px | ok |
| switch--sizes · Sizes · lg on | light | control | padding-left | 4px | 4px | ok |
| switch--sizes · Sizes · lg on | light | control | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · lg on | light | control | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| switch--sizes · Sizes · lg on | light | control | outline-style | none | none | ok |
| switch--sizes · Sizes · lg on | light | thumb | width | 24px | 24px | ok |
| switch--sizes · Sizes · lg on | light | thumb | height | 24px | 24px | ok |
| switch--sizes · Sizes · lg on | light | thumb | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · lg on | light | thumb | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--sizes · Sizes · lg on | light | thumb | box-shadow | #1A1D210F 0px 1px 2px | oklch(0.23 0.009 260 / 0.06) 0px 1px 2px 0px | ok |
| switch--sizes · Sizes · lg on | light | thumb | offset-x (in control) | 20px | 20px | ok |
| switch--sizes · Sizes · lg on | light | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--sizes · Sizes · lg on | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--sizes · Sizes · lg on | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--sizes · Sizes · lg on | light | label | font-size | 16px | 16px | ok |
| switch--sizes · Sizes · lg on | light | label | font-weight | 400 | 400 | ok |
| switch--sizes · Sizes · lg on | light | label | line-height | 32px | 32px | ok |
| switch--sizes · Sizes · lg on | light | label | offset-x (in root) | 56px | 56.0px | ok |
| switch--sizes · Sizes · lg on | dark | root | gap | 8px | 8px | ok |
| switch--sizes · Sizes · lg on | dark | control | width | 48px | 48px | ok |
| switch--sizes · Sizes · lg on | dark | control | height | 32px | 32px | ok |
| switch--sizes · Sizes · lg on | dark | control | padding-top | 4px | 4px | ok |
| switch--sizes · Sizes · lg on | dark | control | padding-right | 4px | 4px | ok |
| switch--sizes · Sizes · lg on | dark | control | padding-bottom | 4px | 4px | ok |
| switch--sizes · Sizes · lg on | dark | control | padding-left | 4px | 4px | ok |
| switch--sizes · Sizes · lg on | dark | control | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · lg on | dark | control | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| switch--sizes · Sizes · lg on | dark | control | outline-style | none | none | ok |
| switch--sizes · Sizes · lg on | dark | thumb | width | 24px | 24px | ok |
| switch--sizes · Sizes · lg on | dark | thumb | height | 24px | 24px | ok |
| switch--sizes · Sizes · lg on | dark | thumb | border-radius | 9999px | 9999px | ok |
| switch--sizes · Sizes · lg on | dark | thumb | background-color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--sizes · Sizes · lg on | dark | thumb | box-shadow | #0000004D 0px 1px 2px | oklch(0 0 0 / 0.3) 0px 1px 2px 0px | ok |
| switch--sizes · Sizes · lg on | dark | thumb | offset-x (in control) | 20px | 20px | ok |
| switch--sizes · Sizes · lg on | dark | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--sizes · Sizes · lg on | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--sizes · Sizes · lg on | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--sizes · Sizes · lg on | dark | label | font-size | 16px | 16px | ok |
| switch--sizes · Sizes · lg on | dark | label | font-weight | 400 | 400 | ok |
| switch--sizes · Sizes · lg on | dark | label | line-height | 32px | 32px | ok |
| switch--sizes · Sizes · lg on | dark | label | offset-x (in root) | 56px | 56.0px | ok |
| switch--in-field · InField · switch (invalid, required) | light | root | gap | 8px | 8px | ok |
| switch--in-field · InField · switch (invalid, required) | light | control | width | 40px | 40px | ok |
| switch--in-field · InField · switch (invalid, required) | light | control | height | 24px | 24px | ok |
| switch--in-field · InField · switch (invalid, required) | light | control | padding-top | 4px | 4px | ok |
| switch--in-field · InField · switch (invalid, required) | light | control | padding-right | 4px | 4px | ok |
| switch--in-field · InField · switch (invalid, required) | light | control | padding-bottom | 4px | 4px | ok |
| switch--in-field · InField · switch (invalid, required) | light | control | padding-left | 4px | 4px | ok |
| switch--in-field · InField · switch (invalid, required) | light | control | border-radius | 9999px | 9999px | ok |
| switch--in-field · InField · switch (invalid, required) | light | control | background-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| switch--in-field · InField · switch (invalid, required) | light | control | outline-style | solid | solid | ok |
| switch--in-field · InField · switch (invalid, required) | light | control | outline-width | 1px | 1px | ok |
| switch--in-field · InField · switch (invalid, required) | light | control | outline-offset | 2px | 2px | ok |
| switch--in-field · InField · switch (invalid, required) | light | control | outline-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| switch--in-field · InField · switch (invalid, required) | light | thumb | width | 16px | 16px | ok |
| switch--in-field · InField · switch (invalid, required) | light | thumb | height | 16px | 16px | ok |
| switch--in-field · InField · switch (invalid, required) | light | thumb | border-radius | 9999px | 9999px | ok |
| switch--in-field · InField · switch (invalid, required) | light | thumb | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--in-field · InField · switch (invalid, required) | light | thumb | box-shadow | #1A1D210F 0px 1px 2px | oklch(0.23 0.009 260 / 0.06) 0px 1px 2px 0px | ok |
| switch--in-field · InField · switch (invalid, required) | light | thumb | offset-x (in control) | 4px | 4px | ok |
| switch--in-field · InField · switch (invalid, required) | light | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--in-field · InField · switch (invalid, required) | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| switch--in-field · InField · switch (invalid, required) | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--in-field · InField · switch (invalid, required) | light | label | font-size | 14px | 14px | ok |
| switch--in-field · InField · switch (invalid, required) | light | label | font-weight | 400 | 400 | ok |
| switch--in-field · InField · switch (invalid, required) | light | label | line-height | 24px | 24px | ok |
| switch--in-field · InField · switch (invalid, required) | light | label | offset-x (in root) | 48px | 48.0px | ok |
| switch--in-field · InField · switch (invalid, required) | dark | root | gap | 8px | 8px | ok |
| switch--in-field · InField · switch (invalid, required) | dark | control | width | 40px | 40px | ok |
| switch--in-field · InField · switch (invalid, required) | dark | control | height | 24px | 24px | ok |
| switch--in-field · InField · switch (invalid, required) | dark | control | padding-top | 4px | 4px | ok |
| switch--in-field · InField · switch (invalid, required) | dark | control | padding-right | 4px | 4px | ok |
| switch--in-field · InField · switch (invalid, required) | dark | control | padding-bottom | 4px | 4px | ok |
| switch--in-field · InField · switch (invalid, required) | dark | control | padding-left | 4px | 4px | ok |
| switch--in-field · InField · switch (invalid, required) | dark | control | border-radius | 9999px | 9999px | ok |
| switch--in-field · InField · switch (invalid, required) | dark | control | background-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| switch--in-field · InField · switch (invalid, required) | dark | control | outline-style | solid | solid | ok |
| switch--in-field · InField · switch (invalid, required) | dark | control | outline-width | 1px | 1px | ok |
| switch--in-field · InField · switch (invalid, required) | dark | control | outline-offset | 2px | 2px | ok |
| switch--in-field · InField · switch (invalid, required) | dark | control | outline-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| switch--in-field · InField · switch (invalid, required) | dark | thumb | width | 16px | 16px | ok |
| switch--in-field · InField · switch (invalid, required) | dark | thumb | height | 16px | 16px | ok |
| switch--in-field · InField · switch (invalid, required) | dark | thumb | border-radius | 9999px | 9999px | ok |
| switch--in-field · InField · switch (invalid, required) | dark | thumb | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| switch--in-field · InField · switch (invalid, required) | dark | thumb | box-shadow | #0000004D 0px 1px 2px | oklch(0 0 0 / 0.3) 0px 1px 2px 0px | ok |
| switch--in-field · InField · switch (invalid, required) | dark | thumb | offset-x (in control) | 4px | 4px | ok |
| switch--in-field · InField · switch (invalid, required) | dark | thumb | offset-y (in control) | 4px | 4px | ok |
| switch--in-field · InField · switch (invalid, required) | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| switch--in-field · InField · switch (invalid, required) | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| switch--in-field · InField · switch (invalid, required) | dark | label | font-size | 14px | 14px | ok |
| switch--in-field · InField · switch (invalid, required) | dark | label | font-weight | 400 | 400 | ok |
| switch--in-field · InField · switch (invalid, required) | dark | label | line-height | 24px | 24px | ok |
| switch--in-field · InField · switch (invalid, required) | dark | label | offset-x (in root) | 48px | 48.0px | ok |
