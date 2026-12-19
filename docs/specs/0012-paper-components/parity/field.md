# Parity: Field · spec 0013

Code side: the Field stories (`Default`, `Required`, `Invalid`, `Disabled`, `ReadOnly`, `Validation`) and the Textarea stories `InField` and `InFieldInvalid` on the deployed `main` Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)). The newest successful `CI` run on `main` has head `0c425a8a`, and `git diff 0c425a8a a9df669d` (the pin) is empty for `packages/react/src/components/{field,input,textarea}/` and `packages/react/tokens/`. A Playwright script opened each story at 1280 × 720 with `globals=mode:light` and `mode:dark`, waited for the fonts, blurred the focused element and moved the pointer away. It then read the values with `getComputedStyle` (the placeholder through `::placeholder`) and `getBoundingClientRect`, relative to `Field.Root`. Paper side: `get_computed_styles` and `get_node_info` of each `Field` instance (component `CaS`), its parts and its control instance (`Input` `Ca8` or `Textarea` `Ca6`) on the `Library` artboards `Field` (light) and `Field · Dark`. Token references were resolved with the `get_tokens` export (`contentHash.tokens` `894f8e09`).

Mapping from Paper cell to story: `Default`, `Required`, `Invalid · required`, `Disabled` and `Read-only` → the Field story of the same name. `Textarea InField · Required` and `Textarea InFieldInvalid · Invalid · required` → `Components/Textarea` `InField` and `InFieldInvalid`. `Validation · Submitted · empty` → `Validation`, measured after its `play` with the value cleared, so the form stays submitted and the field invalid and empty. `Default`'s `play` clicks the label and leaves the input focused, and `Validation`'s leaves it focused too. The cells draw the args state, so the script blurred the field before it measured.

Normalization follows spec 0002:

- **Lengths:** in px, within 0.5.
- **Colors:** in OKLCH: L within 0.003, C within 0.002, hue within 1° unless chroma is under 0.01.
- **Font family:** compared by its first name.
- **Line height:** a `%` line height in Paper (`--tq-font-line-height-normal`, 150%) is compared as % × font size. Code's label and required indicator inherit `line-height: 1.5` and compute the same 21 px.
- **Indicator position:** the indicator's place is compared as the gap after the label text (Paper `x − (label text x + width)`, code `indicator x − (text range x + width)`). Code's label text is `"Email "`, and its trailing space collapses to 0 px. Glyph advance widths are not compared: Paper rounds the `Message` run to 60 px, where the browser gives 59.375 px.
- **Excluded:** Paper only chrome (`DocHeader`, `DocSection`, `DocPropsRow`, captions, the `Form` frame other than its gap), the text caret, and `cursor`. The control's own states (hover, focus) are covered by the [Input](input.md) and Textarea parity.

**Result: 774 rows (387 light, 387 dark), all `ok`.**

**Negative control** (read only, in the comparison input only, no Paper write): on `Invalid · required`, the Paper color of the error text was swapped from `status.negative.fg` to `fg.muted`. The comparison reported exactly one DIFF per mode:

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| invalid · Invalid · required | light | error-text | color | oklch(50.4% 0.015 255.6) | oklch(0.4452 0.1768 25.04) | DIFF |
| invalid · Invalid · required | dark | error-text | color | oklch(86.9% 0.011 261.8) | oklch(0.8821 0.0622 24.52) | DIFF |

## Rows

| Cell | Mode | Part | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- |
| default · Default | light | root | width | 320px | 320px | ok |
| default · Default | light | root | height | 95px | 95px | ok |
| default · Default | light | root | flex-direction | column | column | ok |
| default · Default | light | root | row-gap | 8px | 8px | ok |
| default · Default | light | label | column-gap | 4px | 4px | ok |
| default · Default | light | label | align-items | center | center | ok |
| default · Default | light | label | y | 0px | 0px | ok |
| default · Default | light | label | text | Email | Email | ok |
| default · Default | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| default · Default | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| default · Default | light | label | font-size | 14px | 14px | ok |
| default · Default | light | label | font-weight | 500 | 500 | ok |
| default · Default | light | label | line-height | 150% = 21px | 21px | ok |
| default · Default | light | label | height | 21px | 21px | ok |
| default · Default | light | required-indicator | present | False | False | ok |
| default · Default | light | control | component | Input (Ca8) | input | ok |
| default · Default | light | control | y | 29px | 29px | ok |
| default · Default | light | control | width | 320px | 320px | ok |
| default · Default | light | control | height | 40px | 40px | ok |
| default · Default | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| default · Default | light | control | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| default · Default | light | control | border-top-width | 1px | 1px | ok |
| default · Default | light | control | border-top-style | solid | solid | ok |
| default · Default | light | control | border-top-left-radius | 6px | 6px | ok |
| default · Default | light | control | padding-left | 12px | 12px | ok |
| default · Default | light | control | outline-style | none | none | ok |
| default · Default | light | control text | text | you@example.com | you@example.com | ok |
| default · Default | light | control text | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| default · Default | light | control text | font-size | 14px | 14px | ok |
| default · Default | light | control text | font-weight | 400 | 400 | ok |
| default · Default | light | helper-text | present | True | True | ok |
| default · Default | light | helper-text | text | We only use it to send release notes. | We only use it to send release notes. | ok |
| default · Default | light | helper-text | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| default · Default | light | helper-text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| default · Default | light | helper-text | font-size | 12px | 12px | ok |
| default · Default | light | helper-text | font-weight | 400 | 400 | ok |
| default · Default | light | helper-text | line-height | 150% = 18px | 18px | ok |
| default · Default | light | helper-text | height | 18px | 18px | ok |
| default · Default | light | helper-text | y | 77px | 77px | ok |
| default · Default | light | error-text | present | False | False | ok |
| required · Required | light | root | width | 320px | 320px | ok |
| required · Required | light | root | height | 95px | 95px | ok |
| required · Required | light | root | flex-direction | column | column | ok |
| required · Required | light | root | row-gap | 8px | 8px | ok |
| required · Required | light | label | column-gap | 4px | 4px | ok |
| required · Required | light | label | align-items | center | center | ok |
| required · Required | light | label | y | 0px | 0px | ok |
| required · Required | light | label | text | Email | Email | ok |
| required · Required | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| required · Required | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| required · Required | light | label | font-size | 14px | 14px | ok |
| required · Required | light | label | font-weight | 500 | 500 | ok |
| required · Required | light | label | line-height | 150% = 21px | 21px | ok |
| required · Required | light | label | height | 21px | 21px | ok |
| required · Required | light | required-indicator | present | True | True | ok |
| required · Required | light | required-indicator | text | * | * | ok |
| required · Required | light | required-indicator | color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| required · Required | light | required-indicator | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| required · Required | light | required-indicator | font-size | 14px | 14px | ok |
| required · Required | light | required-indicator | font-weight | 500 | 500 | ok |
| required · Required | light | required-indicator | line-height | 150% = 21px | 21px | ok |
| required · Required | light | required-indicator | height | 21px | 21px | ok |
| required · Required | light | required-indicator | gap after label text | 4.001px | 4.000px | ok |
| required · Required | light | control | component | Input (Ca8) | input | ok |
| required · Required | light | control | y | 29px | 29px | ok |
| required · Required | light | control | width | 320px | 320px | ok |
| required · Required | light | control | height | 40px | 40px | ok |
| required · Required | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| required · Required | light | control | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| required · Required | light | control | border-top-width | 1px | 1px | ok |
| required · Required | light | control | border-top-style | solid | solid | ok |
| required · Required | light | control | border-top-left-radius | 6px | 6px | ok |
| required · Required | light | control | padding-left | 12px | 12px | ok |
| required · Required | light | control | outline-style | none | none | ok |
| required · Required | light | control text | text | you@example.com | you@example.com | ok |
| required · Required | light | control text | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| required · Required | light | control text | font-size | 14px | 14px | ok |
| required · Required | light | control text | font-weight | 400 | 400 | ok |
| required · Required | light | helper-text | present | True | True | ok |
| required · Required | light | helper-text | text | We only use it to send release notes. | We only use it to send release notes. | ok |
| required · Required | light | helper-text | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| required · Required | light | helper-text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| required · Required | light | helper-text | font-size | 12px | 12px | ok |
| required · Required | light | helper-text | font-weight | 400 | 400 | ok |
| required · Required | light | helper-text | line-height | 150% = 18px | 18px | ok |
| required · Required | light | helper-text | height | 18px | 18px | ok |
| required · Required | light | helper-text | y | 77px | 77px | ok |
| required · Required | light | error-text | present | False | False | ok |
| invalid · Invalid · required | light | root | width | 320px | 320px | ok |
| invalid · Invalid · required | light | root | height | 121px | 121px | ok |
| invalid · Invalid · required | light | root | flex-direction | column | column | ok |
| invalid · Invalid · required | light | root | row-gap | 8px | 8px | ok |
| invalid · Invalid · required | light | label | column-gap | 4px | 4px | ok |
| invalid · Invalid · required | light | label | align-items | center | center | ok |
| invalid · Invalid · required | light | label | y | 0px | 0px | ok |
| invalid · Invalid · required | light | label | text | Email | Email | ok |
| invalid · Invalid · required | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| invalid · Invalid · required | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| invalid · Invalid · required | light | label | font-size | 14px | 14px | ok |
| invalid · Invalid · required | light | label | font-weight | 500 | 500 | ok |
| invalid · Invalid · required | light | label | line-height | 150% = 21px | 21px | ok |
| invalid · Invalid · required | light | label | height | 21px | 21px | ok |
| invalid · Invalid · required | light | required-indicator | present | True | True | ok |
| invalid · Invalid · required | light | required-indicator | text | * | * | ok |
| invalid · Invalid · required | light | required-indicator | color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| invalid · Invalid · required | light | required-indicator | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| invalid · Invalid · required | light | required-indicator | font-size | 14px | 14px | ok |
| invalid · Invalid · required | light | required-indicator | font-weight | 500 | 500 | ok |
| invalid · Invalid · required | light | required-indicator | line-height | 150% = 21px | 21px | ok |
| invalid · Invalid · required | light | required-indicator | height | 21px | 21px | ok |
| invalid · Invalid · required | light | required-indicator | gap after label text | 4.001px | 4.000px | ok |
| invalid · Invalid · required | light | control | component | Input (Ca8) | input | ok |
| invalid · Invalid · required | light | control | y | 29px | 29px | ok |
| invalid · Invalid · required | light | control | width | 320px | 320px | ok |
| invalid · Invalid · required | light | control | height | 40px | 40px | ok |
| invalid · Invalid · required | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| invalid · Invalid · required | light | control | border-top-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| invalid · Invalid · required | light | control | border-top-width | 1px | 1px | ok |
| invalid · Invalid · required | light | control | border-top-style | solid | solid | ok |
| invalid · Invalid · required | light | control | border-top-left-radius | 6px | 6px | ok |
| invalid · Invalid · required | light | control | padding-left | 12px | 12px | ok |
| invalid · Invalid · required | light | control | outline-style | none | none | ok |
| invalid · Invalid · required | light | control text | text | you@example.com | you@example.com | ok |
| invalid · Invalid · required | light | control text | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| invalid · Invalid · required | light | control text | font-size | 14px | 14px | ok |
| invalid · Invalid · required | light | control text | font-weight | 400 | 400 | ok |
| invalid · Invalid · required | light | helper-text | present | True | True | ok |
| invalid · Invalid · required | light | helper-text | text | We only use it to send release notes. | We only use it to send release notes. | ok |
| invalid · Invalid · required | light | helper-text | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| invalid · Invalid · required | light | helper-text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| invalid · Invalid · required | light | helper-text | font-size | 12px | 12px | ok |
| invalid · Invalid · required | light | helper-text | font-weight | 400 | 400 | ok |
| invalid · Invalid · required | light | helper-text | line-height | 150% = 18px | 18px | ok |
| invalid · Invalid · required | light | helper-text | height | 18px | 18px | ok |
| invalid · Invalid · required | light | helper-text | y | 77px | 77px | ok |
| invalid · Invalid · required | light | error-text | present | True | True | ok |
| invalid · Invalid · required | light | error-text | text | Enter a valid email address. | Enter a valid email address. | ok |
| invalid · Invalid · required | light | error-text | color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| invalid · Invalid · required | light | error-text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| invalid · Invalid · required | light | error-text | font-size | 12px | 12px | ok |
| invalid · Invalid · required | light | error-text | font-weight | 500 | 500 | ok |
| invalid · Invalid · required | light | error-text | line-height | 150% = 18px | 18px | ok |
| invalid · Invalid · required | light | error-text | height | 18px | 18px | ok |
| invalid · Invalid · required | light | error-text | y | 103px | 103px | ok |
| disabled · Disabled | light | root | width | 320px | 320px | ok |
| disabled · Disabled | light | root | height | 95px | 95px | ok |
| disabled · Disabled | light | root | flex-direction | column | column | ok |
| disabled · Disabled | light | root | row-gap | 8px | 8px | ok |
| disabled · Disabled | light | label | column-gap | 4px | 4px | ok |
| disabled · Disabled | light | label | align-items | center | center | ok |
| disabled · Disabled | light | label | y | 0px | 0px | ok |
| disabled · Disabled | light | label | text | Email | Email | ok |
| disabled · Disabled | light | label | color | oklch(68.7% 0.015 254.6) | oklch(0.6867 0.0155 254.64) | ok |
| disabled · Disabled | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| disabled · Disabled | light | label | font-size | 14px | 14px | ok |
| disabled · Disabled | light | label | font-weight | 500 | 500 | ok |
| disabled · Disabled | light | label | line-height | 150% = 21px | 21px | ok |
| disabled · Disabled | light | label | height | 21px | 21px | ok |
| disabled · Disabled | light | required-indicator | present | False | False | ok |
| disabled · Disabled | light | control | component | Input (Ca8) | input | ok |
| disabled · Disabled | light | control | y | 29px | 29px | ok |
| disabled · Disabled | light | control | width | 320px | 320px | ok |
| disabled · Disabled | light | control | height | 40px | 40px | ok |
| disabled · Disabled | light | control | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| disabled · Disabled | light | control | border-top-color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| disabled · Disabled | light | control | border-top-width | 1px | 1px | ok |
| disabled · Disabled | light | control | border-top-style | solid | solid | ok |
| disabled · Disabled | light | control | border-top-left-radius | 6px | 6px | ok |
| disabled · Disabled | light | control | padding-left | 12px | 12px | ok |
| disabled · Disabled | light | control | outline-style | none | none | ok |
| disabled · Disabled | light | control text | text | you@example.com | you@example.com | ok |
| disabled · Disabled | light | control text | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| disabled · Disabled | light | control text | font-size | 14px | 14px | ok |
| disabled · Disabled | light | control text | font-weight | 400 | 400 | ok |
| disabled · Disabled | light | helper-text | present | True | True | ok |
| disabled · Disabled | light | helper-text | text | We only use it to send release notes. | We only use it to send release notes. | ok |
| disabled · Disabled | light | helper-text | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| disabled · Disabled | light | helper-text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| disabled · Disabled | light | helper-text | font-size | 12px | 12px | ok |
| disabled · Disabled | light | helper-text | font-weight | 400 | 400 | ok |
| disabled · Disabled | light | helper-text | line-height | 150% = 18px | 18px | ok |
| disabled · Disabled | light | helper-text | height | 18px | 18px | ok |
| disabled · Disabled | light | helper-text | y | 77px | 77px | ok |
| disabled · Disabled | light | error-text | present | False | False | ok |
| read-only · Read-only | light | root | width | 320px | 320px | ok |
| read-only · Read-only | light | root | height | 95px | 95px | ok |
| read-only · Read-only | light | root | flex-direction | column | column | ok |
| read-only · Read-only | light | root | row-gap | 8px | 8px | ok |
| read-only · Read-only | light | label | column-gap | 4px | 4px | ok |
| read-only · Read-only | light | label | align-items | center | center | ok |
| read-only · Read-only | light | label | y | 0px | 0px | ok |
| read-only · Read-only | light | label | text | Email | Email | ok |
| read-only · Read-only | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| read-only · Read-only | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| read-only · Read-only | light | label | font-size | 14px | 14px | ok |
| read-only · Read-only | light | label | font-weight | 500 | 500 | ok |
| read-only · Read-only | light | label | line-height | 150% = 21px | 21px | ok |
| read-only · Read-only | light | label | height | 21px | 21px | ok |
| read-only · Read-only | light | required-indicator | present | False | False | ok |
| read-only · Read-only | light | control | component | Input (Ca8) | input | ok |
| read-only · Read-only | light | control | y | 29px | 29px | ok |
| read-only · Read-only | light | control | width | 320px | 320px | ok |
| read-only · Read-only | light | control | height | 40px | 40px | ok |
| read-only · Read-only | light | control | background-color | oklch(96% 0.005 258.3) | oklch(0.9605 0.0046 258.32) | ok |
| read-only · Read-only | light | control | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| read-only · Read-only | light | control | border-top-width | 1px | 1px | ok |
| read-only · Read-only | light | control | border-top-style | solid | solid | ok |
| read-only · Read-only | light | control | border-top-left-radius | 6px | 6px | ok |
| read-only · Read-only | light | control | padding-left | 12px | 12px | ok |
| read-only · Read-only | light | control | outline-style | none | none | ok |
| read-only · Read-only | light | control text | text | you@example.com | you@example.com | ok |
| read-only · Read-only | light | control text | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| read-only · Read-only | light | control text | font-size | 14px | 14px | ok |
| read-only · Read-only | light | control text | font-weight | 400 | 400 | ok |
| read-only · Read-only | light | helper-text | present | True | True | ok |
| read-only · Read-only | light | helper-text | text | We only use it to send release notes. | We only use it to send release notes. | ok |
| read-only · Read-only | light | helper-text | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| read-only · Read-only | light | helper-text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| read-only · Read-only | light | helper-text | font-size | 12px | 12px | ok |
| read-only · Read-only | light | helper-text | font-weight | 400 | 400 | ok |
| read-only · Read-only | light | helper-text | line-height | 150% = 18px | 18px | ok |
| read-only · Read-only | light | helper-text | height | 18px | 18px | ok |
| read-only · Read-only | light | helper-text | y | 77px | 77px | ok |
| read-only · Read-only | light | error-text | present | False | False | ok |
| textarea-in-field · Textarea InField · Required | light | root | width | 320px | 320px | ok |
| textarea-in-field · Textarea InField · Required | light | root | height | 136px | 136px | ok |
| textarea-in-field · Textarea InField · Required | light | root | flex-direction | column | column | ok |
| textarea-in-field · Textarea InField · Required | light | root | row-gap | 8px | 8px | ok |
| textarea-in-field · Textarea InField · Required | light | label | column-gap | 4px | 4px | ok |
| textarea-in-field · Textarea InField · Required | light | label | align-items | center | center | ok |
| textarea-in-field · Textarea InField · Required | light | label | y | 0px | 0px | ok |
| textarea-in-field · Textarea InField · Required | light | label | text | Message | Message | ok |
| textarea-in-field · Textarea InField · Required | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| textarea-in-field · Textarea InField · Required | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| textarea-in-field · Textarea InField · Required | light | label | font-size | 14px | 14px | ok |
| textarea-in-field · Textarea InField · Required | light | label | font-weight | 500 | 500 | ok |
| textarea-in-field · Textarea InField · Required | light | label | line-height | 150% = 21px | 21px | ok |
| textarea-in-field · Textarea InField · Required | light | label | height | 21px | 21px | ok |
| textarea-in-field · Textarea InField · Required | light | required-indicator | present | True | True | ok |
| textarea-in-field · Textarea InField · Required | light | required-indicator | text | * | * | ok |
| textarea-in-field · Textarea InField · Required | light | required-indicator | color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| textarea-in-field · Textarea InField · Required | light | required-indicator | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| textarea-in-field · Textarea InField · Required | light | required-indicator | font-size | 14px | 14px | ok |
| textarea-in-field · Textarea InField · Required | light | required-indicator | font-weight | 500 | 500 | ok |
| textarea-in-field · Textarea InField · Required | light | required-indicator | line-height | 150% = 21px | 21px | ok |
| textarea-in-field · Textarea InField · Required | light | required-indicator | height | 21px | 21px | ok |
| textarea-in-field · Textarea InField · Required | light | required-indicator | gap after label text | 3.999px | 4.000px | ok |
| textarea-in-field · Textarea InField · Required | light | control | component | Textarea (Ca6) | textarea | ok |
| textarea-in-field · Textarea InField · Required | light | control | y | 29px | 29px | ok |
| textarea-in-field · Textarea InField · Required | light | control | width | 320px | 320px | ok |
| textarea-in-field · Textarea InField · Required | light | control | height | 81px | 81px | ok |
| textarea-in-field · Textarea InField · Required | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| textarea-in-field · Textarea InField · Required | light | control | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| textarea-in-field · Textarea InField · Required | light | control | border-top-width | 1px | 1px | ok |
| textarea-in-field · Textarea InField · Required | light | control | border-top-style | solid | solid | ok |
| textarea-in-field · Textarea InField · Required | light | control | border-top-left-radius | 6px | 6px | ok |
| textarea-in-field · Textarea InField · Required | light | control | padding-left | 12px | 12px | ok |
| textarea-in-field · Textarea InField · Required | light | control | outline-style | none | none | ok |
| textarea-in-field · Textarea InField · Required | light | control text | text | Write a short message | Write a short message | ok |
| textarea-in-field · Textarea InField · Required | light | control text | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| textarea-in-field · Textarea InField · Required | light | control text | font-size | 14px | 14px | ok |
| textarea-in-field · Textarea InField · Required | light | control text | font-weight | 400 | 400 | ok |
| textarea-in-field · Textarea InField · Required | light | helper-text | present | True | True | ok |
| textarea-in-field · Textarea InField · Required | light | helper-text | text | We reply within two working days. | We reply within two working days. | ok |
| textarea-in-field · Textarea InField · Required | light | helper-text | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| textarea-in-field · Textarea InField · Required | light | helper-text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| textarea-in-field · Textarea InField · Required | light | helper-text | font-size | 12px | 12px | ok |
| textarea-in-field · Textarea InField · Required | light | helper-text | font-weight | 400 | 400 | ok |
| textarea-in-field · Textarea InField · Required | light | helper-text | line-height | 150% = 18px | 18px | ok |
| textarea-in-field · Textarea InField · Required | light | helper-text | height | 18px | 18px | ok |
| textarea-in-field · Textarea InField · Required | light | helper-text | y | 118px | 118px | ok |
| textarea-in-field · Textarea InField · Required | light | error-text | present | False | False | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | root | width | 320px | 320px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | root | height | 162px | 162px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | root | flex-direction | column | column | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | root | row-gap | 8px | 8px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | label | column-gap | 4px | 4px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | label | align-items | center | center | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | label | y | 0px | 0px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | label | text | Message | Message | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | label | font-size | 14px | 14px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | label | font-weight | 500 | 500 | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | label | line-height | 150% = 21px | 21px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | label | height | 21px | 21px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | required-indicator | present | True | True | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | required-indicator | text | * | * | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | required-indicator | color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | required-indicator | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | required-indicator | font-size | 14px | 14px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | required-indicator | font-weight | 500 | 500 | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | required-indicator | line-height | 150% = 21px | 21px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | required-indicator | height | 21px | 21px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | required-indicator | gap after label text | 4.000px | 4.000px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | control | component | Textarea (Ca6) | textarea | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | control | y | 29px | 29px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | control | width | 320px | 320px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | control | height | 81px | 81px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | control | border-top-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | control | border-top-width | 1px | 1px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | control | border-top-style | solid | solid | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | control | border-top-left-radius | 6px | 6px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | control | padding-left | 12px | 12px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | control | outline-style | none | none | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | control text | text | Write a short message | Write a short message | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | control text | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | control text | font-size | 14px | 14px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | control text | font-weight | 400 | 400 | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | helper-text | present | True | True | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | helper-text | text | We reply within two working days. | We reply within two working days. | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | helper-text | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | helper-text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | helper-text | font-size | 12px | 12px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | helper-text | font-weight | 400 | 400 | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | helper-text | line-height | 150% = 18px | 18px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | helper-text | height | 18px | 18px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | helper-text | y | 118px | 118px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | error-text | present | True | True | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | error-text | text | Write a message to continue. | Write a message to continue. | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | error-text | color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | error-text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | error-text | font-size | 12px | 12px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | error-text | font-weight | 500 | 500 | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | error-text | line-height | 150% = 18px | 18px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | error-text | height | 18px | 18px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | light | error-text | y | 144px | 144px | ok |
| validation · Validation · Submitted · empty | light | root | width | 320px | 320px | ok |
| validation · Validation · Submitted · empty | light | root | height | 121px | 121px | ok |
| validation · Validation · Submitted · empty | light | root | flex-direction | column | column | ok |
| validation · Validation · Submitted · empty | light | root | row-gap | 8px | 8px | ok |
| validation · Validation · Submitted · empty | light | label | column-gap | 4px | 4px | ok |
| validation · Validation · Submitted · empty | light | label | align-items | center | center | ok |
| validation · Validation · Submitted · empty | light | label | y | 0px | 0px | ok |
| validation · Validation · Submitted · empty | light | label | text | Email | Email | ok |
| validation · Validation · Submitted · empty | light | label | color | oklch(22.9% 0.009 255.6) | oklch(0.2293 0.009 255.6) | ok |
| validation · Validation · Submitted · empty | light | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| validation · Validation · Submitted · empty | light | label | font-size | 14px | 14px | ok |
| validation · Validation · Submitted · empty | light | label | font-weight | 500 | 500 | ok |
| validation · Validation · Submitted · empty | light | label | line-height | 150% = 21px | 21px | ok |
| validation · Validation · Submitted · empty | light | label | height | 21px | 21px | ok |
| validation · Validation · Submitted · empty | light | required-indicator | present | True | True | ok |
| validation · Validation · Submitted · empty | light | required-indicator | text | * | * | ok |
| validation · Validation · Submitted · empty | light | required-indicator | color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| validation · Validation · Submitted · empty | light | required-indicator | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| validation · Validation · Submitted · empty | light | required-indicator | font-size | 14px | 14px | ok |
| validation · Validation · Submitted · empty | light | required-indicator | font-weight | 500 | 500 | ok |
| validation · Validation · Submitted · empty | light | required-indicator | line-height | 150% = 21px | 21px | ok |
| validation · Validation · Submitted · empty | light | required-indicator | height | 21px | 21px | ok |
| validation · Validation · Submitted · empty | light | required-indicator | gap after label text | 4.000px | 4.000px | ok |
| validation · Validation · Submitted · empty | light | control | component | Input (Ca8) | input | ok |
| validation · Validation · Submitted · empty | light | control | y | 29px | 29px | ok |
| validation · Validation · Submitted · empty | light | control | width | 320px | 320px | ok |
| validation · Validation · Submitted · empty | light | control | height | 40px | 40px | ok |
| validation · Validation · Submitted · empty | light | control | background-color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| validation · Validation · Submitted · empty | light | control | border-top-color | oklch(53.2% 0.200 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| validation · Validation · Submitted · empty | light | control | border-top-width | 1px | 1px | ok |
| validation · Validation · Submitted · empty | light | control | border-top-style | solid | solid | ok |
| validation · Validation · Submitted · empty | light | control | border-top-left-radius | 6px | 6px | ok |
| validation · Validation · Submitted · empty | light | control | padding-left | 12px | 12px | ok |
| validation · Validation · Submitted · empty | light | control | outline-style | none | none | ok |
| validation · Validation · Submitted · empty | light | control text | text |  |  | ok |
| validation · Validation · Submitted · empty | light | helper-text | present | True | True | ok |
| validation · Validation · Submitted · empty | light | helper-text | text | We only use it to send release notes. | We only use it to send release notes. | ok |
| validation · Validation · Submitted · empty | light | helper-text | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| validation · Validation · Submitted · empty | light | helper-text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| validation · Validation · Submitted · empty | light | helper-text | font-size | 12px | 12px | ok |
| validation · Validation · Submitted · empty | light | helper-text | font-weight | 400 | 400 | ok |
| validation · Validation · Submitted · empty | light | helper-text | line-height | 150% = 18px | 18px | ok |
| validation · Validation · Submitted · empty | light | helper-text | height | 18px | 18px | ok |
| validation · Validation · Submitted · empty | light | helper-text | y | 77px | 77px | ok |
| validation · Validation · Submitted · empty | light | error-text | present | True | True | ok |
| validation · Validation · Submitted · empty | light | error-text | text | Enter a valid email address. | Enter a valid email address. | ok |
| validation · Validation · Submitted · empty | light | error-text | color | oklch(44.5% 0.177 25) | oklch(0.4452 0.1768 25.04) | ok |
| validation · Validation · Submitted · empty | light | error-text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| validation · Validation · Submitted · empty | light | error-text | font-size | 12px | 12px | ok |
| validation · Validation · Submitted · empty | light | error-text | font-weight | 500 | 500 | ok |
| validation · Validation · Submitted · empty | light | error-text | line-height | 150% = 18px | 18px | ok |
| validation · Validation · Submitted · empty | light | error-text | height | 18px | 18px | ok |
| validation · Validation · Submitted · empty | light | error-text | y | 103px | 103px | ok |
| validation · Validation · Submitted · empty | light | button | y (form) | 137px | 137px | ok |
| validation · Validation · Submitted · empty | light | button | width | 320px | 320px | ok |
| validation · Validation · Submitted · empty | light | button | height | 40px | 40px | ok |
| validation · Validation · Submitted · empty | light | button | background-color | oklch(53.3% 0.193 258.1) | oklch(0.5328 0.1929 258.1) | ok |
| validation · Validation · Submitted · empty | light | button | text | Subscribe | Subscribe | ok |
| validation · Validation · Submitted · empty | light | form | row-gap | 16px | 16px | ok |
| default · Default | dark | root | width | 320px | 320px | ok |
| default · Default | dark | root | height | 95px | 95px | ok |
| default · Default | dark | root | flex-direction | column | column | ok |
| default · Default | dark | root | row-gap | 8px | 8px | ok |
| default · Default | dark | label | column-gap | 4px | 4px | ok |
| default · Default | dark | label | align-items | center | center | ok |
| default · Default | dark | label | y | 0px | 0px | ok |
| default · Default | dark | label | text | Email | Email | ok |
| default · Default | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| default · Default | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| default · Default | dark | label | font-size | 14px | 14px | ok |
| default · Default | dark | label | font-weight | 500 | 500 | ok |
| default · Default | dark | label | line-height | 150% = 21px | 21px | ok |
| default · Default | dark | label | height | 21px | 21px | ok |
| default · Default | dark | required-indicator | present | False | False | ok |
| default · Default | dark | control | component | Input (Ca8) | input | ok |
| default · Default | dark | control | y | 29px | 29px | ok |
| default · Default | dark | control | width | 320px | 320px | ok |
| default · Default | dark | control | height | 40px | 40px | ok |
| default · Default | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| default · Default | dark | control | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| default · Default | dark | control | border-top-width | 1px | 1px | ok |
| default · Default | dark | control | border-top-style | solid | solid | ok |
| default · Default | dark | control | border-top-left-radius | 6px | 6px | ok |
| default · Default | dark | control | padding-left | 12px | 12px | ok |
| default · Default | dark | control | outline-style | none | none | ok |
| default · Default | dark | control text | text | you@example.com | you@example.com | ok |
| default · Default | dark | control text | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| default · Default | dark | control text | font-size | 14px | 14px | ok |
| default · Default | dark | control text | font-weight | 400 | 400 | ok |
| default · Default | dark | helper-text | present | True | True | ok |
| default · Default | dark | helper-text | text | We only use it to send release notes. | We only use it to send release notes. | ok |
| default · Default | dark | helper-text | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| default · Default | dark | helper-text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| default · Default | dark | helper-text | font-size | 12px | 12px | ok |
| default · Default | dark | helper-text | font-weight | 400 | 400 | ok |
| default · Default | dark | helper-text | line-height | 150% = 18px | 18px | ok |
| default · Default | dark | helper-text | height | 18px | 18px | ok |
| default · Default | dark | helper-text | y | 77px | 77px | ok |
| default · Default | dark | error-text | present | False | False | ok |
| required · Required | dark | root | width | 320px | 320px | ok |
| required · Required | dark | root | height | 95px | 95px | ok |
| required · Required | dark | root | flex-direction | column | column | ok |
| required · Required | dark | root | row-gap | 8px | 8px | ok |
| required · Required | dark | label | column-gap | 4px | 4px | ok |
| required · Required | dark | label | align-items | center | center | ok |
| required · Required | dark | label | y | 0px | 0px | ok |
| required · Required | dark | label | text | Email | Email | ok |
| required · Required | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| required · Required | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| required · Required | dark | label | font-size | 14px | 14px | ok |
| required · Required | dark | label | font-weight | 500 | 500 | ok |
| required · Required | dark | label | line-height | 150% = 21px | 21px | ok |
| required · Required | dark | label | height | 21px | 21px | ok |
| required · Required | dark | required-indicator | present | True | True | ok |
| required · Required | dark | required-indicator | text | * | * | ok |
| required · Required | dark | required-indicator | color | oklch(88.2% 0.062 24.5) | oklch(0.8821 0.0622 24.52) | ok |
| required · Required | dark | required-indicator | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| required · Required | dark | required-indicator | font-size | 14px | 14px | ok |
| required · Required | dark | required-indicator | font-weight | 500 | 500 | ok |
| required · Required | dark | required-indicator | line-height | 150% = 21px | 21px | ok |
| required · Required | dark | required-indicator | height | 21px | 21px | ok |
| required · Required | dark | required-indicator | gap after label text | 4.001px | 4.000px | ok |
| required · Required | dark | control | component | Input (Ca8) | input | ok |
| required · Required | dark | control | y | 29px | 29px | ok |
| required · Required | dark | control | width | 320px | 320px | ok |
| required · Required | dark | control | height | 40px | 40px | ok |
| required · Required | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| required · Required | dark | control | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| required · Required | dark | control | border-top-width | 1px | 1px | ok |
| required · Required | dark | control | border-top-style | solid | solid | ok |
| required · Required | dark | control | border-top-left-radius | 6px | 6px | ok |
| required · Required | dark | control | padding-left | 12px | 12px | ok |
| required · Required | dark | control | outline-style | none | none | ok |
| required · Required | dark | control text | text | you@example.com | you@example.com | ok |
| required · Required | dark | control text | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| required · Required | dark | control text | font-size | 14px | 14px | ok |
| required · Required | dark | control text | font-weight | 400 | 400 | ok |
| required · Required | dark | helper-text | present | True | True | ok |
| required · Required | dark | helper-text | text | We only use it to send release notes. | We only use it to send release notes. | ok |
| required · Required | dark | helper-text | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| required · Required | dark | helper-text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| required · Required | dark | helper-text | font-size | 12px | 12px | ok |
| required · Required | dark | helper-text | font-weight | 400 | 400 | ok |
| required · Required | dark | helper-text | line-height | 150% = 18px | 18px | ok |
| required · Required | dark | helper-text | height | 18px | 18px | ok |
| required · Required | dark | helper-text | y | 77px | 77px | ok |
| required · Required | dark | error-text | present | False | False | ok |
| invalid · Invalid · required | dark | root | width | 320px | 320px | ok |
| invalid · Invalid · required | dark | root | height | 121px | 121px | ok |
| invalid · Invalid · required | dark | root | flex-direction | column | column | ok |
| invalid · Invalid · required | dark | root | row-gap | 8px | 8px | ok |
| invalid · Invalid · required | dark | label | column-gap | 4px | 4px | ok |
| invalid · Invalid · required | dark | label | align-items | center | center | ok |
| invalid · Invalid · required | dark | label | y | 0px | 0px | ok |
| invalid · Invalid · required | dark | label | text | Email | Email | ok |
| invalid · Invalid · required | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| invalid · Invalid · required | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| invalid · Invalid · required | dark | label | font-size | 14px | 14px | ok |
| invalid · Invalid · required | dark | label | font-weight | 500 | 500 | ok |
| invalid · Invalid · required | dark | label | line-height | 150% = 21px | 21px | ok |
| invalid · Invalid · required | dark | label | height | 21px | 21px | ok |
| invalid · Invalid · required | dark | required-indicator | present | True | True | ok |
| invalid · Invalid · required | dark | required-indicator | text | * | * | ok |
| invalid · Invalid · required | dark | required-indicator | color | oklch(88.2% 0.062 24.5) | oklch(0.8821 0.0622 24.52) | ok |
| invalid · Invalid · required | dark | required-indicator | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| invalid · Invalid · required | dark | required-indicator | font-size | 14px | 14px | ok |
| invalid · Invalid · required | dark | required-indicator | font-weight | 500 | 500 | ok |
| invalid · Invalid · required | dark | required-indicator | line-height | 150% = 21px | 21px | ok |
| invalid · Invalid · required | dark | required-indicator | height | 21px | 21px | ok |
| invalid · Invalid · required | dark | required-indicator | gap after label text | 4.001px | 4.000px | ok |
| invalid · Invalid · required | dark | control | component | Input (Ca8) | input | ok |
| invalid · Invalid · required | dark | control | y | 29px | 29px | ok |
| invalid · Invalid · required | dark | control | width | 320px | 320px | ok |
| invalid · Invalid · required | dark | control | height | 40px | 40px | ok |
| invalid · Invalid · required | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| invalid · Invalid · required | dark | control | border-top-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| invalid · Invalid · required | dark | control | border-top-width | 1px | 1px | ok |
| invalid · Invalid · required | dark | control | border-top-style | solid | solid | ok |
| invalid · Invalid · required | dark | control | border-top-left-radius | 6px | 6px | ok |
| invalid · Invalid · required | dark | control | padding-left | 12px | 12px | ok |
| invalid · Invalid · required | dark | control | outline-style | none | none | ok |
| invalid · Invalid · required | dark | control text | text | you@example.com | you@example.com | ok |
| invalid · Invalid · required | dark | control text | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| invalid · Invalid · required | dark | control text | font-size | 14px | 14px | ok |
| invalid · Invalid · required | dark | control text | font-weight | 400 | 400 | ok |
| invalid · Invalid · required | dark | helper-text | present | True | True | ok |
| invalid · Invalid · required | dark | helper-text | text | We only use it to send release notes. | We only use it to send release notes. | ok |
| invalid · Invalid · required | dark | helper-text | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| invalid · Invalid · required | dark | helper-text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| invalid · Invalid · required | dark | helper-text | font-size | 12px | 12px | ok |
| invalid · Invalid · required | dark | helper-text | font-weight | 400 | 400 | ok |
| invalid · Invalid · required | dark | helper-text | line-height | 150% = 18px | 18px | ok |
| invalid · Invalid · required | dark | helper-text | height | 18px | 18px | ok |
| invalid · Invalid · required | dark | helper-text | y | 77px | 77px | ok |
| invalid · Invalid · required | dark | error-text | present | True | True | ok |
| invalid · Invalid · required | dark | error-text | text | Enter a valid email address. | Enter a valid email address. | ok |
| invalid · Invalid · required | dark | error-text | color | oklch(88.2% 0.062 24.5) | oklch(0.8821 0.0622 24.52) | ok |
| invalid · Invalid · required | dark | error-text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| invalid · Invalid · required | dark | error-text | font-size | 12px | 12px | ok |
| invalid · Invalid · required | dark | error-text | font-weight | 500 | 500 | ok |
| invalid · Invalid · required | dark | error-text | line-height | 150% = 18px | 18px | ok |
| invalid · Invalid · required | dark | error-text | height | 18px | 18px | ok |
| invalid · Invalid · required | dark | error-text | y | 103px | 103px | ok |
| disabled · Disabled | dark | root | width | 320px | 320px | ok |
| disabled · Disabled | dark | root | height | 95px | 95px | ok |
| disabled · Disabled | dark | root | flex-direction | column | column | ok |
| disabled · Disabled | dark | root | row-gap | 8px | 8px | ok |
| disabled · Disabled | dark | label | column-gap | 4px | 4px | ok |
| disabled · Disabled | dark | label | align-items | center | center | ok |
| disabled · Disabled | dark | label | y | 0px | 0px | ok |
| disabled · Disabled | dark | label | text | Email | Email | ok |
| disabled · Disabled | dark | label | color | oklch(50.4% 0.015 255.6) | oklch(0.5043 0.0147 255.57) | ok |
| disabled · Disabled | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| disabled · Disabled | dark | label | font-size | 14px | 14px | ok |
| disabled · Disabled | dark | label | font-weight | 500 | 500 | ok |
| disabled · Disabled | dark | label | line-height | 150% = 21px | 21px | ok |
| disabled · Disabled | dark | label | height | 21px | 21px | ok |
| disabled · Disabled | dark | required-indicator | present | False | False | ok |
| disabled · Disabled | dark | control | component | Input (Ca8) | input | ok |
| disabled · Disabled | dark | control | y | 29px | 29px | ok |
| disabled · Disabled | dark | control | width | 320px | 320px | ok |
| disabled · Disabled | dark | control | height | 40px | 40px | ok |
| disabled · Disabled | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| disabled · Disabled | dark | control | border-top-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| disabled · Disabled | dark | control | border-top-width | 1px | 1px | ok |
| disabled · Disabled | dark | control | border-top-style | solid | solid | ok |
| disabled · Disabled | dark | control | border-top-left-radius | 6px | 6px | ok |
| disabled · Disabled | dark | control | padding-left | 12px | 12px | ok |
| disabled · Disabled | dark | control | outline-style | none | none | ok |
| disabled · Disabled | dark | control text | text | you@example.com | you@example.com | ok |
| disabled · Disabled | dark | control text | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| disabled · Disabled | dark | control text | font-size | 14px | 14px | ok |
| disabled · Disabled | dark | control text | font-weight | 400 | 400 | ok |
| disabled · Disabled | dark | helper-text | present | True | True | ok |
| disabled · Disabled | dark | helper-text | text | We only use it to send release notes. | We only use it to send release notes. | ok |
| disabled · Disabled | dark | helper-text | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| disabled · Disabled | dark | helper-text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| disabled · Disabled | dark | helper-text | font-size | 12px | 12px | ok |
| disabled · Disabled | dark | helper-text | font-weight | 400 | 400 | ok |
| disabled · Disabled | dark | helper-text | line-height | 150% = 18px | 18px | ok |
| disabled · Disabled | dark | helper-text | height | 18px | 18px | ok |
| disabled · Disabled | dark | helper-text | y | 77px | 77px | ok |
| disabled · Disabled | dark | error-text | present | False | False | ok |
| read-only · Read-only | dark | root | width | 320px | 320px | ok |
| read-only · Read-only | dark | root | height | 95px | 95px | ok |
| read-only · Read-only | dark | root | flex-direction | column | column | ok |
| read-only · Read-only | dark | root | row-gap | 8px | 8px | ok |
| read-only · Read-only | dark | label | column-gap | 4px | 4px | ok |
| read-only · Read-only | dark | label | align-items | center | center | ok |
| read-only · Read-only | dark | label | y | 0px | 0px | ok |
| read-only · Read-only | dark | label | text | Email | Email | ok |
| read-only · Read-only | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| read-only · Read-only | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| read-only · Read-only | dark | label | font-size | 14px | 14px | ok |
| read-only · Read-only | dark | label | font-weight | 500 | 500 | ok |
| read-only · Read-only | dark | label | line-height | 150% = 21px | 21px | ok |
| read-only · Read-only | dark | label | height | 21px | 21px | ok |
| read-only · Read-only | dark | required-indicator | present | False | False | ok |
| read-only · Read-only | dark | control | component | Input (Ca8) | input | ok |
| read-only · Read-only | dark | control | y | 29px | 29px | ok |
| read-only · Read-only | dark | control | width | 320px | 320px | ok |
| read-only · Read-only | dark | control | height | 40px | 40px | ok |
| read-only · Read-only | dark | control | background-color | oklch(41.1% 0.015 259.8) | oklch(0.4112 0.0149 259.82) | ok |
| read-only · Read-only | dark | control | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| read-only · Read-only | dark | control | border-top-width | 1px | 1px | ok |
| read-only · Read-only | dark | control | border-top-style | solid | solid | ok |
| read-only · Read-only | dark | control | border-top-left-radius | 6px | 6px | ok |
| read-only · Read-only | dark | control | padding-left | 12px | 12px | ok |
| read-only · Read-only | dark | control | outline-style | none | none | ok |
| read-only · Read-only | dark | control text | text | you@example.com | you@example.com | ok |
| read-only · Read-only | dark | control text | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| read-only · Read-only | dark | control text | font-size | 14px | 14px | ok |
| read-only · Read-only | dark | control text | font-weight | 400 | 400 | ok |
| read-only · Read-only | dark | helper-text | present | True | True | ok |
| read-only · Read-only | dark | helper-text | text | We only use it to send release notes. | We only use it to send release notes. | ok |
| read-only · Read-only | dark | helper-text | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| read-only · Read-only | dark | helper-text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| read-only · Read-only | dark | helper-text | font-size | 12px | 12px | ok |
| read-only · Read-only | dark | helper-text | font-weight | 400 | 400 | ok |
| read-only · Read-only | dark | helper-text | line-height | 150% = 18px | 18px | ok |
| read-only · Read-only | dark | helper-text | height | 18px | 18px | ok |
| read-only · Read-only | dark | helper-text | y | 77px | 77px | ok |
| read-only · Read-only | dark | error-text | present | False | False | ok |
| textarea-in-field · Textarea InField · Required | dark | root | width | 320px | 320px | ok |
| textarea-in-field · Textarea InField · Required | dark | root | height | 136px | 136px | ok |
| textarea-in-field · Textarea InField · Required | dark | root | flex-direction | column | column | ok |
| textarea-in-field · Textarea InField · Required | dark | root | row-gap | 8px | 8px | ok |
| textarea-in-field · Textarea InField · Required | dark | label | column-gap | 4px | 4px | ok |
| textarea-in-field · Textarea InField · Required | dark | label | align-items | center | center | ok |
| textarea-in-field · Textarea InField · Required | dark | label | y | 0px | 0px | ok |
| textarea-in-field · Textarea InField · Required | dark | label | text | Message | Message | ok |
| textarea-in-field · Textarea InField · Required | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| textarea-in-field · Textarea InField · Required | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| textarea-in-field · Textarea InField · Required | dark | label | font-size | 14px | 14px | ok |
| textarea-in-field · Textarea InField · Required | dark | label | font-weight | 500 | 500 | ok |
| textarea-in-field · Textarea InField · Required | dark | label | line-height | 150% = 21px | 21px | ok |
| textarea-in-field · Textarea InField · Required | dark | label | height | 21px | 21px | ok |
| textarea-in-field · Textarea InField · Required | dark | required-indicator | present | True | True | ok |
| textarea-in-field · Textarea InField · Required | dark | required-indicator | text | * | * | ok |
| textarea-in-field · Textarea InField · Required | dark | required-indicator | color | oklch(88.2% 0.062 24.5) | oklch(0.8821 0.0622 24.52) | ok |
| textarea-in-field · Textarea InField · Required | dark | required-indicator | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| textarea-in-field · Textarea InField · Required | dark | required-indicator | font-size | 14px | 14px | ok |
| textarea-in-field · Textarea InField · Required | dark | required-indicator | font-weight | 500 | 500 | ok |
| textarea-in-field · Textarea InField · Required | dark | required-indicator | line-height | 150% = 21px | 21px | ok |
| textarea-in-field · Textarea InField · Required | dark | required-indicator | height | 21px | 21px | ok |
| textarea-in-field · Textarea InField · Required | dark | required-indicator | gap after label text | 3.999px | 4.000px | ok |
| textarea-in-field · Textarea InField · Required | dark | control | component | Textarea (Ca6) | textarea | ok |
| textarea-in-field · Textarea InField · Required | dark | control | y | 29px | 29px | ok |
| textarea-in-field · Textarea InField · Required | dark | control | width | 320px | 320px | ok |
| textarea-in-field · Textarea InField · Required | dark | control | height | 81px | 81px | ok |
| textarea-in-field · Textarea InField · Required | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| textarea-in-field · Textarea InField · Required | dark | control | border-top-color | oklch(59.4% 0.015 258.4) | oklch(0.5944 0.0155 258.36) | ok |
| textarea-in-field · Textarea InField · Required | dark | control | border-top-width | 1px | 1px | ok |
| textarea-in-field · Textarea InField · Required | dark | control | border-top-style | solid | solid | ok |
| textarea-in-field · Textarea InField · Required | dark | control | border-top-left-radius | 6px | 6px | ok |
| textarea-in-field · Textarea InField · Required | dark | control | padding-left | 12px | 12px | ok |
| textarea-in-field · Textarea InField · Required | dark | control | outline-style | none | none | ok |
| textarea-in-field · Textarea InField · Required | dark | control text | text | Write a short message | Write a short message | ok |
| textarea-in-field · Textarea InField · Required | dark | control text | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| textarea-in-field · Textarea InField · Required | dark | control text | font-size | 14px | 14px | ok |
| textarea-in-field · Textarea InField · Required | dark | control text | font-weight | 400 | 400 | ok |
| textarea-in-field · Textarea InField · Required | dark | helper-text | present | True | True | ok |
| textarea-in-field · Textarea InField · Required | dark | helper-text | text | We reply within two working days. | We reply within two working days. | ok |
| textarea-in-field · Textarea InField · Required | dark | helper-text | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| textarea-in-field · Textarea InField · Required | dark | helper-text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| textarea-in-field · Textarea InField · Required | dark | helper-text | font-size | 12px | 12px | ok |
| textarea-in-field · Textarea InField · Required | dark | helper-text | font-weight | 400 | 400 | ok |
| textarea-in-field · Textarea InField · Required | dark | helper-text | line-height | 150% = 18px | 18px | ok |
| textarea-in-field · Textarea InField · Required | dark | helper-text | height | 18px | 18px | ok |
| textarea-in-field · Textarea InField · Required | dark | helper-text | y | 118px | 118px | ok |
| textarea-in-field · Textarea InField · Required | dark | error-text | present | False | False | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | root | width | 320px | 320px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | root | height | 162px | 162px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | root | flex-direction | column | column | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | root | row-gap | 8px | 8px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | label | column-gap | 4px | 4px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | label | align-items | center | center | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | label | y | 0px | 0px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | label | text | Message | Message | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | label | font-size | 14px | 14px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | label | font-weight | 500 | 500 | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | label | line-height | 150% = 21px | 21px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | label | height | 21px | 21px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | required-indicator | present | True | True | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | required-indicator | text | * | * | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | required-indicator | color | oklch(88.2% 0.062 24.5) | oklch(0.8821 0.0622 24.52) | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | required-indicator | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | required-indicator | font-size | 14px | 14px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | required-indicator | font-weight | 500 | 500 | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | required-indicator | line-height | 150% = 21px | 21px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | required-indicator | height | 21px | 21px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | required-indicator | gap after label text | 4.000px | 4.000px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | control | component | Textarea (Ca6) | textarea | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | control | y | 29px | 29px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | control | width | 320px | 320px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | control | height | 81px | 81px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | control | border-top-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | control | border-top-width | 1px | 1px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | control | border-top-style | solid | solid | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | control | border-top-left-radius | 6px | 6px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | control | padding-left | 12px | 12px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | control | outline-style | none | none | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | control text | text | Write a short message | Write a short message | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | control text | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | control text | font-size | 14px | 14px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | control text | font-weight | 400 | 400 | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | helper-text | present | True | True | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | helper-text | text | We reply within two working days. | We reply within two working days. | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | helper-text | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | helper-text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | helper-text | font-size | 12px | 12px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | helper-text | font-weight | 400 | 400 | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | helper-text | line-height | 150% = 18px | 18px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | helper-text | height | 18px | 18px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | helper-text | y | 118px | 118px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | error-text | present | True | True | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | error-text | text | Write a message to continue. | Write a message to continue. | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | error-text | color | oklch(88.2% 0.062 24.5) | oklch(0.8821 0.0622 24.52) | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | error-text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | error-text | font-size | 12px | 12px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | error-text | font-weight | 500 | 500 | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | error-text | line-height | 150% = 18px | 18px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | error-text | height | 18px | 18px | ok |
| textarea-in-field-invalid · Textarea InFieldInvalid · Invalid · required | dark | error-text | y | 144px | 144px | ok |
| validation · Validation · Submitted · empty | dark | root | width | 320px | 320px | ok |
| validation · Validation · Submitted · empty | dark | root | height | 121px | 121px | ok |
| validation · Validation · Submitted · empty | dark | root | flex-direction | column | column | ok |
| validation · Validation · Submitted · empty | dark | root | row-gap | 8px | 8px | ok |
| validation · Validation · Submitted · empty | dark | label | column-gap | 4px | 4px | ok |
| validation · Validation · Submitted · empty | dark | label | align-items | center | center | ok |
| validation · Validation · Submitted · empty | dark | label | y | 0px | 0px | ok |
| validation · Validation · Submitted · empty | dark | label | text | Email | Email | ok |
| validation · Validation · Submitted · empty | dark | label | color | oklch(100% 0 0) | oklch(1 0 260) | ok |
| validation · Validation · Submitted · empty | dark | label | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| validation · Validation · Submitted · empty | dark | label | font-size | 14px | 14px | ok |
| validation · Validation · Submitted · empty | dark | label | font-weight | 500 | 500 | ok |
| validation · Validation · Submitted · empty | dark | label | line-height | 150% = 21px | 21px | ok |
| validation · Validation · Submitted · empty | dark | label | height | 21px | 21px | ok |
| validation · Validation · Submitted · empty | dark | required-indicator | present | True | True | ok |
| validation · Validation · Submitted · empty | dark | required-indicator | text | * | * | ok |
| validation · Validation · Submitted · empty | dark | required-indicator | color | oklch(88.2% 0.062 24.5) | oklch(0.8821 0.0622 24.52) | ok |
| validation · Validation · Submitted · empty | dark | required-indicator | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| validation · Validation · Submitted · empty | dark | required-indicator | font-size | 14px | 14px | ok |
| validation · Validation · Submitted · empty | dark | required-indicator | font-weight | 500 | 500 | ok |
| validation · Validation · Submitted · empty | dark | required-indicator | line-height | 150% = 21px | 21px | ok |
| validation · Validation · Submitted · empty | dark | required-indicator | height | 21px | 21px | ok |
| validation · Validation · Submitted · empty | dark | required-indicator | gap after label text | 4.000px | 4.000px | ok |
| validation · Validation · Submitted · empty | dark | control | component | Input (Ca8) | input | ok |
| validation · Validation · Submitted · empty | dark | control | y | 29px | 29px | ok |
| validation · Validation · Submitted · empty | dark | control | width | 320px | 320px | ok |
| validation · Validation · Submitted · empty | dark | control | height | 40px | 40px | ok |
| validation · Validation · Submitted · empty | dark | control | background-color | oklch(32% 0.012 258.4) | oklch(0.3196 0.0121 258.37) | ok |
| validation · Validation · Submitted · empty | dark | control | border-top-color | oklch(70.8% 0.184 25.2) | oklch(0.7077 0.1844 25.22) | ok |
| validation · Validation · Submitted · empty | dark | control | border-top-width | 1px | 1px | ok |
| validation · Validation · Submitted · empty | dark | control | border-top-style | solid | solid | ok |
| validation · Validation · Submitted · empty | dark | control | border-top-left-radius | 6px | 6px | ok |
| validation · Validation · Submitted · empty | dark | control | padding-left | 12px | 12px | ok |
| validation · Validation · Submitted · empty | dark | control | outline-style | none | none | ok |
| validation · Validation · Submitted · empty | dark | control text | text |  |  | ok |
| validation · Validation · Submitted · empty | dark | helper-text | present | True | True | ok |
| validation · Validation · Submitted · empty | dark | helper-text | text | We only use it to send release notes. | We only use it to send release notes. | ok |
| validation · Validation · Submitted · empty | dark | helper-text | color | oklch(86.9% 0.011 261.8) | oklch(0.8689 0.0106 261.79) | ok |
| validation · Validation · Submitted · empty | dark | helper-text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| validation · Validation · Submitted · empty | dark | helper-text | font-size | 12px | 12px | ok |
| validation · Validation · Submitted · empty | dark | helper-text | font-weight | 400 | 400 | ok |
| validation · Validation · Submitted · empty | dark | helper-text | line-height | 150% = 18px | 18px | ok |
| validation · Validation · Submitted · empty | dark | helper-text | height | 18px | 18px | ok |
| validation · Validation · Submitted · empty | dark | helper-text | y | 77px | 77px | ok |
| validation · Validation · Submitted · empty | dark | error-text | present | True | True | ok |
| validation · Validation · Submitted · empty | dark | error-text | text | Enter a valid email address. | Enter a valid email address. | ok |
| validation · Validation · Submitted · empty | dark | error-text | color | oklch(88.2% 0.062 24.5) | oklch(0.8821 0.0622 24.52) | ok |
| validation · Validation · Submitted · empty | dark | error-text | font-family | "Geist" | Geist, ui-sans-serif, system-ui, sans-serif | ok |
| validation · Validation · Submitted · empty | dark | error-text | font-size | 12px | 12px | ok |
| validation · Validation · Submitted · empty | dark | error-text | font-weight | 500 | 500 | ok |
| validation · Validation · Submitted · empty | dark | error-text | line-height | 150% = 18px | 18px | ok |
| validation · Validation · Submitted · empty | dark | error-text | height | 18px | 18px | ok |
| validation · Validation · Submitted · empty | dark | error-text | y | 103px | 103px | ok |
| validation · Validation · Submitted · empty | dark | button | y (form) | 137px | 137px | ok |
| validation · Validation · Submitted · empty | dark | button | width | 320px | 320px | ok |
| validation · Validation · Submitted · empty | dark | button | height | 40px | 40px | ok |
| validation · Validation · Submitted · empty | dark | button | background-color | oklch(73% 0.141 258) | oklch(0.73 0.141 258) | ok |
| validation · Validation · Submitted · empty | dark | button | text | Subscribe | Subscribe | ok |
| validation · Validation · Submitted · empty | dark | form | row-gap | 16px | 16px | ok |
