# Parity: Textarea · spec 0013

Code side: the Textarea stories (`Default`, `WithValue`, `Sizes`, `Hover`, `FocusVisible`, `Invalid`, `InvalidFocused`, `Disabled`, `ReadOnly`, `Autoresize`, `InField`, `InFieldInvalid`) on the published Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)). The newest successful `CI` run on `main` has head `5f848de5`, which is the pinned SHA, so the `textarea` folder and `packages/react/tokens/` match the pin. Each story was opened at 1280 × 720, in light and in dark (`globals=mode:<mode>`). The script waited for the play function to finish and for fonts to load, then read the `<textarea>` with `getComputedStyle` (plus `::placeholder`) and `getBoundingClientRect` in Playwright. The wrapped line count comes from a hidden mirror `div` at the same content width and font. Paper side: `get_computed_styles` of each `Textarea` instance (component `Ca6`) and its `Text` layer on the `Library` artboards `Textarea` (light) and `Textarea · Dark`; sizes come from `get_tree_summary`. Token references are resolved with the `get_tokens` export (`contentHash.tokens` `894f8e09`).

Mapping from cell to story:

- Each state row's _placeholder_ and _with value_ cell maps to the story named in its caption.
- **Synthesized cells** (`synthesized: …` in the caption) have no story. They were measured on the nearest story page with the value set or cleared in the DOM and an `input` event dispatched:
  - hover with value, on `Hover`;
  - focus visible with value, on `FocusVisible`;
  - invalid plus focus visible with no value, on `InvalidFocused`;
  - disabled with no value, on `Disabled`;
  - read only with no value, on `ReadOnly`.
- **Invalid with no value:** compared with the control of `InFieldInvalid` (`aria-invalid` from `Field.Root`, empty value).
- **`InField`:** its control is compared with the rest placeholder cell.
- **Not drawn here:** label, required indicator, helper and error text are Field parts, so the Field run draws them.
- **Sizes:** `Sizes` rows 0 to 2.
- **Autoresize:** `Autoresize`, at its checkpoint (123 px).

Normalization as spec 0002:

- lengths in px, within 0.5;
- colors in OKLCH: L within 0.003, C within 0.002, hue within 1° unless chroma is under 0.01;
- font family by its first name;
- Paper's 150 % line height token compared as 150 % × font size.

Paper omits defaults from `get_computed_styles`, so a missing `outline` reads as `none` and a missing `outline-offset` as `0px`. The component sets `outlineOffset: 0`, which the binding audit checks. Left out of the comparison:

- `resize`: `vertical`, or `none` with `autoresize`. The browser draws the grip, which is not a style.
- `transition` and `cursor`.
- Paper only chrome: `DocHeader`, `DocSection`, `DocPropsRow` and captions.

**Result: 708 rows (354 light, 354 dark), all `ok`.**

**Negative control** (read only, in the comparison input only, no Paper write): the Paper border of the `WithValue` cell was swapped from `border.strong` to `border.default`. The comparison reported exactly one DIFF per mode:

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| components-textarea--with-value · rest · value | light | root | border-color | oklch(86.9% 0.011 261.8) | oklch(0.5944 0.0155 258.36) | DIFF |
| components-textarea--with-value · rest · value | dark | root | border-color | oklch(41.1% 0.015 259.8) | oklch(0.5944 0.0155 258.36) | DIFF |

## Rows

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| components-textarea--default · rest · placeholder | light | root | height | 81px | 81 | ok |
| components-textarea--default · rest · placeholder | light | root | width | 320px | 320 | ok |
| components-textarea--default · rest · placeholder | light | root | min-height | 40px | 40px | ok |
| components-textarea--default · rest · placeholder | light | root | border-width | 1px | 1px | ok |
| components-textarea--default · rest · placeholder | light | root | border-style | solid | solid | ok |
| components-textarea--default · rest · placeholder | light | root | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| components-textarea--default · rest · placeholder | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| components-textarea--default · rest · placeholder | light | root | padding-block | 8px | 8px | ok |
| components-textarea--default · rest · placeholder | light | root | padding-inline | 12px | 12px | ok |
| components-textarea--default · rest · placeholder | light | root | border-radius | 6px | 6px | ok |
| components-textarea--default · rest · placeholder | light | root | outline-style | none | none | ok |
| components-textarea--default · rest · placeholder | light | text | color (placeholder) | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| components-textarea--default · rest · placeholder | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--default · rest · placeholder | light | text | font-size | 14px | 14px | ok |
| components-textarea--default · rest · placeholder | light | text | font-weight | 400 | 400 | ok |
| components-textarea--default · rest · placeholder | light | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--default · rest · placeholder | light | text | lines | 1 | 1 | ok |
| components-textarea--default · rest · placeholder | light | text | content width | 294px | 294 | ok |
| components-textarea--with-value · rest · value | light | root | height | 81px | 81 | ok |
| components-textarea--with-value · rest · value | light | root | width | 320px | 320 | ok |
| components-textarea--with-value · rest · value | light | root | min-height | 40px | 40px | ok |
| components-textarea--with-value · rest · value | light | root | border-width | 1px | 1px | ok |
| components-textarea--with-value · rest · value | light | root | border-style | solid | solid | ok |
| components-textarea--with-value · rest · value | light | root | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| components-textarea--with-value · rest · value | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| components-textarea--with-value · rest · value | light | root | padding-block | 8px | 8px | ok |
| components-textarea--with-value · rest · value | light | root | padding-inline | 12px | 12px | ok |
| components-textarea--with-value · rest · value | light | root | border-radius | 6px | 6px | ok |
| components-textarea--with-value · rest · value | light | root | outline-style | none | none | ok |
| components-textarea--with-value · rest · value | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| components-textarea--with-value · rest · value | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--with-value · rest · value | light | text | font-size | 14px | 14px | ok |
| components-textarea--with-value · rest · value | light | text | font-weight | 400 | 400 | ok |
| components-textarea--with-value · rest · value | light | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--with-value · rest · value | light | text | lines | 2 | 2 | ok |
| components-textarea--with-value · rest · value | light | text | content width | 294px | 294 | ok |
| components-textarea--hover · hover · placeholder | light | root | height | 81px | 81 | ok |
| components-textarea--hover · hover · placeholder | light | root | width | 320px | 320 | ok |
| components-textarea--hover · hover · placeholder | light | root | min-height | 40px | 40px | ok |
| components-textarea--hover · hover · placeholder | light | root | border-width | 1px | 1px | ok |
| components-textarea--hover · hover · placeholder | light | root | border-style | solid | solid | ok |
| components-textarea--hover · hover · placeholder | light | root | border-color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| components-textarea--hover · hover · placeholder | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| components-textarea--hover · hover · placeholder | light | root | padding-block | 8px | 8px | ok |
| components-textarea--hover · hover · placeholder | light | root | padding-inline | 12px | 12px | ok |
| components-textarea--hover · hover · placeholder | light | root | border-radius | 6px | 6px | ok |
| components-textarea--hover · hover · placeholder | light | root | outline-style | none | none | ok |
| components-textarea--hover · hover · placeholder | light | text | color (placeholder) | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| components-textarea--hover · hover · placeholder | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--hover · hover · placeholder | light | text | font-size | 14px | 14px | ok |
| components-textarea--hover · hover · placeholder | light | text | font-weight | 400 | 400 | ok |
| components-textarea--hover · hover · placeholder | light | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--hover · hover · placeholder | light | text | lines | 1 | 1 | ok |
| components-textarea--hover · hover · placeholder | light | text | content width | 294px | 294 | ok |
| components-textarea--hover (synthesized) · hover · value | light | root | height | 81px | 81 | ok |
| components-textarea--hover (synthesized) · hover · value | light | root | width | 320px | 320 | ok |
| components-textarea--hover (synthesized) · hover · value | light | root | min-height | 40px | 40px | ok |
| components-textarea--hover (synthesized) · hover · value | light | root | border-width | 1px | 1px | ok |
| components-textarea--hover (synthesized) · hover · value | light | root | border-style | solid | solid | ok |
| components-textarea--hover (synthesized) · hover · value | light | root | border-color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| components-textarea--hover (synthesized) · hover · value | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| components-textarea--hover (synthesized) · hover · value | light | root | padding-block | 8px | 8px | ok |
| components-textarea--hover (synthesized) · hover · value | light | root | padding-inline | 12px | 12px | ok |
| components-textarea--hover (synthesized) · hover · value | light | root | border-radius | 6px | 6px | ok |
| components-textarea--hover (synthesized) · hover · value | light | root | outline-style | none | none | ok |
| components-textarea--hover (synthesized) · hover · value | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| components-textarea--hover (synthesized) · hover · value | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--hover (synthesized) · hover · value | light | text | font-size | 14px | 14px | ok |
| components-textarea--hover (synthesized) · hover · value | light | text | font-weight | 400 | 400 | ok |
| components-textarea--hover (synthesized) · hover · value | light | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--hover (synthesized) · hover · value | light | text | lines | 2 | 2 | ok |
| components-textarea--hover (synthesized) · hover · value | light | text | content width | 294px | 294 | ok |
| components-textarea--focus-visible · focus-visible · placeholder | light | root | height | 81px | 81 | ok |
| components-textarea--focus-visible · focus-visible · placeholder | light | root | width | 320px | 320 | ok |
| components-textarea--focus-visible · focus-visible · placeholder | light | root | min-height | 40px | 40px | ok |
| components-textarea--focus-visible · focus-visible · placeholder | light | root | border-width | 1px | 1px | ok |
| components-textarea--focus-visible · focus-visible · placeholder | light | root | border-style | solid | solid | ok |
| components-textarea--focus-visible · focus-visible · placeholder | light | root | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| components-textarea--focus-visible · focus-visible · placeholder | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| components-textarea--focus-visible · focus-visible · placeholder | light | root | padding-block | 8px | 8px | ok |
| components-textarea--focus-visible · focus-visible · placeholder | light | root | padding-inline | 12px | 12px | ok |
| components-textarea--focus-visible · focus-visible · placeholder | light | root | border-radius | 6px | 6px | ok |
| components-textarea--focus-visible · focus-visible · placeholder | light | root | outline-style | solid | solid | ok |
| components-textarea--focus-visible · focus-visible · placeholder | light | root | outline-width | 2px | 2px | ok |
| components-textarea--focus-visible · focus-visible · placeholder | light | root | outline-offset | 0px | 0px | ok |
| components-textarea--focus-visible · focus-visible · placeholder | light | root | outline-color | oklch(62.9% 0.201 258.1) | oklch(0.6292 0.2008 258.08) | ok |
| components-textarea--focus-visible · focus-visible · placeholder | light | text | color (placeholder) | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| components-textarea--focus-visible · focus-visible · placeholder | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--focus-visible · focus-visible · placeholder | light | text | font-size | 14px | 14px | ok |
| components-textarea--focus-visible · focus-visible · placeholder | light | text | font-weight | 400 | 400 | ok |
| components-textarea--focus-visible · focus-visible · placeholder | light | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--focus-visible · focus-visible · placeholder | light | text | lines | 1 | 1 | ok |
| components-textarea--focus-visible · focus-visible · placeholder | light | text | content width | 294px | 294 | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | light | root | height | 81px | 81 | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | light | root | width | 320px | 320 | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | light | root | min-height | 40px | 40px | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | light | root | border-width | 1px | 1px | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | light | root | border-style | solid | solid | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | light | root | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | light | root | padding-block | 8px | 8px | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | light | root | padding-inline | 12px | 12px | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | light | root | border-radius | 6px | 6px | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | light | root | outline-style | solid | solid | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | light | root | outline-width | 2px | 2px | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | light | root | outline-offset | 0px | 0px | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | light | root | outline-color | oklch(62.9% 0.201 258.1) | oklch(0.6292 0.2008 258.08) | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | light | text | font-size | 14px | 14px | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | light | text | font-weight | 400 | 400 | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | light | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | light | text | lines | 2 | 2 | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | light | text | content width | 294px | 294 | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | light | root | height | 81px | 81 | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | light | root | width | 320px | 320 | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | light | root | min-height | 40px | 40px | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | light | root | border-width | 1px | 1px | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | light | root | border-style | solid | solid | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | light | root | border-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | light | root | padding-block | 8px | 8px | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | light | root | padding-inline | 12px | 12px | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | light | root | border-radius | 6px | 6px | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | light | root | outline-style | none | none | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | light | text | color (placeholder) | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | light | text | font-size | 14px | 14px | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | light | text | font-weight | 400 | 400 | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | light | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | light | text | lines | 1 | 1 | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | light | text | content width | 294px | 294 | ok |
| components-textarea--invalid · invalid · value | light | root | height | 81px | 81 | ok |
| components-textarea--invalid · invalid · value | light | root | width | 320px | 320 | ok |
| components-textarea--invalid · invalid · value | light | root | min-height | 40px | 40px | ok |
| components-textarea--invalid · invalid · value | light | root | border-width | 1px | 1px | ok |
| components-textarea--invalid · invalid · value | light | root | border-style | solid | solid | ok |
| components-textarea--invalid · invalid · value | light | root | border-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| components-textarea--invalid · invalid · value | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| components-textarea--invalid · invalid · value | light | root | padding-block | 8px | 8px | ok |
| components-textarea--invalid · invalid · value | light | root | padding-inline | 12px | 12px | ok |
| components-textarea--invalid · invalid · value | light | root | border-radius | 6px | 6px | ok |
| components-textarea--invalid · invalid · value | light | root | outline-style | none | none | ok |
| components-textarea--invalid · invalid · value | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| components-textarea--invalid · invalid · value | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--invalid · invalid · value | light | text | font-size | 14px | 14px | ok |
| components-textarea--invalid · invalid · value | light | text | font-weight | 400 | 400 | ok |
| components-textarea--invalid · invalid · value | light | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--invalid · invalid · value | light | text | lines | 2 | 2 | ok |
| components-textarea--invalid · invalid · value | light | text | content width | 294px | 294 | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | light | root | height | 81px | 81 | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | light | root | width | 320px | 320 | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | light | root | min-height | 40px | 40px | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | light | root | border-width | 1px | 1px | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | light | root | border-style | solid | solid | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | light | root | border-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | light | root | padding-block | 8px | 8px | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | light | root | padding-inline | 12px | 12px | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | light | root | border-radius | 6px | 6px | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | light | root | outline-style | solid | solid | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | light | root | outline-width | 2px | 2px | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | light | root | outline-offset | 0px | 0px | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | light | root | outline-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | light | text | color (placeholder) | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | light | text | font-size | 14px | 14px | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | light | text | font-weight | 400 | 400 | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | light | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | light | text | lines | 1 | 1 | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | light | text | content width | 294px | 294 | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | light | root | height | 81px | 81 | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | light | root | width | 320px | 320 | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | light | root | min-height | 40px | 40px | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | light | root | border-width | 1px | 1px | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | light | root | border-style | solid | solid | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | light | root | border-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | light | root | padding-block | 8px | 8px | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | light | root | padding-inline | 12px | 12px | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | light | root | border-radius | 6px | 6px | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | light | root | outline-style | solid | solid | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | light | root | outline-width | 2px | 2px | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | light | root | outline-offset | 0px | 0px | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | light | root | outline-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | light | text | font-size | 14px | 14px | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | light | text | font-weight | 400 | 400 | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | light | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | light | text | lines | 2 | 2 | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | light | text | content width | 294px | 294 | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | light | root | height | 81px | 81 | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | light | root | width | 320px | 320 | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | light | root | min-height | 40px | 40px | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | light | root | border-width | 1px | 1px | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | light | root | border-style | solid | solid | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | light | root | border-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | light | root | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | light | root | padding-block | 8px | 8px | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | light | root | padding-inline | 12px | 12px | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | light | root | border-radius | 6px | 6px | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | light | root | outline-style | none | none | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | light | text | color (placeholder) | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | light | text | font-size | 14px | 14px | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | light | text | font-weight | 400 | 400 | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | light | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | light | text | lines | 1 | 1 | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | light | text | content width | 294px | 294 | ok |
| components-textarea--disabled · disabled · value | light | root | height | 81px | 81 | ok |
| components-textarea--disabled · disabled · value | light | root | width | 320px | 320 | ok |
| components-textarea--disabled · disabled · value | light | root | min-height | 40px | 40px | ok |
| components-textarea--disabled · disabled · value | light | root | border-width | 1px | 1px | ok |
| components-textarea--disabled · disabled · value | light | root | border-style | solid | solid | ok |
| components-textarea--disabled · disabled · value | light | root | border-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| components-textarea--disabled · disabled · value | light | root | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| components-textarea--disabled · disabled · value | light | root | padding-block | 8px | 8px | ok |
| components-textarea--disabled · disabled · value | light | root | padding-inline | 12px | 12px | ok |
| components-textarea--disabled · disabled · value | light | root | border-radius | 6px | 6px | ok |
| components-textarea--disabled · disabled · value | light | root | outline-style | none | none | ok |
| components-textarea--disabled · disabled · value | light | text | color | oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| components-textarea--disabled · disabled · value | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--disabled · disabled · value | light | text | font-size | 14px | 14px | ok |
| components-textarea--disabled · disabled · value | light | text | font-weight | 400 | 400 | ok |
| components-textarea--disabled · disabled · value | light | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--disabled · disabled · value | light | text | lines | 2 | 2 | ok |
| components-textarea--disabled · disabled · value | light | text | content width | 294px | 294 | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | light | root | height | 81px | 81 | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | light | root | width | 320px | 320 | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | light | root | min-height | 40px | 40px | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | light | root | border-width | 1px | 1px | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | light | root | border-style | solid | solid | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | light | root | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | light | root | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | light | root | padding-block | 8px | 8px | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | light | root | padding-inline | 12px | 12px | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | light | root | border-radius | 6px | 6px | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | light | root | outline-style | none | none | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | light | text | color (placeholder) | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | light | text | font-size | 14px | 14px | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | light | text | font-weight | 400 | 400 | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | light | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | light | text | lines | 1 | 1 | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | light | text | content width | 294px | 294 | ok |
| components-textarea--read-only · read-only · value | light | root | height | 81px | 81 | ok |
| components-textarea--read-only · read-only · value | light | root | width | 320px | 320 | ok |
| components-textarea--read-only · read-only · value | light | root | min-height | 40px | 40px | ok |
| components-textarea--read-only · read-only · value | light | root | border-width | 1px | 1px | ok |
| components-textarea--read-only · read-only · value | light | root | border-style | solid | solid | ok |
| components-textarea--read-only · read-only · value | light | root | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| components-textarea--read-only · read-only · value | light | root | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| components-textarea--read-only · read-only · value | light | root | padding-block | 8px | 8px | ok |
| components-textarea--read-only · read-only · value | light | root | padding-inline | 12px | 12px | ok |
| components-textarea--read-only · read-only · value | light | root | border-radius | 6px | 6px | ok |
| components-textarea--read-only · read-only · value | light | root | outline-style | none | none | ok |
| components-textarea--read-only · read-only · value | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| components-textarea--read-only · read-only · value | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--read-only · read-only · value | light | text | font-size | 14px | 14px | ok |
| components-textarea--read-only · read-only · value | light | text | font-weight | 400 | 400 | ok |
| components-textarea--read-only · read-only · value | light | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--read-only · read-only · value | light | text | lines | 2 | 2 | ok |
| components-textarea--read-only · read-only · value | light | text | content width | 294px | 294 | ok |
| components-textarea--sizes · sizes · sm | light | root | height | 73px | 73 | ok |
| components-textarea--sizes · sizes · sm | light | root | width | 320px | 320 | ok |
| components-textarea--sizes · sizes · sm | light | root | min-height | 32px | 32px | ok |
| components-textarea--sizes · sizes · sm | light | root | border-width | 1px | 1px | ok |
| components-textarea--sizes · sizes · sm | light | root | border-style | solid | solid | ok |
| components-textarea--sizes · sizes · sm | light | root | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| components-textarea--sizes · sizes · sm | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| components-textarea--sizes · sizes · sm | light | root | padding-block | 4px | 4px | ok |
| components-textarea--sizes · sizes · sm | light | root | padding-inline | 8px | 8px | ok |
| components-textarea--sizes · sizes · sm | light | root | border-radius | 6px | 6px | ok |
| components-textarea--sizes · sizes · sm | light | root | outline-style | none | none | ok |
| components-textarea--sizes · sizes · sm | light | text | color (placeholder) | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| components-textarea--sizes · sizes · sm | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--sizes · sizes · sm | light | text | font-size | 14px | 14px | ok |
| components-textarea--sizes · sizes · sm | light | text | font-weight | 400 | 400 | ok |
| components-textarea--sizes · sizes · sm | light | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--sizes · sizes · sm | light | text | lines | 1 | 1 | ok |
| components-textarea--sizes · sizes · sm | light | text | content width | 302px | 302 | ok |
| components-textarea--sizes · sizes · md | light | root | height | 81px | 81 | ok |
| components-textarea--sizes · sizes · md | light | root | width | 320px | 320 | ok |
| components-textarea--sizes · sizes · md | light | root | min-height | 40px | 40px | ok |
| components-textarea--sizes · sizes · md | light | root | border-width | 1px | 1px | ok |
| components-textarea--sizes · sizes · md | light | root | border-style | solid | solid | ok |
| components-textarea--sizes · sizes · md | light | root | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| components-textarea--sizes · sizes · md | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| components-textarea--sizes · sizes · md | light | root | padding-block | 8px | 8px | ok |
| components-textarea--sizes · sizes · md | light | root | padding-inline | 12px | 12px | ok |
| components-textarea--sizes · sizes · md | light | root | border-radius | 6px | 6px | ok |
| components-textarea--sizes · sizes · md | light | root | outline-style | none | none | ok |
| components-textarea--sizes · sizes · md | light | text | color (placeholder) | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| components-textarea--sizes · sizes · md | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--sizes · sizes · md | light | text | font-size | 14px | 14px | ok |
| components-textarea--sizes · sizes · md | light | text | font-weight | 400 | 400 | ok |
| components-textarea--sizes · sizes · md | light | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--sizes · sizes · md | light | text | lines | 1 | 1 | ok |
| components-textarea--sizes · sizes · md | light | text | content width | 294px | 294 | ok |
| components-textarea--sizes · sizes · lg | light | root | height | 98px | 98 | ok |
| components-textarea--sizes · sizes · lg | light | root | width | 320px | 320 | ok |
| components-textarea--sizes · sizes · lg | light | root | min-height | 48px | 48px | ok |
| components-textarea--sizes · sizes · lg | light | root | border-width | 1px | 1px | ok |
| components-textarea--sizes · sizes · lg | light | root | border-style | solid | solid | ok |
| components-textarea--sizes · sizes · lg | light | root | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| components-textarea--sizes · sizes · lg | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| components-textarea--sizes · sizes · lg | light | root | padding-block | 12px | 12px | ok |
| components-textarea--sizes · sizes · lg | light | root | padding-inline | 16px | 16px | ok |
| components-textarea--sizes · sizes · lg | light | root | border-radius | 6px | 6px | ok |
| components-textarea--sizes · sizes · lg | light | root | outline-style | none | none | ok |
| components-textarea--sizes · sizes · lg | light | text | color (placeholder) | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| components-textarea--sizes · sizes · lg | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--sizes · sizes · lg | light | text | font-size | 16px | 16px | ok |
| components-textarea--sizes · sizes · lg | light | text | font-weight | 400 | 400 | ok |
| components-textarea--sizes · sizes · lg | light | text | line-height | var(--tq-font-line-height-normal) (24px) | 24px | ok |
| components-textarea--sizes · sizes · lg | light | text | lines | 1 | 1 | ok |
| components-textarea--sizes · sizes · lg | light | text | content width | 286px | 286 | ok |
| components-textarea--autoresize · autoresize | light | root | height | 123px | 123 | ok |
| components-textarea--autoresize · autoresize | light | root | width | 320px | 320 | ok |
| components-textarea--autoresize · autoresize | light | root | min-height | 40px | 40px | ok |
| components-textarea--autoresize · autoresize | light | root | border-width | 1px | 1px | ok |
| components-textarea--autoresize · autoresize | light | root | border-style | solid | solid | ok |
| components-textarea--autoresize · autoresize | light | root | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| components-textarea--autoresize · autoresize | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| components-textarea--autoresize · autoresize | light | root | padding-block | 8px | 8px | ok |
| components-textarea--autoresize · autoresize | light | root | padding-inline | 12px | 12px | ok |
| components-textarea--autoresize · autoresize | light | root | border-radius | 6px | 6px | ok |
| components-textarea--autoresize · autoresize | light | root | outline-style | none | none | ok |
| components-textarea--autoresize · autoresize | light | text | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| components-textarea--autoresize · autoresize | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--autoresize · autoresize | light | text | font-size | 14px | 14px | ok |
| components-textarea--autoresize · autoresize | light | text | font-weight | 400 | 400 | ok |
| components-textarea--autoresize · autoresize | light | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--autoresize · autoresize | light | text | lines | 5 | 5 | ok |
| components-textarea--autoresize · autoresize | light | text | content width | 294px | 294 | ok |
| components-textarea--in-field · InField (control only) · in field · control | light | root | height | 81px | 81 | ok |
| components-textarea--in-field · InField (control only) · in field · control | light | root | width | 320px | 320 | ok |
| components-textarea--in-field · InField (control only) · in field · control | light | root | min-height | 40px | 40px | ok |
| components-textarea--in-field · InField (control only) · in field · control | light | root | border-width | 1px | 1px | ok |
| components-textarea--in-field · InField (control only) · in field · control | light | root | border-style | solid | solid | ok |
| components-textarea--in-field · InField (control only) · in field · control | light | root | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| components-textarea--in-field · InField (control only) · in field · control | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| components-textarea--in-field · InField (control only) · in field · control | light | root | padding-block | 8px | 8px | ok |
| components-textarea--in-field · InField (control only) · in field · control | light | root | padding-inline | 12px | 12px | ok |
| components-textarea--in-field · InField (control only) · in field · control | light | root | border-radius | 6px | 6px | ok |
| components-textarea--in-field · InField (control only) · in field · control | light | root | outline-style | none | none | ok |
| components-textarea--in-field · InField (control only) · in field · control | light | text | color (placeholder) | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| components-textarea--in-field · InField (control only) · in field · control | light | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--in-field · InField (control only) · in field · control | light | text | font-size | 14px | 14px | ok |
| components-textarea--in-field · InField (control only) · in field · control | light | text | font-weight | 400 | 400 | ok |
| components-textarea--in-field · InField (control only) · in field · control | light | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--in-field · InField (control only) · in field · control | light | text | lines | 1 | 1 | ok |
| components-textarea--in-field · InField (control only) · in field · control | light | text | content width | 294px | 294 | ok |
| components-textarea--default · rest · placeholder | dark | root | height | 81px | 81 | ok |
| components-textarea--default · rest · placeholder | dark | root | width | 320px | 320 | ok |
| components-textarea--default · rest · placeholder | dark | root | min-height | 40px | 40px | ok |
| components-textarea--default · rest · placeholder | dark | root | border-width | 1px | 1px | ok |
| components-textarea--default · rest · placeholder | dark | root | border-style | solid | solid | ok |
| components-textarea--default · rest · placeholder | dark | root | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| components-textarea--default · rest · placeholder | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| components-textarea--default · rest · placeholder | dark | root | padding-block | 8px | 8px | ok |
| components-textarea--default · rest · placeholder | dark | root | padding-inline | 12px | 12px | ok |
| components-textarea--default · rest · placeholder | dark | root | border-radius | 6px | 6px | ok |
| components-textarea--default · rest · placeholder | dark | root | outline-style | none | none | ok |
| components-textarea--default · rest · placeholder | dark | text | color (placeholder) | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| components-textarea--default · rest · placeholder | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--default · rest · placeholder | dark | text | font-size | 14px | 14px | ok |
| components-textarea--default · rest · placeholder | dark | text | font-weight | 400 | 400 | ok |
| components-textarea--default · rest · placeholder | dark | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--default · rest · placeholder | dark | text | lines | 1 | 1 | ok |
| components-textarea--default · rest · placeholder | dark | text | content width | 294px | 294 | ok |
| components-textarea--with-value · rest · value | dark | root | height | 81px | 81 | ok |
| components-textarea--with-value · rest · value | dark | root | width | 320px | 320 | ok |
| components-textarea--with-value · rest · value | dark | root | min-height | 40px | 40px | ok |
| components-textarea--with-value · rest · value | dark | root | border-width | 1px | 1px | ok |
| components-textarea--with-value · rest · value | dark | root | border-style | solid | solid | ok |
| components-textarea--with-value · rest · value | dark | root | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| components-textarea--with-value · rest · value | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| components-textarea--with-value · rest · value | dark | root | padding-block | 8px | 8px | ok |
| components-textarea--with-value · rest · value | dark | root | padding-inline | 12px | 12px | ok |
| components-textarea--with-value · rest · value | dark | root | border-radius | 6px | 6px | ok |
| components-textarea--with-value · rest · value | dark | root | outline-style | none | none | ok |
| components-textarea--with-value · rest · value | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| components-textarea--with-value · rest · value | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--with-value · rest · value | dark | text | font-size | 14px | 14px | ok |
| components-textarea--with-value · rest · value | dark | text | font-weight | 400 | 400 | ok |
| components-textarea--with-value · rest · value | dark | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--with-value · rest · value | dark | text | lines | 2 | 2 | ok |
| components-textarea--with-value · rest · value | dark | text | content width | 294px | 294 | ok |
| components-textarea--hover · hover · placeholder | dark | root | height | 81px | 81 | ok |
| components-textarea--hover · hover · placeholder | dark | root | width | 320px | 320 | ok |
| components-textarea--hover · hover · placeholder | dark | root | min-height | 40px | 40px | ok |
| components-textarea--hover · hover · placeholder | dark | root | border-width | 1px | 1px | ok |
| components-textarea--hover · hover · placeholder | dark | root | border-style | solid | solid | ok |
| components-textarea--hover · hover · placeholder | dark | root | border-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| components-textarea--hover · hover · placeholder | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| components-textarea--hover · hover · placeholder | dark | root | padding-block | 8px | 8px | ok |
| components-textarea--hover · hover · placeholder | dark | root | padding-inline | 12px | 12px | ok |
| components-textarea--hover · hover · placeholder | dark | root | border-radius | 6px | 6px | ok |
| components-textarea--hover · hover · placeholder | dark | root | outline-style | none | none | ok |
| components-textarea--hover · hover · placeholder | dark | text | color (placeholder) | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| components-textarea--hover · hover · placeholder | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--hover · hover · placeholder | dark | text | font-size | 14px | 14px | ok |
| components-textarea--hover · hover · placeholder | dark | text | font-weight | 400 | 400 | ok |
| components-textarea--hover · hover · placeholder | dark | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--hover · hover · placeholder | dark | text | lines | 1 | 1 | ok |
| components-textarea--hover · hover · placeholder | dark | text | content width | 294px | 294 | ok |
| components-textarea--hover (synthesized) · hover · value | dark | root | height | 81px | 81 | ok |
| components-textarea--hover (synthesized) · hover · value | dark | root | width | 320px | 320 | ok |
| components-textarea--hover (synthesized) · hover · value | dark | root | min-height | 40px | 40px | ok |
| components-textarea--hover (synthesized) · hover · value | dark | root | border-width | 1px | 1px | ok |
| components-textarea--hover (synthesized) · hover · value | dark | root | border-style | solid | solid | ok |
| components-textarea--hover (synthesized) · hover · value | dark | root | border-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| components-textarea--hover (synthesized) · hover · value | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| components-textarea--hover (synthesized) · hover · value | dark | root | padding-block | 8px | 8px | ok |
| components-textarea--hover (synthesized) · hover · value | dark | root | padding-inline | 12px | 12px | ok |
| components-textarea--hover (synthesized) · hover · value | dark | root | border-radius | 6px | 6px | ok |
| components-textarea--hover (synthesized) · hover · value | dark | root | outline-style | none | none | ok |
| components-textarea--hover (synthesized) · hover · value | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| components-textarea--hover (synthesized) · hover · value | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--hover (synthesized) · hover · value | dark | text | font-size | 14px | 14px | ok |
| components-textarea--hover (synthesized) · hover · value | dark | text | font-weight | 400 | 400 | ok |
| components-textarea--hover (synthesized) · hover · value | dark | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--hover (synthesized) · hover · value | dark | text | lines | 2 | 2 | ok |
| components-textarea--hover (synthesized) · hover · value | dark | text | content width | 294px | 294 | ok |
| components-textarea--focus-visible · focus-visible · placeholder | dark | root | height | 81px | 81 | ok |
| components-textarea--focus-visible · focus-visible · placeholder | dark | root | width | 320px | 320 | ok |
| components-textarea--focus-visible · focus-visible · placeholder | dark | root | min-height | 40px | 40px | ok |
| components-textarea--focus-visible · focus-visible · placeholder | dark | root | border-width | 1px | 1px | ok |
| components-textarea--focus-visible · focus-visible · placeholder | dark | root | border-style | solid | solid | ok |
| components-textarea--focus-visible · focus-visible · placeholder | dark | root | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| components-textarea--focus-visible · focus-visible · placeholder | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| components-textarea--focus-visible · focus-visible · placeholder | dark | root | padding-block | 8px | 8px | ok |
| components-textarea--focus-visible · focus-visible · placeholder | dark | root | padding-inline | 12px | 12px | ok |
| components-textarea--focus-visible · focus-visible · placeholder | dark | root | border-radius | 6px | 6px | ok |
| components-textarea--focus-visible · focus-visible · placeholder | dark | root | outline-style | solid | solid | ok |
| components-textarea--focus-visible · focus-visible · placeholder | dark | root | outline-width | 2px | 2px | ok |
| components-textarea--focus-visible · focus-visible · placeholder | dark | root | outline-offset | 0px | 0px | ok |
| components-textarea--focus-visible · focus-visible · placeholder | dark | root | outline-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| components-textarea--focus-visible · focus-visible · placeholder | dark | text | color (placeholder) | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| components-textarea--focus-visible · focus-visible · placeholder | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--focus-visible · focus-visible · placeholder | dark | text | font-size | 14px | 14px | ok |
| components-textarea--focus-visible · focus-visible · placeholder | dark | text | font-weight | 400 | 400 | ok |
| components-textarea--focus-visible · focus-visible · placeholder | dark | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--focus-visible · focus-visible · placeholder | dark | text | lines | 1 | 1 | ok |
| components-textarea--focus-visible · focus-visible · placeholder | dark | text | content width | 294px | 294 | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | dark | root | height | 81px | 81 | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | dark | root | width | 320px | 320 | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | dark | root | min-height | 40px | 40px | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | dark | root | border-width | 1px | 1px | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | dark | root | border-style | solid | solid | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | dark | root | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | dark | root | padding-block | 8px | 8px | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | dark | root | padding-inline | 12px | 12px | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | dark | root | border-radius | 6px | 6px | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | dark | root | outline-style | solid | solid | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | dark | root | outline-width | 2px | 2px | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | dark | root | outline-offset | 0px | 0px | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | dark | root | outline-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | dark | text | font-size | 14px | 14px | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | dark | text | font-weight | 400 | 400 | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | dark | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | dark | text | lines | 2 | 2 | ok |
| components-textarea--focus-visible (synthesized) · focus-visible · value | dark | text | content width | 294px | 294 | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | dark | root | height | 81px | 81 | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | dark | root | width | 320px | 320 | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | dark | root | min-height | 40px | 40px | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | dark | root | border-width | 1px | 1px | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | dark | root | border-style | solid | solid | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | dark | root | border-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | dark | root | padding-block | 8px | 8px | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | dark | root | padding-inline | 12px | 12px | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | dark | root | border-radius | 6px | 6px | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | dark | root | outline-style | none | none | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | dark | text | color (placeholder) | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | dark | text | font-size | 14px | 14px | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | dark | text | font-weight | 400 | 400 | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | dark | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | dark | text | lines | 1 | 1 | ok |
| components-textarea--in-field-invalid · InFieldInvalid (control only) · invalid · placeholder | dark | text | content width | 294px | 294 | ok |
| components-textarea--invalid · invalid · value | dark | root | height | 81px | 81 | ok |
| components-textarea--invalid · invalid · value | dark | root | width | 320px | 320 | ok |
| components-textarea--invalid · invalid · value | dark | root | min-height | 40px | 40px | ok |
| components-textarea--invalid · invalid · value | dark | root | border-width | 1px | 1px | ok |
| components-textarea--invalid · invalid · value | dark | root | border-style | solid | solid | ok |
| components-textarea--invalid · invalid · value | dark | root | border-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| components-textarea--invalid · invalid · value | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| components-textarea--invalid · invalid · value | dark | root | padding-block | 8px | 8px | ok |
| components-textarea--invalid · invalid · value | dark | root | padding-inline | 12px | 12px | ok |
| components-textarea--invalid · invalid · value | dark | root | border-radius | 6px | 6px | ok |
| components-textarea--invalid · invalid · value | dark | root | outline-style | none | none | ok |
| components-textarea--invalid · invalid · value | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| components-textarea--invalid · invalid · value | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--invalid · invalid · value | dark | text | font-size | 14px | 14px | ok |
| components-textarea--invalid · invalid · value | dark | text | font-weight | 400 | 400 | ok |
| components-textarea--invalid · invalid · value | dark | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--invalid · invalid · value | dark | text | lines | 2 | 2 | ok |
| components-textarea--invalid · invalid · value | dark | text | content width | 294px | 294 | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | dark | root | height | 81px | 81 | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | dark | root | width | 320px | 320 | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | dark | root | min-height | 40px | 40px | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | dark | root | border-width | 1px | 1px | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | dark | root | border-style | solid | solid | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | dark | root | border-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | dark | root | padding-block | 8px | 8px | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | dark | root | padding-inline | 12px | 12px | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | dark | root | border-radius | 6px | 6px | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | dark | root | outline-style | solid | solid | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | dark | root | outline-width | 2px | 2px | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | dark | root | outline-offset | 0px | 0px | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | dark | root | outline-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | dark | text | color (placeholder) | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | dark | text | font-size | 14px | 14px | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | dark | text | font-weight | 400 | 400 | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | dark | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | dark | text | lines | 1 | 1 | ok |
| components-textarea--invalid-focused (synthesized) · invalid focus-visible · placeholder | dark | text | content width | 294px | 294 | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | dark | root | height | 81px | 81 | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | dark | root | width | 320px | 320 | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | dark | root | min-height | 40px | 40px | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | dark | root | border-width | 1px | 1px | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | dark | root | border-style | solid | solid | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | dark | root | border-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | dark | root | padding-block | 8px | 8px | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | dark | root | padding-inline | 12px | 12px | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | dark | root | border-radius | 6px | 6px | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | dark | root | outline-style | solid | solid | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | dark | root | outline-width | 2px | 2px | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | dark | root | outline-offset | 0px | 0px | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | dark | root | outline-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | dark | text | font-size | 14px | 14px | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | dark | text | font-weight | 400 | 400 | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | dark | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | dark | text | lines | 2 | 2 | ok |
| components-textarea--invalid-focused · invalid focus-visible · value | dark | text | content width | 294px | 294 | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | dark | root | height | 81px | 81 | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | dark | root | width | 320px | 320 | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | dark | root | min-height | 40px | 40px | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | dark | root | border-width | 1px | 1px | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | dark | root | border-style | solid | solid | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | dark | root | border-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | dark | root | padding-block | 8px | 8px | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | dark | root | padding-inline | 12px | 12px | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | dark | root | border-radius | 6px | 6px | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | dark | root | outline-style | none | none | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | dark | text | color (placeholder) | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | dark | text | font-size | 14px | 14px | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | dark | text | font-weight | 400 | 400 | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | dark | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | dark | text | lines | 1 | 1 | ok |
| components-textarea--disabled (synthesized) · disabled · placeholder | dark | text | content width | 294px | 294 | ok |
| components-textarea--disabled · disabled · value | dark | root | height | 81px | 81 | ok |
| components-textarea--disabled · disabled · value | dark | root | width | 320px | 320 | ok |
| components-textarea--disabled · disabled · value | dark | root | min-height | 40px | 40px | ok |
| components-textarea--disabled · disabled · value | dark | root | border-width | 1px | 1px | ok |
| components-textarea--disabled · disabled · value | dark | root | border-style | solid | solid | ok |
| components-textarea--disabled · disabled · value | dark | root | border-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| components-textarea--disabled · disabled · value | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| components-textarea--disabled · disabled · value | dark | root | padding-block | 8px | 8px | ok |
| components-textarea--disabled · disabled · value | dark | root | padding-inline | 12px | 12px | ok |
| components-textarea--disabled · disabled · value | dark | root | border-radius | 6px | 6px | ok |
| components-textarea--disabled · disabled · value | dark | root | outline-style | none | none | ok |
| components-textarea--disabled · disabled · value | dark | text | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| components-textarea--disabled · disabled · value | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--disabled · disabled · value | dark | text | font-size | 14px | 14px | ok |
| components-textarea--disabled · disabled · value | dark | text | font-weight | 400 | 400 | ok |
| components-textarea--disabled · disabled · value | dark | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--disabled · disabled · value | dark | text | lines | 2 | 2 | ok |
| components-textarea--disabled · disabled · value | dark | text | content width | 294px | 294 | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | dark | root | height | 81px | 81 | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | dark | root | width | 320px | 320 | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | dark | root | min-height | 40px | 40px | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | dark | root | border-width | 1px | 1px | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | dark | root | border-style | solid | solid | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | dark | root | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | dark | root | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | dark | root | padding-block | 8px | 8px | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | dark | root | padding-inline | 12px | 12px | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | dark | root | border-radius | 6px | 6px | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | dark | root | outline-style | none | none | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | dark | text | color (placeholder) | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | dark | text | font-size | 14px | 14px | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | dark | text | font-weight | 400 | 400 | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | dark | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | dark | text | lines | 1 | 1 | ok |
| components-textarea--read-only (synthesized) · read-only · placeholder | dark | text | content width | 294px | 294 | ok |
| components-textarea--read-only · read-only · value | dark | root | height | 81px | 81 | ok |
| components-textarea--read-only · read-only · value | dark | root | width | 320px | 320 | ok |
| components-textarea--read-only · read-only · value | dark | root | min-height | 40px | 40px | ok |
| components-textarea--read-only · read-only · value | dark | root | border-width | 1px | 1px | ok |
| components-textarea--read-only · read-only · value | dark | root | border-style | solid | solid | ok |
| components-textarea--read-only · read-only · value | dark | root | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| components-textarea--read-only · read-only · value | dark | root | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| components-textarea--read-only · read-only · value | dark | root | padding-block | 8px | 8px | ok |
| components-textarea--read-only · read-only · value | dark | root | padding-inline | 12px | 12px | ok |
| components-textarea--read-only · read-only · value | dark | root | border-radius | 6px | 6px | ok |
| components-textarea--read-only · read-only · value | dark | root | outline-style | none | none | ok |
| components-textarea--read-only · read-only · value | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| components-textarea--read-only · read-only · value | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--read-only · read-only · value | dark | text | font-size | 14px | 14px | ok |
| components-textarea--read-only · read-only · value | dark | text | font-weight | 400 | 400 | ok |
| components-textarea--read-only · read-only · value | dark | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--read-only · read-only · value | dark | text | lines | 2 | 2 | ok |
| components-textarea--read-only · read-only · value | dark | text | content width | 294px | 294 | ok |
| components-textarea--sizes · sizes · sm | dark | root | height | 73px | 73 | ok |
| components-textarea--sizes · sizes · sm | dark | root | width | 320px | 320 | ok |
| components-textarea--sizes · sizes · sm | dark | root | min-height | 32px | 32px | ok |
| components-textarea--sizes · sizes · sm | dark | root | border-width | 1px | 1px | ok |
| components-textarea--sizes · sizes · sm | dark | root | border-style | solid | solid | ok |
| components-textarea--sizes · sizes · sm | dark | root | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| components-textarea--sizes · sizes · sm | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| components-textarea--sizes · sizes · sm | dark | root | padding-block | 4px | 4px | ok |
| components-textarea--sizes · sizes · sm | dark | root | padding-inline | 8px | 8px | ok |
| components-textarea--sizes · sizes · sm | dark | root | border-radius | 6px | 6px | ok |
| components-textarea--sizes · sizes · sm | dark | root | outline-style | none | none | ok |
| components-textarea--sizes · sizes · sm | dark | text | color (placeholder) | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| components-textarea--sizes · sizes · sm | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--sizes · sizes · sm | dark | text | font-size | 14px | 14px | ok |
| components-textarea--sizes · sizes · sm | dark | text | font-weight | 400 | 400 | ok |
| components-textarea--sizes · sizes · sm | dark | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--sizes · sizes · sm | dark | text | lines | 1 | 1 | ok |
| components-textarea--sizes · sizes · sm | dark | text | content width | 302px | 302 | ok |
| components-textarea--sizes · sizes · md | dark | root | height | 81px | 81 | ok |
| components-textarea--sizes · sizes · md | dark | root | width | 320px | 320 | ok |
| components-textarea--sizes · sizes · md | dark | root | min-height | 40px | 40px | ok |
| components-textarea--sizes · sizes · md | dark | root | border-width | 1px | 1px | ok |
| components-textarea--sizes · sizes · md | dark | root | border-style | solid | solid | ok |
| components-textarea--sizes · sizes · md | dark | root | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| components-textarea--sizes · sizes · md | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| components-textarea--sizes · sizes · md | dark | root | padding-block | 8px | 8px | ok |
| components-textarea--sizes · sizes · md | dark | root | padding-inline | 12px | 12px | ok |
| components-textarea--sizes · sizes · md | dark | root | border-radius | 6px | 6px | ok |
| components-textarea--sizes · sizes · md | dark | root | outline-style | none | none | ok |
| components-textarea--sizes · sizes · md | dark | text | color (placeholder) | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| components-textarea--sizes · sizes · md | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--sizes · sizes · md | dark | text | font-size | 14px | 14px | ok |
| components-textarea--sizes · sizes · md | dark | text | font-weight | 400 | 400 | ok |
| components-textarea--sizes · sizes · md | dark | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--sizes · sizes · md | dark | text | lines | 1 | 1 | ok |
| components-textarea--sizes · sizes · md | dark | text | content width | 294px | 294 | ok |
| components-textarea--sizes · sizes · lg | dark | root | height | 98px | 98 | ok |
| components-textarea--sizes · sizes · lg | dark | root | width | 320px | 320 | ok |
| components-textarea--sizes · sizes · lg | dark | root | min-height | 48px | 48px | ok |
| components-textarea--sizes · sizes · lg | dark | root | border-width | 1px | 1px | ok |
| components-textarea--sizes · sizes · lg | dark | root | border-style | solid | solid | ok |
| components-textarea--sizes · sizes · lg | dark | root | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| components-textarea--sizes · sizes · lg | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| components-textarea--sizes · sizes · lg | dark | root | padding-block | 12px | 12px | ok |
| components-textarea--sizes · sizes · lg | dark | root | padding-inline | 16px | 16px | ok |
| components-textarea--sizes · sizes · lg | dark | root | border-radius | 6px | 6px | ok |
| components-textarea--sizes · sizes · lg | dark | root | outline-style | none | none | ok |
| components-textarea--sizes · sizes · lg | dark | text | color (placeholder) | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| components-textarea--sizes · sizes · lg | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--sizes · sizes · lg | dark | text | font-size | 16px | 16px | ok |
| components-textarea--sizes · sizes · lg | dark | text | font-weight | 400 | 400 | ok |
| components-textarea--sizes · sizes · lg | dark | text | line-height | var(--tq-font-line-height-normal) (24px) | 24px | ok |
| components-textarea--sizes · sizes · lg | dark | text | lines | 1 | 1 | ok |
| components-textarea--sizes · sizes · lg | dark | text | content width | 286px | 286 | ok |
| components-textarea--autoresize · autoresize | dark | root | height | 123px | 123 | ok |
| components-textarea--autoresize · autoresize | dark | root | width | 320px | 320 | ok |
| components-textarea--autoresize · autoresize | dark | root | min-height | 40px | 40px | ok |
| components-textarea--autoresize · autoresize | dark | root | border-width | 1px | 1px | ok |
| components-textarea--autoresize · autoresize | dark | root | border-style | solid | solid | ok |
| components-textarea--autoresize · autoresize | dark | root | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| components-textarea--autoresize · autoresize | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| components-textarea--autoresize · autoresize | dark | root | padding-block | 8px | 8px | ok |
| components-textarea--autoresize · autoresize | dark | root | padding-inline | 12px | 12px | ok |
| components-textarea--autoresize · autoresize | dark | root | border-radius | 6px | 6px | ok |
| components-textarea--autoresize · autoresize | dark | root | outline-style | none | none | ok |
| components-textarea--autoresize · autoresize | dark | text | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| components-textarea--autoresize · autoresize | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--autoresize · autoresize | dark | text | font-size | 14px | 14px | ok |
| components-textarea--autoresize · autoresize | dark | text | font-weight | 400 | 400 | ok |
| components-textarea--autoresize · autoresize | dark | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--autoresize · autoresize | dark | text | lines | 5 | 5 | ok |
| components-textarea--autoresize · autoresize | dark | text | content width | 294px | 294 | ok |
| components-textarea--in-field · InField (control only) · in field · control | dark | root | height | 81px | 81 | ok |
| components-textarea--in-field · InField (control only) · in field · control | dark | root | width | 320px | 320 | ok |
| components-textarea--in-field · InField (control only) · in field · control | dark | root | min-height | 40px | 40px | ok |
| components-textarea--in-field · InField (control only) · in field · control | dark | root | border-width | 1px | 1px | ok |
| components-textarea--in-field · InField (control only) · in field · control | dark | root | border-style | solid | solid | ok |
| components-textarea--in-field · InField (control only) · in field · control | dark | root | border-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| components-textarea--in-field · InField (control only) · in field · control | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| components-textarea--in-field · InField (control only) · in field · control | dark | root | padding-block | 8px | 8px | ok |
| components-textarea--in-field · InField (control only) · in field · control | dark | root | padding-inline | 12px | 12px | ok |
| components-textarea--in-field · InField (control only) · in field · control | dark | root | border-radius | 6px | 6px | ok |
| components-textarea--in-field · InField (control only) · in field · control | dark | root | outline-style | none | none | ok |
| components-textarea--in-field · InField (control only) · in field · control | dark | text | color (placeholder) | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| components-textarea--in-field · InField (control only) · in field · control | dark | text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| components-textarea--in-field · InField (control only) · in field · control | dark | text | font-size | 14px | 14px | ok |
| components-textarea--in-field · InField (control only) · in field · control | dark | text | font-weight | 400 | 400 | ok |
| components-textarea--in-field · InField (control only) · in field · control | dark | text | line-height | var(--tq-font-line-height-normal) (21px) | 21px | ok |
| components-textarea--in-field · InField (control only) · in field · control | dark | text | lines | 1 | 1 | ok |
| components-textarea--in-field · InField (control only) · in field · control | dark | text | content width | 294px | 294 | ok |
