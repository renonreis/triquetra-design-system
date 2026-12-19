# Parity: Checkbox · spec 0012

Code side: the Checkbox stories (`Default`, `Checked`, `Indeterminate`, `Hover`, `CheckedHover`, `FocusVisible`, `Invalid`, `Disabled`, `DisabledChecked`, `ReadOnly`, `Sizes`, `InField`, `Group`) on the deployed `main` Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)), opened at 1280 × 720 in light and dark after fonts loaded, values read with `getComputedStyle` and `getBoundingClientRect` by a Playwright script. The newest successful `CI` run on `main` is `6fa64bd0`, and `git diff 6fa64bd0 5f848de5` is empty for `packages/react/src/components/checkbox/`, `packages/react/src/components/icons/`, `packages/react/src/styles/` and `packages/react/tokens/`, so the deployed Storybook equals the pinned SHA `5f848de5`. Paper side: `get_computed_styles` of each `Checkbox` instance (component `CaI`), its `Control`, indicator `Path` and `Label` on the `Library` artboards `Checkbox` (light) and `Checkbox · Dark`, with indicator sizes from `get_tree_summary`, token references resolved with the `get_tokens` export (`contentHash.tokens` `894f8e09`).

Mapping from Paper cell to story. The states matrix has three columns (`checked` `false`, `true`, `'indeterminate'`) and seven rows (rest, hover, focus visible, invalid, invalid · focus visible, disabled, read only). A cell with a story of its own is measured on it: rest → `Default`, `Checked`, `Indeterminate`; hover → `Hover`, `CheckedHover`; focus visible → `FocusVisible`; invalid → `Invalid`; disabled → `Disabled`, `DisabledChecked`; read only → `ReadOnly`. The other cells (`synth` in the table) have no story, so they are measured on a synthesized combination: the `Default`, `Checked` or `Indeterminate` story opened with URL args that set one of `invalid`, `disabled` or `readOnly` to `true` and the other two to `false`, then a real pointer hover or a `Tab` keypress for the hover and focus rows. Storybook URL args cannot set `checked` (`CheckedState` is not a URL arg type), which is why the checked state comes from the base story. Sizes → `Sizes` rows 0 to 2; `InField` → the checkbox of `InField`; `Group` → the three checkboxes of `Group` and the group's row gap.

Normalization follows spec 0002: lengths in px within 0.5; colors compared in OKLCH (L within 0.003, C within 0.002, hue within 1° unless chroma is under 0.01); font family by first name. The indicator icon is compared by name (`check-line` → check, `subtract-line` → dash, none when unchecked); its path geometry is checked by the binding audit and a screenshot, not by rows. Paper only chrome (`DocHeader`, `DocSection`, `DocPropsRow`, row labels, column heads, captions and cell notes), the `Group` story's legend ("Topics") and the Field parts of `InField` (`Field.HelperText`, `Field.ErrorText`, not drawn: Field is not in the registry yet) are excluded.

**Result: 1062 rows (531 light, 531 dark), all `ok`.**

**Negative control** (spec 0012 _Parity_; read only, in the comparison input only, no Paper write): on the `Invalid` cell, the Paper border of the control was swapped from `color.border.negative` to `color.border.strong`. The comparison reported exactly one DIFF per mode:

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| checkbox--invalid · a7CJ | light | control | border-top-color | border-strong = oklch(59.4% 0.015 258.4) | oklch(0.5316 0.2004 25.1) | DIFF |
| checkbox--invalid · a7O4 | dark | control | border-top-color | border-strong-dark = oklch(59.4% 0.015 258.4) | oklch(0.7077 0.1844 25.22) | DIFF |

## Rows

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| checkbox--default · a78I | light | control | width | space-5 = 20px | 20px | ok |
| checkbox--default · a78I | light | control | height | space-5 = 20px | 20px | ok |
| checkbox--default · a78I | light | control | border-top-width | 1px | 1px | ok |
| checkbox--default · a78I | light | control | border-top-style | solid | solid | ok |
| checkbox--default · a78I | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--default · a78I | light | control | border-top-color | border-strong = oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| checkbox--default · a78I | light | control | background-color | bg-surface = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--default · a78I | light | control | outline-style | none | none | ok |
| checkbox--default · a78I | light | indicator | icon | none | none | ok |
| checkbox--default · a78I | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| checkbox--default · a78I | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--default · a78I | light | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--default · a78I | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--default · a78I | light | label | line-height | 20px | 20px | ok |
| checkbox--default · a78I | light | label | text | Accept the terms | Accept the terms | ok |
| checkbox--default · a78I | light | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--default · a78I | light | root | align-items | start | flow-start | ok |
| checkbox--checked · a78L | light | control | width | space-5 = 20px | 20px | ok |
| checkbox--checked · a78L | light | control | height | space-5 = 20px | 20px | ok |
| checkbox--checked · a78L | light | control | border-top-width | 1px | 1px | ok |
| checkbox--checked · a78L | light | control | border-top-style | solid | solid | ok |
| checkbox--checked · a78L | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--checked · a78L | light | control | border-top-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| checkbox--checked · a78L | light | control | background-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| checkbox--checked · a78L | light | control | outline-style | none | none | ok |
| checkbox--checked · a78L | light | indicator | icon | check | check | ok |
| checkbox--checked · a78L | light | indicator | size | 18px | 18px | ok |
| checkbox--checked · a78L | light | indicator | fill | action-primary-fg = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--checked · a78L | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| checkbox--checked · a78L | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--checked · a78L | light | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--checked · a78L | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--checked · a78L | light | label | line-height | 20px | 20px | ok |
| checkbox--checked · a78L | light | label | text | Accept the terms | Accept the terms | ok |
| checkbox--checked · a78L | light | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--checked · a78L | light | root | align-items | start | flow-start | ok |
| checkbox--indeterminate · a78O | light | control | width | space-5 = 20px | 20px | ok |
| checkbox--indeterminate · a78O | light | control | height | space-5 = 20px | 20px | ok |
| checkbox--indeterminate · a78O | light | control | border-top-width | 1px | 1px | ok |
| checkbox--indeterminate · a78O | light | control | border-top-style | solid | solid | ok |
| checkbox--indeterminate · a78O | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--indeterminate · a78O | light | control | border-top-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| checkbox--indeterminate · a78O | light | control | background-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| checkbox--indeterminate · a78O | light | control | outline-style | none | none | ok |
| checkbox--indeterminate · a78O | light | indicator | icon | dash | dash | ok |
| checkbox--indeterminate · a78O | light | indicator | size | 18px | 18px | ok |
| checkbox--indeterminate · a78O | light | indicator | fill | action-primary-fg = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--indeterminate · a78O | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| checkbox--indeterminate · a78O | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--indeterminate · a78O | light | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--indeterminate · a78O | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--indeterminate · a78O | light | label | line-height | 20px | 20px | ok |
| checkbox--indeterminate · a78O | light | label | text | Accept the terms | Accept the terms | ok |
| checkbox--indeterminate · a78O | light | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--indeterminate · a78O | light | root | align-items | start | flow-start | ok |
| checkbox--hover · a7AL | light | control | width | space-5 = 20px | 20px | ok |
| checkbox--hover · a7AL | light | control | height | space-5 = 20px | 20px | ok |
| checkbox--hover · a7AL | light | control | border-top-width | 1px | 1px | ok |
| checkbox--hover · a7AL | light | control | border-top-style | solid | solid | ok |
| checkbox--hover · a7AL | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--hover · a7AL | light | control | border-top-color | fg-muted = oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| checkbox--hover · a7AL | light | control | background-color | bg-surface = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--hover · a7AL | light | control | outline-style | none | none | ok |
| checkbox--hover · a7AL | light | indicator | icon | none | none | ok |
| checkbox--hover · a7AL | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| checkbox--hover · a7AL | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--hover · a7AL | light | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--hover · a7AL | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--hover · a7AL | light | label | line-height | 20px | 20px | ok |
| checkbox--hover · a7AL | light | label | text | Accept the terms | Accept the terms | ok |
| checkbox--hover · a7AL | light | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--hover · a7AL | light | root | align-items | start | flow-start | ok |
| checkbox--checked-hover · a7AO | light | control | width | space-5 = 20px | 20px | ok |
| checkbox--checked-hover · a7AO | light | control | height | space-5 = 20px | 20px | ok |
| checkbox--checked-hover · a7AO | light | control | border-top-width | 1px | 1px | ok |
| checkbox--checked-hover · a7AO | light | control | border-top-style | solid | solid | ok |
| checkbox--checked-hover · a7AO | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--checked-hover · a7AO | light | control | border-top-color | action-primary-bg-hover = oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| checkbox--checked-hover · a7AO | light | control | background-color | action-primary-bg-hover = oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| checkbox--checked-hover · a7AO | light | control | outline-style | none | none | ok |
| checkbox--checked-hover · a7AO | light | indicator | icon | check | check | ok |
| checkbox--checked-hover · a7AO | light | indicator | size | 18px | 18px | ok |
| checkbox--checked-hover · a7AO | light | indicator | fill | action-primary-fg = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--checked-hover · a7AO | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| checkbox--checked-hover · a7AO | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--checked-hover · a7AO | light | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--checked-hover · a7AO | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--checked-hover · a7AO | light | label | line-height | 20px | 20px | ok |
| checkbox--checked-hover · a7AO | light | label | text | Accept the terms | Accept the terms | ok |
| checkbox--checked-hover · a7AO | light | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--checked-hover · a7AO | light | root | align-items | start | flow-start | ok |
| synth indeterminate\|none\|hover · a7AR | light | control | width | space-5 = 20px | 20px | ok |
| synth indeterminate\|none\|hover · a7AR | light | control | height | space-5 = 20px | 20px | ok |
| synth indeterminate\|none\|hover · a7AR | light | control | border-top-width | 1px | 1px | ok |
| synth indeterminate\|none\|hover · a7AR | light | control | border-top-style | solid | solid | ok |
| synth indeterminate\|none\|hover · a7AR | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| synth indeterminate\|none\|hover · a7AR | light | control | border-top-color | action-primary-bg-hover = oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| synth indeterminate\|none\|hover · a7AR | light | control | background-color | action-primary-bg-hover = oklch(44.5% 0.166 258.2) | oklch(0.4451 0.1659 258.16) | ok |
| synth indeterminate\|none\|hover · a7AR | light | control | outline-style | none | none | ok |
| synth indeterminate\|none\|hover · a7AR | light | indicator | icon | dash | dash | ok |
| synth indeterminate\|none\|hover · a7AR | light | indicator | size | 18px | 18px | ok |
| synth indeterminate\|none\|hover · a7AR | light | indicator | fill | action-primary-fg = oklch(100% 0 0) | oklch(1 0 260) | ok |
| synth indeterminate\|none\|hover · a7AR | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| synth indeterminate\|none\|hover · a7AR | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| synth indeterminate\|none\|hover · a7AR | light | label | font-size | font-size-sm = 14px | 14px | ok |
| synth indeterminate\|none\|hover · a7AR | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| synth indeterminate\|none\|hover · a7AR | light | label | line-height | 20px | 20px | ok |
| synth indeterminate\|none\|hover · a7AR | light | label | text | Accept the terms | Accept the terms | ok |
| synth indeterminate\|none\|hover · a7AR | light | root | column-gap | space-2 = 8px | 8px | ok |
| synth indeterminate\|none\|hover · a7AR | light | root | align-items | start | flow-start | ok |
| checkbox--focus-visible · a7AX | light | control | width | space-5 = 20px | 20px | ok |
| checkbox--focus-visible · a7AX | light | control | height | space-5 = 20px | 20px | ok |
| checkbox--focus-visible · a7AX | light | control | border-top-width | 1px | 1px | ok |
| checkbox--focus-visible · a7AX | light | control | border-top-style | solid | solid | ok |
| checkbox--focus-visible · a7AX | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--focus-visible · a7AX | light | control | border-top-color | border-strong = oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| checkbox--focus-visible · a7AX | light | control | background-color | bg-surface = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--focus-visible · a7AX | light | control | outline-style | solid | solid | ok |
| checkbox--focus-visible · a7AX | light | control | outline-width | 2px | 2px | ok |
| checkbox--focus-visible · a7AX | light | control | outline-offset | 2px | 2px | ok |
| checkbox--focus-visible · a7AX | light | control | outline-color | border-focus = oklch(62.9% 0.201 258.1) | oklch(0.6292 0.2008 258.08) | ok |
| checkbox--focus-visible · a7AX | light | indicator | icon | none | none | ok |
| checkbox--focus-visible · a7AX | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| checkbox--focus-visible · a7AX | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--focus-visible · a7AX | light | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--focus-visible · a7AX | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--focus-visible · a7AX | light | label | line-height | 20px | 20px | ok |
| checkbox--focus-visible · a7AX | light | label | text | Accept the terms | Accept the terms | ok |
| checkbox--focus-visible · a7AX | light | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--focus-visible · a7AX | light | root | align-items | start | flow-start | ok |
| synth !true\|none\|focus · a7B0 | light | control | width | space-5 = 20px | 20px | ok |
| synth !true\|none\|focus · a7B0 | light | control | height | space-5 = 20px | 20px | ok |
| synth !true\|none\|focus · a7B0 | light | control | border-top-width | 1px | 1px | ok |
| synth !true\|none\|focus · a7B0 | light | control | border-top-style | solid | solid | ok |
| synth !true\|none\|focus · a7B0 | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| synth !true\|none\|focus · a7B0 | light | control | border-top-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| synth !true\|none\|focus · a7B0 | light | control | background-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| synth !true\|none\|focus · a7B0 | light | control | outline-style | solid | solid | ok |
| synth !true\|none\|focus · a7B0 | light | control | outline-width | 2px | 2px | ok |
| synth !true\|none\|focus · a7B0 | light | control | outline-offset | 2px | 2px | ok |
| synth !true\|none\|focus · a7B0 | light | control | outline-color | border-focus = oklch(62.9% 0.201 258.1) | oklch(0.6292 0.2008 258.08) | ok |
| synth !true\|none\|focus · a7B0 | light | indicator | icon | check | check | ok |
| synth !true\|none\|focus · a7B0 | light | indicator | size | 18px | 18px | ok |
| synth !true\|none\|focus · a7B0 | light | indicator | fill | action-primary-fg = oklch(100% 0 0) | oklch(1 0 260) | ok |
| synth !true\|none\|focus · a7B0 | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| synth !true\|none\|focus · a7B0 | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| synth !true\|none\|focus · a7B0 | light | label | font-size | font-size-sm = 14px | 14px | ok |
| synth !true\|none\|focus · a7B0 | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| synth !true\|none\|focus · a7B0 | light | label | line-height | 20px | 20px | ok |
| synth !true\|none\|focus · a7B0 | light | label | text | Accept the terms | Accept the terms | ok |
| synth !true\|none\|focus · a7B0 | light | root | column-gap | space-2 = 8px | 8px | ok |
| synth !true\|none\|focus · a7B0 | light | root | align-items | start | flow-start | ok |
| synth indeterminate\|none\|focus · a7B3 | light | control | width | space-5 = 20px | 20px | ok |
| synth indeterminate\|none\|focus · a7B3 | light | control | height | space-5 = 20px | 20px | ok |
| synth indeterminate\|none\|focus · a7B3 | light | control | border-top-width | 1px | 1px | ok |
| synth indeterminate\|none\|focus · a7B3 | light | control | border-top-style | solid | solid | ok |
| synth indeterminate\|none\|focus · a7B3 | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| synth indeterminate\|none\|focus · a7B3 | light | control | border-top-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| synth indeterminate\|none\|focus · a7B3 | light | control | background-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| synth indeterminate\|none\|focus · a7B3 | light | control | outline-style | solid | solid | ok |
| synth indeterminate\|none\|focus · a7B3 | light | control | outline-width | 2px | 2px | ok |
| synth indeterminate\|none\|focus · a7B3 | light | control | outline-offset | 2px | 2px | ok |
| synth indeterminate\|none\|focus · a7B3 | light | control | outline-color | border-focus = oklch(62.9% 0.201 258.1) | oklch(0.6292 0.2008 258.08) | ok |
| synth indeterminate\|none\|focus · a7B3 | light | indicator | icon | dash | dash | ok |
| synth indeterminate\|none\|focus · a7B3 | light | indicator | size | 18px | 18px | ok |
| synth indeterminate\|none\|focus · a7B3 | light | indicator | fill | action-primary-fg = oklch(100% 0 0) | oklch(1 0 260) | ok |
| synth indeterminate\|none\|focus · a7B3 | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| synth indeterminate\|none\|focus · a7B3 | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| synth indeterminate\|none\|focus · a7B3 | light | label | font-size | font-size-sm = 14px | 14px | ok |
| synth indeterminate\|none\|focus · a7B3 | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| synth indeterminate\|none\|focus · a7B3 | light | label | line-height | 20px | 20px | ok |
| synth indeterminate\|none\|focus · a7B3 | light | label | text | Accept the terms | Accept the terms | ok |
| synth indeterminate\|none\|focus · a7B3 | light | root | column-gap | space-2 = 8px | 8px | ok |
| synth indeterminate\|none\|focus · a7B3 | light | root | align-items | start | flow-start | ok |
| checkbox--invalid · a7CJ | light | control | width | space-5 = 20px | 20px | ok |
| checkbox--invalid · a7CJ | light | control | height | space-5 = 20px | 20px | ok |
| checkbox--invalid · a7CJ | light | control | border-top-width | 1px | 1px | ok |
| checkbox--invalid · a7CJ | light | control | border-top-style | solid | solid | ok |
| checkbox--invalid · a7CJ | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--invalid · a7CJ | light | control | border-top-color | border-negative = oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| checkbox--invalid · a7CJ | light | control | background-color | bg-surface = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--invalid · a7CJ | light | control | outline-style | none | none | ok |
| checkbox--invalid · a7CJ | light | indicator | icon | none | none | ok |
| checkbox--invalid · a7CJ | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| checkbox--invalid · a7CJ | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--invalid · a7CJ | light | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--invalid · a7CJ | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--invalid · a7CJ | light | label | line-height | 20px | 20px | ok |
| checkbox--invalid · a7CJ | light | label | text | Accept the terms | Accept the terms | ok |
| checkbox--invalid · a7CJ | light | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--invalid · a7CJ | light | root | align-items | start | flow-start | ok |
| synth !true\|invalid\|rest · a7CM | light | control | width | space-5 = 20px | 20px | ok |
| synth !true\|invalid\|rest · a7CM | light | control | height | space-5 = 20px | 20px | ok |
| synth !true\|invalid\|rest · a7CM | light | control | border-top-width | 1px | 1px | ok |
| synth !true\|invalid\|rest · a7CM | light | control | border-top-style | solid | solid | ok |
| synth !true\|invalid\|rest · a7CM | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| synth !true\|invalid\|rest · a7CM | light | control | border-top-color | border-negative = oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| synth !true\|invalid\|rest · a7CM | light | control | background-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| synth !true\|invalid\|rest · a7CM | light | control | outline-style | none | none | ok |
| synth !true\|invalid\|rest · a7CM | light | indicator | icon | check | check | ok |
| synth !true\|invalid\|rest · a7CM | light | indicator | size | 18px | 18px | ok |
| synth !true\|invalid\|rest · a7CM | light | indicator | fill | action-primary-fg = oklch(100% 0 0) | oklch(1 0 260) | ok |
| synth !true\|invalid\|rest · a7CM | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| synth !true\|invalid\|rest · a7CM | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| synth !true\|invalid\|rest · a7CM | light | label | font-size | font-size-sm = 14px | 14px | ok |
| synth !true\|invalid\|rest · a7CM | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| synth !true\|invalid\|rest · a7CM | light | label | line-height | 20px | 20px | ok |
| synth !true\|invalid\|rest · a7CM | light | label | text | Accept the terms | Accept the terms | ok |
| synth !true\|invalid\|rest · a7CM | light | root | column-gap | space-2 = 8px | 8px | ok |
| synth !true\|invalid\|rest · a7CM | light | root | align-items | start | flow-start | ok |
| synth indeterminate\|invalid\|rest · a7CP | light | control | width | space-5 = 20px | 20px | ok |
| synth indeterminate\|invalid\|rest · a7CP | light | control | height | space-5 = 20px | 20px | ok |
| synth indeterminate\|invalid\|rest · a7CP | light | control | border-top-width | 1px | 1px | ok |
| synth indeterminate\|invalid\|rest · a7CP | light | control | border-top-style | solid | solid | ok |
| synth indeterminate\|invalid\|rest · a7CP | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| synth indeterminate\|invalid\|rest · a7CP | light | control | border-top-color | border-negative = oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| synth indeterminate\|invalid\|rest · a7CP | light | control | background-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| synth indeterminate\|invalid\|rest · a7CP | light | control | outline-style | none | none | ok |
| synth indeterminate\|invalid\|rest · a7CP | light | indicator | icon | dash | dash | ok |
| synth indeterminate\|invalid\|rest · a7CP | light | indicator | size | 18px | 18px | ok |
| synth indeterminate\|invalid\|rest · a7CP | light | indicator | fill | action-primary-fg = oklch(100% 0 0) | oklch(1 0 260) | ok |
| synth indeterminate\|invalid\|rest · a7CP | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| synth indeterminate\|invalid\|rest · a7CP | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| synth indeterminate\|invalid\|rest · a7CP | light | label | font-size | font-size-sm = 14px | 14px | ok |
| synth indeterminate\|invalid\|rest · a7CP | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| synth indeterminate\|invalid\|rest · a7CP | light | label | line-height | 20px | 20px | ok |
| synth indeterminate\|invalid\|rest · a7CP | light | label | text | Accept the terms | Accept the terms | ok |
| synth indeterminate\|invalid\|rest · a7CP | light | root | column-gap | space-2 = 8px | 8px | ok |
| synth indeterminate\|invalid\|rest · a7CP | light | root | align-items | start | flow-start | ok |
| synth !false\|invalid\|focus · a7CV | light | control | width | space-5 = 20px | 20px | ok |
| synth !false\|invalid\|focus · a7CV | light | control | height | space-5 = 20px | 20px | ok |
| synth !false\|invalid\|focus · a7CV | light | control | border-top-width | 1px | 1px | ok |
| synth !false\|invalid\|focus · a7CV | light | control | border-top-style | solid | solid | ok |
| synth !false\|invalid\|focus · a7CV | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| synth !false\|invalid\|focus · a7CV | light | control | border-top-color | border-negative = oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| synth !false\|invalid\|focus · a7CV | light | control | background-color | bg-surface = oklch(100% 0 0) | oklch(1 0 260) | ok |
| synth !false\|invalid\|focus · a7CV | light | control | outline-style | solid | solid | ok |
| synth !false\|invalid\|focus · a7CV | light | control | outline-width | 2px | 2px | ok |
| synth !false\|invalid\|focus · a7CV | light | control | outline-offset | 2px | 2px | ok |
| synth !false\|invalid\|focus · a7CV | light | control | outline-color | border-negative = oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| synth !false\|invalid\|focus · a7CV | light | indicator | icon | none | none | ok |
| synth !false\|invalid\|focus · a7CV | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| synth !false\|invalid\|focus · a7CV | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| synth !false\|invalid\|focus · a7CV | light | label | font-size | font-size-sm = 14px | 14px | ok |
| synth !false\|invalid\|focus · a7CV | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| synth !false\|invalid\|focus · a7CV | light | label | line-height | 20px | 20px | ok |
| synth !false\|invalid\|focus · a7CV | light | label | text | Accept the terms | Accept the terms | ok |
| synth !false\|invalid\|focus · a7CV | light | root | column-gap | space-2 = 8px | 8px | ok |
| synth !false\|invalid\|focus · a7CV | light | root | align-items | start | flow-start | ok |
| synth !true\|invalid\|focus · a7CY | light | control | width | space-5 = 20px | 20px | ok |
| synth !true\|invalid\|focus · a7CY | light | control | height | space-5 = 20px | 20px | ok |
| synth !true\|invalid\|focus · a7CY | light | control | border-top-width | 1px | 1px | ok |
| synth !true\|invalid\|focus · a7CY | light | control | border-top-style | solid | solid | ok |
| synth !true\|invalid\|focus · a7CY | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| synth !true\|invalid\|focus · a7CY | light | control | border-top-color | border-negative = oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| synth !true\|invalid\|focus · a7CY | light | control | background-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| synth !true\|invalid\|focus · a7CY | light | control | outline-style | solid | solid | ok |
| synth !true\|invalid\|focus · a7CY | light | control | outline-width | 2px | 2px | ok |
| synth !true\|invalid\|focus · a7CY | light | control | outline-offset | 2px | 2px | ok |
| synth !true\|invalid\|focus · a7CY | light | control | outline-color | border-negative = oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| synth !true\|invalid\|focus · a7CY | light | indicator | icon | check | check | ok |
| synth !true\|invalid\|focus · a7CY | light | indicator | size | 18px | 18px | ok |
| synth !true\|invalid\|focus · a7CY | light | indicator | fill | action-primary-fg = oklch(100% 0 0) | oklch(1 0 260) | ok |
| synth !true\|invalid\|focus · a7CY | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| synth !true\|invalid\|focus · a7CY | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| synth !true\|invalid\|focus · a7CY | light | label | font-size | font-size-sm = 14px | 14px | ok |
| synth !true\|invalid\|focus · a7CY | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| synth !true\|invalid\|focus · a7CY | light | label | line-height | 20px | 20px | ok |
| synth !true\|invalid\|focus · a7CY | light | label | text | Accept the terms | Accept the terms | ok |
| synth !true\|invalid\|focus · a7CY | light | root | column-gap | space-2 = 8px | 8px | ok |
| synth !true\|invalid\|focus · a7CY | light | root | align-items | start | flow-start | ok |
| synth indeterminate\|invalid\|focus · a7D1 | light | control | width | space-5 = 20px | 20px | ok |
| synth indeterminate\|invalid\|focus · a7D1 | light | control | height | space-5 = 20px | 20px | ok |
| synth indeterminate\|invalid\|focus · a7D1 | light | control | border-top-width | 1px | 1px | ok |
| synth indeterminate\|invalid\|focus · a7D1 | light | control | border-top-style | solid | solid | ok |
| synth indeterminate\|invalid\|focus · a7D1 | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| synth indeterminate\|invalid\|focus · a7D1 | light | control | border-top-color | border-negative = oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| synth indeterminate\|invalid\|focus · a7D1 | light | control | background-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| synth indeterminate\|invalid\|focus · a7D1 | light | control | outline-style | solid | solid | ok |
| synth indeterminate\|invalid\|focus · a7D1 | light | control | outline-width | 2px | 2px | ok |
| synth indeterminate\|invalid\|focus · a7D1 | light | control | outline-offset | 2px | 2px | ok |
| synth indeterminate\|invalid\|focus · a7D1 | light | control | outline-color | border-negative = oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| synth indeterminate\|invalid\|focus · a7D1 | light | indicator | icon | dash | dash | ok |
| synth indeterminate\|invalid\|focus · a7D1 | light | indicator | size | 18px | 18px | ok |
| synth indeterminate\|invalid\|focus · a7D1 | light | indicator | fill | action-primary-fg = oklch(100% 0 0) | oklch(1 0 260) | ok |
| synth indeterminate\|invalid\|focus · a7D1 | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| synth indeterminate\|invalid\|focus · a7D1 | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| synth indeterminate\|invalid\|focus · a7D1 | light | label | font-size | font-size-sm = 14px | 14px | ok |
| synth indeterminate\|invalid\|focus · a7D1 | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| synth indeterminate\|invalid\|focus · a7D1 | light | label | line-height | 20px | 20px | ok |
| synth indeterminate\|invalid\|focus · a7D1 | light | label | text | Accept the terms | Accept the terms | ok |
| synth indeterminate\|invalid\|focus · a7D1 | light | root | column-gap | space-2 = 8px | 8px | ok |
| synth indeterminate\|invalid\|focus · a7D1 | light | root | align-items | start | flow-start | ok |
| checkbox--disabled · a7DO | light | control | width | space-5 = 20px | 20px | ok |
| checkbox--disabled · a7DO | light | control | height | space-5 = 20px | 20px | ok |
| checkbox--disabled · a7DO | light | control | border-top-width | 1px | 1px | ok |
| checkbox--disabled · a7DO | light | control | border-top-style | solid | solid | ok |
| checkbox--disabled · a7DO | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--disabled · a7DO | light | control | border-top-color | border-default = oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| checkbox--disabled · a7DO | light | control | background-color | bg-disabled = oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| checkbox--disabled · a7DO | light | control | outline-style | none | none | ok |
| checkbox--disabled · a7DO | light | indicator | icon | none | none | ok |
| checkbox--disabled · a7DO | light | label | color | fg-disabled = oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| checkbox--disabled · a7DO | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--disabled · a7DO | light | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--disabled · a7DO | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--disabled · a7DO | light | label | line-height | 20px | 20px | ok |
| checkbox--disabled · a7DO | light | label | text | Accept the terms | Accept the terms | ok |
| checkbox--disabled · a7DO | light | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--disabled · a7DO | light | root | align-items | start | flow-start | ok |
| checkbox--disabled-checked · a7DR | light | control | width | space-5 = 20px | 20px | ok |
| checkbox--disabled-checked · a7DR | light | control | height | space-5 = 20px | 20px | ok |
| checkbox--disabled-checked · a7DR | light | control | border-top-width | 1px | 1px | ok |
| checkbox--disabled-checked · a7DR | light | control | border-top-style | solid | solid | ok |
| checkbox--disabled-checked · a7DR | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--disabled-checked · a7DR | light | control | border-top-color | border-default = oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| checkbox--disabled-checked · a7DR | light | control | background-color | bg-disabled = oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| checkbox--disabled-checked · a7DR | light | control | outline-style | none | none | ok |
| checkbox--disabled-checked · a7DR | light | indicator | icon | check | check | ok |
| checkbox--disabled-checked · a7DR | light | indicator | size | 18px | 18px | ok |
| checkbox--disabled-checked · a7DR | light | indicator | fill | fg-disabled = oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| checkbox--disabled-checked · a7DR | light | label | color | fg-disabled = oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| checkbox--disabled-checked · a7DR | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--disabled-checked · a7DR | light | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--disabled-checked · a7DR | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--disabled-checked · a7DR | light | label | line-height | 20px | 20px | ok |
| checkbox--disabled-checked · a7DR | light | label | text | Accept the terms | Accept the terms | ok |
| checkbox--disabled-checked · a7DR | light | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--disabled-checked · a7DR | light | root | align-items | start | flow-start | ok |
| synth indeterminate\|disabled\|rest · a7DU | light | control | width | space-5 = 20px | 20px | ok |
| synth indeterminate\|disabled\|rest · a7DU | light | control | height | space-5 = 20px | 20px | ok |
| synth indeterminate\|disabled\|rest · a7DU | light | control | border-top-width | 1px | 1px | ok |
| synth indeterminate\|disabled\|rest · a7DU | light | control | border-top-style | solid | solid | ok |
| synth indeterminate\|disabled\|rest · a7DU | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| synth indeterminate\|disabled\|rest · a7DU | light | control | border-top-color | border-default = oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| synth indeterminate\|disabled\|rest · a7DU | light | control | background-color | bg-disabled = oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| synth indeterminate\|disabled\|rest · a7DU | light | control | outline-style | none | none | ok |
| synth indeterminate\|disabled\|rest · a7DU | light | indicator | icon | dash | dash | ok |
| synth indeterminate\|disabled\|rest · a7DU | light | indicator | size | 18px | 18px | ok |
| synth indeterminate\|disabled\|rest · a7DU | light | indicator | fill | fg-disabled = oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| synth indeterminate\|disabled\|rest · a7DU | light | label | color | fg-disabled = oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| synth indeterminate\|disabled\|rest · a7DU | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| synth indeterminate\|disabled\|rest · a7DU | light | label | font-size | font-size-sm = 14px | 14px | ok |
| synth indeterminate\|disabled\|rest · a7DU | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| synth indeterminate\|disabled\|rest · a7DU | light | label | line-height | 20px | 20px | ok |
| synth indeterminate\|disabled\|rest · a7DU | light | label | text | Accept the terms | Accept the terms | ok |
| synth indeterminate\|disabled\|rest · a7DU | light | root | column-gap | space-2 = 8px | 8px | ok |
| synth indeterminate\|disabled\|rest · a7DU | light | root | align-items | start | flow-start | ok |
| synth !false\|readOnly\|rest · a7E0 | light | control | width | space-5 = 20px | 20px | ok |
| synth !false\|readOnly\|rest · a7E0 | light | control | height | space-5 = 20px | 20px | ok |
| synth !false\|readOnly\|rest · a7E0 | light | control | border-top-width | 1px | 1px | ok |
| synth !false\|readOnly\|rest · a7E0 | light | control | border-top-style | solid | solid | ok |
| synth !false\|readOnly\|rest · a7E0 | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| synth !false\|readOnly\|rest · a7E0 | light | control | border-top-color | border-strong = oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| synth !false\|readOnly\|rest · a7E0 | light | control | background-color | bg-subtle = oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| synth !false\|readOnly\|rest · a7E0 | light | control | outline-style | none | none | ok |
| synth !false\|readOnly\|rest · a7E0 | light | indicator | icon | none | none | ok |
| synth !false\|readOnly\|rest · a7E0 | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| synth !false\|readOnly\|rest · a7E0 | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| synth !false\|readOnly\|rest · a7E0 | light | label | font-size | font-size-sm = 14px | 14px | ok |
| synth !false\|readOnly\|rest · a7E0 | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| synth !false\|readOnly\|rest · a7E0 | light | label | line-height | 20px | 20px | ok |
| synth !false\|readOnly\|rest · a7E0 | light | label | text | Accept the terms | Accept the terms | ok |
| synth !false\|readOnly\|rest · a7E0 | light | root | column-gap | space-2 = 8px | 8px | ok |
| synth !false\|readOnly\|rest · a7E0 | light | root | align-items | start | flow-start | ok |
| checkbox--read-only · a7E3 | light | control | width | space-5 = 20px | 20px | ok |
| checkbox--read-only · a7E3 | light | control | height | space-5 = 20px | 20px | ok |
| checkbox--read-only · a7E3 | light | control | border-top-width | 1px | 1px | ok |
| checkbox--read-only · a7E3 | light | control | border-top-style | solid | solid | ok |
| checkbox--read-only · a7E3 | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--read-only · a7E3 | light | control | border-top-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| checkbox--read-only · a7E3 | light | control | background-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| checkbox--read-only · a7E3 | light | control | outline-style | none | none | ok |
| checkbox--read-only · a7E3 | light | indicator | icon | check | check | ok |
| checkbox--read-only · a7E3 | light | indicator | size | 18px | 18px | ok |
| checkbox--read-only · a7E3 | light | indicator | fill | action-primary-fg = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--read-only · a7E3 | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| checkbox--read-only · a7E3 | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--read-only · a7E3 | light | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--read-only · a7E3 | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--read-only · a7E3 | light | label | line-height | 20px | 20px | ok |
| checkbox--read-only · a7E3 | light | label | text | Accept the terms | Accept the terms | ok |
| checkbox--read-only · a7E3 | light | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--read-only · a7E3 | light | root | align-items | start | flow-start | ok |
| synth indeterminate\|readOnly\|rest · a7E6 | light | control | width | space-5 = 20px | 20px | ok |
| synth indeterminate\|readOnly\|rest · a7E6 | light | control | height | space-5 = 20px | 20px | ok |
| synth indeterminate\|readOnly\|rest · a7E6 | light | control | border-top-width | 1px | 1px | ok |
| synth indeterminate\|readOnly\|rest · a7E6 | light | control | border-top-style | solid | solid | ok |
| synth indeterminate\|readOnly\|rest · a7E6 | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| synth indeterminate\|readOnly\|rest · a7E6 | light | control | border-top-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| synth indeterminate\|readOnly\|rest · a7E6 | light | control | background-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| synth indeterminate\|readOnly\|rest · a7E6 | light | control | outline-style | none | none | ok |
| synth indeterminate\|readOnly\|rest · a7E6 | light | indicator | icon | dash | dash | ok |
| synth indeterminate\|readOnly\|rest · a7E6 | light | indicator | size | 18px | 18px | ok |
| synth indeterminate\|readOnly\|rest · a7E6 | light | indicator | fill | action-primary-fg = oklch(100% 0 0) | oklch(1 0 260) | ok |
| synth indeterminate\|readOnly\|rest · a7E6 | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| synth indeterminate\|readOnly\|rest · a7E6 | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| synth indeterminate\|readOnly\|rest · a7E6 | light | label | font-size | font-size-sm = 14px | 14px | ok |
| synth indeterminate\|readOnly\|rest · a7E6 | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| synth indeterminate\|readOnly\|rest · a7E6 | light | label | line-height | 20px | 20px | ok |
| synth indeterminate\|readOnly\|rest · a7E6 | light | label | text | Accept the terms | Accept the terms | ok |
| synth indeterminate\|readOnly\|rest · a7E6 | light | root | column-gap | space-2 = 8px | 8px | ok |
| synth indeterminate\|readOnly\|rest · a7E6 | light | root | align-items | start | flow-start | ok |
| checkbox--sizes · a7F5 | light | control | width | space-4 = 16px | 16px | ok |
| checkbox--sizes · a7F5 | light | control | height | space-4 = 16px | 16px | ok |
| checkbox--sizes · a7F5 | light | control | border-top-width | 1px | 1px | ok |
| checkbox--sizes · a7F5 | light | control | border-top-style | solid | solid | ok |
| checkbox--sizes · a7F5 | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--sizes · a7F5 | light | control | border-top-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| checkbox--sizes · a7F5 | light | control | background-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| checkbox--sizes · a7F5 | light | control | outline-style | none | none | ok |
| checkbox--sizes · a7F5 | light | indicator | icon | check | check | ok |
| checkbox--sizes · a7F5 | light | indicator | size | 14px | 14px | ok |
| checkbox--sizes · a7F5 | light | indicator | fill | action-primary-fg = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--sizes · a7F5 | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| checkbox--sizes · a7F5 | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--sizes · a7F5 | light | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--sizes · a7F5 | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--sizes · a7F5 | light | label | line-height | 16px | 16px | ok |
| checkbox--sizes · a7F5 | light | label | text | Size sm | Size sm | ok |
| checkbox--sizes · a7F5 | light | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--sizes · a7F5 | light | root | align-items | start | flow-start | ok |
| checkbox--sizes · a7F8 | light | control | width | space-5 = 20px | 20px | ok |
| checkbox--sizes · a7F8 | light | control | height | space-5 = 20px | 20px | ok |
| checkbox--sizes · a7F8 | light | control | border-top-width | 1px | 1px | ok |
| checkbox--sizes · a7F8 | light | control | border-top-style | solid | solid | ok |
| checkbox--sizes · a7F8 | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--sizes · a7F8 | light | control | border-top-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| checkbox--sizes · a7F8 | light | control | background-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| checkbox--sizes · a7F8 | light | control | outline-style | none | none | ok |
| checkbox--sizes · a7F8 | light | indicator | icon | check | check | ok |
| checkbox--sizes · a7F8 | light | indicator | size | 18px | 18px | ok |
| checkbox--sizes · a7F8 | light | indicator | fill | action-primary-fg = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--sizes · a7F8 | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| checkbox--sizes · a7F8 | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--sizes · a7F8 | light | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--sizes · a7F8 | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--sizes · a7F8 | light | label | line-height | 20px | 20px | ok |
| checkbox--sizes · a7F8 | light | label | text | Size md | Size md | ok |
| checkbox--sizes · a7F8 | light | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--sizes · a7F8 | light | root | align-items | start | flow-start | ok |
| checkbox--sizes · a7FB | light | control | width | space-6 = 24px | 24px | ok |
| checkbox--sizes · a7FB | light | control | height | space-6 = 24px | 24px | ok |
| checkbox--sizes · a7FB | light | control | border-top-width | 1px | 1px | ok |
| checkbox--sizes · a7FB | light | control | border-top-style | solid | solid | ok |
| checkbox--sizes · a7FB | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--sizes · a7FB | light | control | border-top-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| checkbox--sizes · a7FB | light | control | background-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| checkbox--sizes · a7FB | light | control | outline-style | none | none | ok |
| checkbox--sizes · a7FB | light | indicator | icon | check | check | ok |
| checkbox--sizes · a7FB | light | indicator | size | 22px | 22px | ok |
| checkbox--sizes · a7FB | light | indicator | fill | action-primary-fg = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--sizes · a7FB | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| checkbox--sizes · a7FB | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--sizes · a7FB | light | label | font-size | font-size-md = 16px | 16px | ok |
| checkbox--sizes · a7FB | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--sizes · a7FB | light | label | line-height | 24px | 24px | ok |
| checkbox--sizes · a7FB | light | label | text | Size lg | Size lg | ok |
| checkbox--sizes · a7FB | light | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--sizes · a7FB | light | root | align-items | start | flow-start | ok |
| checkbox--in-field · a7FP | light | control | width | space-5 = 20px | 20px | ok |
| checkbox--in-field · a7FP | light | control | height | space-5 = 20px | 20px | ok |
| checkbox--in-field · a7FP | light | control | border-top-width | 1px | 1px | ok |
| checkbox--in-field · a7FP | light | control | border-top-style | solid | solid | ok |
| checkbox--in-field · a7FP | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--in-field · a7FP | light | control | border-top-color | border-negative = oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| checkbox--in-field · a7FP | light | control | background-color | bg-surface = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--in-field · a7FP | light | control | outline-style | none | none | ok |
| checkbox--in-field · a7FP | light | indicator | icon | none | none | ok |
| checkbox--in-field · a7FP | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| checkbox--in-field · a7FP | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--in-field · a7FP | light | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--in-field · a7FP | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--in-field · a7FP | light | label | line-height | 20px | 20px | ok |
| checkbox--in-field · a7FP | light | label | text | Accept the terms | Accept the terms | ok |
| checkbox--in-field · a7FP | light | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--in-field · a7FP | light | root | align-items | start | flow-start | ok |
| checkbox--group · a7FV | light | control | width | space-5 = 20px | 20px | ok |
| checkbox--group · a7FV | light | control | height | space-5 = 20px | 20px | ok |
| checkbox--group · a7FV | light | control | border-top-width | 1px | 1px | ok |
| checkbox--group · a7FV | light | control | border-top-style | solid | solid | ok |
| checkbox--group · a7FV | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--group · a7FV | light | control | border-top-color | border-strong = oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| checkbox--group · a7FV | light | control | background-color | bg-surface = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--group · a7FV | light | control | outline-style | none | none | ok |
| checkbox--group · a7FV | light | indicator | icon | none | none | ok |
| checkbox--group · a7FV | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| checkbox--group · a7FV | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--group · a7FV | light | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--group · a7FV | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--group · a7FV | light | label | line-height | 20px | 20px | ok |
| checkbox--group · a7FV | light | label | text | React components | React components | ok |
| checkbox--group · a7FV | light | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--group · a7FV | light | root | align-items | start | flow-start | ok |
| checkbox--group · a7FW | light | control | width | space-5 = 20px | 20px | ok |
| checkbox--group · a7FW | light | control | height | space-5 = 20px | 20px | ok |
| checkbox--group · a7FW | light | control | border-top-width | 1px | 1px | ok |
| checkbox--group · a7FW | light | control | border-top-style | solid | solid | ok |
| checkbox--group · a7FW | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--group · a7FW | light | control | border-top-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| checkbox--group · a7FW | light | control | background-color | action-primary-bg = oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| checkbox--group · a7FW | light | control | outline-style | none | none | ok |
| checkbox--group · a7FW | light | indicator | icon | check | check | ok |
| checkbox--group · a7FW | light | indicator | size | 18px | 18px | ok |
| checkbox--group · a7FW | light | indicator | fill | action-primary-fg = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--group · a7FW | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| checkbox--group · a7FW | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--group · a7FW | light | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--group · a7FW | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--group · a7FW | light | label | line-height | 20px | 20px | ok |
| checkbox--group · a7FW | light | label | text | Design tokens | Design tokens | ok |
| checkbox--group · a7FW | light | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--group · a7FW | light | root | align-items | start | flow-start | ok |
| checkbox--group · a7FX | light | control | width | space-5 = 20px | 20px | ok |
| checkbox--group · a7FX | light | control | height | space-5 = 20px | 20px | ok |
| checkbox--group · a7FX | light | control | border-top-width | 1px | 1px | ok |
| checkbox--group · a7FX | light | control | border-top-style | solid | solid | ok |
| checkbox--group · a7FX | light | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--group · a7FX | light | control | border-top-color | border-strong = oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| checkbox--group · a7FX | light | control | background-color | bg-surface = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--group · a7FX | light | control | outline-style | none | none | ok |
| checkbox--group · a7FX | light | indicator | icon | none | none | ok |
| checkbox--group · a7FX | light | label | color | fg-default = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| checkbox--group · a7FX | light | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--group · a7FX | light | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--group · a7FX | light | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--group · a7FX | light | label | line-height | 20px | 20px | ok |
| checkbox--group · a7FX | light | label | text | Accessibility | Accessibility | ok |
| checkbox--group · a7FX | light | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--group · a7FX | light | root | align-items | start | flow-start | ok |
| checkbox--group · Checkbox.Group frame a7FU | light | group | row-gap | space-3 = 12px | 12px | ok |
| checkbox--default · a7KV | dark | control | width | space-5 = 20px | 20px | ok |
| checkbox--default · a7KV | dark | control | height | space-5 = 20px | 20px | ok |
| checkbox--default · a7KV | dark | control | border-top-width | 1px | 1px | ok |
| checkbox--default · a7KV | dark | control | border-top-style | solid | solid | ok |
| checkbox--default · a7KV | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--default · a7KV | dark | control | border-top-color | border-strong-dark = oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| checkbox--default · a7KV | dark | control | background-color | bg-surface-dark = oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| checkbox--default · a7KV | dark | control | outline-style | none | none | ok |
| checkbox--default · a7KV | dark | indicator | icon | none | none | ok |
| checkbox--default · a7KV | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--default · a7KV | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--default · a7KV | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--default · a7KV | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--default · a7KV | dark | label | line-height | 20px | 20px | ok |
| checkbox--default · a7KV | dark | label | text | Accept the terms | Accept the terms | ok |
| checkbox--default · a7KV | dark | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--default · a7KV | dark | root | align-items | start | flow-start | ok |
| checkbox--checked · a7KY | dark | control | width | space-5 = 20px | 20px | ok |
| checkbox--checked · a7KY | dark | control | height | space-5 = 20px | 20px | ok |
| checkbox--checked · a7KY | dark | control | border-top-width | 1px | 1px | ok |
| checkbox--checked · a7KY | dark | control | border-top-style | solid | solid | ok |
| checkbox--checked · a7KY | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--checked · a7KY | dark | control | border-top-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| checkbox--checked · a7KY | dark | control | background-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| checkbox--checked · a7KY | dark | control | outline-style | none | none | ok |
| checkbox--checked · a7KY | dark | indicator | icon | check | check | ok |
| checkbox--checked · a7KY | dark | indicator | size | 18px | 18px | ok |
| checkbox--checked · a7KY | dark | indicator | fill | action-primary-fg-dark = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| checkbox--checked · a7KY | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--checked · a7KY | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--checked · a7KY | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--checked · a7KY | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--checked · a7KY | dark | label | line-height | 20px | 20px | ok |
| checkbox--checked · a7KY | dark | label | text | Accept the terms | Accept the terms | ok |
| checkbox--checked · a7KY | dark | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--checked · a7KY | dark | root | align-items | start | flow-start | ok |
| checkbox--indeterminate · a7L1 | dark | control | width | space-5 = 20px | 20px | ok |
| checkbox--indeterminate · a7L1 | dark | control | height | space-5 = 20px | 20px | ok |
| checkbox--indeterminate · a7L1 | dark | control | border-top-width | 1px | 1px | ok |
| checkbox--indeterminate · a7L1 | dark | control | border-top-style | solid | solid | ok |
| checkbox--indeterminate · a7L1 | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--indeterminate · a7L1 | dark | control | border-top-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| checkbox--indeterminate · a7L1 | dark | control | background-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| checkbox--indeterminate · a7L1 | dark | control | outline-style | none | none | ok |
| checkbox--indeterminate · a7L1 | dark | indicator | icon | dash | dash | ok |
| checkbox--indeterminate · a7L1 | dark | indicator | size | 18px | 18px | ok |
| checkbox--indeterminate · a7L1 | dark | indicator | fill | action-primary-fg-dark = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| checkbox--indeterminate · a7L1 | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--indeterminate · a7L1 | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--indeterminate · a7L1 | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--indeterminate · a7L1 | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--indeterminate · a7L1 | dark | label | line-height | 20px | 20px | ok |
| checkbox--indeterminate · a7L1 | dark | label | text | Accept the terms | Accept the terms | ok |
| checkbox--indeterminate · a7L1 | dark | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--indeterminate · a7L1 | dark | root | align-items | start | flow-start | ok |
| checkbox--hover · a7L7 | dark | control | width | space-5 = 20px | 20px | ok |
| checkbox--hover · a7L7 | dark | control | height | space-5 = 20px | 20px | ok |
| checkbox--hover · a7L7 | dark | control | border-top-width | 1px | 1px | ok |
| checkbox--hover · a7L7 | dark | control | border-top-style | solid | solid | ok |
| checkbox--hover · a7L7 | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--hover · a7L7 | dark | control | border-top-color | fg-muted-dark = oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| checkbox--hover · a7L7 | dark | control | background-color | bg-surface-dark = oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| checkbox--hover · a7L7 | dark | control | outline-style | none | none | ok |
| checkbox--hover · a7L7 | dark | indicator | icon | none | none | ok |
| checkbox--hover · a7L7 | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--hover · a7L7 | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--hover · a7L7 | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--hover · a7L7 | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--hover · a7L7 | dark | label | line-height | 20px | 20px | ok |
| checkbox--hover · a7L7 | dark | label | text | Accept the terms | Accept the terms | ok |
| checkbox--hover · a7L7 | dark | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--hover · a7L7 | dark | root | align-items | start | flow-start | ok |
| checkbox--checked-hover · a7LA | dark | control | width | space-5 = 20px | 20px | ok |
| checkbox--checked-hover · a7LA | dark | control | height | space-5 = 20px | 20px | ok |
| checkbox--checked-hover · a7LA | dark | control | border-top-width | 1px | 1px | ok |
| checkbox--checked-hover · a7LA | dark | control | border-top-style | solid | solid | ok |
| checkbox--checked-hover · a7LA | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--checked-hover · a7LA | dark | control | border-top-color | action-primary-bg-hover-dark = oklch(79.5% 0.104 258) | oklch(0.7947 0.1043 257.99) | ok |
| checkbox--checked-hover · a7LA | dark | control | background-color | action-primary-bg-hover-dark = oklch(79.5% 0.104 258) | oklch(0.7947 0.1043 257.99) | ok |
| checkbox--checked-hover · a7LA | dark | control | outline-style | none | none | ok |
| checkbox--checked-hover · a7LA | dark | indicator | icon | check | check | ok |
| checkbox--checked-hover · a7LA | dark | indicator | size | 18px | 18px | ok |
| checkbox--checked-hover · a7LA | dark | indicator | fill | action-primary-fg-dark = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| checkbox--checked-hover · a7LA | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--checked-hover · a7LA | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--checked-hover · a7LA | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--checked-hover · a7LA | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--checked-hover · a7LA | dark | label | line-height | 20px | 20px | ok |
| checkbox--checked-hover · a7LA | dark | label | text | Accept the terms | Accept the terms | ok |
| checkbox--checked-hover · a7LA | dark | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--checked-hover · a7LA | dark | root | align-items | start | flow-start | ok |
| synth indeterminate\|none\|hover · a7LD | dark | control | width | space-5 = 20px | 20px | ok |
| synth indeterminate\|none\|hover · a7LD | dark | control | height | space-5 = 20px | 20px | ok |
| synth indeterminate\|none\|hover · a7LD | dark | control | border-top-width | 1px | 1px | ok |
| synth indeterminate\|none\|hover · a7LD | dark | control | border-top-style | solid | solid | ok |
| synth indeterminate\|none\|hover · a7LD | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| synth indeterminate\|none\|hover · a7LD | dark | control | border-top-color | action-primary-bg-hover-dark = oklch(79.5% 0.104 258) | oklch(0.7947 0.1043 257.99) | ok |
| synth indeterminate\|none\|hover · a7LD | dark | control | background-color | action-primary-bg-hover-dark = oklch(79.5% 0.104 258) | oklch(0.7947 0.1043 257.99) | ok |
| synth indeterminate\|none\|hover · a7LD | dark | control | outline-style | none | none | ok |
| synth indeterminate\|none\|hover · a7LD | dark | indicator | icon | dash | dash | ok |
| synth indeterminate\|none\|hover · a7LD | dark | indicator | size | 18px | 18px | ok |
| synth indeterminate\|none\|hover · a7LD | dark | indicator | fill | action-primary-fg-dark = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| synth indeterminate\|none\|hover · a7LD | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| synth indeterminate\|none\|hover · a7LD | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| synth indeterminate\|none\|hover · a7LD | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| synth indeterminate\|none\|hover · a7LD | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| synth indeterminate\|none\|hover · a7LD | dark | label | line-height | 20px | 20px | ok |
| synth indeterminate\|none\|hover · a7LD | dark | label | text | Accept the terms | Accept the terms | ok |
| synth indeterminate\|none\|hover · a7LD | dark | root | column-gap | space-2 = 8px | 8px | ok |
| synth indeterminate\|none\|hover · a7LD | dark | root | align-items | start | flow-start | ok |
| checkbox--focus-visible · a7NS | dark | control | width | space-5 = 20px | 20px | ok |
| checkbox--focus-visible · a7NS | dark | control | height | space-5 = 20px | 20px | ok |
| checkbox--focus-visible · a7NS | dark | control | border-top-width | 1px | 1px | ok |
| checkbox--focus-visible · a7NS | dark | control | border-top-style | solid | solid | ok |
| checkbox--focus-visible · a7NS | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--focus-visible · a7NS | dark | control | border-top-color | border-strong-dark = oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| checkbox--focus-visible · a7NS | dark | control | background-color | bg-surface-dark = oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| checkbox--focus-visible · a7NS | dark | control | outline-style | solid | solid | ok |
| checkbox--focus-visible · a7NS | dark | control | outline-width | 2px | 2px | ok |
| checkbox--focus-visible · a7NS | dark | control | outline-offset | 2px | 2px | ok |
| checkbox--focus-visible · a7NS | dark | control | outline-color | border-focus-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| checkbox--focus-visible · a7NS | dark | indicator | icon | none | none | ok |
| checkbox--focus-visible · a7NS | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--focus-visible · a7NS | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--focus-visible · a7NS | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--focus-visible · a7NS | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--focus-visible · a7NS | dark | label | line-height | 20px | 20px | ok |
| checkbox--focus-visible · a7NS | dark | label | text | Accept the terms | Accept the terms | ok |
| checkbox--focus-visible · a7NS | dark | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--focus-visible · a7NS | dark | root | align-items | start | flow-start | ok |
| synth !true\|none\|focus · a7NV | dark | control | width | space-5 = 20px | 20px | ok |
| synth !true\|none\|focus · a7NV | dark | control | height | space-5 = 20px | 20px | ok |
| synth !true\|none\|focus · a7NV | dark | control | border-top-width | 1px | 1px | ok |
| synth !true\|none\|focus · a7NV | dark | control | border-top-style | solid | solid | ok |
| synth !true\|none\|focus · a7NV | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| synth !true\|none\|focus · a7NV | dark | control | border-top-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| synth !true\|none\|focus · a7NV | dark | control | background-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| synth !true\|none\|focus · a7NV | dark | control | outline-style | solid | solid | ok |
| synth !true\|none\|focus · a7NV | dark | control | outline-width | 2px | 2px | ok |
| synth !true\|none\|focus · a7NV | dark | control | outline-offset | 2px | 2px | ok |
| synth !true\|none\|focus · a7NV | dark | control | outline-color | border-focus-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| synth !true\|none\|focus · a7NV | dark | indicator | icon | check | check | ok |
| synth !true\|none\|focus · a7NV | dark | indicator | size | 18px | 18px | ok |
| synth !true\|none\|focus · a7NV | dark | indicator | fill | action-primary-fg-dark = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| synth !true\|none\|focus · a7NV | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| synth !true\|none\|focus · a7NV | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| synth !true\|none\|focus · a7NV | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| synth !true\|none\|focus · a7NV | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| synth !true\|none\|focus · a7NV | dark | label | line-height | 20px | 20px | ok |
| synth !true\|none\|focus · a7NV | dark | label | text | Accept the terms | Accept the terms | ok |
| synth !true\|none\|focus · a7NV | dark | root | column-gap | space-2 = 8px | 8px | ok |
| synth !true\|none\|focus · a7NV | dark | root | align-items | start | flow-start | ok |
| synth indeterminate\|none\|focus · a7NY | dark | control | width | space-5 = 20px | 20px | ok |
| synth indeterminate\|none\|focus · a7NY | dark | control | height | space-5 = 20px | 20px | ok |
| synth indeterminate\|none\|focus · a7NY | dark | control | border-top-width | 1px | 1px | ok |
| synth indeterminate\|none\|focus · a7NY | dark | control | border-top-style | solid | solid | ok |
| synth indeterminate\|none\|focus · a7NY | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| synth indeterminate\|none\|focus · a7NY | dark | control | border-top-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| synth indeterminate\|none\|focus · a7NY | dark | control | background-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| synth indeterminate\|none\|focus · a7NY | dark | control | outline-style | solid | solid | ok |
| synth indeterminate\|none\|focus · a7NY | dark | control | outline-width | 2px | 2px | ok |
| synth indeterminate\|none\|focus · a7NY | dark | control | outline-offset | 2px | 2px | ok |
| synth indeterminate\|none\|focus · a7NY | dark | control | outline-color | border-focus-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| synth indeterminate\|none\|focus · a7NY | dark | indicator | icon | dash | dash | ok |
| synth indeterminate\|none\|focus · a7NY | dark | indicator | size | 18px | 18px | ok |
| synth indeterminate\|none\|focus · a7NY | dark | indicator | fill | action-primary-fg-dark = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| synth indeterminate\|none\|focus · a7NY | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| synth indeterminate\|none\|focus · a7NY | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| synth indeterminate\|none\|focus · a7NY | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| synth indeterminate\|none\|focus · a7NY | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| synth indeterminate\|none\|focus · a7NY | dark | label | line-height | 20px | 20px | ok |
| synth indeterminate\|none\|focus · a7NY | dark | label | text | Accept the terms | Accept the terms | ok |
| synth indeterminate\|none\|focus · a7NY | dark | root | column-gap | space-2 = 8px | 8px | ok |
| synth indeterminate\|none\|focus · a7NY | dark | root | align-items | start | flow-start | ok |
| checkbox--invalid · a7O4 | dark | control | width | space-5 = 20px | 20px | ok |
| checkbox--invalid · a7O4 | dark | control | height | space-5 = 20px | 20px | ok |
| checkbox--invalid · a7O4 | dark | control | border-top-width | 1px | 1px | ok |
| checkbox--invalid · a7O4 | dark | control | border-top-style | solid | solid | ok |
| checkbox--invalid · a7O4 | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--invalid · a7O4 | dark | control | border-top-color | border-negative-dark = oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| checkbox--invalid · a7O4 | dark | control | background-color | bg-surface-dark = oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| checkbox--invalid · a7O4 | dark | control | outline-style | none | none | ok |
| checkbox--invalid · a7O4 | dark | indicator | icon | none | none | ok |
| checkbox--invalid · a7O4 | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--invalid · a7O4 | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--invalid · a7O4 | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--invalid · a7O4 | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--invalid · a7O4 | dark | label | line-height | 20px | 20px | ok |
| checkbox--invalid · a7O4 | dark | label | text | Accept the terms | Accept the terms | ok |
| checkbox--invalid · a7O4 | dark | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--invalid · a7O4 | dark | root | align-items | start | flow-start | ok |
| synth !true\|invalid\|rest · a7O7 | dark | control | width | space-5 = 20px | 20px | ok |
| synth !true\|invalid\|rest · a7O7 | dark | control | height | space-5 = 20px | 20px | ok |
| synth !true\|invalid\|rest · a7O7 | dark | control | border-top-width | 1px | 1px | ok |
| synth !true\|invalid\|rest · a7O7 | dark | control | border-top-style | solid | solid | ok |
| synth !true\|invalid\|rest · a7O7 | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| synth !true\|invalid\|rest · a7O7 | dark | control | border-top-color | border-negative-dark = oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| synth !true\|invalid\|rest · a7O7 | dark | control | background-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| synth !true\|invalid\|rest · a7O7 | dark | control | outline-style | none | none | ok |
| synth !true\|invalid\|rest · a7O7 | dark | indicator | icon | check | check | ok |
| synth !true\|invalid\|rest · a7O7 | dark | indicator | size | 18px | 18px | ok |
| synth !true\|invalid\|rest · a7O7 | dark | indicator | fill | action-primary-fg-dark = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| synth !true\|invalid\|rest · a7O7 | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| synth !true\|invalid\|rest · a7O7 | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| synth !true\|invalid\|rest · a7O7 | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| synth !true\|invalid\|rest · a7O7 | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| synth !true\|invalid\|rest · a7O7 | dark | label | line-height | 20px | 20px | ok |
| synth !true\|invalid\|rest · a7O7 | dark | label | text | Accept the terms | Accept the terms | ok |
| synth !true\|invalid\|rest · a7O7 | dark | root | column-gap | space-2 = 8px | 8px | ok |
| synth !true\|invalid\|rest · a7O7 | dark | root | align-items | start | flow-start | ok |
| synth indeterminate\|invalid\|rest · a7OA | dark | control | width | space-5 = 20px | 20px | ok |
| synth indeterminate\|invalid\|rest · a7OA | dark | control | height | space-5 = 20px | 20px | ok |
| synth indeterminate\|invalid\|rest · a7OA | dark | control | border-top-width | 1px | 1px | ok |
| synth indeterminate\|invalid\|rest · a7OA | dark | control | border-top-style | solid | solid | ok |
| synth indeterminate\|invalid\|rest · a7OA | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| synth indeterminate\|invalid\|rest · a7OA | dark | control | border-top-color | border-negative-dark = oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| synth indeterminate\|invalid\|rest · a7OA | dark | control | background-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| synth indeterminate\|invalid\|rest · a7OA | dark | control | outline-style | none | none | ok |
| synth indeterminate\|invalid\|rest · a7OA | dark | indicator | icon | dash | dash | ok |
| synth indeterminate\|invalid\|rest · a7OA | dark | indicator | size | 18px | 18px | ok |
| synth indeterminate\|invalid\|rest · a7OA | dark | indicator | fill | action-primary-fg-dark = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| synth indeterminate\|invalid\|rest · a7OA | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| synth indeterminate\|invalid\|rest · a7OA | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| synth indeterminate\|invalid\|rest · a7OA | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| synth indeterminate\|invalid\|rest · a7OA | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| synth indeterminate\|invalid\|rest · a7OA | dark | label | line-height | 20px | 20px | ok |
| synth indeterminate\|invalid\|rest · a7OA | dark | label | text | Accept the terms | Accept the terms | ok |
| synth indeterminate\|invalid\|rest · a7OA | dark | root | column-gap | space-2 = 8px | 8px | ok |
| synth indeterminate\|invalid\|rest · a7OA | dark | root | align-items | start | flow-start | ok |
| synth !false\|invalid\|focus · a7OG | dark | control | width | space-5 = 20px | 20px | ok |
| synth !false\|invalid\|focus · a7OG | dark | control | height | space-5 = 20px | 20px | ok |
| synth !false\|invalid\|focus · a7OG | dark | control | border-top-width | 1px | 1px | ok |
| synth !false\|invalid\|focus · a7OG | dark | control | border-top-style | solid | solid | ok |
| synth !false\|invalid\|focus · a7OG | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| synth !false\|invalid\|focus · a7OG | dark | control | border-top-color | border-negative-dark = oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| synth !false\|invalid\|focus · a7OG | dark | control | background-color | bg-surface-dark = oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| synth !false\|invalid\|focus · a7OG | dark | control | outline-style | solid | solid | ok |
| synth !false\|invalid\|focus · a7OG | dark | control | outline-width | 2px | 2px | ok |
| synth !false\|invalid\|focus · a7OG | dark | control | outline-offset | 2px | 2px | ok |
| synth !false\|invalid\|focus · a7OG | dark | control | outline-color | border-negative-dark = oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| synth !false\|invalid\|focus · a7OG | dark | indicator | icon | none | none | ok |
| synth !false\|invalid\|focus · a7OG | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| synth !false\|invalid\|focus · a7OG | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| synth !false\|invalid\|focus · a7OG | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| synth !false\|invalid\|focus · a7OG | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| synth !false\|invalid\|focus · a7OG | dark | label | line-height | 20px | 20px | ok |
| synth !false\|invalid\|focus · a7OG | dark | label | text | Accept the terms | Accept the terms | ok |
| synth !false\|invalid\|focus · a7OG | dark | root | column-gap | space-2 = 8px | 8px | ok |
| synth !false\|invalid\|focus · a7OG | dark | root | align-items | start | flow-start | ok |
| synth !true\|invalid\|focus · a7OJ | dark | control | width | space-5 = 20px | 20px | ok |
| synth !true\|invalid\|focus · a7OJ | dark | control | height | space-5 = 20px | 20px | ok |
| synth !true\|invalid\|focus · a7OJ | dark | control | border-top-width | 1px | 1px | ok |
| synth !true\|invalid\|focus · a7OJ | dark | control | border-top-style | solid | solid | ok |
| synth !true\|invalid\|focus · a7OJ | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| synth !true\|invalid\|focus · a7OJ | dark | control | border-top-color | border-negative-dark = oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| synth !true\|invalid\|focus · a7OJ | dark | control | background-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| synth !true\|invalid\|focus · a7OJ | dark | control | outline-style | solid | solid | ok |
| synth !true\|invalid\|focus · a7OJ | dark | control | outline-width | 2px | 2px | ok |
| synth !true\|invalid\|focus · a7OJ | dark | control | outline-offset | 2px | 2px | ok |
| synth !true\|invalid\|focus · a7OJ | dark | control | outline-color | border-negative-dark = oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| synth !true\|invalid\|focus · a7OJ | dark | indicator | icon | check | check | ok |
| synth !true\|invalid\|focus · a7OJ | dark | indicator | size | 18px | 18px | ok |
| synth !true\|invalid\|focus · a7OJ | dark | indicator | fill | action-primary-fg-dark = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| synth !true\|invalid\|focus · a7OJ | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| synth !true\|invalid\|focus · a7OJ | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| synth !true\|invalid\|focus · a7OJ | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| synth !true\|invalid\|focus · a7OJ | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| synth !true\|invalid\|focus · a7OJ | dark | label | line-height | 20px | 20px | ok |
| synth !true\|invalid\|focus · a7OJ | dark | label | text | Accept the terms | Accept the terms | ok |
| synth !true\|invalid\|focus · a7OJ | dark | root | column-gap | space-2 = 8px | 8px | ok |
| synth !true\|invalid\|focus · a7OJ | dark | root | align-items | start | flow-start | ok |
| synth indeterminate\|invalid\|focus · a7OM | dark | control | width | space-5 = 20px | 20px | ok |
| synth indeterminate\|invalid\|focus · a7OM | dark | control | height | space-5 = 20px | 20px | ok |
| synth indeterminate\|invalid\|focus · a7OM | dark | control | border-top-width | 1px | 1px | ok |
| synth indeterminate\|invalid\|focus · a7OM | dark | control | border-top-style | solid | solid | ok |
| synth indeterminate\|invalid\|focus · a7OM | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| synth indeterminate\|invalid\|focus · a7OM | dark | control | border-top-color | border-negative-dark = oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| synth indeterminate\|invalid\|focus · a7OM | dark | control | background-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| synth indeterminate\|invalid\|focus · a7OM | dark | control | outline-style | solid | solid | ok |
| synth indeterminate\|invalid\|focus · a7OM | dark | control | outline-width | 2px | 2px | ok |
| synth indeterminate\|invalid\|focus · a7OM | dark | control | outline-offset | 2px | 2px | ok |
| synth indeterminate\|invalid\|focus · a7OM | dark | control | outline-color | border-negative-dark = oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| synth indeterminate\|invalid\|focus · a7OM | dark | indicator | icon | dash | dash | ok |
| synth indeterminate\|invalid\|focus · a7OM | dark | indicator | size | 18px | 18px | ok |
| synth indeterminate\|invalid\|focus · a7OM | dark | indicator | fill | action-primary-fg-dark = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| synth indeterminate\|invalid\|focus · a7OM | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| synth indeterminate\|invalid\|focus · a7OM | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| synth indeterminate\|invalid\|focus · a7OM | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| synth indeterminate\|invalid\|focus · a7OM | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| synth indeterminate\|invalid\|focus · a7OM | dark | label | line-height | 20px | 20px | ok |
| synth indeterminate\|invalid\|focus · a7OM | dark | label | text | Accept the terms | Accept the terms | ok |
| synth indeterminate\|invalid\|focus · a7OM | dark | root | column-gap | space-2 = 8px | 8px | ok |
| synth indeterminate\|invalid\|focus · a7OM | dark | root | align-items | start | flow-start | ok |
| checkbox--disabled · a7QE | dark | control | width | space-5 = 20px | 20px | ok |
| checkbox--disabled · a7QE | dark | control | height | space-5 = 20px | 20px | ok |
| checkbox--disabled · a7QE | dark | control | border-top-width | 1px | 1px | ok |
| checkbox--disabled · a7QE | dark | control | border-top-style | solid | solid | ok |
| checkbox--disabled · a7QE | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--disabled · a7QE | dark | control | border-top-color | border-default-dark = oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| checkbox--disabled · a7QE | dark | control | background-color | bg-disabled-dark = oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| checkbox--disabled · a7QE | dark | control | outline-style | none | none | ok |
| checkbox--disabled · a7QE | dark | indicator | icon | none | none | ok |
| checkbox--disabled · a7QE | dark | label | color | fg-disabled-dark = oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| checkbox--disabled · a7QE | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--disabled · a7QE | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--disabled · a7QE | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--disabled · a7QE | dark | label | line-height | 20px | 20px | ok |
| checkbox--disabled · a7QE | dark | label | text | Accept the terms | Accept the terms | ok |
| checkbox--disabled · a7QE | dark | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--disabled · a7QE | dark | root | align-items | start | flow-start | ok |
| checkbox--disabled-checked · a7QH | dark | control | width | space-5 = 20px | 20px | ok |
| checkbox--disabled-checked · a7QH | dark | control | height | space-5 = 20px | 20px | ok |
| checkbox--disabled-checked · a7QH | dark | control | border-top-width | 1px | 1px | ok |
| checkbox--disabled-checked · a7QH | dark | control | border-top-style | solid | solid | ok |
| checkbox--disabled-checked · a7QH | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--disabled-checked · a7QH | dark | control | border-top-color | border-default-dark = oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| checkbox--disabled-checked · a7QH | dark | control | background-color | bg-disabled-dark = oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| checkbox--disabled-checked · a7QH | dark | control | outline-style | none | none | ok |
| checkbox--disabled-checked · a7QH | dark | indicator | icon | check | check | ok |
| checkbox--disabled-checked · a7QH | dark | indicator | size | 18px | 18px | ok |
| checkbox--disabled-checked · a7QH | dark | indicator | fill | fg-disabled-dark = oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| checkbox--disabled-checked · a7QH | dark | label | color | fg-disabled-dark = oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| checkbox--disabled-checked · a7QH | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--disabled-checked · a7QH | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--disabled-checked · a7QH | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--disabled-checked · a7QH | dark | label | line-height | 20px | 20px | ok |
| checkbox--disabled-checked · a7QH | dark | label | text | Accept the terms | Accept the terms | ok |
| checkbox--disabled-checked · a7QH | dark | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--disabled-checked · a7QH | dark | root | align-items | start | flow-start | ok |
| synth indeterminate\|disabled\|rest · a7QK | dark | control | width | space-5 = 20px | 20px | ok |
| synth indeterminate\|disabled\|rest · a7QK | dark | control | height | space-5 = 20px | 20px | ok |
| synth indeterminate\|disabled\|rest · a7QK | dark | control | border-top-width | 1px | 1px | ok |
| synth indeterminate\|disabled\|rest · a7QK | dark | control | border-top-style | solid | solid | ok |
| synth indeterminate\|disabled\|rest · a7QK | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| synth indeterminate\|disabled\|rest · a7QK | dark | control | border-top-color | border-default-dark = oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| synth indeterminate\|disabled\|rest · a7QK | dark | control | background-color | bg-disabled-dark = oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| synth indeterminate\|disabled\|rest · a7QK | dark | control | outline-style | none | none | ok |
| synth indeterminate\|disabled\|rest · a7QK | dark | indicator | icon | dash | dash | ok |
| synth indeterminate\|disabled\|rest · a7QK | dark | indicator | size | 18px | 18px | ok |
| synth indeterminate\|disabled\|rest · a7QK | dark | indicator | fill | fg-disabled-dark = oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| synth indeterminate\|disabled\|rest · a7QK | dark | label | color | fg-disabled-dark = oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| synth indeterminate\|disabled\|rest · a7QK | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| synth indeterminate\|disabled\|rest · a7QK | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| synth indeterminate\|disabled\|rest · a7QK | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| synth indeterminate\|disabled\|rest · a7QK | dark | label | line-height | 20px | 20px | ok |
| synth indeterminate\|disabled\|rest · a7QK | dark | label | text | Accept the terms | Accept the terms | ok |
| synth indeterminate\|disabled\|rest · a7QK | dark | root | column-gap | space-2 = 8px | 8px | ok |
| synth indeterminate\|disabled\|rest · a7QK | dark | root | align-items | start | flow-start | ok |
| synth !false\|readOnly\|rest · a7QQ | dark | control | width | space-5 = 20px | 20px | ok |
| synth !false\|readOnly\|rest · a7QQ | dark | control | height | space-5 = 20px | 20px | ok |
| synth !false\|readOnly\|rest · a7QQ | dark | control | border-top-width | 1px | 1px | ok |
| synth !false\|readOnly\|rest · a7QQ | dark | control | border-top-style | solid | solid | ok |
| synth !false\|readOnly\|rest · a7QQ | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| synth !false\|readOnly\|rest · a7QQ | dark | control | border-top-color | border-strong-dark = oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| synth !false\|readOnly\|rest · a7QQ | dark | control | background-color | bg-subtle-dark = oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| synth !false\|readOnly\|rest · a7QQ | dark | control | outline-style | none | none | ok |
| synth !false\|readOnly\|rest · a7QQ | dark | indicator | icon | none | none | ok |
| synth !false\|readOnly\|rest · a7QQ | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| synth !false\|readOnly\|rest · a7QQ | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| synth !false\|readOnly\|rest · a7QQ | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| synth !false\|readOnly\|rest · a7QQ | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| synth !false\|readOnly\|rest · a7QQ | dark | label | line-height | 20px | 20px | ok |
| synth !false\|readOnly\|rest · a7QQ | dark | label | text | Accept the terms | Accept the terms | ok |
| synth !false\|readOnly\|rest · a7QQ | dark | root | column-gap | space-2 = 8px | 8px | ok |
| synth !false\|readOnly\|rest · a7QQ | dark | root | align-items | start | flow-start | ok |
| checkbox--read-only · a7QT | dark | control | width | space-5 = 20px | 20px | ok |
| checkbox--read-only · a7QT | dark | control | height | space-5 = 20px | 20px | ok |
| checkbox--read-only · a7QT | dark | control | border-top-width | 1px | 1px | ok |
| checkbox--read-only · a7QT | dark | control | border-top-style | solid | solid | ok |
| checkbox--read-only · a7QT | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--read-only · a7QT | dark | control | border-top-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| checkbox--read-only · a7QT | dark | control | background-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| checkbox--read-only · a7QT | dark | control | outline-style | none | none | ok |
| checkbox--read-only · a7QT | dark | indicator | icon | check | check | ok |
| checkbox--read-only · a7QT | dark | indicator | size | 18px | 18px | ok |
| checkbox--read-only · a7QT | dark | indicator | fill | action-primary-fg-dark = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| checkbox--read-only · a7QT | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--read-only · a7QT | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--read-only · a7QT | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--read-only · a7QT | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--read-only · a7QT | dark | label | line-height | 20px | 20px | ok |
| checkbox--read-only · a7QT | dark | label | text | Accept the terms | Accept the terms | ok |
| checkbox--read-only · a7QT | dark | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--read-only · a7QT | dark | root | align-items | start | flow-start | ok |
| synth indeterminate\|readOnly\|rest · a7QW | dark | control | width | space-5 = 20px | 20px | ok |
| synth indeterminate\|readOnly\|rest · a7QW | dark | control | height | space-5 = 20px | 20px | ok |
| synth indeterminate\|readOnly\|rest · a7QW | dark | control | border-top-width | 1px | 1px | ok |
| synth indeterminate\|readOnly\|rest · a7QW | dark | control | border-top-style | solid | solid | ok |
| synth indeterminate\|readOnly\|rest · a7QW | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| synth indeterminate\|readOnly\|rest · a7QW | dark | control | border-top-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| synth indeterminate\|readOnly\|rest · a7QW | dark | control | background-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| synth indeterminate\|readOnly\|rest · a7QW | dark | control | outline-style | none | none | ok |
| synth indeterminate\|readOnly\|rest · a7QW | dark | indicator | icon | dash | dash | ok |
| synth indeterminate\|readOnly\|rest · a7QW | dark | indicator | size | 18px | 18px | ok |
| synth indeterminate\|readOnly\|rest · a7QW | dark | indicator | fill | action-primary-fg-dark = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| synth indeterminate\|readOnly\|rest · a7QW | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| synth indeterminate\|readOnly\|rest · a7QW | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| synth indeterminate\|readOnly\|rest · a7QW | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| synth indeterminate\|readOnly\|rest · a7QW | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| synth indeterminate\|readOnly\|rest · a7QW | dark | label | line-height | 20px | 20px | ok |
| synth indeterminate\|readOnly\|rest · a7QW | dark | label | text | Accept the terms | Accept the terms | ok |
| synth indeterminate\|readOnly\|rest · a7QW | dark | root | column-gap | space-2 = 8px | 8px | ok |
| synth indeterminate\|readOnly\|rest · a7QW | dark | root | align-items | start | flow-start | ok |
| checkbox--sizes · a7S9 | dark | control | width | space-4 = 16px | 16px | ok |
| checkbox--sizes · a7S9 | dark | control | height | space-4 = 16px | 16px | ok |
| checkbox--sizes · a7S9 | dark | control | border-top-width | 1px | 1px | ok |
| checkbox--sizes · a7S9 | dark | control | border-top-style | solid | solid | ok |
| checkbox--sizes · a7S9 | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--sizes · a7S9 | dark | control | border-top-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| checkbox--sizes · a7S9 | dark | control | background-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| checkbox--sizes · a7S9 | dark | control | outline-style | none | none | ok |
| checkbox--sizes · a7S9 | dark | indicator | icon | check | check | ok |
| checkbox--sizes · a7S9 | dark | indicator | size | 14px | 14px | ok |
| checkbox--sizes · a7S9 | dark | indicator | fill | action-primary-fg-dark = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| checkbox--sizes · a7S9 | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--sizes · a7S9 | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--sizes · a7S9 | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--sizes · a7S9 | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--sizes · a7S9 | dark | label | line-height | 16px | 16px | ok |
| checkbox--sizes · a7S9 | dark | label | text | Size sm | Size sm | ok |
| checkbox--sizes · a7S9 | dark | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--sizes · a7S9 | dark | root | align-items | start | flow-start | ok |
| checkbox--sizes · a7SC | dark | control | width | space-5 = 20px | 20px | ok |
| checkbox--sizes · a7SC | dark | control | height | space-5 = 20px | 20px | ok |
| checkbox--sizes · a7SC | dark | control | border-top-width | 1px | 1px | ok |
| checkbox--sizes · a7SC | dark | control | border-top-style | solid | solid | ok |
| checkbox--sizes · a7SC | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--sizes · a7SC | dark | control | border-top-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| checkbox--sizes · a7SC | dark | control | background-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| checkbox--sizes · a7SC | dark | control | outline-style | none | none | ok |
| checkbox--sizes · a7SC | dark | indicator | icon | check | check | ok |
| checkbox--sizes · a7SC | dark | indicator | size | 18px | 18px | ok |
| checkbox--sizes · a7SC | dark | indicator | fill | action-primary-fg-dark = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| checkbox--sizes · a7SC | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--sizes · a7SC | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--sizes · a7SC | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--sizes · a7SC | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--sizes · a7SC | dark | label | line-height | 20px | 20px | ok |
| checkbox--sizes · a7SC | dark | label | text | Size md | Size md | ok |
| checkbox--sizes · a7SC | dark | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--sizes · a7SC | dark | root | align-items | start | flow-start | ok |
| checkbox--sizes · a7SF | dark | control | width | space-6 = 24px | 24px | ok |
| checkbox--sizes · a7SF | dark | control | height | space-6 = 24px | 24px | ok |
| checkbox--sizes · a7SF | dark | control | border-top-width | 1px | 1px | ok |
| checkbox--sizes · a7SF | dark | control | border-top-style | solid | solid | ok |
| checkbox--sizes · a7SF | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--sizes · a7SF | dark | control | border-top-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| checkbox--sizes · a7SF | dark | control | background-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| checkbox--sizes · a7SF | dark | control | outline-style | none | none | ok |
| checkbox--sizes · a7SF | dark | indicator | icon | check | check | ok |
| checkbox--sizes · a7SF | dark | indicator | size | 22px | 22px | ok |
| checkbox--sizes · a7SF | dark | indicator | fill | action-primary-fg-dark = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| checkbox--sizes · a7SF | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--sizes · a7SF | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--sizes · a7SF | dark | label | font-size | font-size-md = 16px | 16px | ok |
| checkbox--sizes · a7SF | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--sizes · a7SF | dark | label | line-height | 24px | 24px | ok |
| checkbox--sizes · a7SF | dark | label | text | Size lg | Size lg | ok |
| checkbox--sizes · a7SF | dark | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--sizes · a7SF | dark | root | align-items | start | flow-start | ok |
| checkbox--in-field · a7SI | dark | control | width | space-5 = 20px | 20px | ok |
| checkbox--in-field · a7SI | dark | control | height | space-5 = 20px | 20px | ok |
| checkbox--in-field · a7SI | dark | control | border-top-width | 1px | 1px | ok |
| checkbox--in-field · a7SI | dark | control | border-top-style | solid | solid | ok |
| checkbox--in-field · a7SI | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--in-field · a7SI | dark | control | border-top-color | border-negative-dark = oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| checkbox--in-field · a7SI | dark | control | background-color | bg-surface-dark = oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| checkbox--in-field · a7SI | dark | control | outline-style | none | none | ok |
| checkbox--in-field · a7SI | dark | indicator | icon | none | none | ok |
| checkbox--in-field · a7SI | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--in-field · a7SI | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--in-field · a7SI | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--in-field · a7SI | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--in-field · a7SI | dark | label | line-height | 20px | 20px | ok |
| checkbox--in-field · a7SI | dark | label | text | Accept the terms | Accept the terms | ok |
| checkbox--in-field · a7SI | dark | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--in-field · a7SI | dark | root | align-items | start | flow-start | ok |
| checkbox--group · a7SO | dark | control | width | space-5 = 20px | 20px | ok |
| checkbox--group · a7SO | dark | control | height | space-5 = 20px | 20px | ok |
| checkbox--group · a7SO | dark | control | border-top-width | 1px | 1px | ok |
| checkbox--group · a7SO | dark | control | border-top-style | solid | solid | ok |
| checkbox--group · a7SO | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--group · a7SO | dark | control | border-top-color | border-strong-dark = oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| checkbox--group · a7SO | dark | control | background-color | bg-surface-dark = oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| checkbox--group · a7SO | dark | control | outline-style | none | none | ok |
| checkbox--group · a7SO | dark | indicator | icon | none | none | ok |
| checkbox--group · a7SO | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--group · a7SO | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--group · a7SO | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--group · a7SO | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--group · a7SO | dark | label | line-height | 20px | 20px | ok |
| checkbox--group · a7SO | dark | label | text | React components | React components | ok |
| checkbox--group · a7SO | dark | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--group · a7SO | dark | root | align-items | start | flow-start | ok |
| checkbox--group · a7SP | dark | control | width | space-5 = 20px | 20px | ok |
| checkbox--group · a7SP | dark | control | height | space-5 = 20px | 20px | ok |
| checkbox--group · a7SP | dark | control | border-top-width | 1px | 1px | ok |
| checkbox--group · a7SP | dark | control | border-top-style | solid | solid | ok |
| checkbox--group · a7SP | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--group · a7SP | dark | control | border-top-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| checkbox--group · a7SP | dark | control | background-color | action-primary-bg-dark = oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| checkbox--group · a7SP | dark | control | outline-style | none | none | ok |
| checkbox--group · a7SP | dark | indicator | icon | check | check | ok |
| checkbox--group · a7SP | dark | indicator | size | 18px | 18px | ok |
| checkbox--group · a7SP | dark | indicator | fill | action-primary-fg-dark = oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| checkbox--group · a7SP | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--group · a7SP | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--group · a7SP | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--group · a7SP | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--group · a7SP | dark | label | line-height | 20px | 20px | ok |
| checkbox--group · a7SP | dark | label | text | Design tokens | Design tokens | ok |
| checkbox--group · a7SP | dark | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--group · a7SP | dark | root | align-items | start | flow-start | ok |
| checkbox--group · a7SQ | dark | control | width | space-5 = 20px | 20px | ok |
| checkbox--group · a7SQ | dark | control | height | space-5 = 20px | 20px | ok |
| checkbox--group · a7SQ | dark | control | border-top-width | 1px | 1px | ok |
| checkbox--group · a7SQ | dark | control | border-top-style | solid | solid | ok |
| checkbox--group · a7SQ | dark | control | border-top-left-radius | radius-control = 6px | 6px | ok |
| checkbox--group · a7SQ | dark | control | border-top-color | border-strong-dark = oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| checkbox--group · a7SQ | dark | control | background-color | bg-surface-dark = oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| checkbox--group · a7SQ | dark | control | outline-style | none | none | ok |
| checkbox--group · a7SQ | dark | indicator | icon | none | none | ok |
| checkbox--group · a7SQ | dark | label | color | fg-default-dark = oklch(100% 0 0) | oklch(1 0 260) | ok |
| checkbox--group · a7SQ | dark | label | font-family | Geist | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| checkbox--group · a7SQ | dark | label | font-size | font-size-sm = 14px | 14px | ok |
| checkbox--group · a7SQ | dark | label | font-weight | font-weight-regular = 400 | 400 | ok |
| checkbox--group · a7SQ | dark | label | line-height | 20px | 20px | ok |
| checkbox--group · a7SQ | dark | label | text | Accessibility | Accessibility | ok |
| checkbox--group · a7SQ | dark | root | column-gap | space-2 = 8px | 8px | ok |
| checkbox--group · a7SQ | dark | root | align-items | start | flow-start | ok |
| checkbox--group · Checkbox.Group frame a7SN | dark | group | row-gap | space-3 = 12px | 12px | ok |
