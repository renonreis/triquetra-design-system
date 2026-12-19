# Parity: Input · spec 0013

Code side: the Input stories (`Default`, `WithValue`, `Sizes`, `Hover`, `FocusVisible`, `Invalid`, `InvalidFocused`, `Disabled`, `ReadOnly`) on the deployed `main` Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)). The newest successful `CI` run on `main` has head `5f848de5`, the pinned SHA itself, so the `input` folder and `packages/react/tokens/` match the pin. Each story was opened at 1280 × 720 with `globals=mode:light` and `mode:dark` after fonts loaded, and its values were read with `getComputedStyle` (the placeholder through `::placeholder`) by a Playwright script. Paper side: `get_computed_styles` of each `Input` instance (component `Ca8`) and of its `Value` text on the `Library` artboards `Input` (light) and `Input · Dark`, token references resolved with the `get_tokens` export (`contentHash.tokens` `894f8e09`).

Mapping from Paper cell to story: `Rest · placeholder` → `Default`; `With value` → `WithValue`; `Hover`, `Focus-visible`, `Invalid`, `Invalid · focus-visible`, `Read-only` and `Disabled` → the story of the same name; `sm`, `md` and `lg` → `Sizes` rows 0 to 2. The `Default` story's `play` types `ada@triquetra.dev` and leaves the field focused. The cell draws the story's args (placeholder, not focused), so the script cleared the value and blurred the field before measuring. The `value` text row compares the Paper text with the code's value, or with its placeholder when the value is empty. The `color` row compares it with `color`, or with the `::placeholder` color when the value is empty.

Normalization follows spec 0002: lengths in px within 0.5; colors in OKLCH (L within 0.003, C within 0.002, hue within 1° unless chroma is under 0.01); font family by first name. A `%` line height in Paper (`--tq-font-line-height-normal`, 150%) is compared as % × font size. `outline-width`, `outline-offset` and `outline-color` are compared only where the outline is drawn (`outline-style` solid); everywhere else only `outline-style` is compared. Paper omits an outline offset of 0 from `get_computed_styles`; the component sets `outlineOffset: 0`. Width is the cell's 320 px (`size.container.xs`) against the story's `20rem` decorator, with the Input at `w-full` / `width: 100%` on both sides. Excluded: Paper only chrome (`DocHeader`, `DocSection`, `DocPropsRow`, captions), the text caret, and `cursor` (`not-allowed` on disabled, which has no Paper equivalent).

**Result: 364 rows (182 light, 182 dark), all `ok`.**

**Negative control** (read only, in the comparison input only, no Paper write): on `Invalid`, the Paper border of the field was swapped from `border.negative` to `border.strong`. The comparison reported exactly one DIFF per mode:

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| invalid · Invalid | light | root | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.5316 0.2004 25.1) | DIFF |
| invalid · Invalid | dark | root | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.7077 0.1844 25.22) | DIFF |

## Rows

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| default · Rest · placeholder | light | root | width | 320px | 320px | ok |
| default · Rest · placeholder | light | root | height | 40px | 40px | ok |
| default · Rest · placeholder | light | root | padding-left | 12px | 12px | ok |
| default · Rest · placeholder | light | root | padding-right | 12px | 12px | ok |
| default · Rest · placeholder | light | root | border-top-left-radius | 6px | 6px | ok |
| default · Rest · placeholder | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| default · Rest · placeholder | light | root | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| default · Rest · placeholder | light | root | border-top-width | 1px | 1px | ok |
| default · Rest · placeholder | light | root | border-top-style | solid | solid | ok |
| default · Rest · placeholder | light | root | outline-style | none | none | ok |
| default · Rest · placeholder | light | value | text | you@example.com | you@example.com | ok |
| default · Rest · placeholder | light | value | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| default · Rest · placeholder | light | value | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| default · Rest · placeholder | light | value | font-size | 14px | 14px | ok |
| default · Rest · placeholder | light | value | font-weight | 400 | 400 | ok |
| default · Rest · placeholder | light | value | line-height | 150% | 21px | ok |
| with-value · With value | light | root | width | 320px | 320px | ok |
| with-value · With value | light | root | height | 40px | 40px | ok |
| with-value · With value | light | root | padding-left | 12px | 12px | ok |
| with-value · With value | light | root | padding-right | 12px | 12px | ok |
| with-value · With value | light | root | border-top-left-radius | 6px | 6px | ok |
| with-value · With value | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| with-value · With value | light | root | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| with-value · With value | light | root | border-top-width | 1px | 1px | ok |
| with-value · With value | light | root | border-top-style | solid | solid | ok |
| with-value · With value | light | root | outline-style | none | none | ok |
| with-value · With value | light | value | text | ada@triquetra.dev | ada@triquetra.dev | ok |
| with-value · With value | light | value | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| with-value · With value | light | value | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| with-value · With value | light | value | font-size | 14px | 14px | ok |
| with-value · With value | light | value | font-weight | 400 | 400 | ok |
| with-value · With value | light | value | line-height | 150% | 21px | ok |
| hover · Hover | light | root | width | 320px | 320px | ok |
| hover · Hover | light | root | height | 40px | 40px | ok |
| hover · Hover | light | root | padding-left | 12px | 12px | ok |
| hover · Hover | light | root | padding-right | 12px | 12px | ok |
| hover · Hover | light | root | border-top-left-radius | 6px | 6px | ok |
| hover · Hover | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| hover · Hover | light | root | border-top-color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| hover · Hover | light | root | border-top-width | 1px | 1px | ok |
| hover · Hover | light | root | border-top-style | solid | solid | ok |
| hover · Hover | light | root | outline-style | none | none | ok |
| hover · Hover | light | value | text | you@example.com | you@example.com | ok |
| hover · Hover | light | value | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| hover · Hover | light | value | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| hover · Hover | light | value | font-size | 14px | 14px | ok |
| hover · Hover | light | value | font-weight | 400 | 400 | ok |
| hover · Hover | light | value | line-height | 150% | 21px | ok |
| focus-visible · Focus-visible | light | root | width | 320px | 320px | ok |
| focus-visible · Focus-visible | light | root | height | 40px | 40px | ok |
| focus-visible · Focus-visible | light | root | padding-left | 12px | 12px | ok |
| focus-visible · Focus-visible | light | root | padding-right | 12px | 12px | ok |
| focus-visible · Focus-visible | light | root | border-top-left-radius | 6px | 6px | ok |
| focus-visible · Focus-visible | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| focus-visible · Focus-visible | light | root | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| focus-visible · Focus-visible | light | root | border-top-width | 1px | 1px | ok |
| focus-visible · Focus-visible | light | root | border-top-style | solid | solid | ok |
| focus-visible · Focus-visible | light | root | outline-style | solid | solid | ok |
| focus-visible · Focus-visible | light | root | outline-width | 2px | 2px | ok |
| focus-visible · Focus-visible | light | root | outline-offset | 0px | 0px | ok |
| focus-visible · Focus-visible | light | root | outline-color | oklch(62.9% 0.201 258.1) | oklch(0.6292 0.2008 258.08) | ok |
| focus-visible · Focus-visible | light | value | text | you@example.com | you@example.com | ok |
| focus-visible · Focus-visible | light | value | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| focus-visible · Focus-visible | light | value | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| focus-visible · Focus-visible | light | value | font-size | 14px | 14px | ok |
| focus-visible · Focus-visible | light | value | font-weight | 400 | 400 | ok |
| focus-visible · Focus-visible | light | value | line-height | 150% | 21px | ok |
| invalid · Invalid | light | root | width | 320px | 320px | ok |
| invalid · Invalid | light | root | height | 40px | 40px | ok |
| invalid · Invalid | light | root | padding-left | 12px | 12px | ok |
| invalid · Invalid | light | root | padding-right | 12px | 12px | ok |
| invalid · Invalid | light | root | border-top-left-radius | 6px | 6px | ok |
| invalid · Invalid | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| invalid · Invalid | light | root | border-top-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| invalid · Invalid | light | root | border-top-width | 1px | 1px | ok |
| invalid · Invalid | light | root | border-top-style | solid | solid | ok |
| invalid · Invalid | light | root | outline-style | none | none | ok |
| invalid · Invalid | light | value | text | not-an-email | not-an-email | ok |
| invalid · Invalid | light | value | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| invalid · Invalid | light | value | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| invalid · Invalid | light | value | font-size | 14px | 14px | ok |
| invalid · Invalid | light | value | font-weight | 400 | 400 | ok |
| invalid · Invalid | light | value | line-height | 150% | 21px | ok |
| invalid-focused · Invalid · focus-visible | light | root | width | 320px | 320px | ok |
| invalid-focused · Invalid · focus-visible | light | root | height | 40px | 40px | ok |
| invalid-focused · Invalid · focus-visible | light | root | padding-left | 12px | 12px | ok |
| invalid-focused · Invalid · focus-visible | light | root | padding-right | 12px | 12px | ok |
| invalid-focused · Invalid · focus-visible | light | root | border-top-left-radius | 6px | 6px | ok |
| invalid-focused · Invalid · focus-visible | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| invalid-focused · Invalid · focus-visible | light | root | border-top-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| invalid-focused · Invalid · focus-visible | light | root | border-top-width | 1px | 1px | ok |
| invalid-focused · Invalid · focus-visible | light | root | border-top-style | solid | solid | ok |
| invalid-focused · Invalid · focus-visible | light | root | outline-style | solid | solid | ok |
| invalid-focused · Invalid · focus-visible | light | root | outline-width | 2px | 2px | ok |
| invalid-focused · Invalid · focus-visible | light | root | outline-offset | 0px | 0px | ok |
| invalid-focused · Invalid · focus-visible | light | root | outline-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| invalid-focused · Invalid · focus-visible | light | value | text | not-an-email | not-an-email | ok |
| invalid-focused · Invalid · focus-visible | light | value | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| invalid-focused · Invalid · focus-visible | light | value | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| invalid-focused · Invalid · focus-visible | light | value | font-size | 14px | 14px | ok |
| invalid-focused · Invalid · focus-visible | light | value | font-weight | 400 | 400 | ok |
| invalid-focused · Invalid · focus-visible | light | value | line-height | 150% | 21px | ok |
| read-only · Read-only | light | root | width | 320px | 320px | ok |
| read-only · Read-only | light | root | height | 40px | 40px | ok |
| read-only · Read-only | light | root | padding-left | 12px | 12px | ok |
| read-only · Read-only | light | root | padding-right | 12px | 12px | ok |
| read-only · Read-only | light | root | border-top-left-radius | 6px | 6px | ok |
| read-only · Read-only | light | root | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| read-only · Read-only | light | root | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| read-only · Read-only | light | root | border-top-width | 1px | 1px | ok |
| read-only · Read-only | light | root | border-top-style | solid | solid | ok |
| read-only · Read-only | light | root | outline-style | none | none | ok |
| read-only · Read-only | light | value | text | ada@triquetra.dev | ada@triquetra.dev | ok |
| read-only · Read-only | light | value | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| read-only · Read-only | light | value | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| read-only · Read-only | light | value | font-size | 14px | 14px | ok |
| read-only · Read-only | light | value | font-weight | 400 | 400 | ok |
| read-only · Read-only | light | value | line-height | 150% | 21px | ok |
| disabled · Disabled | light | root | width | 320px | 320px | ok |
| disabled · Disabled | light | root | height | 40px | 40px | ok |
| disabled · Disabled | light | root | padding-left | 12px | 12px | ok |
| disabled · Disabled | light | root | padding-right | 12px | 12px | ok |
| disabled · Disabled | light | root | border-top-left-radius | 6px | 6px | ok |
| disabled · Disabled | light | root | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| disabled · Disabled | light | root | border-top-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| disabled · Disabled | light | root | border-top-width | 1px | 1px | ok |
| disabled · Disabled | light | root | border-top-style | solid | solid | ok |
| disabled · Disabled | light | root | outline-style | none | none | ok |
| disabled · Disabled | light | value | text | ada@triquetra.dev | ada@triquetra.dev | ok |
| disabled · Disabled | light | value | color | oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| disabled · Disabled | light | value | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| disabled · Disabled | light | value | font-size | 14px | 14px | ok |
| disabled · Disabled | light | value | font-weight | 400 | 400 | ok |
| disabled · Disabled | light | value | line-height | 150% | 21px | ok |
| sizes · sm | light | root | width | 320px | 320px | ok |
| sizes · sm | light | root | height | 32px | 32px | ok |
| sizes · sm | light | root | padding-left | 8px | 8px | ok |
| sizes · sm | light | root | padding-right | 8px | 8px | ok |
| sizes · sm | light | root | border-top-left-radius | 6px | 6px | ok |
| sizes · sm | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| sizes · sm | light | root | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| sizes · sm | light | root | border-top-width | 1px | 1px | ok |
| sizes · sm | light | root | border-top-style | solid | solid | ok |
| sizes · sm | light | root | outline-style | none | none | ok |
| sizes · sm | light | value | text | you@example.com | you@example.com | ok |
| sizes · sm | light | value | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| sizes · sm | light | value | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| sizes · sm | light | value | font-size | 14px | 14px | ok |
| sizes · sm | light | value | font-weight | 400 | 400 | ok |
| sizes · sm | light | value | line-height | 150% | 21px | ok |
| sizes · md | light | root | width | 320px | 320px | ok |
| sizes · md | light | root | height | 40px | 40px | ok |
| sizes · md | light | root | padding-left | 12px | 12px | ok |
| sizes · md | light | root | padding-right | 12px | 12px | ok |
| sizes · md | light | root | border-top-left-radius | 6px | 6px | ok |
| sizes · md | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| sizes · md | light | root | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| sizes · md | light | root | border-top-width | 1px | 1px | ok |
| sizes · md | light | root | border-top-style | solid | solid | ok |
| sizes · md | light | root | outline-style | none | none | ok |
| sizes · md | light | value | text | you@example.com | you@example.com | ok |
| sizes · md | light | value | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| sizes · md | light | value | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| sizes · md | light | value | font-size | 14px | 14px | ok |
| sizes · md | light | value | font-weight | 400 | 400 | ok |
| sizes · md | light | value | line-height | 150% | 21px | ok |
| sizes · lg | light | root | width | 320px | 320px | ok |
| sizes · lg | light | root | height | 48px | 48px | ok |
| sizes · lg | light | root | padding-left | 16px | 16px | ok |
| sizes · lg | light | root | padding-right | 16px | 16px | ok |
| sizes · lg | light | root | border-top-left-radius | 6px | 6px | ok |
| sizes · lg | light | root | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| sizes · lg | light | root | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| sizes · lg | light | root | border-top-width | 1px | 1px | ok |
| sizes · lg | light | root | border-top-style | solid | solid | ok |
| sizes · lg | light | root | outline-style | none | none | ok |
| sizes · lg | light | value | text | you@example.com | you@example.com | ok |
| sizes · lg | light | value | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| sizes · lg | light | value | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| sizes · lg | light | value | font-size | 16px | 16px | ok |
| sizes · lg | light | value | font-weight | 400 | 400 | ok |
| sizes · lg | light | value | line-height | 150% | 24px | ok |
| default · Rest · placeholder | dark | root | width | 320px | 320px | ok |
| default · Rest · placeholder | dark | root | height | 40px | 40px | ok |
| default · Rest · placeholder | dark | root | padding-left | 12px | 12px | ok |
| default · Rest · placeholder | dark | root | padding-right | 12px | 12px | ok |
| default · Rest · placeholder | dark | root | border-top-left-radius | 6px | 6px | ok |
| default · Rest · placeholder | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| default · Rest · placeholder | dark | root | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| default · Rest · placeholder | dark | root | border-top-width | 1px | 1px | ok |
| default · Rest · placeholder | dark | root | border-top-style | solid | solid | ok |
| default · Rest · placeholder | dark | root | outline-style | none | none | ok |
| default · Rest · placeholder | dark | value | text | you@example.com | you@example.com | ok |
| default · Rest · placeholder | dark | value | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| default · Rest · placeholder | dark | value | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| default · Rest · placeholder | dark | value | font-size | 14px | 14px | ok |
| default · Rest · placeholder | dark | value | font-weight | 400 | 400 | ok |
| default · Rest · placeholder | dark | value | line-height | 150% | 21px | ok |
| with-value · With value | dark | root | width | 320px | 320px | ok |
| with-value · With value | dark | root | height | 40px | 40px | ok |
| with-value · With value | dark | root | padding-left | 12px | 12px | ok |
| with-value · With value | dark | root | padding-right | 12px | 12px | ok |
| with-value · With value | dark | root | border-top-left-radius | 6px | 6px | ok |
| with-value · With value | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| with-value · With value | dark | root | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| with-value · With value | dark | root | border-top-width | 1px | 1px | ok |
| with-value · With value | dark | root | border-top-style | solid | solid | ok |
| with-value · With value | dark | root | outline-style | none | none | ok |
| with-value · With value | dark | value | text | ada@triquetra.dev | ada@triquetra.dev | ok |
| with-value · With value | dark | value | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| with-value · With value | dark | value | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| with-value · With value | dark | value | font-size | 14px | 14px | ok |
| with-value · With value | dark | value | font-weight | 400 | 400 | ok |
| with-value · With value | dark | value | line-height | 150% | 21px | ok |
| hover · Hover | dark | root | width | 320px | 320px | ok |
| hover · Hover | dark | root | height | 40px | 40px | ok |
| hover · Hover | dark | root | padding-left | 12px | 12px | ok |
| hover · Hover | dark | root | padding-right | 12px | 12px | ok |
| hover · Hover | dark | root | border-top-left-radius | 6px | 6px | ok |
| hover · Hover | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| hover · Hover | dark | root | border-top-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| hover · Hover | dark | root | border-top-width | 1px | 1px | ok |
| hover · Hover | dark | root | border-top-style | solid | solid | ok |
| hover · Hover | dark | root | outline-style | none | none | ok |
| hover · Hover | dark | value | text | you@example.com | you@example.com | ok |
| hover · Hover | dark | value | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| hover · Hover | dark | value | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| hover · Hover | dark | value | font-size | 14px | 14px | ok |
| hover · Hover | dark | value | font-weight | 400 | 400 | ok |
| hover · Hover | dark | value | line-height | 150% | 21px | ok |
| focus-visible · Focus-visible | dark | root | width | 320px | 320px | ok |
| focus-visible · Focus-visible | dark | root | height | 40px | 40px | ok |
| focus-visible · Focus-visible | dark | root | padding-left | 12px | 12px | ok |
| focus-visible · Focus-visible | dark | root | padding-right | 12px | 12px | ok |
| focus-visible · Focus-visible | dark | root | border-top-left-radius | 6px | 6px | ok |
| focus-visible · Focus-visible | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| focus-visible · Focus-visible | dark | root | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| focus-visible · Focus-visible | dark | root | border-top-width | 1px | 1px | ok |
| focus-visible · Focus-visible | dark | root | border-top-style | solid | solid | ok |
| focus-visible · Focus-visible | dark | root | outline-style | solid | solid | ok |
| focus-visible · Focus-visible | dark | root | outline-width | 2px | 2px | ok |
| focus-visible · Focus-visible | dark | root | outline-offset | 0px | 0px | ok |
| focus-visible · Focus-visible | dark | root | outline-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| focus-visible · Focus-visible | dark | value | text | you@example.com | you@example.com | ok |
| focus-visible · Focus-visible | dark | value | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| focus-visible · Focus-visible | dark | value | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| focus-visible · Focus-visible | dark | value | font-size | 14px | 14px | ok |
| focus-visible · Focus-visible | dark | value | font-weight | 400 | 400 | ok |
| focus-visible · Focus-visible | dark | value | line-height | 150% | 21px | ok |
| invalid · Invalid | dark | root | width | 320px | 320px | ok |
| invalid · Invalid | dark | root | height | 40px | 40px | ok |
| invalid · Invalid | dark | root | padding-left | 12px | 12px | ok |
| invalid · Invalid | dark | root | padding-right | 12px | 12px | ok |
| invalid · Invalid | dark | root | border-top-left-radius | 6px | 6px | ok |
| invalid · Invalid | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| invalid · Invalid | dark | root | border-top-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| invalid · Invalid | dark | root | border-top-width | 1px | 1px | ok |
| invalid · Invalid | dark | root | border-top-style | solid | solid | ok |
| invalid · Invalid | dark | root | outline-style | none | none | ok |
| invalid · Invalid | dark | value | text | not-an-email | not-an-email | ok |
| invalid · Invalid | dark | value | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| invalid · Invalid | dark | value | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| invalid · Invalid | dark | value | font-size | 14px | 14px | ok |
| invalid · Invalid | dark | value | font-weight | 400 | 400 | ok |
| invalid · Invalid | dark | value | line-height | 150% | 21px | ok |
| invalid-focused · Invalid · focus-visible | dark | root | width | 320px | 320px | ok |
| invalid-focused · Invalid · focus-visible | dark | root | height | 40px | 40px | ok |
| invalid-focused · Invalid · focus-visible | dark | root | padding-left | 12px | 12px | ok |
| invalid-focused · Invalid · focus-visible | dark | root | padding-right | 12px | 12px | ok |
| invalid-focused · Invalid · focus-visible | dark | root | border-top-left-radius | 6px | 6px | ok |
| invalid-focused · Invalid · focus-visible | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| invalid-focused · Invalid · focus-visible | dark | root | border-top-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| invalid-focused · Invalid · focus-visible | dark | root | border-top-width | 1px | 1px | ok |
| invalid-focused · Invalid · focus-visible | dark | root | border-top-style | solid | solid | ok |
| invalid-focused · Invalid · focus-visible | dark | root | outline-style | solid | solid | ok |
| invalid-focused · Invalid · focus-visible | dark | root | outline-width | 2px | 2px | ok |
| invalid-focused · Invalid · focus-visible | dark | root | outline-offset | 0px | 0px | ok |
| invalid-focused · Invalid · focus-visible | dark | root | outline-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| invalid-focused · Invalid · focus-visible | dark | value | text | not-an-email | not-an-email | ok |
| invalid-focused · Invalid · focus-visible | dark | value | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| invalid-focused · Invalid · focus-visible | dark | value | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| invalid-focused · Invalid · focus-visible | dark | value | font-size | 14px | 14px | ok |
| invalid-focused · Invalid · focus-visible | dark | value | font-weight | 400 | 400 | ok |
| invalid-focused · Invalid · focus-visible | dark | value | line-height | 150% | 21px | ok |
| read-only · Read-only | dark | root | width | 320px | 320px | ok |
| read-only · Read-only | dark | root | height | 40px | 40px | ok |
| read-only · Read-only | dark | root | padding-left | 12px | 12px | ok |
| read-only · Read-only | dark | root | padding-right | 12px | 12px | ok |
| read-only · Read-only | dark | root | border-top-left-radius | 6px | 6px | ok |
| read-only · Read-only | dark | root | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| read-only · Read-only | dark | root | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| read-only · Read-only | dark | root | border-top-width | 1px | 1px | ok |
| read-only · Read-only | dark | root | border-top-style | solid | solid | ok |
| read-only · Read-only | dark | root | outline-style | none | none | ok |
| read-only · Read-only | dark | value | text | ada@triquetra.dev | ada@triquetra.dev | ok |
| read-only · Read-only | dark | value | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| read-only · Read-only | dark | value | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| read-only · Read-only | dark | value | font-size | 14px | 14px | ok |
| read-only · Read-only | dark | value | font-weight | 400 | 400 | ok |
| read-only · Read-only | dark | value | line-height | 150% | 21px | ok |
| disabled · Disabled | dark | root | width | 320px | 320px | ok |
| disabled · Disabled | dark | root | height | 40px | 40px | ok |
| disabled · Disabled | dark | root | padding-left | 12px | 12px | ok |
| disabled · Disabled | dark | root | padding-right | 12px | 12px | ok |
| disabled · Disabled | dark | root | border-top-left-radius | 6px | 6px | ok |
| disabled · Disabled | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| disabled · Disabled | dark | root | border-top-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| disabled · Disabled | dark | root | border-top-width | 1px | 1px | ok |
| disabled · Disabled | dark | root | border-top-style | solid | solid | ok |
| disabled · Disabled | dark | root | outline-style | none | none | ok |
| disabled · Disabled | dark | value | text | ada@triquetra.dev | ada@triquetra.dev | ok |
| disabled · Disabled | dark | value | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| disabled · Disabled | dark | value | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| disabled · Disabled | dark | value | font-size | 14px | 14px | ok |
| disabled · Disabled | dark | value | font-weight | 400 | 400 | ok |
| disabled · Disabled | dark | value | line-height | 150% | 21px | ok |
| sizes · sm | dark | root | width | 320px | 320px | ok |
| sizes · sm | dark | root | height | 32px | 32px | ok |
| sizes · sm | dark | root | padding-left | 8px | 8px | ok |
| sizes · sm | dark | root | padding-right | 8px | 8px | ok |
| sizes · sm | dark | root | border-top-left-radius | 6px | 6px | ok |
| sizes · sm | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| sizes · sm | dark | root | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| sizes · sm | dark | root | border-top-width | 1px | 1px | ok |
| sizes · sm | dark | root | border-top-style | solid | solid | ok |
| sizes · sm | dark | root | outline-style | none | none | ok |
| sizes · sm | dark | value | text | you@example.com | you@example.com | ok |
| sizes · sm | dark | value | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| sizes · sm | dark | value | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| sizes · sm | dark | value | font-size | 14px | 14px | ok |
| sizes · sm | dark | value | font-weight | 400 | 400 | ok |
| sizes · sm | dark | value | line-height | 150% | 21px | ok |
| sizes · md | dark | root | width | 320px | 320px | ok |
| sizes · md | dark | root | height | 40px | 40px | ok |
| sizes · md | dark | root | padding-left | 12px | 12px | ok |
| sizes · md | dark | root | padding-right | 12px | 12px | ok |
| sizes · md | dark | root | border-top-left-radius | 6px | 6px | ok |
| sizes · md | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| sizes · md | dark | root | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| sizes · md | dark | root | border-top-width | 1px | 1px | ok |
| sizes · md | dark | root | border-top-style | solid | solid | ok |
| sizes · md | dark | root | outline-style | none | none | ok |
| sizes · md | dark | value | text | you@example.com | you@example.com | ok |
| sizes · md | dark | value | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| sizes · md | dark | value | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| sizes · md | dark | value | font-size | 14px | 14px | ok |
| sizes · md | dark | value | font-weight | 400 | 400 | ok |
| sizes · md | dark | value | line-height | 150% | 21px | ok |
| sizes · lg | dark | root | width | 320px | 320px | ok |
| sizes · lg | dark | root | height | 48px | 48px | ok |
| sizes · lg | dark | root | padding-left | 16px | 16px | ok |
| sizes · lg | dark | root | padding-right | 16px | 16px | ok |
| sizes · lg | dark | root | border-top-left-radius | 6px | 6px | ok |
| sizes · lg | dark | root | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| sizes · lg | dark | root | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| sizes · lg | dark | root | border-top-width | 1px | 1px | ok |
| sizes · lg | dark | root | border-top-style | solid | solid | ok |
| sizes · lg | dark | root | outline-style | none | none | ok |
| sizes · lg | dark | value | text | you@example.com | you@example.com | ok |
| sizes · lg | dark | value | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| sizes · lg | dark | value | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| sizes · lg | dark | value | font-size | 16px | 16px | ok |
| sizes · lg | dark | value | font-weight | 400 | 400 | ok |
| sizes · lg | dark | value | line-height | 150% | 24px | ok |
