# Parity: Select · spec 0013

Code side: the Select stories on the deployed `main` Storybook ([triquetra.renon.dev](https://triquetra.renon.dev)). The newest successful `CI` run on `main` had the pinned SHA `5f848de5` as its head when measured, and `main` has changed only `docs/` since, so the measured build is the pin. Each story was opened at 1280 × 720 with `globals=mode:light` and `mode:dark`, after the play function finished and the fonts loaded (plus 400 ms). A throwaway Playwright script read `getComputedStyle` and `getBoundingClientRect` of the `[data-scope="select"]` parts (`root`, `label`, `control`, `trigger`, `value-text`, `indicator` and its `svg`, `clear-trigger`, `content`, `item-group`, `item-group-label`, `item`, `item-text`, `item-indicator`). Paper side: `get_computed_styles` and `get_node_info` boxes of each `Select` instance (component `CaR`) and its parts (`.g` Label, `.i` Trigger, `.j` Value text, `.l` Indicator, `.n` chevron path, `.p` Content), its `SelectClearTrigger` (`CaM`), `SelectItem` (`CaJ`) and `SelectItemGroupLabel` (`CaK`) instances, on the `Library` artboards `Select` (light, `a7ES`) and `Select · Dark` (`a7U1`). Token references were resolved with the `get_tokens` export (`contentHash.tokens` `894f8e09`).

**Normalization**

- Spec 0002 applies: lengths in px within 0.5, and colors compared in OKLCH (L within 0.003, C within 0.002, hue within 1° unless chroma is under 0.01). Font family is compared by its first name.
- Positions are offsets inside the parent part (value text and indicator in the trigger, content below the trigger, items in the content), so the artboard layout does not count.
- A `%` line height in Paper (150%) is compared as % × font size.
- Paper stores the `shadow.md` literal as hex (`#1A1D2114`); it is converted to OKLCH. Code's `box-shadow` also lists Tailwind's four empty ring and inset layers (`transparent 0 0 0 0`); they draw nothing and are dropped before the layers are compared.
- Paper has no `outline-offset` in its computed styles when the value is 0 (the component sets `outlineOffset: 0`); it is read as 0.
- An SVG's fill is compared with the `color` of its code part (the icons use `currentColor`).

**Mapping** (Paper cell → story, with any `args` and the action before reading)

| Paper cell | Story | Args | Action |
| --- | --- | --- | --- |
| States · rest · placeholder | `invalid` | `invalid:!false` |  |
| States · rest · value | `with-value` |  |  |
| States · hover · placeholder | `hover` |  |  |
| States · hover · value | `with-value` |  | pointer on the trigger |
| States · focus-visible · placeholder | `focus-visible` |  |  |
| States · focus-visible · value | `with-value` |  | Tab |
| States · invalid · placeholder | `invalid` |  |  |
| States · invalid · value | `with-value` | `invalid:!true` |  |
| States · invalid + focus-visible · placeholder | `invalid-focused` |  |  |
| States · invalid + focus-visible · value | `with-value` | `invalid:!true` | Tab |
| States · disabled · placeholder | `invalid` | `invalid:!false;disabled:!true` |  |
| States · disabled · value | `disabled` |  |  |
| States · read only · placeholder | `invalid` | `invalid:!false;readOnly:!true` |  |
| States · read only · value | `read-only` |  |  |
| States · multiple | `multiple` |  |  |
| States · clearable, multiple | `clearable-with-value` |  |  |
| States · clearable (before play) | `with-value` | `clearable:!true` | none (see below) |
| States · clearable (after play) | `clearable` |  | play (the trigger keeps focus-visible) |
| Sizes · sm | `sizes` |  | root 0 |
| Sizes · md | `sizes` |  | root 1 |
| Sizes · lg | `sizes` |  | root 2 |
| Examples · Open | `open` |  |  |
| Examples · Open, Svelte highlighted | `open` |  | pointer on Svelte |
| Examples · MultipleOpen | `multiple-open` |  |  |
| Examples · Grouped | `grouped` |  |  |
| Examples · Default (after play) | `default` |  | play (the trigger keeps focus-visible) |
| Examples · WithField | `with-field` |  |  |
| Examples · WithFieldInvalid | `with-field-invalid` |  |  |

- Rest · placeholder uses `Invalid` with `invalid` off, because `Default` picks Svelte in its play function. `Hover` and `FocusVisible` use the pseudo state addon; the value cells use `WithValue` with a real pointer or Tab.
- Placeholder cells of `disabled` and `read only` use the `Invalid` story with `invalid` off, because the `Disabled` and `ReadOnly` stories set a value.
- `Clearable` clears its value in its play function, so its state before play cannot be read from the story. The before cell is measured on `WithValue` with `clearable` on, which renders the same tree with "React". The value text itself is checked against the story source (`defaultValue: ['solid']`, "Solid"), which the Paper cell draws.
- Two more probes were read but have no cell: `Invalid` and `ReadOnly` with the pointer on the trigger. Both draw the hover border (`fg.muted`), which is why the component lets hover win over invalid and read only (see `runs/select.md`, _Findings_).

**Excluded**

- Paper only chrome: header, captions, notes, Props table and row padding.
- Field parts in `WithField` and `WithFieldInvalid` (helper and error text): they belong to `Field`, a later run. Only the Select parts of those stories are compared.
- The chevron and check path geometry (copied from `icons.tsx`) and the exact width of a text box that hugs its text (group labels).
- `Select.ItemGroup` boxes: Paper does not draw the group (see `runs/select.md`, _Slots and overlays_); its label and items are compared at their positions in the content.

**Result: 2172 rows (1086 light, 1086 dark) over 28 cells, all `ok`.**

**Negative control** (read only, in the comparison input only, no Paper write): the Paper border of the rest · placeholder trigger was swapped for `color.border.default` (its `-dark` twin in dark). The comparison reported exactly one DIFF per mode:

| Cell | Mode | Part | Paper node | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| States · rest · placeholder | light | Trigger | `a7HN.i` | border-color | oklch(0.8690 0.0110 261.8) | oklch(0.5944 0.0155 258.4) | DIFF |
| States · rest · placeholder | dark | Trigger | `a7Y6.i` | border-color | oklch(0.4110 0.0150 259.8) | oklch(0.5944 0.0155 258.4) | DIFF |

## Rows

| Cell | Mode | Part | Paper node | Property | Paper (resolved) | Code | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| States · rest · placeholder | light | Label | `a7HN.g` | text | Framework | Framework | ok |
| States · rest · placeholder | light | Label | `a7HN.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · rest · placeholder | light | Label | `a7HN.g` | font-size | 14 | 14 | ok |
| States · rest · placeholder | light | Label | `a7HN.g` | font-weight | 500 | 500 | ok |
| States · rest · placeholder | light | Label | `a7HN.g` | line-height | 21 | 21 | ok |
| States · rest · placeholder | light | Label | `a7HN.g` | font-family | Geist | Geist | ok |
| States · rest · placeholder | light | Trigger | `a7HN.i` | width | 320 | 320 | ok |
| States · rest · placeholder | light | Trigger | `a7HN.i` | height | 40 | 40 | ok |
| States · rest · placeholder | light | Trigger | `a7HN.i` | y from label (gap 8) | 29 | 29 | ok |
| States · rest · placeholder | light | Trigger | `a7HN.i` | padding-left | 12 | 12 | ok |
| States · rest · placeholder | light | Trigger | `a7HN.i` | padding-right | 40 | 40 | ok |
| States · rest · placeholder | light | Trigger | `a7HN.i` | border-width | 1 | 1 | ok |
| States · rest · placeholder | light | Trigger | `a7HN.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| States · rest · placeholder | light | Trigger | `a7HN.i` | radius | 6 | 6 | ok |
| States · rest · placeholder | light | Trigger | `a7HN.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · rest · placeholder | light | Trigger | `a7HN.i` | outline | none | none | ok |
| States · rest · placeholder | light | Value text | `a7HN.j` | text | Pick a framework | Pick a framework | ok |
| States · rest · placeholder | light | Value text | `a7HN.j` | color | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · rest · placeholder | light | Value text | `a7HN.j` | font-size | 14 | 14 | ok |
| States · rest · placeholder | light | Value text | `a7HN.j` | font-weight | 400 | 400 | ok |
| States · rest · placeholder | light | Value text | `a7HN.j` | line-height | 21 | 21 | ok |
| States · rest · placeholder | light | Value text | `a7HN.j` | x in trigger | 13 | 13 | ok |
| States · rest · placeholder | light | Value text | `a7HN.j` | width | 266 | 266 | ok |
| States · rest · placeholder | light | Indicator | `a7HN.l` | size | 16 | 16 | ok |
| States · rest · placeholder | light | Indicator | `a7HN.l` | right inset | 13 | 13 | ok |
| States · rest · placeholder | light | Indicator | `a7HN.l` | y in trigger | 12 | 12 | ok |
| States · rest · placeholder | light | Indicator | `a7HN.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · rest · placeholder | light | Indicator | `a7HN.l` | rotate | none | none | ok |
| States · rest · placeholder | light | Clear trigger | `a7HN.o` | present | absent | absent | ok |
| States · rest · value | light | Label | `a7HQ.g` | text | Framework | Framework | ok |
| States · rest · value | light | Label | `a7HQ.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · rest · value | light | Label | `a7HQ.g` | font-size | 14 | 14 | ok |
| States · rest · value | light | Label | `a7HQ.g` | font-weight | 500 | 500 | ok |
| States · rest · value | light | Label | `a7HQ.g` | line-height | 21 | 21 | ok |
| States · rest · value | light | Label | `a7HQ.g` | font-family | Geist | Geist | ok |
| States · rest · value | light | Trigger | `a7HQ.i` | width | 320 | 320 | ok |
| States · rest · value | light | Trigger | `a7HQ.i` | height | 40 | 40 | ok |
| States · rest · value | light | Trigger | `a7HQ.i` | y from label (gap 8) | 29 | 29 | ok |
| States · rest · value | light | Trigger | `a7HQ.i` | padding-left | 12 | 12 | ok |
| States · rest · value | light | Trigger | `a7HQ.i` | padding-right | 40 | 40 | ok |
| States · rest · value | light | Trigger | `a7HQ.i` | border-width | 1 | 1 | ok |
| States · rest · value | light | Trigger | `a7HQ.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| States · rest · value | light | Trigger | `a7HQ.i` | radius | 6 | 6 | ok |
| States · rest · value | light | Trigger | `a7HQ.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · rest · value | light | Trigger | `a7HQ.i` | outline | none | none | ok |
| States · rest · value | light | Value text | `a7HQ.j` | text | React | React | ok |
| States · rest · value | light | Value text | `a7HQ.j` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · rest · value | light | Value text | `a7HQ.j` | font-size | 14 | 14 | ok |
| States · rest · value | light | Value text | `a7HQ.j` | font-weight | 400 | 400 | ok |
| States · rest · value | light | Value text | `a7HQ.j` | line-height | 21 | 21 | ok |
| States · rest · value | light | Value text | `a7HQ.j` | x in trigger | 13 | 13 | ok |
| States · rest · value | light | Value text | `a7HQ.j` | width | 266 | 266 | ok |
| States · rest · value | light | Indicator | `a7HQ.l` | size | 16 | 16 | ok |
| States · rest · value | light | Indicator | `a7HQ.l` | right inset | 13 | 13 | ok |
| States · rest · value | light | Indicator | `a7HQ.l` | y in trigger | 12 | 12 | ok |
| States · rest · value | light | Indicator | `a7HQ.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · rest · value | light | Indicator | `a7HQ.l` | rotate | none | none | ok |
| States · rest · value | light | Clear trigger | `a7HQ.o` | present | absent | absent | ok |
| States · hover · placeholder | light | Label | `a7HV.g` | text | Framework | Framework | ok |
| States · hover · placeholder | light | Label | `a7HV.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · hover · placeholder | light | Label | `a7HV.g` | font-size | 14 | 14 | ok |
| States · hover · placeholder | light | Label | `a7HV.g` | font-weight | 500 | 500 | ok |
| States · hover · placeholder | light | Label | `a7HV.g` | line-height | 21 | 21 | ok |
| States · hover · placeholder | light | Label | `a7HV.g` | font-family | Geist | Geist | ok |
| States · hover · placeholder | light | Trigger | `a7HV.i` | width | 320 | 320 | ok |
| States · hover · placeholder | light | Trigger | `a7HV.i` | height | 40 | 40 | ok |
| States · hover · placeholder | light | Trigger | `a7HV.i` | y from label (gap 8) | 29 | 29 | ok |
| States · hover · placeholder | light | Trigger | `a7HV.i` | padding-left | 12 | 12 | ok |
| States · hover · placeholder | light | Trigger | `a7HV.i` | padding-right | 40 | 40 | ok |
| States · hover · placeholder | light | Trigger | `a7HV.i` | border-width | 1 | 1 | ok |
| States · hover · placeholder | light | Trigger | `a7HV.i` | border-color | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · hover · placeholder | light | Trigger | `a7HV.i` | radius | 6 | 6 | ok |
| States · hover · placeholder | light | Trigger | `a7HV.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · hover · placeholder | light | Trigger | `a7HV.i` | outline | none | none | ok |
| States · hover · placeholder | light | Value text | `a7HV.j` | text | Pick a framework | Pick a framework | ok |
| States · hover · placeholder | light | Value text | `a7HV.j` | color | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · hover · placeholder | light | Value text | `a7HV.j` | font-size | 14 | 14 | ok |
| States · hover · placeholder | light | Value text | `a7HV.j` | font-weight | 400 | 400 | ok |
| States · hover · placeholder | light | Value text | `a7HV.j` | line-height | 21 | 21 | ok |
| States · hover · placeholder | light | Value text | `a7HV.j` | x in trigger | 13 | 13 | ok |
| States · hover · placeholder | light | Value text | `a7HV.j` | width | 266 | 266 | ok |
| States · hover · placeholder | light | Indicator | `a7HV.l` | size | 16 | 16 | ok |
| States · hover · placeholder | light | Indicator | `a7HV.l` | right inset | 13 | 13 | ok |
| States · hover · placeholder | light | Indicator | `a7HV.l` | y in trigger | 12 | 12 | ok |
| States · hover · placeholder | light | Indicator | `a7HV.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · hover · placeholder | light | Indicator | `a7HV.l` | rotate | none | none | ok |
| States · hover · placeholder | light | Clear trigger | `a7HV.o` | present | absent | absent | ok |
| States · hover · value | light | Label | `a7HY.g` | text | Framework | Framework | ok |
| States · hover · value | light | Label | `a7HY.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · hover · value | light | Label | `a7HY.g` | font-size | 14 | 14 | ok |
| States · hover · value | light | Label | `a7HY.g` | font-weight | 500 | 500 | ok |
| States · hover · value | light | Label | `a7HY.g` | line-height | 21 | 21 | ok |
| States · hover · value | light | Label | `a7HY.g` | font-family | Geist | Geist | ok |
| States · hover · value | light | Trigger | `a7HY.i` | width | 320 | 320 | ok |
| States · hover · value | light | Trigger | `a7HY.i` | height | 40 | 40 | ok |
| States · hover · value | light | Trigger | `a7HY.i` | y from label (gap 8) | 29 | 29 | ok |
| States · hover · value | light | Trigger | `a7HY.i` | padding-left | 12 | 12 | ok |
| States · hover · value | light | Trigger | `a7HY.i` | padding-right | 40 | 40 | ok |
| States · hover · value | light | Trigger | `a7HY.i` | border-width | 1 | 1 | ok |
| States · hover · value | light | Trigger | `a7HY.i` | border-color | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · hover · value | light | Trigger | `a7HY.i` | radius | 6 | 6 | ok |
| States · hover · value | light | Trigger | `a7HY.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · hover · value | light | Trigger | `a7HY.i` | outline | none | none | ok |
| States · hover · value | light | Value text | `a7HY.j` | text | React | React | ok |
| States · hover · value | light | Value text | `a7HY.j` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · hover · value | light | Value text | `a7HY.j` | font-size | 14 | 14 | ok |
| States · hover · value | light | Value text | `a7HY.j` | font-weight | 400 | 400 | ok |
| States · hover · value | light | Value text | `a7HY.j` | line-height | 21 | 21 | ok |
| States · hover · value | light | Value text | `a7HY.j` | x in trigger | 13 | 13 | ok |
| States · hover · value | light | Value text | `a7HY.j` | width | 266 | 266 | ok |
| States · hover · value | light | Indicator | `a7HY.l` | size | 16 | 16 | ok |
| States · hover · value | light | Indicator | `a7HY.l` | right inset | 13 | 13 | ok |
| States · hover · value | light | Indicator | `a7HY.l` | y in trigger | 12 | 12 | ok |
| States · hover · value | light | Indicator | `a7HY.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · hover · value | light | Indicator | `a7HY.l` | rotate | none | none | ok |
| States · hover · value | light | Clear trigger | `a7HY.o` | present | absent | absent | ok |
| States · focus-visible · placeholder | light | Label | `a7I3.g` | text | Framework | Framework | ok |
| States · focus-visible · placeholder | light | Label | `a7I3.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · focus-visible · placeholder | light | Label | `a7I3.g` | font-size | 14 | 14 | ok |
| States · focus-visible · placeholder | light | Label | `a7I3.g` | font-weight | 500 | 500 | ok |
| States · focus-visible · placeholder | light | Label | `a7I3.g` | line-height | 21 | 21 | ok |
| States · focus-visible · placeholder | light | Label | `a7I3.g` | font-family | Geist | Geist | ok |
| States · focus-visible · placeholder | light | Trigger | `a7I3.i` | width | 320 | 320 | ok |
| States · focus-visible · placeholder | light | Trigger | `a7I3.i` | height | 40 | 40 | ok |
| States · focus-visible · placeholder | light | Trigger | `a7I3.i` | y from label (gap 8) | 29 | 29 | ok |
| States · focus-visible · placeholder | light | Trigger | `a7I3.i` | padding-left | 12 | 12 | ok |
| States · focus-visible · placeholder | light | Trigger | `a7I3.i` | padding-right | 40 | 40 | ok |
| States · focus-visible · placeholder | light | Trigger | `a7I3.i` | border-width | 1 | 1 | ok |
| States · focus-visible · placeholder | light | Trigger | `a7I3.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| States · focus-visible · placeholder | light | Trigger | `a7I3.i` | radius | 6 | 6 | ok |
| States · focus-visible · placeholder | light | Trigger | `a7I3.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · focus-visible · placeholder | light | Trigger | `a7I3.i` | outline | solid 2 | solid 2 | ok |
| States · focus-visible · placeholder | light | Trigger | `a7I3.i` | outline-color | oklch(0.6290 0.2010 258.1) | oklch(0.6292 0.2008 258.1) | ok |
| States · focus-visible · placeholder | light | Trigger | `a7I3.i` | outline-offset | 0 | 0 | ok |
| States · focus-visible · placeholder | light | Value text | `a7I3.j` | text | Pick a framework | Pick a framework | ok |
| States · focus-visible · placeholder | light | Value text | `a7I3.j` | color | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · focus-visible · placeholder | light | Value text | `a7I3.j` | font-size | 14 | 14 | ok |
| States · focus-visible · placeholder | light | Value text | `a7I3.j` | font-weight | 400 | 400 | ok |
| States · focus-visible · placeholder | light | Value text | `a7I3.j` | line-height | 21 | 21 | ok |
| States · focus-visible · placeholder | light | Value text | `a7I3.j` | x in trigger | 13 | 13 | ok |
| States · focus-visible · placeholder | light | Value text | `a7I3.j` | width | 266 | 266 | ok |
| States · focus-visible · placeholder | light | Indicator | `a7I3.l` | size | 16 | 16 | ok |
| States · focus-visible · placeholder | light | Indicator | `a7I3.l` | right inset | 13 | 13 | ok |
| States · focus-visible · placeholder | light | Indicator | `a7I3.l` | y in trigger | 12 | 12 | ok |
| States · focus-visible · placeholder | light | Indicator | `a7I3.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · focus-visible · placeholder | light | Indicator | `a7I3.l` | rotate | none | none | ok |
| States · focus-visible · placeholder | light | Clear trigger | `a7I3.o` | present | absent | absent | ok |
| States · focus-visible · value | light | Label | `a7I6.g` | text | Framework | Framework | ok |
| States · focus-visible · value | light | Label | `a7I6.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · focus-visible · value | light | Label | `a7I6.g` | font-size | 14 | 14 | ok |
| States · focus-visible · value | light | Label | `a7I6.g` | font-weight | 500 | 500 | ok |
| States · focus-visible · value | light | Label | `a7I6.g` | line-height | 21 | 21 | ok |
| States · focus-visible · value | light | Label | `a7I6.g` | font-family | Geist | Geist | ok |
| States · focus-visible · value | light | Trigger | `a7I6.i` | width | 320 | 320 | ok |
| States · focus-visible · value | light | Trigger | `a7I6.i` | height | 40 | 40 | ok |
| States · focus-visible · value | light | Trigger | `a7I6.i` | y from label (gap 8) | 29 | 29 | ok |
| States · focus-visible · value | light | Trigger | `a7I6.i` | padding-left | 12 | 12 | ok |
| States · focus-visible · value | light | Trigger | `a7I6.i` | padding-right | 40 | 40 | ok |
| States · focus-visible · value | light | Trigger | `a7I6.i` | border-width | 1 | 1 | ok |
| States · focus-visible · value | light | Trigger | `a7I6.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| States · focus-visible · value | light | Trigger | `a7I6.i` | radius | 6 | 6 | ok |
| States · focus-visible · value | light | Trigger | `a7I6.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · focus-visible · value | light | Trigger | `a7I6.i` | outline | solid 2 | solid 2 | ok |
| States · focus-visible · value | light | Trigger | `a7I6.i` | outline-color | oklch(0.6290 0.2010 258.1) | oklch(0.6292 0.2008 258.1) | ok |
| States · focus-visible · value | light | Trigger | `a7I6.i` | outline-offset | 0 | 0 | ok |
| States · focus-visible · value | light | Value text | `a7I6.j` | text | React | React | ok |
| States · focus-visible · value | light | Value text | `a7I6.j` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · focus-visible · value | light | Value text | `a7I6.j` | font-size | 14 | 14 | ok |
| States · focus-visible · value | light | Value text | `a7I6.j` | font-weight | 400 | 400 | ok |
| States · focus-visible · value | light | Value text | `a7I6.j` | line-height | 21 | 21 | ok |
| States · focus-visible · value | light | Value text | `a7I6.j` | x in trigger | 13 | 13 | ok |
| States · focus-visible · value | light | Value text | `a7I6.j` | width | 266 | 266 | ok |
| States · focus-visible · value | light | Indicator | `a7I6.l` | size | 16 | 16 | ok |
| States · focus-visible · value | light | Indicator | `a7I6.l` | right inset | 13 | 13 | ok |
| States · focus-visible · value | light | Indicator | `a7I6.l` | y in trigger | 12 | 12 | ok |
| States · focus-visible · value | light | Indicator | `a7I6.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · focus-visible · value | light | Indicator | `a7I6.l` | rotate | none | none | ok |
| States · focus-visible · value | light | Clear trigger | `a7I6.o` | present | absent | absent | ok |
| States · invalid · placeholder | light | Label | `a7JK.g` | text | Framework | Framework | ok |
| States · invalid · placeholder | light | Label | `a7JK.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · invalid · placeholder | light | Label | `a7JK.g` | font-size | 14 | 14 | ok |
| States · invalid · placeholder | light | Label | `a7JK.g` | font-weight | 500 | 500 | ok |
| States · invalid · placeholder | light | Label | `a7JK.g` | line-height | 21 | 21 | ok |
| States · invalid · placeholder | light | Label | `a7JK.g` | font-family | Geist | Geist | ok |
| States · invalid · placeholder | light | Trigger | `a7JK.i` | width | 320 | 320 | ok |
| States · invalid · placeholder | light | Trigger | `a7JK.i` | height | 40 | 40 | ok |
| States · invalid · placeholder | light | Trigger | `a7JK.i` | y from label (gap 8) | 29 | 29 | ok |
| States · invalid · placeholder | light | Trigger | `a7JK.i` | padding-left | 12 | 12 | ok |
| States · invalid · placeholder | light | Trigger | `a7JK.i` | padding-right | 40 | 40 | ok |
| States · invalid · placeholder | light | Trigger | `a7JK.i` | border-width | 1 | 1 | ok |
| States · invalid · placeholder | light | Trigger | `a7JK.i` | border-color | oklch(0.5320 0.2000 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| States · invalid · placeholder | light | Trigger | `a7JK.i` | radius | 6 | 6 | ok |
| States · invalid · placeholder | light | Trigger | `a7JK.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · invalid · placeholder | light | Trigger | `a7JK.i` | outline | none | none | ok |
| States · invalid · placeholder | light | Value text | `a7JK.j` | text | Pick a framework | Pick a framework | ok |
| States · invalid · placeholder | light | Value text | `a7JK.j` | color | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · invalid · placeholder | light | Value text | `a7JK.j` | font-size | 14 | 14 | ok |
| States · invalid · placeholder | light | Value text | `a7JK.j` | font-weight | 400 | 400 | ok |
| States · invalid · placeholder | light | Value text | `a7JK.j` | line-height | 21 | 21 | ok |
| States · invalid · placeholder | light | Value text | `a7JK.j` | x in trigger | 13 | 13 | ok |
| States · invalid · placeholder | light | Value text | `a7JK.j` | width | 266 | 266 | ok |
| States · invalid · placeholder | light | Indicator | `a7JK.l` | size | 16 | 16 | ok |
| States · invalid · placeholder | light | Indicator | `a7JK.l` | right inset | 13 | 13 | ok |
| States · invalid · placeholder | light | Indicator | `a7JK.l` | y in trigger | 12 | 12 | ok |
| States · invalid · placeholder | light | Indicator | `a7JK.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · invalid · placeholder | light | Indicator | `a7JK.l` | rotate | none | none | ok |
| States · invalid · placeholder | light | Clear trigger | `a7JK.o` | present | absent | absent | ok |
| States · invalid · value | light | Label | `a7JN.g` | text | Framework | Framework | ok |
| States · invalid · value | light | Label | `a7JN.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · invalid · value | light | Label | `a7JN.g` | font-size | 14 | 14 | ok |
| States · invalid · value | light | Label | `a7JN.g` | font-weight | 500 | 500 | ok |
| States · invalid · value | light | Label | `a7JN.g` | line-height | 21 | 21 | ok |
| States · invalid · value | light | Label | `a7JN.g` | font-family | Geist | Geist | ok |
| States · invalid · value | light | Trigger | `a7JN.i` | width | 320 | 320 | ok |
| States · invalid · value | light | Trigger | `a7JN.i` | height | 40 | 40 | ok |
| States · invalid · value | light | Trigger | `a7JN.i` | y from label (gap 8) | 29 | 29 | ok |
| States · invalid · value | light | Trigger | `a7JN.i` | padding-left | 12 | 12 | ok |
| States · invalid · value | light | Trigger | `a7JN.i` | padding-right | 40 | 40 | ok |
| States · invalid · value | light | Trigger | `a7JN.i` | border-width | 1 | 1 | ok |
| States · invalid · value | light | Trigger | `a7JN.i` | border-color | oklch(0.5320 0.2000 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| States · invalid · value | light | Trigger | `a7JN.i` | radius | 6 | 6 | ok |
| States · invalid · value | light | Trigger | `a7JN.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · invalid · value | light | Trigger | `a7JN.i` | outline | none | none | ok |
| States · invalid · value | light | Value text | `a7JN.j` | text | React | React | ok |
| States · invalid · value | light | Value text | `a7JN.j` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · invalid · value | light | Value text | `a7JN.j` | font-size | 14 | 14 | ok |
| States · invalid · value | light | Value text | `a7JN.j` | font-weight | 400 | 400 | ok |
| States · invalid · value | light | Value text | `a7JN.j` | line-height | 21 | 21 | ok |
| States · invalid · value | light | Value text | `a7JN.j` | x in trigger | 13 | 13 | ok |
| States · invalid · value | light | Value text | `a7JN.j` | width | 266 | 266 | ok |
| States · invalid · value | light | Indicator | `a7JN.l` | size | 16 | 16 | ok |
| States · invalid · value | light | Indicator | `a7JN.l` | right inset | 13 | 13 | ok |
| States · invalid · value | light | Indicator | `a7JN.l` | y in trigger | 12 | 12 | ok |
| States · invalid · value | light | Indicator | `a7JN.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · invalid · value | light | Indicator | `a7JN.l` | rotate | none | none | ok |
| States · invalid · value | light | Clear trigger | `a7JN.o` | present | absent | absent | ok |
| States · invalid + focus-visible · placeholder | light | Label | `a7JS.g` | text | Framework | Framework | ok |
| States · invalid + focus-visible · placeholder | light | Label | `a7JS.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · invalid + focus-visible · placeholder | light | Label | `a7JS.g` | font-size | 14 | 14 | ok |
| States · invalid + focus-visible · placeholder | light | Label | `a7JS.g` | font-weight | 500 | 500 | ok |
| States · invalid + focus-visible · placeholder | light | Label | `a7JS.g` | line-height | 21 | 21 | ok |
| States · invalid + focus-visible · placeholder | light | Label | `a7JS.g` | font-family | Geist | Geist | ok |
| States · invalid + focus-visible · placeholder | light | Trigger | `a7JS.i` | width | 320 | 320 | ok |
| States · invalid + focus-visible · placeholder | light | Trigger | `a7JS.i` | height | 40 | 40 | ok |
| States · invalid + focus-visible · placeholder | light | Trigger | `a7JS.i` | y from label (gap 8) | 29 | 29 | ok |
| States · invalid + focus-visible · placeholder | light | Trigger | `a7JS.i` | padding-left | 12 | 12 | ok |
| States · invalid + focus-visible · placeholder | light | Trigger | `a7JS.i` | padding-right | 40 | 40 | ok |
| States · invalid + focus-visible · placeholder | light | Trigger | `a7JS.i` | border-width | 1 | 1 | ok |
| States · invalid + focus-visible · placeholder | light | Trigger | `a7JS.i` | border-color | oklch(0.5320 0.2000 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| States · invalid + focus-visible · placeholder | light | Trigger | `a7JS.i` | radius | 6 | 6 | ok |
| States · invalid + focus-visible · placeholder | light | Trigger | `a7JS.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · invalid + focus-visible · placeholder | light | Trigger | `a7JS.i` | outline | solid 2 | solid 2 | ok |
| States · invalid + focus-visible · placeholder | light | Trigger | `a7JS.i` | outline-color | oklch(0.5320 0.2000 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| States · invalid + focus-visible · placeholder | light | Trigger | `a7JS.i` | outline-offset | 0 | 0 | ok |
| States · invalid + focus-visible · placeholder | light | Value text | `a7JS.j` | text | Pick a framework | Pick a framework | ok |
| States · invalid + focus-visible · placeholder | light | Value text | `a7JS.j` | color | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · invalid + focus-visible · placeholder | light | Value text | `a7JS.j` | font-size | 14 | 14 | ok |
| States · invalid + focus-visible · placeholder | light | Value text | `a7JS.j` | font-weight | 400 | 400 | ok |
| States · invalid + focus-visible · placeholder | light | Value text | `a7JS.j` | line-height | 21 | 21 | ok |
| States · invalid + focus-visible · placeholder | light | Value text | `a7JS.j` | x in trigger | 13 | 13 | ok |
| States · invalid + focus-visible · placeholder | light | Value text | `a7JS.j` | width | 266 | 266 | ok |
| States · invalid + focus-visible · placeholder | light | Indicator | `a7JS.l` | size | 16 | 16 | ok |
| States · invalid + focus-visible · placeholder | light | Indicator | `a7JS.l` | right inset | 13 | 13 | ok |
| States · invalid + focus-visible · placeholder | light | Indicator | `a7JS.l` | y in trigger | 12 | 12 | ok |
| States · invalid + focus-visible · placeholder | light | Indicator | `a7JS.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · invalid + focus-visible · placeholder | light | Indicator | `a7JS.l` | rotate | none | none | ok |
| States · invalid + focus-visible · placeholder | light | Clear trigger | `a7JS.o` | present | absent | absent | ok |
| States · invalid + focus-visible · value | light | Label | `a7JV.g` | text | Framework | Framework | ok |
| States · invalid + focus-visible · value | light | Label | `a7JV.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · invalid + focus-visible · value | light | Label | `a7JV.g` | font-size | 14 | 14 | ok |
| States · invalid + focus-visible · value | light | Label | `a7JV.g` | font-weight | 500 | 500 | ok |
| States · invalid + focus-visible · value | light | Label | `a7JV.g` | line-height | 21 | 21 | ok |
| States · invalid + focus-visible · value | light | Label | `a7JV.g` | font-family | Geist | Geist | ok |
| States · invalid + focus-visible · value | light | Trigger | `a7JV.i` | width | 320 | 320 | ok |
| States · invalid + focus-visible · value | light | Trigger | `a7JV.i` | height | 40 | 40 | ok |
| States · invalid + focus-visible · value | light | Trigger | `a7JV.i` | y from label (gap 8) | 29 | 29 | ok |
| States · invalid + focus-visible · value | light | Trigger | `a7JV.i` | padding-left | 12 | 12 | ok |
| States · invalid + focus-visible · value | light | Trigger | `a7JV.i` | padding-right | 40 | 40 | ok |
| States · invalid + focus-visible · value | light | Trigger | `a7JV.i` | border-width | 1 | 1 | ok |
| States · invalid + focus-visible · value | light | Trigger | `a7JV.i` | border-color | oklch(0.5320 0.2000 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| States · invalid + focus-visible · value | light | Trigger | `a7JV.i` | radius | 6 | 6 | ok |
| States · invalid + focus-visible · value | light | Trigger | `a7JV.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · invalid + focus-visible · value | light | Trigger | `a7JV.i` | outline | solid 2 | solid 2 | ok |
| States · invalid + focus-visible · value | light | Trigger | `a7JV.i` | outline-color | oklch(0.5320 0.2000 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| States · invalid + focus-visible · value | light | Trigger | `a7JV.i` | outline-offset | 0 | 0 | ok |
| States · invalid + focus-visible · value | light | Value text | `a7JV.j` | text | React | React | ok |
| States · invalid + focus-visible · value | light | Value text | `a7JV.j` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · invalid + focus-visible · value | light | Value text | `a7JV.j` | font-size | 14 | 14 | ok |
| States · invalid + focus-visible · value | light | Value text | `a7JV.j` | font-weight | 400 | 400 | ok |
| States · invalid + focus-visible · value | light | Value text | `a7JV.j` | line-height | 21 | 21 | ok |
| States · invalid + focus-visible · value | light | Value text | `a7JV.j` | x in trigger | 13 | 13 | ok |
| States · invalid + focus-visible · value | light | Value text | `a7JV.j` | width | 266 | 266 | ok |
| States · invalid + focus-visible · value | light | Indicator | `a7JV.l` | size | 16 | 16 | ok |
| States · invalid + focus-visible · value | light | Indicator | `a7JV.l` | right inset | 13 | 13 | ok |
| States · invalid + focus-visible · value | light | Indicator | `a7JV.l` | y in trigger | 12 | 12 | ok |
| States · invalid + focus-visible · value | light | Indicator | `a7JV.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · invalid + focus-visible · value | light | Indicator | `a7JV.l` | rotate | none | none | ok |
| States · invalid + focus-visible · value | light | Clear trigger | `a7JV.o` | present | absent | absent | ok |
| States · disabled · placeholder | light | Label | `a7K0.g` | text | Framework | Framework | ok |
| States · disabled · placeholder | light | Label | `a7K0.g` | color | oklch(0.6870 0.0150 254.6) | oklch(0.6867 0.0155 254.6) | ok |
| States · disabled · placeholder | light | Label | `a7K0.g` | font-size | 14 | 14 | ok |
| States · disabled · placeholder | light | Label | `a7K0.g` | font-weight | 500 | 500 | ok |
| States · disabled · placeholder | light | Label | `a7K0.g` | line-height | 21 | 21 | ok |
| States · disabled · placeholder | light | Label | `a7K0.g` | font-family | Geist | Geist | ok |
| States · disabled · placeholder | light | Trigger | `a7K0.i` | width | 320 | 320 | ok |
| States · disabled · placeholder | light | Trigger | `a7K0.i` | height | 40 | 40 | ok |
| States · disabled · placeholder | light | Trigger | `a7K0.i` | y from label (gap 8) | 29 | 29 | ok |
| States · disabled · placeholder | light | Trigger | `a7K0.i` | padding-left | 12 | 12 | ok |
| States · disabled · placeholder | light | Trigger | `a7K0.i` | padding-right | 40 | 40 | ok |
| States · disabled · placeholder | light | Trigger | `a7K0.i` | border-width | 1 | 1 | ok |
| States · disabled · placeholder | light | Trigger | `a7K0.i` | border-color | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · disabled · placeholder | light | Trigger | `a7K0.i` | radius | 6 | 6 | ok |
| States · disabled · placeholder | light | Trigger | `a7K0.i` | background | oklch(0.9600 0.0050 258.3) | oklch(0.9605 0.0046 258.3) | ok |
| States · disabled · placeholder | light | Trigger | `a7K0.i` | outline | none | none | ok |
| States · disabled · placeholder | light | Value text | `a7K0.j` | text | Pick a framework | Pick a framework | ok |
| States · disabled · placeholder | light | Value text | `a7K0.j` | color | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · disabled · placeholder | light | Value text | `a7K0.j` | font-size | 14 | 14 | ok |
| States · disabled · placeholder | light | Value text | `a7K0.j` | font-weight | 400 | 400 | ok |
| States · disabled · placeholder | light | Value text | `a7K0.j` | line-height | 21 | 21 | ok |
| States · disabled · placeholder | light | Value text | `a7K0.j` | x in trigger | 13 | 13 | ok |
| States · disabled · placeholder | light | Value text | `a7K0.j` | width | 266 | 266 | ok |
| States · disabled · placeholder | light | Indicator | `a7K0.l` | size | 16 | 16 | ok |
| States · disabled · placeholder | light | Indicator | `a7K0.l` | right inset | 13 | 13 | ok |
| States · disabled · placeholder | light | Indicator | `a7K0.l` | y in trigger | 12 | 12 | ok |
| States · disabled · placeholder | light | Indicator | `a7K0.l` | fill | oklch(0.6870 0.0150 254.6) | oklch(0.6867 0.0155 254.6) | ok |
| States · disabled · placeholder | light | Indicator | `a7K0.l` | rotate | none | none | ok |
| States · disabled · placeholder | light | Clear trigger | `a7K0.o` | present | absent | absent | ok |
| States · disabled · value | light | Label | `a7K3.g` | text | Framework | Framework | ok |
| States · disabled · value | light | Label | `a7K3.g` | color | oklch(0.6870 0.0150 254.6) | oklch(0.6867 0.0155 254.6) | ok |
| States · disabled · value | light | Label | `a7K3.g` | font-size | 14 | 14 | ok |
| States · disabled · value | light | Label | `a7K3.g` | font-weight | 500 | 500 | ok |
| States · disabled · value | light | Label | `a7K3.g` | line-height | 21 | 21 | ok |
| States · disabled · value | light | Label | `a7K3.g` | font-family | Geist | Geist | ok |
| States · disabled · value | light | Trigger | `a7K3.i` | width | 320 | 320 | ok |
| States · disabled · value | light | Trigger | `a7K3.i` | height | 40 | 40 | ok |
| States · disabled · value | light | Trigger | `a7K3.i` | y from label (gap 8) | 29 | 29 | ok |
| States · disabled · value | light | Trigger | `a7K3.i` | padding-left | 12 | 12 | ok |
| States · disabled · value | light | Trigger | `a7K3.i` | padding-right | 40 | 40 | ok |
| States · disabled · value | light | Trigger | `a7K3.i` | border-width | 1 | 1 | ok |
| States · disabled · value | light | Trigger | `a7K3.i` | border-color | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · disabled · value | light | Trigger | `a7K3.i` | radius | 6 | 6 | ok |
| States · disabled · value | light | Trigger | `a7K3.i` | background | oklch(0.9600 0.0050 258.3) | oklch(0.9605 0.0046 258.3) | ok |
| States · disabled · value | light | Trigger | `a7K3.i` | outline | none | none | ok |
| States · disabled · value | light | Value text | `a7K3.j` | text | React | React | ok |
| States · disabled · value | light | Value text | `a7K3.j` | color | oklch(0.6870 0.0150 254.6) | oklch(0.6867 0.0155 254.6) | ok |
| States · disabled · value | light | Value text | `a7K3.j` | font-size | 14 | 14 | ok |
| States · disabled · value | light | Value text | `a7K3.j` | font-weight | 400 | 400 | ok |
| States · disabled · value | light | Value text | `a7K3.j` | line-height | 21 | 21 | ok |
| States · disabled · value | light | Value text | `a7K3.j` | x in trigger | 13 | 13 | ok |
| States · disabled · value | light | Value text | `a7K3.j` | width | 266 | 266 | ok |
| States · disabled · value | light | Indicator | `a7K3.l` | size | 16 | 16 | ok |
| States · disabled · value | light | Indicator | `a7K3.l` | right inset | 13 | 13 | ok |
| States · disabled · value | light | Indicator | `a7K3.l` | y in trigger | 12 | 12 | ok |
| States · disabled · value | light | Indicator | `a7K3.l` | fill | oklch(0.6870 0.0150 254.6) | oklch(0.6867 0.0155 254.6) | ok |
| States · disabled · value | light | Indicator | `a7K3.l` | rotate | none | none | ok |
| States · disabled · value | light | Clear trigger | `a7K3.o` | present | absent | absent | ok |
| States · read only · placeholder | light | Label | `a7MC.g` | text | Framework | Framework | ok |
| States · read only · placeholder | light | Label | `a7MC.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · read only · placeholder | light | Label | `a7MC.g` | font-size | 14 | 14 | ok |
| States · read only · placeholder | light | Label | `a7MC.g` | font-weight | 500 | 500 | ok |
| States · read only · placeholder | light | Label | `a7MC.g` | line-height | 21 | 21 | ok |
| States · read only · placeholder | light | Label | `a7MC.g` | font-family | Geist | Geist | ok |
| States · read only · placeholder | light | Trigger | `a7MC.i` | width | 320 | 320 | ok |
| States · read only · placeholder | light | Trigger | `a7MC.i` | height | 40 | 40 | ok |
| States · read only · placeholder | light | Trigger | `a7MC.i` | y from label (gap 8) | 29 | 29 | ok |
| States · read only · placeholder | light | Trigger | `a7MC.i` | padding-left | 12 | 12 | ok |
| States · read only · placeholder | light | Trigger | `a7MC.i` | padding-right | 40 | 40 | ok |
| States · read only · placeholder | light | Trigger | `a7MC.i` | border-width | 1 | 1 | ok |
| States · read only · placeholder | light | Trigger | `a7MC.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| States · read only · placeholder | light | Trigger | `a7MC.i` | radius | 6 | 6 | ok |
| States · read only · placeholder | light | Trigger | `a7MC.i` | background | oklch(0.9600 0.0050 258.3) | oklch(0.9605 0.0046 258.3) | ok |
| States · read only · placeholder | light | Trigger | `a7MC.i` | outline | none | none | ok |
| States · read only · placeholder | light | Value text | `a7MC.j` | text | Pick a framework | Pick a framework | ok |
| States · read only · placeholder | light | Value text | `a7MC.j` | color | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · read only · placeholder | light | Value text | `a7MC.j` | font-size | 14 | 14 | ok |
| States · read only · placeholder | light | Value text | `a7MC.j` | font-weight | 400 | 400 | ok |
| States · read only · placeholder | light | Value text | `a7MC.j` | line-height | 21 | 21 | ok |
| States · read only · placeholder | light | Value text | `a7MC.j` | x in trigger | 13 | 13 | ok |
| States · read only · placeholder | light | Value text | `a7MC.j` | width | 266 | 266 | ok |
| States · read only · placeholder | light | Indicator | `a7MC.l` | size | 16 | 16 | ok |
| States · read only · placeholder | light | Indicator | `a7MC.l` | right inset | 13 | 13 | ok |
| States · read only · placeholder | light | Indicator | `a7MC.l` | y in trigger | 12 | 12 | ok |
| States · read only · placeholder | light | Indicator | `a7MC.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · read only · placeholder | light | Indicator | `a7MC.l` | rotate | none | none | ok |
| States · read only · placeholder | light | Clear trigger | `a7MC.o` | present | absent | absent | ok |
| States · read only · value | light | Label | `a7MF.g` | text | Framework | Framework | ok |
| States · read only · value | light | Label | `a7MF.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · read only · value | light | Label | `a7MF.g` | font-size | 14 | 14 | ok |
| States · read only · value | light | Label | `a7MF.g` | font-weight | 500 | 500 | ok |
| States · read only · value | light | Label | `a7MF.g` | line-height | 21 | 21 | ok |
| States · read only · value | light | Label | `a7MF.g` | font-family | Geist | Geist | ok |
| States · read only · value | light | Trigger | `a7MF.i` | width | 320 | 320 | ok |
| States · read only · value | light | Trigger | `a7MF.i` | height | 40 | 40 | ok |
| States · read only · value | light | Trigger | `a7MF.i` | y from label (gap 8) | 29 | 29 | ok |
| States · read only · value | light | Trigger | `a7MF.i` | padding-left | 12 | 12 | ok |
| States · read only · value | light | Trigger | `a7MF.i` | padding-right | 40 | 40 | ok |
| States · read only · value | light | Trigger | `a7MF.i` | border-width | 1 | 1 | ok |
| States · read only · value | light | Trigger | `a7MF.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| States · read only · value | light | Trigger | `a7MF.i` | radius | 6 | 6 | ok |
| States · read only · value | light | Trigger | `a7MF.i` | background | oklch(0.9600 0.0050 258.3) | oklch(0.9605 0.0046 258.3) | ok |
| States · read only · value | light | Trigger | `a7MF.i` | outline | none | none | ok |
| States · read only · value | light | Value text | `a7MF.j` | text | React | React | ok |
| States · read only · value | light | Value text | `a7MF.j` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · read only · value | light | Value text | `a7MF.j` | font-size | 14 | 14 | ok |
| States · read only · value | light | Value text | `a7MF.j` | font-weight | 400 | 400 | ok |
| States · read only · value | light | Value text | `a7MF.j` | line-height | 21 | 21 | ok |
| States · read only · value | light | Value text | `a7MF.j` | x in trigger | 13 | 13 | ok |
| States · read only · value | light | Value text | `a7MF.j` | width | 266 | 266 | ok |
| States · read only · value | light | Indicator | `a7MF.l` | size | 16 | 16 | ok |
| States · read only · value | light | Indicator | `a7MF.l` | right inset | 13 | 13 | ok |
| States · read only · value | light | Indicator | `a7MF.l` | y in trigger | 12 | 12 | ok |
| States · read only · value | light | Indicator | `a7MF.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · read only · value | light | Indicator | `a7MF.l` | rotate | none | none | ok |
| States · read only · value | light | Clear trigger | `a7MF.o` | present | absent | absent | ok |
| States · multiple | light | Label | `a7MK.g` | text | Framework | Framework | ok |
| States · multiple | light | Label | `a7MK.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · multiple | light | Label | `a7MK.g` | font-size | 14 | 14 | ok |
| States · multiple | light | Label | `a7MK.g` | font-weight | 500 | 500 | ok |
| States · multiple | light | Label | `a7MK.g` | line-height | 21 | 21 | ok |
| States · multiple | light | Label | `a7MK.g` | font-family | Geist | Geist | ok |
| States · multiple | light | Trigger | `a7MK.i` | width | 320 | 320 | ok |
| States · multiple | light | Trigger | `a7MK.i` | height | 40 | 40 | ok |
| States · multiple | light | Trigger | `a7MK.i` | y from label (gap 8) | 29 | 29 | ok |
| States · multiple | light | Trigger | `a7MK.i` | padding-left | 12 | 12 | ok |
| States · multiple | light | Trigger | `a7MK.i` | padding-right | 40 | 40 | ok |
| States · multiple | light | Trigger | `a7MK.i` | border-width | 1 | 1 | ok |
| States · multiple | light | Trigger | `a7MK.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| States · multiple | light | Trigger | `a7MK.i` | radius | 6 | 6 | ok |
| States · multiple | light | Trigger | `a7MK.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · multiple | light | Trigger | `a7MK.i` | outline | none | none | ok |
| States · multiple | light | Value text | `a7MK.j` | text | React, Svelte | React, Svelte | ok |
| States · multiple | light | Value text | `a7MK.j` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · multiple | light | Value text | `a7MK.j` | font-size | 14 | 14 | ok |
| States · multiple | light | Value text | `a7MK.j` | font-weight | 400 | 400 | ok |
| States · multiple | light | Value text | `a7MK.j` | line-height | 21 | 21 | ok |
| States · multiple | light | Value text | `a7MK.j` | x in trigger | 13 | 13 | ok |
| States · multiple | light | Value text | `a7MK.j` | width | 266 | 266 | ok |
| States · multiple | light | Indicator | `a7MK.l` | size | 16 | 16 | ok |
| States · multiple | light | Indicator | `a7MK.l` | right inset | 13 | 13 | ok |
| States · multiple | light | Indicator | `a7MK.l` | y in trigger | 12 | 12 | ok |
| States · multiple | light | Indicator | `a7MK.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · multiple | light | Indicator | `a7MK.l` | rotate | none | none | ok |
| States · multiple | light | Clear trigger | `a7MK.o` | present | absent | absent | ok |
| States · clearable, multiple | light | Label | `a7MN.g` | text | Framework | Framework | ok |
| States · clearable, multiple | light | Label | `a7MN.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · clearable, multiple | light | Label | `a7MN.g` | font-size | 14 | 14 | ok |
| States · clearable, multiple | light | Label | `a7MN.g` | font-weight | 500 | 500 | ok |
| States · clearable, multiple | light | Label | `a7MN.g` | line-height | 21 | 21 | ok |
| States · clearable, multiple | light | Label | `a7MN.g` | font-family | Geist | Geist | ok |
| States · clearable, multiple | light | Trigger | `a7MN.i` | width | 320 | 320 | ok |
| States · clearable, multiple | light | Trigger | `a7MN.i` | height | 40 | 40 | ok |
| States · clearable, multiple | light | Trigger | `a7MN.i` | y from label (gap 8) | 29 | 29 | ok |
| States · clearable, multiple | light | Trigger | `a7MN.i` | padding-left | 12 | 12 | ok |
| States · clearable, multiple | light | Trigger | `a7MN.i` | padding-right | 64 | 64 | ok |
| States · clearable, multiple | light | Trigger | `a7MN.i` | border-width | 1 | 1 | ok |
| States · clearable, multiple | light | Trigger | `a7MN.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| States · clearable, multiple | light | Trigger | `a7MN.i` | radius | 6 | 6 | ok |
| States · clearable, multiple | light | Trigger | `a7MN.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · clearable, multiple | light | Trigger | `a7MN.i` | outline | none | none | ok |
| States · clearable, multiple | light | Value text | `a7MN.j` | text | React, Vue, Svelte, Solid | React, Vue, Svelte, Solid | ok |
| States · clearable, multiple | light | Value text | `a7MN.j` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · clearable, multiple | light | Value text | `a7MN.j` | font-size | 14 | 14 | ok |
| States · clearable, multiple | light | Value text | `a7MN.j` | font-weight | 400 | 400 | ok |
| States · clearable, multiple | light | Value text | `a7MN.j` | line-height | 21 | 21 | ok |
| States · clearable, multiple | light | Value text | `a7MN.j` | x in trigger | 13 | 13 | ok |
| States · clearable, multiple | light | Value text | `a7MN.j` | width | 242 | 242 | ok |
| States · clearable, multiple | light | Indicator | `a7MN.l` | size | 16 | 16 | ok |
| States · clearable, multiple | light | Indicator | `a7MN.l` | right inset | 13 | 13 | ok |
| States · clearable, multiple | light | Indicator | `a7MN.l` | y in trigger | 12 | 12 | ok |
| States · clearable, multiple | light | Indicator | `a7MN.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · clearable, multiple | light | Indicator | `a7MN.l` | rotate | none | none | ok |
| States · clearable, multiple | light | Clear trigger | `a7N0` | size | 24 | 24 | ok |
| States · clearable, multiple | light | Clear trigger | `a7N0` | right inset | 32 | 32 | ok |
| States · clearable, multiple | light | Clear trigger | `a7N0` | radius | 6 | 6 | ok |
| States · clearable, multiple | light | Clear trigger | `a7N0` | background | transparent | transparent | ok |
| States · clearable, multiple | light | Clear trigger | `a7N0` | icon fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · clearable, multiple | light | Clear trigger | `a7N0` | icon size | 14 | 14 | ok |
| States · clearable (before play) | light | Label | `a7MS.g` | text | Framework | Framework | ok |
| States · clearable (before play) | light | Label | `a7MS.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · clearable (before play) | light | Label | `a7MS.g` | font-size | 14 | 14 | ok |
| States · clearable (before play) | light | Label | `a7MS.g` | font-weight | 500 | 500 | ok |
| States · clearable (before play) | light | Label | `a7MS.g` | line-height | 21 | 21 | ok |
| States · clearable (before play) | light | Label | `a7MS.g` | font-family | Geist | Geist | ok |
| States · clearable (before play) | light | Trigger | `a7MS.i` | width | 320 | 320 | ok |
| States · clearable (before play) | light | Trigger | `a7MS.i` | height | 40 | 40 | ok |
| States · clearable (before play) | light | Trigger | `a7MS.i` | y from label (gap 8) | 29 | 29 | ok |
| States · clearable (before play) | light | Trigger | `a7MS.i` | padding-left | 12 | 12 | ok |
| States · clearable (before play) | light | Trigger | `a7MS.i` | padding-right | 64 | 64 | ok |
| States · clearable (before play) | light | Trigger | `a7MS.i` | border-width | 1 | 1 | ok |
| States · clearable (before play) | light | Trigger | `a7MS.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| States · clearable (before play) | light | Trigger | `a7MS.i` | radius | 6 | 6 | ok |
| States · clearable (before play) | light | Trigger | `a7MS.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · clearable (before play) | light | Trigger | `a7MS.i` | outline | none | none | ok |
| States · clearable (before play) | light | Value text | `a7MS.j` | text | Solid | Solid | ok |
| States · clearable (before play) | light | Value text | `a7MS.j` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · clearable (before play) | light | Value text | `a7MS.j` | font-size | 14 | 14 | ok |
| States · clearable (before play) | light | Value text | `a7MS.j` | font-weight | 400 | 400 | ok |
| States · clearable (before play) | light | Value text | `a7MS.j` | line-height | 21 | 21 | ok |
| States · clearable (before play) | light | Value text | `a7MS.j` | x in trigger | 13 | 13 | ok |
| States · clearable (before play) | light | Value text | `a7MS.j` | width | 242 | 242 | ok |
| States · clearable (before play) | light | Indicator | `a7MS.l` | size | 16 | 16 | ok |
| States · clearable (before play) | light | Indicator | `a7MS.l` | right inset | 13 | 13 | ok |
| States · clearable (before play) | light | Indicator | `a7MS.l` | y in trigger | 12 | 12 | ok |
| States · clearable (before play) | light | Indicator | `a7MS.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · clearable (before play) | light | Indicator | `a7MS.l` | rotate | none | none | ok |
| States · clearable (before play) | light | Clear trigger | `a7N1` | size | 24 | 24 | ok |
| States · clearable (before play) | light | Clear trigger | `a7N1` | right inset | 32 | 32 | ok |
| States · clearable (before play) | light | Clear trigger | `a7N1` | radius | 6 | 6 | ok |
| States · clearable (before play) | light | Clear trigger | `a7N1` | background | transparent | transparent | ok |
| States · clearable (before play) | light | Clear trigger | `a7N1` | icon fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · clearable (after play) | light | Label | `a7MV.g` | text | Framework | Framework | ok |
| States · clearable (after play) | light | Label | `a7MV.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| States · clearable (after play) | light | Label | `a7MV.g` | font-size | 14 | 14 | ok |
| States · clearable (after play) | light | Label | `a7MV.g` | font-weight | 500 | 500 | ok |
| States · clearable (after play) | light | Label | `a7MV.g` | line-height | 21 | 21 | ok |
| States · clearable (after play) | light | Label | `a7MV.g` | font-family | Geist | Geist | ok |
| States · clearable (after play) | light | Trigger | `a7MV.i` | width | 320 | 320 | ok |
| States · clearable (after play) | light | Trigger | `a7MV.i` | height | 40 | 40 | ok |
| States · clearable (after play) | light | Trigger | `a7MV.i` | y from label (gap 8) | 29 | 29 | ok |
| States · clearable (after play) | light | Trigger | `a7MV.i` | padding-left | 12 | 12 | ok |
| States · clearable (after play) | light | Trigger | `a7MV.i` | padding-right | 40 | 40 | ok |
| States · clearable (after play) | light | Trigger | `a7MV.i` | border-width | 1 | 1 | ok |
| States · clearable (after play) | light | Trigger | `a7MV.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| States · clearable (after play) | light | Trigger | `a7MV.i` | radius | 6 | 6 | ok |
| States · clearable (after play) | light | Trigger | `a7MV.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · clearable (after play) | light | Trigger | `a7MV.i` | outline | solid 2 | solid 2 | ok |
| States · clearable (after play) | light | Trigger | `a7MV.i` | outline-color | oklch(0.6290 0.2010 258.1) | oklch(0.6292 0.2008 258.1) | ok |
| States · clearable (after play) | light | Trigger | `a7MV.i` | outline-offset | 0 | 0 | ok |
| States · clearable (after play) | light | Value text | `a7MV.j` | text | Pick a framework | Pick a framework | ok |
| States · clearable (after play) | light | Value text | `a7MV.j` | color | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · clearable (after play) | light | Value text | `a7MV.j` | font-size | 14 | 14 | ok |
| States · clearable (after play) | light | Value text | `a7MV.j` | font-weight | 400 | 400 | ok |
| States · clearable (after play) | light | Value text | `a7MV.j` | line-height | 21 | 21 | ok |
| States · clearable (after play) | light | Value text | `a7MV.j` | x in trigger | 13 | 13 | ok |
| States · clearable (after play) | light | Value text | `a7MV.j` | width | 266 | 266 | ok |
| States · clearable (after play) | light | Indicator | `a7MV.l` | size | 16 | 16 | ok |
| States · clearable (after play) | light | Indicator | `a7MV.l` | right inset | 13 | 13 | ok |
| States · clearable (after play) | light | Indicator | `a7MV.l` | y in trigger | 12 | 12 | ok |
| States · clearable (after play) | light | Indicator | `a7MV.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · clearable (after play) | light | Indicator | `a7MV.l` | rotate | none | none | ok |
| States · clearable (after play) | light | Clear trigger | `a7MV.o` | present | absent | absent | ok |
| Sizes · sm | light | Label | `a7N6.g` | text | Framework | Framework | ok |
| Sizes · sm | light | Label | `a7N6.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Sizes · sm | light | Label | `a7N6.g` | font-size | 14 | 14 | ok |
| Sizes · sm | light | Label | `a7N6.g` | font-weight | 500 | 500 | ok |
| Sizes · sm | light | Label | `a7N6.g` | line-height | 21 | 21 | ok |
| Sizes · sm | light | Label | `a7N6.g` | font-family | Geist | Geist | ok |
| Sizes · sm | light | Trigger | `a7N6.i` | width | 320 | 320 | ok |
| Sizes · sm | light | Trigger | `a7N6.i` | height | 32 | 32 | ok |
| Sizes · sm | light | Trigger | `a7N6.i` | y from label (gap 8) | 29 | 29 | ok |
| Sizes · sm | light | Trigger | `a7N6.i` | padding-left | 8 | 8 | ok |
| Sizes · sm | light | Trigger | `a7N6.i` | padding-right | 32 | 32 | ok |
| Sizes · sm | light | Trigger | `a7N6.i` | border-width | 1 | 1 | ok |
| Sizes · sm | light | Trigger | `a7N6.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| Sizes · sm | light | Trigger | `a7N6.i` | radius | 6 | 6 | ok |
| Sizes · sm | light | Trigger | `a7N6.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Sizes · sm | light | Trigger | `a7N6.i` | outline | none | none | ok |
| Sizes · sm | light | Value text | `a7N6.j` | text | React | React | ok |
| Sizes · sm | light | Value text | `a7N6.j` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Sizes · sm | light | Value text | `a7N6.j` | font-size | 14 | 14 | ok |
| Sizes · sm | light | Value text | `a7N6.j` | font-weight | 400 | 400 | ok |
| Sizes · sm | light | Value text | `a7N6.j` | line-height | 21 | 21 | ok |
| Sizes · sm | light | Value text | `a7N6.j` | x in trigger | 9 | 9 | ok |
| Sizes · sm | light | Value text | `a7N6.j` | width | 278 | 278 | ok |
| Sizes · sm | light | Indicator | `a7N6.l` | size | 16 | 16 | ok |
| Sizes · sm | light | Indicator | `a7N6.l` | right inset | 9 | 9 | ok |
| Sizes · sm | light | Indicator | `a7N6.l` | y in trigger | 8 | 8 | ok |
| Sizes · sm | light | Indicator | `a7N6.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| Sizes · sm | light | Indicator | `a7N6.l` | rotate | none | none | ok |
| Sizes · sm | light | Clear trigger | `a7N6.o` | present | absent | absent | ok |
| Sizes · md | light | Label | `a7N9.g` | text | Framework | Framework | ok |
| Sizes · md | light | Label | `a7N9.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Sizes · md | light | Label | `a7N9.g` | font-size | 14 | 14 | ok |
| Sizes · md | light | Label | `a7N9.g` | font-weight | 500 | 500 | ok |
| Sizes · md | light | Label | `a7N9.g` | line-height | 21 | 21 | ok |
| Sizes · md | light | Label | `a7N9.g` | font-family | Geist | Geist | ok |
| Sizes · md | light | Trigger | `a7N9.i` | width | 320 | 320 | ok |
| Sizes · md | light | Trigger | `a7N9.i` | height | 40 | 40 | ok |
| Sizes · md | light | Trigger | `a7N9.i` | y from label (gap 8) | 29 | 29 | ok |
| Sizes · md | light | Trigger | `a7N9.i` | padding-left | 12 | 12 | ok |
| Sizes · md | light | Trigger | `a7N9.i` | padding-right | 40 | 40 | ok |
| Sizes · md | light | Trigger | `a7N9.i` | border-width | 1 | 1 | ok |
| Sizes · md | light | Trigger | `a7N9.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| Sizes · md | light | Trigger | `a7N9.i` | radius | 6 | 6 | ok |
| Sizes · md | light | Trigger | `a7N9.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Sizes · md | light | Trigger | `a7N9.i` | outline | none | none | ok |
| Sizes · md | light | Value text | `a7N9.j` | text | React | React | ok |
| Sizes · md | light | Value text | `a7N9.j` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Sizes · md | light | Value text | `a7N9.j` | font-size | 14 | 14 | ok |
| Sizes · md | light | Value text | `a7N9.j` | font-weight | 400 | 400 | ok |
| Sizes · md | light | Value text | `a7N9.j` | line-height | 21 | 21 | ok |
| Sizes · md | light | Value text | `a7N9.j` | x in trigger | 13 | 13 | ok |
| Sizes · md | light | Value text | `a7N9.j` | width | 266 | 266 | ok |
| Sizes · md | light | Indicator | `a7N9.l` | size | 16 | 16 | ok |
| Sizes · md | light | Indicator | `a7N9.l` | right inset | 13 | 13 | ok |
| Sizes · md | light | Indicator | `a7N9.l` | y in trigger | 12 | 12 | ok |
| Sizes · md | light | Indicator | `a7N9.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| Sizes · md | light | Indicator | `a7N9.l` | rotate | none | none | ok |
| Sizes · md | light | Clear trigger | `a7N9.o` | present | absent | absent | ok |
| Sizes · lg | light | Label | `a7NC.g` | text | Framework | Framework | ok |
| Sizes · lg | light | Label | `a7NC.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Sizes · lg | light | Label | `a7NC.g` | font-size | 14 | 14 | ok |
| Sizes · lg | light | Label | `a7NC.g` | font-weight | 500 | 500 | ok |
| Sizes · lg | light | Label | `a7NC.g` | line-height | 21 | 21 | ok |
| Sizes · lg | light | Label | `a7NC.g` | font-family | Geist | Geist | ok |
| Sizes · lg | light | Trigger | `a7NC.i` | width | 320 | 320 | ok |
| Sizes · lg | light | Trigger | `a7NC.i` | height | 48 | 48 | ok |
| Sizes · lg | light | Trigger | `a7NC.i` | y from label (gap 8) | 29 | 29 | ok |
| Sizes · lg | light | Trigger | `a7NC.i` | padding-left | 16 | 16 | ok |
| Sizes · lg | light | Trigger | `a7NC.i` | padding-right | 40 | 40 | ok |
| Sizes · lg | light | Trigger | `a7NC.i` | border-width | 1 | 1 | ok |
| Sizes · lg | light | Trigger | `a7NC.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| Sizes · lg | light | Trigger | `a7NC.i` | radius | 6 | 6 | ok |
| Sizes · lg | light | Trigger | `a7NC.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Sizes · lg | light | Trigger | `a7NC.i` | outline | none | none | ok |
| Sizes · lg | light | Value text | `a7NC.j` | text | React | React | ok |
| Sizes · lg | light | Value text | `a7NC.j` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Sizes · lg | light | Value text | `a7NC.j` | font-size | 16 | 16 | ok |
| Sizes · lg | light | Value text | `a7NC.j` | font-weight | 400 | 400 | ok |
| Sizes · lg | light | Value text | `a7NC.j` | line-height | 24 | 24 | ok |
| Sizes · lg | light | Value text | `a7NC.j` | x in trigger | 17 | 17 | ok |
| Sizes · lg | light | Value text | `a7NC.j` | width | 262 | 262 | ok |
| Sizes · lg | light | Indicator | `a7NC.l` | size | 16 | 16 | ok |
| Sizes · lg | light | Indicator | `a7NC.l` | right inset | 17 | 17 | ok |
| Sizes · lg | light | Indicator | `a7NC.l` | y in trigger | 16 | 16 | ok |
| Sizes · lg | light | Indicator | `a7NC.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| Sizes · lg | light | Indicator | `a7NC.l` | rotate | none | none | ok |
| Sizes · lg | light | Clear trigger | `a7NC.o` | present | absent | absent | ok |
| Examples · Open | light | Label | `a7OT.g` | text | Framework | Framework | ok |
| Examples · Open | light | Label | `a7OT.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · Open | light | Label | `a7OT.g` | font-size | 14 | 14 | ok |
| Examples · Open | light | Label | `a7OT.g` | font-weight | 500 | 500 | ok |
| Examples · Open | light | Label | `a7OT.g` | line-height | 21 | 21 | ok |
| Examples · Open | light | Label | `a7OT.g` | font-family | Geist | Geist | ok |
| Examples · Open | light | Trigger | `a7OT.i` | width | 320 | 320 | ok |
| Examples · Open | light | Trigger | `a7OT.i` | height | 40 | 40 | ok |
| Examples · Open | light | Trigger | `a7OT.i` | y from label (gap 8) | 29 | 29 | ok |
| Examples · Open | light | Trigger | `a7OT.i` | padding-left | 12 | 12 | ok |
| Examples · Open | light | Trigger | `a7OT.i` | padding-right | 40 | 40 | ok |
| Examples · Open | light | Trigger | `a7OT.i` | border-width | 1 | 1 | ok |
| Examples · Open | light | Trigger | `a7OT.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| Examples · Open | light | Trigger | `a7OT.i` | radius | 6 | 6 | ok |
| Examples · Open | light | Trigger | `a7OT.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Open | light | Trigger | `a7OT.i` | outline | none | none | ok |
| Examples · Open | light | Value text | `a7OT.j` | text | Vue | Vue | ok |
| Examples · Open | light | Value text | `a7OT.j` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · Open | light | Value text | `a7OT.j` | font-size | 14 | 14 | ok |
| Examples · Open | light | Value text | `a7OT.j` | font-weight | 400 | 400 | ok |
| Examples · Open | light | Value text | `a7OT.j` | line-height | 21 | 21 | ok |
| Examples · Open | light | Value text | `a7OT.j` | x in trigger | 13 | 13 | ok |
| Examples · Open | light | Value text | `a7OT.j` | width | 266 | 266 | ok |
| Examples · Open | light | Indicator | `a7OT.l` | size | 16 | 16 | ok |
| Examples · Open | light | Indicator | `a7OT.l` | right inset | 13 | 13 | ok |
| Examples · Open | light | Indicator | `a7OT.l` | y in trigger | 12 | 12 | ok |
| Examples · Open | light | Indicator | `a7OT.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| Examples · Open | light | Indicator | `a7OT.l` | rotate | 180deg | 180deg | ok |
| Examples · Open | light | Clear trigger | `a7OT.o` | present | absent | absent | ok |
| Examples · Open | light | Content | `a7OT.p` | gap below trigger | 8 | 8 | ok |
| Examples · Open | light | Content | `a7OT.p` | width | 320 | 320 | ok |
| Examples · Open | light | Content | `a7OT.p` | height | 186 | 186 | ok |
| Examples · Open | light | Content | `a7OT.p` | padding | 4 | 4 | ok |
| Examples · Open | light | Content | `a7OT.p` | radius | 8 | 8 | ok |
| Examples · Open | light | Content | `a7OT.p` | border-color | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| Examples · Open | light | Content | `a7OT.p` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Open | light | Content | `a7OT.p` | box-shadow | oklch(0.2293 0.0090 255.6 / 0.08) 0 4 8 -2, oklch(0.2293 0.0090 255.6 / 0.06) 0 2 4 -2 | oklch(0.2300 0.0090 260.0 / 0.08) 0 4 8 -2, oklch(0.2300 0.0090 260.0 / 0.06) 0 2 4 -2 | ok |
| Examples · Open | light | Content | `a7OT.p` | children | item,item,item,item,item | item,item,item,item,item | ok |
| Examples · Open | light | Item 1 | `a7OU` | width | 310 | 310 | ok |
| Examples · Open | light | Item 1 | `a7OU` | height | 32 | 32 | ok |
| Examples · Open | light | Item 1 | `a7OU` | x in content | 5 | 5 | ok |
| Examples · Open | light | Item 1 | `a7OU` | y in content | 5 | 5 | ok |
| Examples · Open | light | Item 1 | `a7OU` | background | transparent | transparent | ok |
| Examples · Open | light | Item 1 | `a7OU` | radius | 6 | 6 | ok |
| Examples · Open | light | Item 1 | `a7OU` | text color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · Open | light | Item 1 | `a7OU` | font-weight | 400 | 400 | ok |
| Examples · Open | light | Item 1 | `a7OU` | line-height | 21 | 21 | ok |
| Examples · Open | light | Item 1 | `a7OU` | check | absent | absent | ok |
| Examples · Open | light | Item 2 | `a7OV` | width | 310 | 310 | ok |
| Examples · Open | light | Item 2 | `a7OV` | height | 32 | 32 | ok |
| Examples · Open | light | Item 2 | `a7OV` | x in content | 5 | 5 | ok |
| Examples · Open | light | Item 2 | `a7OV` | y in content | 41 | 41 | ok |
| Examples · Open | light | Item 2 | `a7OV` | background | transparent | transparent | ok |
| Examples · Open | light | Item 2 | `a7OV` | radius | 6 | 6 | ok |
| Examples · Open | light | Item 2 | `a7OV` | text color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · Open | light | Item 2 | `a7OV` | font-weight | 500 | 500 | ok |
| Examples · Open | light | Item 2 | `a7OV` | line-height | 21 | 21 | ok |
| Examples · Open | light | Item 2 | `a7OV` | check size | 16 | 16 | ok |
| Examples · Open | light | Item 2 | `a7OV` | check right inset | 8 | 8 | ok |
| Examples · Open | light | Item 2 | `a7OV` | check fill | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · Open | light | Item 3 | `a7OW` | width | 310 | 310 | ok |
| Examples · Open | light | Item 3 | `a7OW` | height | 32 | 32 | ok |
| Examples · Open | light | Item 3 | `a7OW` | x in content | 5 | 5 | ok |
| Examples · Open | light | Item 3 | `a7OW` | y in content | 77 | 77 | ok |
| Examples · Open | light | Item 3 | `a7OW` | background | transparent | transparent | ok |
| Examples · Open | light | Item 3 | `a7OW` | radius | 6 | 6 | ok |
| Examples · Open | light | Item 3 | `a7OW` | text color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · Open | light | Item 3 | `a7OW` | font-weight | 400 | 400 | ok |
| Examples · Open | light | Item 3 | `a7OW` | line-height | 21 | 21 | ok |
| Examples · Open | light | Item 3 | `a7OW` | check | absent | absent | ok |
| Examples · Open | light | Item 4 | `a7OX` | width | 310 | 310 | ok |
| Examples · Open | light | Item 4 | `a7OX` | height | 32 | 32 | ok |
| Examples · Open | light | Item 4 | `a7OX` | x in content | 5 | 5 | ok |
| Examples · Open | light | Item 4 | `a7OX` | y in content | 113 | 113 | ok |
| Examples · Open | light | Item 4 | `a7OX` | background | transparent | transparent | ok |
| Examples · Open | light | Item 4 | `a7OX` | radius | 6 | 6 | ok |
| Examples · Open | light | Item 4 | `a7OX` | text color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · Open | light | Item 4 | `a7OX` | font-weight | 400 | 400 | ok |
| Examples · Open | light | Item 4 | `a7OX` | line-height | 21 | 21 | ok |
| Examples · Open | light | Item 4 | `a7OX` | check | absent | absent | ok |
| Examples · Open | light | Item 5 | `a7OY` | width | 310 | 310 | ok |
| Examples · Open | light | Item 5 | `a7OY` | height | 32 | 32 | ok |
| Examples · Open | light | Item 5 | `a7OY` | x in content | 5 | 5 | ok |
| Examples · Open | light | Item 5 | `a7OY` | y in content | 149 | 149 | ok |
| Examples · Open | light | Item 5 | `a7OY` | background | transparent | transparent | ok |
| Examples · Open | light | Item 5 | `a7OY` | radius | 6 | 6 | ok |
| Examples · Open | light | Item 5 | `a7OY` | text color | oklch(0.6870 0.0150 254.6) | oklch(0.6867 0.0155 254.6) | ok |
| Examples · Open | light | Item 5 | `a7OY` | font-weight | 400 | 400 | ok |
| Examples · Open | light | Item 5 | `a7OY` | line-height | 21 | 21 | ok |
| Examples · Open | light | Item 5 | `a7OY` | check | absent | absent | ok |
| Examples · Open, Svelte highlighted | light | Label | `a7P1.g` | text | Framework | Framework | ok |
| Examples · Open, Svelte highlighted | light | Label | `a7P1.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · Open, Svelte highlighted | light | Label | `a7P1.g` | font-size | 14 | 14 | ok |
| Examples · Open, Svelte highlighted | light | Label | `a7P1.g` | font-weight | 500 | 500 | ok |
| Examples · Open, Svelte highlighted | light | Label | `a7P1.g` | line-height | 21 | 21 | ok |
| Examples · Open, Svelte highlighted | light | Label | `a7P1.g` | font-family | Geist | Geist | ok |
| Examples · Open, Svelte highlighted | light | Trigger | `a7P1.i` | width | 320 | 320 | ok |
| Examples · Open, Svelte highlighted | light | Trigger | `a7P1.i` | height | 40 | 40 | ok |
| Examples · Open, Svelte highlighted | light | Trigger | `a7P1.i` | y from label (gap 8) | 29 | 29 | ok |
| Examples · Open, Svelte highlighted | light | Trigger | `a7P1.i` | padding-left | 12 | 12 | ok |
| Examples · Open, Svelte highlighted | light | Trigger | `a7P1.i` | padding-right | 40 | 40 | ok |
| Examples · Open, Svelte highlighted | light | Trigger | `a7P1.i` | border-width | 1 | 1 | ok |
| Examples · Open, Svelte highlighted | light | Trigger | `a7P1.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| Examples · Open, Svelte highlighted | light | Trigger | `a7P1.i` | radius | 6 | 6 | ok |
| Examples · Open, Svelte highlighted | light | Trigger | `a7P1.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Open, Svelte highlighted | light | Trigger | `a7P1.i` | outline | none | none | ok |
| Examples · Open, Svelte highlighted | light | Value text | `a7P1.j` | text | Vue | Vue | ok |
| Examples · Open, Svelte highlighted | light | Value text | `a7P1.j` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · Open, Svelte highlighted | light | Value text | `a7P1.j` | font-size | 14 | 14 | ok |
| Examples · Open, Svelte highlighted | light | Value text | `a7P1.j` | font-weight | 400 | 400 | ok |
| Examples · Open, Svelte highlighted | light | Value text | `a7P1.j` | line-height | 21 | 21 | ok |
| Examples · Open, Svelte highlighted | light | Value text | `a7P1.j` | x in trigger | 13 | 13 | ok |
| Examples · Open, Svelte highlighted | light | Value text | `a7P1.j` | width | 266 | 266 | ok |
| Examples · Open, Svelte highlighted | light | Indicator | `a7P1.l` | size | 16 | 16 | ok |
| Examples · Open, Svelte highlighted | light | Indicator | `a7P1.l` | right inset | 13 | 13 | ok |
| Examples · Open, Svelte highlighted | light | Indicator | `a7P1.l` | y in trigger | 12 | 12 | ok |
| Examples · Open, Svelte highlighted | light | Indicator | `a7P1.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| Examples · Open, Svelte highlighted | light | Indicator | `a7P1.l` | rotate | 180deg | 180deg | ok |
| Examples · Open, Svelte highlighted | light | Clear trigger | `a7P1.o` | present | absent | absent | ok |
| Examples · Open, Svelte highlighted | light | Content | `a7P1.p` | gap below trigger | 8 | 8 | ok |
| Examples · Open, Svelte highlighted | light | Content | `a7P1.p` | width | 320 | 320 | ok |
| Examples · Open, Svelte highlighted | light | Content | `a7P1.p` | height | 186 | 186 | ok |
| Examples · Open, Svelte highlighted | light | Content | `a7P1.p` | padding | 4 | 4 | ok |
| Examples · Open, Svelte highlighted | light | Content | `a7P1.p` | radius | 8 | 8 | ok |
| Examples · Open, Svelte highlighted | light | Content | `a7P1.p` | border-color | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| Examples · Open, Svelte highlighted | light | Content | `a7P1.p` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Open, Svelte highlighted | light | Content | `a7P1.p` | box-shadow | oklch(0.2293 0.0090 255.6 / 0.08) 0 4 8 -2, oklch(0.2293 0.0090 255.6 / 0.06) 0 2 4 -2 | oklch(0.2300 0.0090 260.0 / 0.08) 0 4 8 -2, oklch(0.2300 0.0090 260.0 / 0.06) 0 2 4 -2 | ok |
| Examples · Open, Svelte highlighted | light | Content | `a7P1.p` | children | item,item,item,item,item | item,item,item,item,item | ok |
| Examples · Open, Svelte highlighted | light | Item 1 | `a7P2` | width | 310 | 310 | ok |
| Examples · Open, Svelte highlighted | light | Item 1 | `a7P2` | height | 32 | 32 | ok |
| Examples · Open, Svelte highlighted | light | Item 1 | `a7P2` | x in content | 5 | 5 | ok |
| Examples · Open, Svelte highlighted | light | Item 1 | `a7P2` | y in content | 5 | 5 | ok |
| Examples · Open, Svelte highlighted | light | Item 1 | `a7P2` | background | transparent | transparent | ok |
| Examples · Open, Svelte highlighted | light | Item 1 | `a7P2` | radius | 6 | 6 | ok |
| Examples · Open, Svelte highlighted | light | Item 1 | `a7P2` | text color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · Open, Svelte highlighted | light | Item 1 | `a7P2` | font-weight | 400 | 400 | ok |
| Examples · Open, Svelte highlighted | light | Item 1 | `a7P2` | line-height | 21 | 21 | ok |
| Examples · Open, Svelte highlighted | light | Item 1 | `a7P2` | text width | 294 | 294 | ok |
| Examples · Open, Svelte highlighted | light | Item 1 | `a7P2` | check | absent | absent | ok |
| Examples · Open, Svelte highlighted | light | Item 2 | `a7P3` | width | 310 | 310 | ok |
| Examples · Open, Svelte highlighted | light | Item 2 | `a7P3` | height | 32 | 32 | ok |
| Examples · Open, Svelte highlighted | light | Item 2 | `a7P3` | x in content | 5 | 5 | ok |
| Examples · Open, Svelte highlighted | light | Item 2 | `a7P3` | y in content | 41 | 41 | ok |
| Examples · Open, Svelte highlighted | light | Item 2 | `a7P3` | background | transparent | transparent | ok |
| Examples · Open, Svelte highlighted | light | Item 2 | `a7P3` | radius | 6 | 6 | ok |
| Examples · Open, Svelte highlighted | light | Item 2 | `a7P3` | text color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · Open, Svelte highlighted | light | Item 2 | `a7P3` | font-weight | 500 | 500 | ok |
| Examples · Open, Svelte highlighted | light | Item 2 | `a7P3` | line-height | 21 | 21 | ok |
| Examples · Open, Svelte highlighted | light | Item 2 | `a7P3` | text width | 270 | 270 | ok |
| Examples · Open, Svelte highlighted | light | Item 2 | `a7P3` | check size | 16 | 16 | ok |
| Examples · Open, Svelte highlighted | light | Item 2 | `a7P3` | check right inset | 8 | 8 | ok |
| Examples · Open, Svelte highlighted | light | Item 2 | `a7P3` | check fill | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · Open, Svelte highlighted | light | Item 3 | `a7P4` | width | 310 | 310 | ok |
| Examples · Open, Svelte highlighted | light | Item 3 | `a7P4` | height | 32 | 32 | ok |
| Examples · Open, Svelte highlighted | light | Item 3 | `a7P4` | x in content | 5 | 5 | ok |
| Examples · Open, Svelte highlighted | light | Item 3 | `a7P4` | y in content | 77 | 77 | ok |
| Examples · Open, Svelte highlighted | light | Item 3 | `a7P4` | background | oklch(0.9600 0.0050 258.3) | oklch(0.9605 0.0046 258.3) | ok |
| Examples · Open, Svelte highlighted | light | Item 3 | `a7P4` | radius | 6 | 6 | ok |
| Examples · Open, Svelte highlighted | light | Item 3 | `a7P4` | text color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · Open, Svelte highlighted | light | Item 3 | `a7P4` | font-weight | 400 | 400 | ok |
| Examples · Open, Svelte highlighted | light | Item 3 | `a7P4` | line-height | 21 | 21 | ok |
| Examples · Open, Svelte highlighted | light | Item 3 | `a7P4` | text width | 294 | 294 | ok |
| Examples · Open, Svelte highlighted | light | Item 3 | `a7P4` | check | absent | absent | ok |
| Examples · Open, Svelte highlighted | light | Item 4 | `a7P5` | width | 310 | 310 | ok |
| Examples · Open, Svelte highlighted | light | Item 4 | `a7P5` | height | 32 | 32 | ok |
| Examples · Open, Svelte highlighted | light | Item 4 | `a7P5` | x in content | 5 | 5 | ok |
| Examples · Open, Svelte highlighted | light | Item 4 | `a7P5` | y in content | 113 | 113 | ok |
| Examples · Open, Svelte highlighted | light | Item 4 | `a7P5` | background | transparent | transparent | ok |
| Examples · Open, Svelte highlighted | light | Item 4 | `a7P5` | radius | 6 | 6 | ok |
| Examples · Open, Svelte highlighted | light | Item 4 | `a7P5` | text color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · Open, Svelte highlighted | light | Item 4 | `a7P5` | font-weight | 400 | 400 | ok |
| Examples · Open, Svelte highlighted | light | Item 4 | `a7P5` | line-height | 21 | 21 | ok |
| Examples · Open, Svelte highlighted | light | Item 4 | `a7P5` | text width | 294 | 294 | ok |
| Examples · Open, Svelte highlighted | light | Item 4 | `a7P5` | check | absent | absent | ok |
| Examples · Open, Svelte highlighted | light | Item 5 | `a7P6` | width | 310 | 310 | ok |
| Examples · Open, Svelte highlighted | light | Item 5 | `a7P6` | height | 32 | 32 | ok |
| Examples · Open, Svelte highlighted | light | Item 5 | `a7P6` | x in content | 5 | 5 | ok |
| Examples · Open, Svelte highlighted | light | Item 5 | `a7P6` | y in content | 149 | 149 | ok |
| Examples · Open, Svelte highlighted | light | Item 5 | `a7P6` | background | transparent | transparent | ok |
| Examples · Open, Svelte highlighted | light | Item 5 | `a7P6` | radius | 6 | 6 | ok |
| Examples · Open, Svelte highlighted | light | Item 5 | `a7P6` | text color | oklch(0.6870 0.0150 254.6) | oklch(0.6867 0.0155 254.6) | ok |
| Examples · Open, Svelte highlighted | light | Item 5 | `a7P6` | font-weight | 400 | 400 | ok |
| Examples · Open, Svelte highlighted | light | Item 5 | `a7P6` | line-height | 21 | 21 | ok |
| Examples · Open, Svelte highlighted | light | Item 5 | `a7P6` | text width | 294 | 294 | ok |
| Examples · Open, Svelte highlighted | light | Item 5 | `a7P6` | check | absent | absent | ok |
| Examples · MultipleOpen | light | Label | `a7P9.g` | text | Framework | Framework | ok |
| Examples · MultipleOpen | light | Label | `a7P9.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · MultipleOpen | light | Label | `a7P9.g` | font-size | 14 | 14 | ok |
| Examples · MultipleOpen | light | Label | `a7P9.g` | font-weight | 500 | 500 | ok |
| Examples · MultipleOpen | light | Label | `a7P9.g` | line-height | 21 | 21 | ok |
| Examples · MultipleOpen | light | Label | `a7P9.g` | font-family | Geist | Geist | ok |
| Examples · MultipleOpen | light | Trigger | `a7P9.i` | width | 320 | 320 | ok |
| Examples · MultipleOpen | light | Trigger | `a7P9.i` | height | 40 | 40 | ok |
| Examples · MultipleOpen | light | Trigger | `a7P9.i` | y from label (gap 8) | 29 | 29 | ok |
| Examples · MultipleOpen | light | Trigger | `a7P9.i` | padding-left | 12 | 12 | ok |
| Examples · MultipleOpen | light | Trigger | `a7P9.i` | padding-right | 40 | 40 | ok |
| Examples · MultipleOpen | light | Trigger | `a7P9.i` | border-width | 1 | 1 | ok |
| Examples · MultipleOpen | light | Trigger | `a7P9.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| Examples · MultipleOpen | light | Trigger | `a7P9.i` | radius | 6 | 6 | ok |
| Examples · MultipleOpen | light | Trigger | `a7P9.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · MultipleOpen | light | Trigger | `a7P9.i` | outline | none | none | ok |
| Examples · MultipleOpen | light | Value text | `a7P9.j` | text | React, Svelte | React, Svelte | ok |
| Examples · MultipleOpen | light | Value text | `a7P9.j` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · MultipleOpen | light | Value text | `a7P9.j` | font-size | 14 | 14 | ok |
| Examples · MultipleOpen | light | Value text | `a7P9.j` | font-weight | 400 | 400 | ok |
| Examples · MultipleOpen | light | Value text | `a7P9.j` | line-height | 21 | 21 | ok |
| Examples · MultipleOpen | light | Value text | `a7P9.j` | x in trigger | 13 | 13 | ok |
| Examples · MultipleOpen | light | Value text | `a7P9.j` | width | 266 | 266 | ok |
| Examples · MultipleOpen | light | Indicator | `a7P9.l` | size | 16 | 16 | ok |
| Examples · MultipleOpen | light | Indicator | `a7P9.l` | right inset | 13 | 13 | ok |
| Examples · MultipleOpen | light | Indicator | `a7P9.l` | y in trigger | 12 | 12 | ok |
| Examples · MultipleOpen | light | Indicator | `a7P9.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| Examples · MultipleOpen | light | Indicator | `a7P9.l` | rotate | 180deg | 180deg | ok |
| Examples · MultipleOpen | light | Clear trigger | `a7P9.o` | present | absent | absent | ok |
| Examples · MultipleOpen | light | Content | `a7P9.p` | gap below trigger | 8 | 8 | ok |
| Examples · MultipleOpen | light | Content | `a7P9.p` | width | 320 | 320 | ok |
| Examples · MultipleOpen | light | Content | `a7P9.p` | height | 186 | 186 | ok |
| Examples · MultipleOpen | light | Content | `a7P9.p` | padding | 4 | 4 | ok |
| Examples · MultipleOpen | light | Content | `a7P9.p` | radius | 8 | 8 | ok |
| Examples · MultipleOpen | light | Content | `a7P9.p` | border-color | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| Examples · MultipleOpen | light | Content | `a7P9.p` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · MultipleOpen | light | Content | `a7P9.p` | box-shadow | oklch(0.2293 0.0090 255.6 / 0.08) 0 4 8 -2, oklch(0.2293 0.0090 255.6 / 0.06) 0 2 4 -2 | oklch(0.2300 0.0090 260.0 / 0.08) 0 4 8 -2, oklch(0.2300 0.0090 260.0 / 0.06) 0 2 4 -2 | ok |
| Examples · MultipleOpen | light | Content | `a7P9.p` | children | item,item,item,item,item | item,item,item,item,item | ok |
| Examples · MultipleOpen | light | Item 1 | `a7PA` | width | 310 | 310 | ok |
| Examples · MultipleOpen | light | Item 1 | `a7PA` | height | 32 | 32 | ok |
| Examples · MultipleOpen | light | Item 1 | `a7PA` | x in content | 5 | 5 | ok |
| Examples · MultipleOpen | light | Item 1 | `a7PA` | y in content | 5 | 5 | ok |
| Examples · MultipleOpen | light | Item 1 | `a7PA` | background | transparent | transparent | ok |
| Examples · MultipleOpen | light | Item 1 | `a7PA` | radius | 6 | 6 | ok |
| Examples · MultipleOpen | light | Item 1 | `a7PA` | text color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · MultipleOpen | light | Item 1 | `a7PA` | font-weight | 500 | 500 | ok |
| Examples · MultipleOpen | light | Item 1 | `a7PA` | line-height | 21 | 21 | ok |
| Examples · MultipleOpen | light | Item 1 | `a7PA` | check size | 16 | 16 | ok |
| Examples · MultipleOpen | light | Item 1 | `a7PA` | check right inset | 8 | 8 | ok |
| Examples · MultipleOpen | light | Item 1 | `a7PA` | check fill | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · MultipleOpen | light | Item 2 | `a7PB` | width | 310 | 310 | ok |
| Examples · MultipleOpen | light | Item 2 | `a7PB` | height | 32 | 32 | ok |
| Examples · MultipleOpen | light | Item 2 | `a7PB` | x in content | 5 | 5 | ok |
| Examples · MultipleOpen | light | Item 2 | `a7PB` | y in content | 41 | 41 | ok |
| Examples · MultipleOpen | light | Item 2 | `a7PB` | background | transparent | transparent | ok |
| Examples · MultipleOpen | light | Item 2 | `a7PB` | radius | 6 | 6 | ok |
| Examples · MultipleOpen | light | Item 2 | `a7PB` | text color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · MultipleOpen | light | Item 2 | `a7PB` | font-weight | 400 | 400 | ok |
| Examples · MultipleOpen | light | Item 2 | `a7PB` | line-height | 21 | 21 | ok |
| Examples · MultipleOpen | light | Item 2 | `a7PB` | check | absent | absent | ok |
| Examples · MultipleOpen | light | Item 3 | `a7PC` | width | 310 | 310 | ok |
| Examples · MultipleOpen | light | Item 3 | `a7PC` | height | 32 | 32 | ok |
| Examples · MultipleOpen | light | Item 3 | `a7PC` | x in content | 5 | 5 | ok |
| Examples · MultipleOpen | light | Item 3 | `a7PC` | y in content | 77 | 77 | ok |
| Examples · MultipleOpen | light | Item 3 | `a7PC` | background | transparent | transparent | ok |
| Examples · MultipleOpen | light | Item 3 | `a7PC` | radius | 6 | 6 | ok |
| Examples · MultipleOpen | light | Item 3 | `a7PC` | text color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · MultipleOpen | light | Item 3 | `a7PC` | font-weight | 500 | 500 | ok |
| Examples · MultipleOpen | light | Item 3 | `a7PC` | line-height | 21 | 21 | ok |
| Examples · MultipleOpen | light | Item 3 | `a7PC` | check size | 16 | 16 | ok |
| Examples · MultipleOpen | light | Item 3 | `a7PC` | check right inset | 8 | 8 | ok |
| Examples · MultipleOpen | light | Item 3 | `a7PC` | check fill | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · MultipleOpen | light | Item 4 | `a7PD` | width | 310 | 310 | ok |
| Examples · MultipleOpen | light | Item 4 | `a7PD` | height | 32 | 32 | ok |
| Examples · MultipleOpen | light | Item 4 | `a7PD` | x in content | 5 | 5 | ok |
| Examples · MultipleOpen | light | Item 4 | `a7PD` | y in content | 113 | 113 | ok |
| Examples · MultipleOpen | light | Item 4 | `a7PD` | background | transparent | transparent | ok |
| Examples · MultipleOpen | light | Item 4 | `a7PD` | radius | 6 | 6 | ok |
| Examples · MultipleOpen | light | Item 4 | `a7PD` | text color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · MultipleOpen | light | Item 4 | `a7PD` | font-weight | 400 | 400 | ok |
| Examples · MultipleOpen | light | Item 4 | `a7PD` | line-height | 21 | 21 | ok |
| Examples · MultipleOpen | light | Item 4 | `a7PD` | check | absent | absent | ok |
| Examples · MultipleOpen | light | Item 5 | `a7PE` | width | 310 | 310 | ok |
| Examples · MultipleOpen | light | Item 5 | `a7PE` | height | 32 | 32 | ok |
| Examples · MultipleOpen | light | Item 5 | `a7PE` | x in content | 5 | 5 | ok |
| Examples · MultipleOpen | light | Item 5 | `a7PE` | y in content | 149 | 149 | ok |
| Examples · MultipleOpen | light | Item 5 | `a7PE` | background | transparent | transparent | ok |
| Examples · MultipleOpen | light | Item 5 | `a7PE` | radius | 6 | 6 | ok |
| Examples · MultipleOpen | light | Item 5 | `a7PE` | text color | oklch(0.6870 0.0150 254.6) | oklch(0.6867 0.0155 254.6) | ok |
| Examples · MultipleOpen | light | Item 5 | `a7PE` | font-weight | 400 | 400 | ok |
| Examples · MultipleOpen | light | Item 5 | `a7PE` | line-height | 21 | 21 | ok |
| Examples · MultipleOpen | light | Item 5 | `a7PE` | check | absent | absent | ok |
| Examples · Grouped | light | Label | `a7PI.g` | text | Preset | Preset | ok |
| Examples · Grouped | light | Label | `a7PI.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · Grouped | light | Label | `a7PI.g` | font-size | 14 | 14 | ok |
| Examples · Grouped | light | Label | `a7PI.g` | font-weight | 500 | 500 | ok |
| Examples · Grouped | light | Label | `a7PI.g` | line-height | 21 | 21 | ok |
| Examples · Grouped | light | Label | `a7PI.g` | font-family | Geist | Geist | ok |
| Examples · Grouped | light | Trigger | `a7PI.i` | width | 320 | 320 | ok |
| Examples · Grouped | light | Trigger | `a7PI.i` | height | 40 | 40 | ok |
| Examples · Grouped | light | Trigger | `a7PI.i` | y from label (gap 8) | 29 | 29 | ok |
| Examples · Grouped | light | Trigger | `a7PI.i` | padding-left | 12 | 12 | ok |
| Examples · Grouped | light | Trigger | `a7PI.i` | padding-right | 40 | 40 | ok |
| Examples · Grouped | light | Trigger | `a7PI.i` | border-width | 1 | 1 | ok |
| Examples · Grouped | light | Trigger | `a7PI.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| Examples · Grouped | light | Trigger | `a7PI.i` | radius | 6 | 6 | ok |
| Examples · Grouped | light | Trigger | `a7PI.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Grouped | light | Trigger | `a7PI.i` | outline | none | none | ok |
| Examples · Grouped | light | Value text | `a7PI.j` | text | Pick a preset | Pick a preset | ok |
| Examples · Grouped | light | Value text | `a7PI.j` | color | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| Examples · Grouped | light | Value text | `a7PI.j` | font-size | 14 | 14 | ok |
| Examples · Grouped | light | Value text | `a7PI.j` | font-weight | 400 | 400 | ok |
| Examples · Grouped | light | Value text | `a7PI.j` | line-height | 21 | 21 | ok |
| Examples · Grouped | light | Value text | `a7PI.j` | x in trigger | 13 | 13 | ok |
| Examples · Grouped | light | Value text | `a7PI.j` | width | 266 | 266 | ok |
| Examples · Grouped | light | Indicator | `a7PI.l` | size | 16 | 16 | ok |
| Examples · Grouped | light | Indicator | `a7PI.l` | right inset | 13 | 13 | ok |
| Examples · Grouped | light | Indicator | `a7PI.l` | y in trigger | 12 | 12 | ok |
| Examples · Grouped | light | Indicator | `a7PI.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| Examples · Grouped | light | Indicator | `a7PI.l` | rotate | 180deg | 180deg | ok |
| Examples · Grouped | light | Clear trigger | `a7PI.o` | present | absent | absent | ok |
| Examples · Grouped | light | Content | `a7PI.p` | gap below trigger | 8 | 8 | ok |
| Examples · Grouped | light | Content | `a7PI.p` | width | 320 | 320 | ok |
| Examples · Grouped | light | Content | `a7PI.p` | height | 210 | 210 | ok |
| Examples · Grouped | light | Content | `a7PI.p` | padding | 4 | 4 | ok |
| Examples · Grouped | light | Content | `a7PI.p` | radius | 8 | 8 | ok |
| Examples · Grouped | light | Content | `a7PI.p` | border-color | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| Examples · Grouped | light | Content | `a7PI.p` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Grouped | light | Content | `a7PI.p` | box-shadow | oklch(0.2293 0.0090 255.6 / 0.08) 0 4 8 -2, oklch(0.2293 0.0090 255.6 / 0.06) 0 2 4 -2 | oklch(0.2300 0.0090 260.0 / 0.08) 0 4 8 -2, oklch(0.2300 0.0090 260.0 / 0.06) 0 2 4 -2 | ok |
| Examples · Grouped | light | Content | `a7PI.p` | children | glabel,item,item,glabel,item,item | glabel,item,item,glabel,item,item | ok |
| Examples · Grouped | light | Group label 1 | `a7PT` | height | 26 | 26 | ok |
| Examples · Grouped | light | Group label 1 | `a7PT` | x in content | 5 | 5 | ok |
| Examples · Grouped | light | Group label 1 | `a7PT` | y in content | 5 | 5 | ok |
| Examples · Grouped | light | Group label 1 | `a7PT` | color | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| Examples · Grouped | light | Group label 1 | `a7PT` | font-size | 12 | 12 | ok |
| Examples · Grouped | light | Group label 1 | `a7PT` | font-weight | 500 | 500 | ok |
| Examples · Grouped | light | Group label 1 | `a7PT` | line-height | 18 | 18 | ok |
| Examples · Grouped | light | Item 2 | `a7PU` | width | 310 | 310 | ok |
| Examples · Grouped | light | Item 2 | `a7PU` | height | 32 | 32 | ok |
| Examples · Grouped | light | Item 2 | `a7PU` | x in content | 5 | 5 | ok |
| Examples · Grouped | light | Item 2 | `a7PU` | y in content | 35 | 35 | ok |
| Examples · Grouped | light | Item 2 | `a7PU` | background | transparent | transparent | ok |
| Examples · Grouped | light | Item 2 | `a7PU` | radius | 6 | 6 | ok |
| Examples · Grouped | light | Item 2 | `a7PU` | text color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · Grouped | light | Item 2 | `a7PU` | font-weight | 400 | 400 | ok |
| Examples · Grouped | light | Item 2 | `a7PU` | line-height | 21 | 21 | ok |
| Examples · Grouped | light | Item 2 | `a7PU` | check | absent | absent | ok |
| Examples · Grouped | light | Item 3 | `a7PV` | width | 310 | 310 | ok |
| Examples · Grouped | light | Item 3 | `a7PV` | height | 32 | 32 | ok |
| Examples · Grouped | light | Item 3 | `a7PV` | x in content | 5 | 5 | ok |
| Examples · Grouped | light | Item 3 | `a7PV` | y in content | 71 | 71 | ok |
| Examples · Grouped | light | Item 3 | `a7PV` | background | transparent | transparent | ok |
| Examples · Grouped | light | Item 3 | `a7PV` | radius | 6 | 6 | ok |
| Examples · Grouped | light | Item 3 | `a7PV` | text color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · Grouped | light | Item 3 | `a7PV` | font-weight | 400 | 400 | ok |
| Examples · Grouped | light | Item 3 | `a7PV` | line-height | 21 | 21 | ok |
| Examples · Grouped | light | Item 3 | `a7PV` | check | absent | absent | ok |
| Examples · Grouped | light | Group label 4 | `a7PW` | height | 26 | 26 | ok |
| Examples · Grouped | light | Group label 4 | `a7PW` | x in content | 5 | 5 | ok |
| Examples · Grouped | light | Group label 4 | `a7PW` | y in content | 107 | 107 | ok |
| Examples · Grouped | light | Group label 4 | `a7PW` | color | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| Examples · Grouped | light | Group label 4 | `a7PW` | font-size | 12 | 12 | ok |
| Examples · Grouped | light | Group label 4 | `a7PW` | font-weight | 500 | 500 | ok |
| Examples · Grouped | light | Group label 4 | `a7PW` | line-height | 18 | 18 | ok |
| Examples · Grouped | light | Item 5 | `a7PX` | width | 310 | 310 | ok |
| Examples · Grouped | light | Item 5 | `a7PX` | height | 32 | 32 | ok |
| Examples · Grouped | light | Item 5 | `a7PX` | x in content | 5 | 5 | ok |
| Examples · Grouped | light | Item 5 | `a7PX` | y in content | 137 | 137 | ok |
| Examples · Grouped | light | Item 5 | `a7PX` | background | transparent | transparent | ok |
| Examples · Grouped | light | Item 5 | `a7PX` | radius | 6 | 6 | ok |
| Examples · Grouped | light | Item 5 | `a7PX` | text color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · Grouped | light | Item 5 | `a7PX` | font-weight | 400 | 400 | ok |
| Examples · Grouped | light | Item 5 | `a7PX` | line-height | 21 | 21 | ok |
| Examples · Grouped | light | Item 5 | `a7PX` | check | absent | absent | ok |
| Examples · Grouped | light | Item 6 | `a7PY` | width | 310 | 310 | ok |
| Examples · Grouped | light | Item 6 | `a7PY` | height | 32 | 32 | ok |
| Examples · Grouped | light | Item 6 | `a7PY` | x in content | 5 | 5 | ok |
| Examples · Grouped | light | Item 6 | `a7PY` | y in content | 173 | 173 | ok |
| Examples · Grouped | light | Item 6 | `a7PY` | background | transparent | transparent | ok |
| Examples · Grouped | light | Item 6 | `a7PY` | radius | 6 | 6 | ok |
| Examples · Grouped | light | Item 6 | `a7PY` | text color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · Grouped | light | Item 6 | `a7PY` | font-weight | 400 | 400 | ok |
| Examples · Grouped | light | Item 6 | `a7PY` | line-height | 21 | 21 | ok |
| Examples · Grouped | light | Item 6 | `a7PY` | check | absent | absent | ok |
| Examples · Default (after play) | light | Label | `a7PL.g` | text | Framework | Framework | ok |
| Examples · Default (after play) | light | Label | `a7PL.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · Default (after play) | light | Label | `a7PL.g` | font-size | 14 | 14 | ok |
| Examples · Default (after play) | light | Label | `a7PL.g` | font-weight | 500 | 500 | ok |
| Examples · Default (after play) | light | Label | `a7PL.g` | line-height | 21 | 21 | ok |
| Examples · Default (after play) | light | Label | `a7PL.g` | font-family | Geist | Geist | ok |
| Examples · Default (after play) | light | Trigger | `a7PL.i` | width | 320 | 320 | ok |
| Examples · Default (after play) | light | Trigger | `a7PL.i` | height | 40 | 40 | ok |
| Examples · Default (after play) | light | Trigger | `a7PL.i` | y from label (gap 8) | 29 | 29 | ok |
| Examples · Default (after play) | light | Trigger | `a7PL.i` | padding-left | 12 | 12 | ok |
| Examples · Default (after play) | light | Trigger | `a7PL.i` | padding-right | 40 | 40 | ok |
| Examples · Default (after play) | light | Trigger | `a7PL.i` | border-width | 1 | 1 | ok |
| Examples · Default (after play) | light | Trigger | `a7PL.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| Examples · Default (after play) | light | Trigger | `a7PL.i` | radius | 6 | 6 | ok |
| Examples · Default (after play) | light | Trigger | `a7PL.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Default (after play) | light | Trigger | `a7PL.i` | outline | solid 2 | solid 2 | ok |
| Examples · Default (after play) | light | Trigger | `a7PL.i` | outline-color | oklch(0.6290 0.2010 258.1) | oklch(0.6292 0.2008 258.1) | ok |
| Examples · Default (after play) | light | Trigger | `a7PL.i` | outline-offset | 0 | 0 | ok |
| Examples · Default (after play) | light | Value text | `a7PL.j` | text | Svelte | Svelte | ok |
| Examples · Default (after play) | light | Value text | `a7PL.j` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · Default (after play) | light | Value text | `a7PL.j` | font-size | 14 | 14 | ok |
| Examples · Default (after play) | light | Value text | `a7PL.j` | font-weight | 400 | 400 | ok |
| Examples · Default (after play) | light | Value text | `a7PL.j` | line-height | 21 | 21 | ok |
| Examples · Default (after play) | light | Value text | `a7PL.j` | x in trigger | 13 | 13 | ok |
| Examples · Default (after play) | light | Value text | `a7PL.j` | width | 266 | 266 | ok |
| Examples · Default (after play) | light | Indicator | `a7PL.l` | size | 16 | 16 | ok |
| Examples · Default (after play) | light | Indicator | `a7PL.l` | right inset | 13 | 13 | ok |
| Examples · Default (after play) | light | Indicator | `a7PL.l` | y in trigger | 12 | 12 | ok |
| Examples · Default (after play) | light | Indicator | `a7PL.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| Examples · Default (after play) | light | Indicator | `a7PL.l` | rotate | none | none | ok |
| Examples · Default (after play) | light | Clear trigger | `a7PL.o` | present | absent | absent | ok |
| Examples · WithField | light | Label | `a7PO.g` | text | Framework | Framework | ok |
| Examples · WithField | light | Label | `a7PO.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · WithField | light | Label | `a7PO.g` | font-size | 14 | 14 | ok |
| Examples · WithField | light | Label | `a7PO.g` | font-weight | 500 | 500 | ok |
| Examples · WithField | light | Label | `a7PO.g` | line-height | 21 | 21 | ok |
| Examples · WithField | light | Label | `a7PO.g` | font-family | Geist | Geist | ok |
| Examples · WithField | light | Trigger | `a7PO.i` | width | 320 | 320 | ok |
| Examples · WithField | light | Trigger | `a7PO.i` | height | 40 | 40 | ok |
| Examples · WithField | light | Trigger | `a7PO.i` | y from label (gap 8) | 29 | 29 | ok |
| Examples · WithField | light | Trigger | `a7PO.i` | padding-left | 12 | 12 | ok |
| Examples · WithField | light | Trigger | `a7PO.i` | padding-right | 40 | 40 | ok |
| Examples · WithField | light | Trigger | `a7PO.i` | border-width | 1 | 1 | ok |
| Examples · WithField | light | Trigger | `a7PO.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| Examples · WithField | light | Trigger | `a7PO.i` | radius | 6 | 6 | ok |
| Examples · WithField | light | Trigger | `a7PO.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · WithField | light | Trigger | `a7PO.i` | outline | none | none | ok |
| Examples · WithField | light | Value text | `a7PO.j` | text | Pick a framework | Pick a framework | ok |
| Examples · WithField | light | Value text | `a7PO.j` | color | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| Examples · WithField | light | Value text | `a7PO.j` | font-size | 14 | 14 | ok |
| Examples · WithField | light | Value text | `a7PO.j` | font-weight | 400 | 400 | ok |
| Examples · WithField | light | Value text | `a7PO.j` | line-height | 21 | 21 | ok |
| Examples · WithField | light | Value text | `a7PO.j` | x in trigger | 13 | 13 | ok |
| Examples · WithField | light | Value text | `a7PO.j` | width | 266 | 266 | ok |
| Examples · WithField | light | Indicator | `a7PO.l` | size | 16 | 16 | ok |
| Examples · WithField | light | Indicator | `a7PO.l` | right inset | 13 | 13 | ok |
| Examples · WithField | light | Indicator | `a7PO.l` | y in trigger | 12 | 12 | ok |
| Examples · WithField | light | Indicator | `a7PO.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| Examples · WithField | light | Indicator | `a7PO.l` | rotate | none | none | ok |
| Examples · WithField | light | Clear trigger | `a7PO.o` | present | absent | absent | ok |
| Examples · WithFieldInvalid | light | Label | `a7R0.g` | text | Framework | Framework | ok |
| Examples · WithFieldInvalid | light | Label | `a7R0.g` | color | oklch(0.2290 0.0090 255.6) | oklch(0.2293 0.0090 255.6) | ok |
| Examples · WithFieldInvalid | light | Label | `a7R0.g` | font-size | 14 | 14 | ok |
| Examples · WithFieldInvalid | light | Label | `a7R0.g` | font-weight | 500 | 500 | ok |
| Examples · WithFieldInvalid | light | Label | `a7R0.g` | line-height | 21 | 21 | ok |
| Examples · WithFieldInvalid | light | Label | `a7R0.g` | font-family | Geist | Geist | ok |
| Examples · WithFieldInvalid | light | Trigger | `a7R0.i` | width | 320 | 320 | ok |
| Examples · WithFieldInvalid | light | Trigger | `a7R0.i` | height | 40 | 40 | ok |
| Examples · WithFieldInvalid | light | Trigger | `a7R0.i` | y from label (gap 8) | 29 | 29 | ok |
| Examples · WithFieldInvalid | light | Trigger | `a7R0.i` | padding-left | 12 | 12 | ok |
| Examples · WithFieldInvalid | light | Trigger | `a7R0.i` | padding-right | 40 | 40 | ok |
| Examples · WithFieldInvalid | light | Trigger | `a7R0.i` | border-width | 1 | 1 | ok |
| Examples · WithFieldInvalid | light | Trigger | `a7R0.i` | border-color | oklch(0.5320 0.2000 25.1) | oklch(0.5316 0.2004 25.1) | ok |
| Examples · WithFieldInvalid | light | Trigger | `a7R0.i` | radius | 6 | 6 | ok |
| Examples · WithFieldInvalid | light | Trigger | `a7R0.i` | background | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · WithFieldInvalid | light | Trigger | `a7R0.i` | outline | none | none | ok |
| Examples · WithFieldInvalid | light | Value text | `a7R0.j` | text | Pick a framework | Pick a framework | ok |
| Examples · WithFieldInvalid | light | Value text | `a7R0.j` | color | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| Examples · WithFieldInvalid | light | Value text | `a7R0.j` | font-size | 14 | 14 | ok |
| Examples · WithFieldInvalid | light | Value text | `a7R0.j` | font-weight | 400 | 400 | ok |
| Examples · WithFieldInvalid | light | Value text | `a7R0.j` | line-height | 21 | 21 | ok |
| Examples · WithFieldInvalid | light | Value text | `a7R0.j` | x in trigger | 13 | 13 | ok |
| Examples · WithFieldInvalid | light | Value text | `a7R0.j` | width | 266 | 266 | ok |
| Examples · WithFieldInvalid | light | Indicator | `a7R0.l` | size | 16 | 16 | ok |
| Examples · WithFieldInvalid | light | Indicator | `a7R0.l` | right inset | 13 | 13 | ok |
| Examples · WithFieldInvalid | light | Indicator | `a7R0.l` | y in trigger | 12 | 12 | ok |
| Examples · WithFieldInvalid | light | Indicator | `a7R0.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| Examples · WithFieldInvalid | light | Indicator | `a7R0.l` | rotate | none | none | ok |
| Examples · WithFieldInvalid | light | Clear trigger | `a7R0.o` | present | absent | absent | ok |
| States · rest · placeholder | dark | Label | `a7Y6.g` | text | Framework | Framework | ok |
| States · rest · placeholder | dark | Label | `a7Y6.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · rest · placeholder | dark | Label | `a7Y6.g` | font-size | 14 | 14 | ok |
| States · rest · placeholder | dark | Label | `a7Y6.g` | font-weight | 500 | 500 | ok |
| States · rest · placeholder | dark | Label | `a7Y6.g` | line-height | 21 | 21 | ok |
| States · rest · placeholder | dark | Label | `a7Y6.g` | font-family | Geist | Geist | ok |
| States · rest · placeholder | dark | Trigger | `a7Y6.i` | width | 320 | 320 | ok |
| States · rest · placeholder | dark | Trigger | `a7Y6.i` | height | 40 | 40 | ok |
| States · rest · placeholder | dark | Trigger | `a7Y6.i` | y from label (gap 8) | 29 | 29 | ok |
| States · rest · placeholder | dark | Trigger | `a7Y6.i` | padding-left | 12 | 12 | ok |
| States · rest · placeholder | dark | Trigger | `a7Y6.i` | padding-right | 40 | 40 | ok |
| States · rest · placeholder | dark | Trigger | `a7Y6.i` | border-width | 1 | 1 | ok |
| States · rest · placeholder | dark | Trigger | `a7Y6.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| States · rest · placeholder | dark | Trigger | `a7Y6.i` | radius | 6 | 6 | ok |
| States · rest · placeholder | dark | Trigger | `a7Y6.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| States · rest · placeholder | dark | Trigger | `a7Y6.i` | outline | none | none | ok |
| States · rest · placeholder | dark | Value text | `a7Y6.j` | text | Pick a framework | Pick a framework | ok |
| States · rest · placeholder | dark | Value text | `a7Y6.j` | color | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · rest · placeholder | dark | Value text | `a7Y6.j` | font-size | 14 | 14 | ok |
| States · rest · placeholder | dark | Value text | `a7Y6.j` | font-weight | 400 | 400 | ok |
| States · rest · placeholder | dark | Value text | `a7Y6.j` | line-height | 21 | 21 | ok |
| States · rest · placeholder | dark | Value text | `a7Y6.j` | x in trigger | 13 | 13 | ok |
| States · rest · placeholder | dark | Value text | `a7Y6.j` | width | 266 | 266 | ok |
| States · rest · placeholder | dark | Indicator | `a7Y6.l` | size | 16 | 16 | ok |
| States · rest · placeholder | dark | Indicator | `a7Y6.l` | right inset | 13 | 13 | ok |
| States · rest · placeholder | dark | Indicator | `a7Y6.l` | y in trigger | 12 | 12 | ok |
| States · rest · placeholder | dark | Indicator | `a7Y6.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · rest · placeholder | dark | Indicator | `a7Y6.l` | rotate | none | none | ok |
| States · rest · placeholder | dark | Clear trigger | `a7Y6.o` | present | absent | absent | ok |
| States · rest · value | dark | Label | `a7Y3.g` | text | Framework | Framework | ok |
| States · rest · value | dark | Label | `a7Y3.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · rest · value | dark | Label | `a7Y3.g` | font-size | 14 | 14 | ok |
| States · rest · value | dark | Label | `a7Y3.g` | font-weight | 500 | 500 | ok |
| States · rest · value | dark | Label | `a7Y3.g` | line-height | 21 | 21 | ok |
| States · rest · value | dark | Label | `a7Y3.g` | font-family | Geist | Geist | ok |
| States · rest · value | dark | Trigger | `a7Y3.i` | width | 320 | 320 | ok |
| States · rest · value | dark | Trigger | `a7Y3.i` | height | 40 | 40 | ok |
| States · rest · value | dark | Trigger | `a7Y3.i` | y from label (gap 8) | 29 | 29 | ok |
| States · rest · value | dark | Trigger | `a7Y3.i` | padding-left | 12 | 12 | ok |
| States · rest · value | dark | Trigger | `a7Y3.i` | padding-right | 40 | 40 | ok |
| States · rest · value | dark | Trigger | `a7Y3.i` | border-width | 1 | 1 | ok |
| States · rest · value | dark | Trigger | `a7Y3.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| States · rest · value | dark | Trigger | `a7Y3.i` | radius | 6 | 6 | ok |
| States · rest · value | dark | Trigger | `a7Y3.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| States · rest · value | dark | Trigger | `a7Y3.i` | outline | none | none | ok |
| States · rest · value | dark | Value text | `a7Y3.j` | text | React | React | ok |
| States · rest · value | dark | Value text | `a7Y3.j` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · rest · value | dark | Value text | `a7Y3.j` | font-size | 14 | 14 | ok |
| States · rest · value | dark | Value text | `a7Y3.j` | font-weight | 400 | 400 | ok |
| States · rest · value | dark | Value text | `a7Y3.j` | line-height | 21 | 21 | ok |
| States · rest · value | dark | Value text | `a7Y3.j` | x in trigger | 13 | 13 | ok |
| States · rest · value | dark | Value text | `a7Y3.j` | width | 266 | 266 | ok |
| States · rest · value | dark | Indicator | `a7Y3.l` | size | 16 | 16 | ok |
| States · rest · value | dark | Indicator | `a7Y3.l` | right inset | 13 | 13 | ok |
| States · rest · value | dark | Indicator | `a7Y3.l` | y in trigger | 12 | 12 | ok |
| States · rest · value | dark | Indicator | `a7Y3.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · rest · value | dark | Indicator | `a7Y3.l` | rotate | none | none | ok |
| States · rest · value | dark | Clear trigger | `a7Y3.o` | present | absent | absent | ok |
| States · hover · placeholder | dark | Label | `a7XY.g` | text | Framework | Framework | ok |
| States · hover · placeholder | dark | Label | `a7XY.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · hover · placeholder | dark | Label | `a7XY.g` | font-size | 14 | 14 | ok |
| States · hover · placeholder | dark | Label | `a7XY.g` | font-weight | 500 | 500 | ok |
| States · hover · placeholder | dark | Label | `a7XY.g` | line-height | 21 | 21 | ok |
| States · hover · placeholder | dark | Label | `a7XY.g` | font-family | Geist | Geist | ok |
| States · hover · placeholder | dark | Trigger | `a7XY.i` | width | 320 | 320 | ok |
| States · hover · placeholder | dark | Trigger | `a7XY.i` | height | 40 | 40 | ok |
| States · hover · placeholder | dark | Trigger | `a7XY.i` | y from label (gap 8) | 29 | 29 | ok |
| States · hover · placeholder | dark | Trigger | `a7XY.i` | padding-left | 12 | 12 | ok |
| States · hover · placeholder | dark | Trigger | `a7XY.i` | padding-right | 40 | 40 | ok |
| States · hover · placeholder | dark | Trigger | `a7XY.i` | border-width | 1 | 1 | ok |
| States · hover · placeholder | dark | Trigger | `a7XY.i` | border-color | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · hover · placeholder | dark | Trigger | `a7XY.i` | radius | 6 | 6 | ok |
| States · hover · placeholder | dark | Trigger | `a7XY.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| States · hover · placeholder | dark | Trigger | `a7XY.i` | outline | none | none | ok |
| States · hover · placeholder | dark | Value text | `a7XY.j` | text | Pick a framework | Pick a framework | ok |
| States · hover · placeholder | dark | Value text | `a7XY.j` | color | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · hover · placeholder | dark | Value text | `a7XY.j` | font-size | 14 | 14 | ok |
| States · hover · placeholder | dark | Value text | `a7XY.j` | font-weight | 400 | 400 | ok |
| States · hover · placeholder | dark | Value text | `a7XY.j` | line-height | 21 | 21 | ok |
| States · hover · placeholder | dark | Value text | `a7XY.j` | x in trigger | 13 | 13 | ok |
| States · hover · placeholder | dark | Value text | `a7XY.j` | width | 266 | 266 | ok |
| States · hover · placeholder | dark | Indicator | `a7XY.l` | size | 16 | 16 | ok |
| States · hover · placeholder | dark | Indicator | `a7XY.l` | right inset | 13 | 13 | ok |
| States · hover · placeholder | dark | Indicator | `a7XY.l` | y in trigger | 12 | 12 | ok |
| States · hover · placeholder | dark | Indicator | `a7XY.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · hover · placeholder | dark | Indicator | `a7XY.l` | rotate | none | none | ok |
| States · hover · placeholder | dark | Clear trigger | `a7XY.o` | present | absent | absent | ok |
| States · hover · value | dark | Label | `a7XV.g` | text | Framework | Framework | ok |
| States · hover · value | dark | Label | `a7XV.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · hover · value | dark | Label | `a7XV.g` | font-size | 14 | 14 | ok |
| States · hover · value | dark | Label | `a7XV.g` | font-weight | 500 | 500 | ok |
| States · hover · value | dark | Label | `a7XV.g` | line-height | 21 | 21 | ok |
| States · hover · value | dark | Label | `a7XV.g` | font-family | Geist | Geist | ok |
| States · hover · value | dark | Trigger | `a7XV.i` | width | 320 | 320 | ok |
| States · hover · value | dark | Trigger | `a7XV.i` | height | 40 | 40 | ok |
| States · hover · value | dark | Trigger | `a7XV.i` | y from label (gap 8) | 29 | 29 | ok |
| States · hover · value | dark | Trigger | `a7XV.i` | padding-left | 12 | 12 | ok |
| States · hover · value | dark | Trigger | `a7XV.i` | padding-right | 40 | 40 | ok |
| States · hover · value | dark | Trigger | `a7XV.i` | border-width | 1 | 1 | ok |
| States · hover · value | dark | Trigger | `a7XV.i` | border-color | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · hover · value | dark | Trigger | `a7XV.i` | radius | 6 | 6 | ok |
| States · hover · value | dark | Trigger | `a7XV.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| States · hover · value | dark | Trigger | `a7XV.i` | outline | none | none | ok |
| States · hover · value | dark | Value text | `a7XV.j` | text | React | React | ok |
| States · hover · value | dark | Value text | `a7XV.j` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · hover · value | dark | Value text | `a7XV.j` | font-size | 14 | 14 | ok |
| States · hover · value | dark | Value text | `a7XV.j` | font-weight | 400 | 400 | ok |
| States · hover · value | dark | Value text | `a7XV.j` | line-height | 21 | 21 | ok |
| States · hover · value | dark | Value text | `a7XV.j` | x in trigger | 13 | 13 | ok |
| States · hover · value | dark | Value text | `a7XV.j` | width | 266 | 266 | ok |
| States · hover · value | dark | Indicator | `a7XV.l` | size | 16 | 16 | ok |
| States · hover · value | dark | Indicator | `a7XV.l` | right inset | 13 | 13 | ok |
| States · hover · value | dark | Indicator | `a7XV.l` | y in trigger | 12 | 12 | ok |
| States · hover · value | dark | Indicator | `a7XV.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · hover · value | dark | Indicator | `a7XV.l` | rotate | none | none | ok |
| States · hover · value | dark | Clear trigger | `a7XV.o` | present | absent | absent | ok |
| States · focus-visible · placeholder | dark | Label | `a7XQ.g` | text | Framework | Framework | ok |
| States · focus-visible · placeholder | dark | Label | `a7XQ.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · focus-visible · placeholder | dark | Label | `a7XQ.g` | font-size | 14 | 14 | ok |
| States · focus-visible · placeholder | dark | Label | `a7XQ.g` | font-weight | 500 | 500 | ok |
| States · focus-visible · placeholder | dark | Label | `a7XQ.g` | line-height | 21 | 21 | ok |
| States · focus-visible · placeholder | dark | Label | `a7XQ.g` | font-family | Geist | Geist | ok |
| States · focus-visible · placeholder | dark | Trigger | `a7XQ.i` | width | 320 | 320 | ok |
| States · focus-visible · placeholder | dark | Trigger | `a7XQ.i` | height | 40 | 40 | ok |
| States · focus-visible · placeholder | dark | Trigger | `a7XQ.i` | y from label (gap 8) | 29 | 29 | ok |
| States · focus-visible · placeholder | dark | Trigger | `a7XQ.i` | padding-left | 12 | 12 | ok |
| States · focus-visible · placeholder | dark | Trigger | `a7XQ.i` | padding-right | 40 | 40 | ok |
| States · focus-visible · placeholder | dark | Trigger | `a7XQ.i` | border-width | 1 | 1 | ok |
| States · focus-visible · placeholder | dark | Trigger | `a7XQ.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| States · focus-visible · placeholder | dark | Trigger | `a7XQ.i` | radius | 6 | 6 | ok |
| States · focus-visible · placeholder | dark | Trigger | `a7XQ.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| States · focus-visible · placeholder | dark | Trigger | `a7XQ.i` | outline | solid 2 | solid 2 | ok |
| States · focus-visible · placeholder | dark | Trigger | `a7XQ.i` | outline-color | oklch(0.7300 0.1410 258.0) | oklch(0.7300 0.1410 258.0) | ok |
| States · focus-visible · placeholder | dark | Trigger | `a7XQ.i` | outline-offset | 0 | 0 | ok |
| States · focus-visible · placeholder | dark | Value text | `a7XQ.j` | text | Pick a framework | Pick a framework | ok |
| States · focus-visible · placeholder | dark | Value text | `a7XQ.j` | color | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · focus-visible · placeholder | dark | Value text | `a7XQ.j` | font-size | 14 | 14 | ok |
| States · focus-visible · placeholder | dark | Value text | `a7XQ.j` | font-weight | 400 | 400 | ok |
| States · focus-visible · placeholder | dark | Value text | `a7XQ.j` | line-height | 21 | 21 | ok |
| States · focus-visible · placeholder | dark | Value text | `a7XQ.j` | x in trigger | 13 | 13 | ok |
| States · focus-visible · placeholder | dark | Value text | `a7XQ.j` | width | 266 | 266 | ok |
| States · focus-visible · placeholder | dark | Indicator | `a7XQ.l` | size | 16 | 16 | ok |
| States · focus-visible · placeholder | dark | Indicator | `a7XQ.l` | right inset | 13 | 13 | ok |
| States · focus-visible · placeholder | dark | Indicator | `a7XQ.l` | y in trigger | 12 | 12 | ok |
| States · focus-visible · placeholder | dark | Indicator | `a7XQ.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · focus-visible · placeholder | dark | Indicator | `a7XQ.l` | rotate | none | none | ok |
| States · focus-visible · placeholder | dark | Clear trigger | `a7XQ.o` | present | absent | absent | ok |
| States · focus-visible · value | dark | Label | `a7XN.g` | text | Framework | Framework | ok |
| States · focus-visible · value | dark | Label | `a7XN.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · focus-visible · value | dark | Label | `a7XN.g` | font-size | 14 | 14 | ok |
| States · focus-visible · value | dark | Label | `a7XN.g` | font-weight | 500 | 500 | ok |
| States · focus-visible · value | dark | Label | `a7XN.g` | line-height | 21 | 21 | ok |
| States · focus-visible · value | dark | Label | `a7XN.g` | font-family | Geist | Geist | ok |
| States · focus-visible · value | dark | Trigger | `a7XN.i` | width | 320 | 320 | ok |
| States · focus-visible · value | dark | Trigger | `a7XN.i` | height | 40 | 40 | ok |
| States · focus-visible · value | dark | Trigger | `a7XN.i` | y from label (gap 8) | 29 | 29 | ok |
| States · focus-visible · value | dark | Trigger | `a7XN.i` | padding-left | 12 | 12 | ok |
| States · focus-visible · value | dark | Trigger | `a7XN.i` | padding-right | 40 | 40 | ok |
| States · focus-visible · value | dark | Trigger | `a7XN.i` | border-width | 1 | 1 | ok |
| States · focus-visible · value | dark | Trigger | `a7XN.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| States · focus-visible · value | dark | Trigger | `a7XN.i` | radius | 6 | 6 | ok |
| States · focus-visible · value | dark | Trigger | `a7XN.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| States · focus-visible · value | dark | Trigger | `a7XN.i` | outline | solid 2 | solid 2 | ok |
| States · focus-visible · value | dark | Trigger | `a7XN.i` | outline-color | oklch(0.7300 0.1410 258.0) | oklch(0.7300 0.1410 258.0) | ok |
| States · focus-visible · value | dark | Trigger | `a7XN.i` | outline-offset | 0 | 0 | ok |
| States · focus-visible · value | dark | Value text | `a7XN.j` | text | React | React | ok |
| States · focus-visible · value | dark | Value text | `a7XN.j` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · focus-visible · value | dark | Value text | `a7XN.j` | font-size | 14 | 14 | ok |
| States · focus-visible · value | dark | Value text | `a7XN.j` | font-weight | 400 | 400 | ok |
| States · focus-visible · value | dark | Value text | `a7XN.j` | line-height | 21 | 21 | ok |
| States · focus-visible · value | dark | Value text | `a7XN.j` | x in trigger | 13 | 13 | ok |
| States · focus-visible · value | dark | Value text | `a7XN.j` | width | 266 | 266 | ok |
| States · focus-visible · value | dark | Indicator | `a7XN.l` | size | 16 | 16 | ok |
| States · focus-visible · value | dark | Indicator | `a7XN.l` | right inset | 13 | 13 | ok |
| States · focus-visible · value | dark | Indicator | `a7XN.l` | y in trigger | 12 | 12 | ok |
| States · focus-visible · value | dark | Indicator | `a7XN.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · focus-visible · value | dark | Indicator | `a7XN.l` | rotate | none | none | ok |
| States · focus-visible · value | dark | Clear trigger | `a7XN.o` | present | absent | absent | ok |
| States · invalid · placeholder | dark | Label | `a7XI.g` | text | Framework | Framework | ok |
| States · invalid · placeholder | dark | Label | `a7XI.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · invalid · placeholder | dark | Label | `a7XI.g` | font-size | 14 | 14 | ok |
| States · invalid · placeholder | dark | Label | `a7XI.g` | font-weight | 500 | 500 | ok |
| States · invalid · placeholder | dark | Label | `a7XI.g` | line-height | 21 | 21 | ok |
| States · invalid · placeholder | dark | Label | `a7XI.g` | font-family | Geist | Geist | ok |
| States · invalid · placeholder | dark | Trigger | `a7XI.i` | width | 320 | 320 | ok |
| States · invalid · placeholder | dark | Trigger | `a7XI.i` | height | 40 | 40 | ok |
| States · invalid · placeholder | dark | Trigger | `a7XI.i` | y from label (gap 8) | 29 | 29 | ok |
| States · invalid · placeholder | dark | Trigger | `a7XI.i` | padding-left | 12 | 12 | ok |
| States · invalid · placeholder | dark | Trigger | `a7XI.i` | padding-right | 40 | 40 | ok |
| States · invalid · placeholder | dark | Trigger | `a7XI.i` | border-width | 1 | 1 | ok |
| States · invalid · placeholder | dark | Trigger | `a7XI.i` | border-color | oklch(0.7080 0.1840 25.2) | oklch(0.7077 0.1844 25.2) | ok |
| States · invalid · placeholder | dark | Trigger | `a7XI.i` | radius | 6 | 6 | ok |
| States · invalid · placeholder | dark | Trigger | `a7XI.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| States · invalid · placeholder | dark | Trigger | `a7XI.i` | outline | none | none | ok |
| States · invalid · placeholder | dark | Value text | `a7XI.j` | text | Pick a framework | Pick a framework | ok |
| States · invalid · placeholder | dark | Value text | `a7XI.j` | color | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · invalid · placeholder | dark | Value text | `a7XI.j` | font-size | 14 | 14 | ok |
| States · invalid · placeholder | dark | Value text | `a7XI.j` | font-weight | 400 | 400 | ok |
| States · invalid · placeholder | dark | Value text | `a7XI.j` | line-height | 21 | 21 | ok |
| States · invalid · placeholder | dark | Value text | `a7XI.j` | x in trigger | 13 | 13 | ok |
| States · invalid · placeholder | dark | Value text | `a7XI.j` | width | 266 | 266 | ok |
| States · invalid · placeholder | dark | Indicator | `a7XI.l` | size | 16 | 16 | ok |
| States · invalid · placeholder | dark | Indicator | `a7XI.l` | right inset | 13 | 13 | ok |
| States · invalid · placeholder | dark | Indicator | `a7XI.l` | y in trigger | 12 | 12 | ok |
| States · invalid · placeholder | dark | Indicator | `a7XI.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · invalid · placeholder | dark | Indicator | `a7XI.l` | rotate | none | none | ok |
| States · invalid · placeholder | dark | Clear trigger | `a7XI.o` | present | absent | absent | ok |
| States · invalid · value | dark | Label | `a7XF.g` | text | Framework | Framework | ok |
| States · invalid · value | dark | Label | `a7XF.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · invalid · value | dark | Label | `a7XF.g` | font-size | 14 | 14 | ok |
| States · invalid · value | dark | Label | `a7XF.g` | font-weight | 500 | 500 | ok |
| States · invalid · value | dark | Label | `a7XF.g` | line-height | 21 | 21 | ok |
| States · invalid · value | dark | Label | `a7XF.g` | font-family | Geist | Geist | ok |
| States · invalid · value | dark | Trigger | `a7XF.i` | width | 320 | 320 | ok |
| States · invalid · value | dark | Trigger | `a7XF.i` | height | 40 | 40 | ok |
| States · invalid · value | dark | Trigger | `a7XF.i` | y from label (gap 8) | 29 | 29 | ok |
| States · invalid · value | dark | Trigger | `a7XF.i` | padding-left | 12 | 12 | ok |
| States · invalid · value | dark | Trigger | `a7XF.i` | padding-right | 40 | 40 | ok |
| States · invalid · value | dark | Trigger | `a7XF.i` | border-width | 1 | 1 | ok |
| States · invalid · value | dark | Trigger | `a7XF.i` | border-color | oklch(0.7080 0.1840 25.2) | oklch(0.7077 0.1844 25.2) | ok |
| States · invalid · value | dark | Trigger | `a7XF.i` | radius | 6 | 6 | ok |
| States · invalid · value | dark | Trigger | `a7XF.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| States · invalid · value | dark | Trigger | `a7XF.i` | outline | none | none | ok |
| States · invalid · value | dark | Value text | `a7XF.j` | text | React | React | ok |
| States · invalid · value | dark | Value text | `a7XF.j` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · invalid · value | dark | Value text | `a7XF.j` | font-size | 14 | 14 | ok |
| States · invalid · value | dark | Value text | `a7XF.j` | font-weight | 400 | 400 | ok |
| States · invalid · value | dark | Value text | `a7XF.j` | line-height | 21 | 21 | ok |
| States · invalid · value | dark | Value text | `a7XF.j` | x in trigger | 13 | 13 | ok |
| States · invalid · value | dark | Value text | `a7XF.j` | width | 266 | 266 | ok |
| States · invalid · value | dark | Indicator | `a7XF.l` | size | 16 | 16 | ok |
| States · invalid · value | dark | Indicator | `a7XF.l` | right inset | 13 | 13 | ok |
| States · invalid · value | dark | Indicator | `a7XF.l` | y in trigger | 12 | 12 | ok |
| States · invalid · value | dark | Indicator | `a7XF.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · invalid · value | dark | Indicator | `a7XF.l` | rotate | none | none | ok |
| States · invalid · value | dark | Clear trigger | `a7XF.o` | present | absent | absent | ok |
| States · invalid + focus-visible · placeholder | dark | Label | `a7XA.g` | text | Framework | Framework | ok |
| States · invalid + focus-visible · placeholder | dark | Label | `a7XA.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · invalid + focus-visible · placeholder | dark | Label | `a7XA.g` | font-size | 14 | 14 | ok |
| States · invalid + focus-visible · placeholder | dark | Label | `a7XA.g` | font-weight | 500 | 500 | ok |
| States · invalid + focus-visible · placeholder | dark | Label | `a7XA.g` | line-height | 21 | 21 | ok |
| States · invalid + focus-visible · placeholder | dark | Label | `a7XA.g` | font-family | Geist | Geist | ok |
| States · invalid + focus-visible · placeholder | dark | Trigger | `a7XA.i` | width | 320 | 320 | ok |
| States · invalid + focus-visible · placeholder | dark | Trigger | `a7XA.i` | height | 40 | 40 | ok |
| States · invalid + focus-visible · placeholder | dark | Trigger | `a7XA.i` | y from label (gap 8) | 29 | 29 | ok |
| States · invalid + focus-visible · placeholder | dark | Trigger | `a7XA.i` | padding-left | 12 | 12 | ok |
| States · invalid + focus-visible · placeholder | dark | Trigger | `a7XA.i` | padding-right | 40 | 40 | ok |
| States · invalid + focus-visible · placeholder | dark | Trigger | `a7XA.i` | border-width | 1 | 1 | ok |
| States · invalid + focus-visible · placeholder | dark | Trigger | `a7XA.i` | border-color | oklch(0.7080 0.1840 25.2) | oklch(0.7077 0.1844 25.2) | ok |
| States · invalid + focus-visible · placeholder | dark | Trigger | `a7XA.i` | radius | 6 | 6 | ok |
| States · invalid + focus-visible · placeholder | dark | Trigger | `a7XA.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| States · invalid + focus-visible · placeholder | dark | Trigger | `a7XA.i` | outline | solid 2 | solid 2 | ok |
| States · invalid + focus-visible · placeholder | dark | Trigger | `a7XA.i` | outline-color | oklch(0.7080 0.1840 25.2) | oklch(0.7077 0.1844 25.2) | ok |
| States · invalid + focus-visible · placeholder | dark | Trigger | `a7XA.i` | outline-offset | 0 | 0 | ok |
| States · invalid + focus-visible · placeholder | dark | Value text | `a7XA.j` | text | Pick a framework | Pick a framework | ok |
| States · invalid + focus-visible · placeholder | dark | Value text | `a7XA.j` | color | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · invalid + focus-visible · placeholder | dark | Value text | `a7XA.j` | font-size | 14 | 14 | ok |
| States · invalid + focus-visible · placeholder | dark | Value text | `a7XA.j` | font-weight | 400 | 400 | ok |
| States · invalid + focus-visible · placeholder | dark | Value text | `a7XA.j` | line-height | 21 | 21 | ok |
| States · invalid + focus-visible · placeholder | dark | Value text | `a7XA.j` | x in trigger | 13 | 13 | ok |
| States · invalid + focus-visible · placeholder | dark | Value text | `a7XA.j` | width | 266 | 266 | ok |
| States · invalid + focus-visible · placeholder | dark | Indicator | `a7XA.l` | size | 16 | 16 | ok |
| States · invalid + focus-visible · placeholder | dark | Indicator | `a7XA.l` | right inset | 13 | 13 | ok |
| States · invalid + focus-visible · placeholder | dark | Indicator | `a7XA.l` | y in trigger | 12 | 12 | ok |
| States · invalid + focus-visible · placeholder | dark | Indicator | `a7XA.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · invalid + focus-visible · placeholder | dark | Indicator | `a7XA.l` | rotate | none | none | ok |
| States · invalid + focus-visible · placeholder | dark | Clear trigger | `a7XA.o` | present | absent | absent | ok |
| States · invalid + focus-visible · value | dark | Label | `a7X7.g` | text | Framework | Framework | ok |
| States · invalid + focus-visible · value | dark | Label | `a7X7.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · invalid + focus-visible · value | dark | Label | `a7X7.g` | font-size | 14 | 14 | ok |
| States · invalid + focus-visible · value | dark | Label | `a7X7.g` | font-weight | 500 | 500 | ok |
| States · invalid + focus-visible · value | dark | Label | `a7X7.g` | line-height | 21 | 21 | ok |
| States · invalid + focus-visible · value | dark | Label | `a7X7.g` | font-family | Geist | Geist | ok |
| States · invalid + focus-visible · value | dark | Trigger | `a7X7.i` | width | 320 | 320 | ok |
| States · invalid + focus-visible · value | dark | Trigger | `a7X7.i` | height | 40 | 40 | ok |
| States · invalid + focus-visible · value | dark | Trigger | `a7X7.i` | y from label (gap 8) | 29 | 29 | ok |
| States · invalid + focus-visible · value | dark | Trigger | `a7X7.i` | padding-left | 12 | 12 | ok |
| States · invalid + focus-visible · value | dark | Trigger | `a7X7.i` | padding-right | 40 | 40 | ok |
| States · invalid + focus-visible · value | dark | Trigger | `a7X7.i` | border-width | 1 | 1 | ok |
| States · invalid + focus-visible · value | dark | Trigger | `a7X7.i` | border-color | oklch(0.7080 0.1840 25.2) | oklch(0.7077 0.1844 25.2) | ok |
| States · invalid + focus-visible · value | dark | Trigger | `a7X7.i` | radius | 6 | 6 | ok |
| States · invalid + focus-visible · value | dark | Trigger | `a7X7.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| States · invalid + focus-visible · value | dark | Trigger | `a7X7.i` | outline | solid 2 | solid 2 | ok |
| States · invalid + focus-visible · value | dark | Trigger | `a7X7.i` | outline-color | oklch(0.7080 0.1840 25.2) | oklch(0.7077 0.1844 25.2) | ok |
| States · invalid + focus-visible · value | dark | Trigger | `a7X7.i` | outline-offset | 0 | 0 | ok |
| States · invalid + focus-visible · value | dark | Value text | `a7X7.j` | text | React | React | ok |
| States · invalid + focus-visible · value | dark | Value text | `a7X7.j` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · invalid + focus-visible · value | dark | Value text | `a7X7.j` | font-size | 14 | 14 | ok |
| States · invalid + focus-visible · value | dark | Value text | `a7X7.j` | font-weight | 400 | 400 | ok |
| States · invalid + focus-visible · value | dark | Value text | `a7X7.j` | line-height | 21 | 21 | ok |
| States · invalid + focus-visible · value | dark | Value text | `a7X7.j` | x in trigger | 13 | 13 | ok |
| States · invalid + focus-visible · value | dark | Value text | `a7X7.j` | width | 266 | 266 | ok |
| States · invalid + focus-visible · value | dark | Indicator | `a7X7.l` | size | 16 | 16 | ok |
| States · invalid + focus-visible · value | dark | Indicator | `a7X7.l` | right inset | 13 | 13 | ok |
| States · invalid + focus-visible · value | dark | Indicator | `a7X7.l` | y in trigger | 12 | 12 | ok |
| States · invalid + focus-visible · value | dark | Indicator | `a7X7.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · invalid + focus-visible · value | dark | Indicator | `a7X7.l` | rotate | none | none | ok |
| States · invalid + focus-visible · value | dark | Clear trigger | `a7X7.o` | present | absent | absent | ok |
| States · disabled · placeholder | dark | Label | `a7X2.g` | text | Framework | Framework | ok |
| States · disabled · placeholder | dark | Label | `a7X2.g` | color | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · disabled · placeholder | dark | Label | `a7X2.g` | font-size | 14 | 14 | ok |
| States · disabled · placeholder | dark | Label | `a7X2.g` | font-weight | 500 | 500 | ok |
| States · disabled · placeholder | dark | Label | `a7X2.g` | line-height | 21 | 21 | ok |
| States · disabled · placeholder | dark | Label | `a7X2.g` | font-family | Geist | Geist | ok |
| States · disabled · placeholder | dark | Trigger | `a7X2.i` | width | 320 | 320 | ok |
| States · disabled · placeholder | dark | Trigger | `a7X2.i` | height | 40 | 40 | ok |
| States · disabled · placeholder | dark | Trigger | `a7X2.i` | y from label (gap 8) | 29 | 29 | ok |
| States · disabled · placeholder | dark | Trigger | `a7X2.i` | padding-left | 12 | 12 | ok |
| States · disabled · placeholder | dark | Trigger | `a7X2.i` | padding-right | 40 | 40 | ok |
| States · disabled · placeholder | dark | Trigger | `a7X2.i` | border-width | 1 | 1 | ok |
| States · disabled · placeholder | dark | Trigger | `a7X2.i` | border-color | oklch(0.4110 0.0150 259.8) | oklch(0.4112 0.0149 259.8) | ok |
| States · disabled · placeholder | dark | Trigger | `a7X2.i` | radius | 6 | 6 | ok |
| States · disabled · placeholder | dark | Trigger | `a7X2.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| States · disabled · placeholder | dark | Trigger | `a7X2.i` | outline | none | none | ok |
| States · disabled · placeholder | dark | Value text | `a7X2.j` | text | Pick a framework | Pick a framework | ok |
| States · disabled · placeholder | dark | Value text | `a7X2.j` | color | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · disabled · placeholder | dark | Value text | `a7X2.j` | font-size | 14 | 14 | ok |
| States · disabled · placeholder | dark | Value text | `a7X2.j` | font-weight | 400 | 400 | ok |
| States · disabled · placeholder | dark | Value text | `a7X2.j` | line-height | 21 | 21 | ok |
| States · disabled · placeholder | dark | Value text | `a7X2.j` | x in trigger | 13 | 13 | ok |
| States · disabled · placeholder | dark | Value text | `a7X2.j` | width | 266 | 266 | ok |
| States · disabled · placeholder | dark | Indicator | `a7X2.l` | size | 16 | 16 | ok |
| States · disabled · placeholder | dark | Indicator | `a7X2.l` | right inset | 13 | 13 | ok |
| States · disabled · placeholder | dark | Indicator | `a7X2.l` | y in trigger | 12 | 12 | ok |
| States · disabled · placeholder | dark | Indicator | `a7X2.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · disabled · placeholder | dark | Indicator | `a7X2.l` | rotate | none | none | ok |
| States · disabled · placeholder | dark | Clear trigger | `a7X2.o` | present | absent | absent | ok |
| States · disabled · value | dark | Label | `a7WZ.g` | text | Framework | Framework | ok |
| States · disabled · value | dark | Label | `a7WZ.g` | color | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · disabled · value | dark | Label | `a7WZ.g` | font-size | 14 | 14 | ok |
| States · disabled · value | dark | Label | `a7WZ.g` | font-weight | 500 | 500 | ok |
| States · disabled · value | dark | Label | `a7WZ.g` | line-height | 21 | 21 | ok |
| States · disabled · value | dark | Label | `a7WZ.g` | font-family | Geist | Geist | ok |
| States · disabled · value | dark | Trigger | `a7WZ.i` | width | 320 | 320 | ok |
| States · disabled · value | dark | Trigger | `a7WZ.i` | height | 40 | 40 | ok |
| States · disabled · value | dark | Trigger | `a7WZ.i` | y from label (gap 8) | 29 | 29 | ok |
| States · disabled · value | dark | Trigger | `a7WZ.i` | padding-left | 12 | 12 | ok |
| States · disabled · value | dark | Trigger | `a7WZ.i` | padding-right | 40 | 40 | ok |
| States · disabled · value | dark | Trigger | `a7WZ.i` | border-width | 1 | 1 | ok |
| States · disabled · value | dark | Trigger | `a7WZ.i` | border-color | oklch(0.4110 0.0150 259.8) | oklch(0.4112 0.0149 259.8) | ok |
| States · disabled · value | dark | Trigger | `a7WZ.i` | radius | 6 | 6 | ok |
| States · disabled · value | dark | Trigger | `a7WZ.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| States · disabled · value | dark | Trigger | `a7WZ.i` | outline | none | none | ok |
| States · disabled · value | dark | Value text | `a7WZ.j` | text | React | React | ok |
| States · disabled · value | dark | Value text | `a7WZ.j` | color | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · disabled · value | dark | Value text | `a7WZ.j` | font-size | 14 | 14 | ok |
| States · disabled · value | dark | Value text | `a7WZ.j` | font-weight | 400 | 400 | ok |
| States · disabled · value | dark | Value text | `a7WZ.j` | line-height | 21 | 21 | ok |
| States · disabled · value | dark | Value text | `a7WZ.j` | x in trigger | 13 | 13 | ok |
| States · disabled · value | dark | Value text | `a7WZ.j` | width | 266 | 266 | ok |
| States · disabled · value | dark | Indicator | `a7WZ.l` | size | 16 | 16 | ok |
| States · disabled · value | dark | Indicator | `a7WZ.l` | right inset | 13 | 13 | ok |
| States · disabled · value | dark | Indicator | `a7WZ.l` | y in trigger | 12 | 12 | ok |
| States · disabled · value | dark | Indicator | `a7WZ.l` | fill | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| States · disabled · value | dark | Indicator | `a7WZ.l` | rotate | none | none | ok |
| States · disabled · value | dark | Clear trigger | `a7WZ.o` | present | absent | absent | ok |
| States · read only · placeholder | dark | Label | `a7WU.g` | text | Framework | Framework | ok |
| States · read only · placeholder | dark | Label | `a7WU.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · read only · placeholder | dark | Label | `a7WU.g` | font-size | 14 | 14 | ok |
| States · read only · placeholder | dark | Label | `a7WU.g` | font-weight | 500 | 500 | ok |
| States · read only · placeholder | dark | Label | `a7WU.g` | line-height | 21 | 21 | ok |
| States · read only · placeholder | dark | Label | `a7WU.g` | font-family | Geist | Geist | ok |
| States · read only · placeholder | dark | Trigger | `a7WU.i` | width | 320 | 320 | ok |
| States · read only · placeholder | dark | Trigger | `a7WU.i` | height | 40 | 40 | ok |
| States · read only · placeholder | dark | Trigger | `a7WU.i` | y from label (gap 8) | 29 | 29 | ok |
| States · read only · placeholder | dark | Trigger | `a7WU.i` | padding-left | 12 | 12 | ok |
| States · read only · placeholder | dark | Trigger | `a7WU.i` | padding-right | 40 | 40 | ok |
| States · read only · placeholder | dark | Trigger | `a7WU.i` | border-width | 1 | 1 | ok |
| States · read only · placeholder | dark | Trigger | `a7WU.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| States · read only · placeholder | dark | Trigger | `a7WU.i` | radius | 6 | 6 | ok |
| States · read only · placeholder | dark | Trigger | `a7WU.i` | background | oklch(0.4110 0.0150 259.8) | oklch(0.4112 0.0149 259.8) | ok |
| States · read only · placeholder | dark | Trigger | `a7WU.i` | outline | none | none | ok |
| States · read only · placeholder | dark | Value text | `a7WU.j` | text | Pick a framework | Pick a framework | ok |
| States · read only · placeholder | dark | Value text | `a7WU.j` | color | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · read only · placeholder | dark | Value text | `a7WU.j` | font-size | 14 | 14 | ok |
| States · read only · placeholder | dark | Value text | `a7WU.j` | font-weight | 400 | 400 | ok |
| States · read only · placeholder | dark | Value text | `a7WU.j` | line-height | 21 | 21 | ok |
| States · read only · placeholder | dark | Value text | `a7WU.j` | x in trigger | 13 | 13 | ok |
| States · read only · placeholder | dark | Value text | `a7WU.j` | width | 266 | 266 | ok |
| States · read only · placeholder | dark | Indicator | `a7WU.l` | size | 16 | 16 | ok |
| States · read only · placeholder | dark | Indicator | `a7WU.l` | right inset | 13 | 13 | ok |
| States · read only · placeholder | dark | Indicator | `a7WU.l` | y in trigger | 12 | 12 | ok |
| States · read only · placeholder | dark | Indicator | `a7WU.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · read only · placeholder | dark | Indicator | `a7WU.l` | rotate | none | none | ok |
| States · read only · placeholder | dark | Clear trigger | `a7WU.o` | present | absent | absent | ok |
| States · read only · value | dark | Label | `a7WQ.g` | text | Framework | Framework | ok |
| States · read only · value | dark | Label | `a7WQ.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · read only · value | dark | Label | `a7WQ.g` | font-size | 14 | 14 | ok |
| States · read only · value | dark | Label | `a7WQ.g` | font-weight | 500 | 500 | ok |
| States · read only · value | dark | Label | `a7WQ.g` | line-height | 21 | 21 | ok |
| States · read only · value | dark | Label | `a7WQ.g` | font-family | Geist | Geist | ok |
| States · read only · value | dark | Trigger | `a7WQ.i` | width | 320 | 320 | ok |
| States · read only · value | dark | Trigger | `a7WQ.i` | height | 40 | 40 | ok |
| States · read only · value | dark | Trigger | `a7WQ.i` | y from label (gap 8) | 29 | 29 | ok |
| States · read only · value | dark | Trigger | `a7WQ.i` | padding-left | 12 | 12 | ok |
| States · read only · value | dark | Trigger | `a7WQ.i` | padding-right | 40 | 40 | ok |
| States · read only · value | dark | Trigger | `a7WQ.i` | border-width | 1 | 1 | ok |
| States · read only · value | dark | Trigger | `a7WQ.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| States · read only · value | dark | Trigger | `a7WQ.i` | radius | 6 | 6 | ok |
| States · read only · value | dark | Trigger | `a7WQ.i` | background | oklch(0.4110 0.0150 259.8) | oklch(0.4112 0.0149 259.8) | ok |
| States · read only · value | dark | Trigger | `a7WQ.i` | outline | none | none | ok |
| States · read only · value | dark | Value text | `a7WQ.j` | text | React | React | ok |
| States · read only · value | dark | Value text | `a7WQ.j` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · read only · value | dark | Value text | `a7WQ.j` | font-size | 14 | 14 | ok |
| States · read only · value | dark | Value text | `a7WQ.j` | font-weight | 400 | 400 | ok |
| States · read only · value | dark | Value text | `a7WQ.j` | line-height | 21 | 21 | ok |
| States · read only · value | dark | Value text | `a7WQ.j` | x in trigger | 13 | 13 | ok |
| States · read only · value | dark | Value text | `a7WQ.j` | width | 266 | 266 | ok |
| States · read only · value | dark | Indicator | `a7WQ.l` | size | 16 | 16 | ok |
| States · read only · value | dark | Indicator | `a7WQ.l` | right inset | 13 | 13 | ok |
| States · read only · value | dark | Indicator | `a7WQ.l` | y in trigger | 12 | 12 | ok |
| States · read only · value | dark | Indicator | `a7WQ.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · read only · value | dark | Indicator | `a7WQ.l` | rotate | none | none | ok |
| States · read only · value | dark | Clear trigger | `a7WQ.o` | present | absent | absent | ok |
| States · multiple | dark | Label | `a7WL.g` | text | Framework | Framework | ok |
| States · multiple | dark | Label | `a7WL.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · multiple | dark | Label | `a7WL.g` | font-size | 14 | 14 | ok |
| States · multiple | dark | Label | `a7WL.g` | font-weight | 500 | 500 | ok |
| States · multiple | dark | Label | `a7WL.g` | line-height | 21 | 21 | ok |
| States · multiple | dark | Label | `a7WL.g` | font-family | Geist | Geist | ok |
| States · multiple | dark | Trigger | `a7WL.i` | width | 320 | 320 | ok |
| States · multiple | dark | Trigger | `a7WL.i` | height | 40 | 40 | ok |
| States · multiple | dark | Trigger | `a7WL.i` | y from label (gap 8) | 29 | 29 | ok |
| States · multiple | dark | Trigger | `a7WL.i` | padding-left | 12 | 12 | ok |
| States · multiple | dark | Trigger | `a7WL.i` | padding-right | 40 | 40 | ok |
| States · multiple | dark | Trigger | `a7WL.i` | border-width | 1 | 1 | ok |
| States · multiple | dark | Trigger | `a7WL.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| States · multiple | dark | Trigger | `a7WL.i` | radius | 6 | 6 | ok |
| States · multiple | dark | Trigger | `a7WL.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| States · multiple | dark | Trigger | `a7WL.i` | outline | none | none | ok |
| States · multiple | dark | Value text | `a7WL.j` | text | React, Svelte | React, Svelte | ok |
| States · multiple | dark | Value text | `a7WL.j` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · multiple | dark | Value text | `a7WL.j` | font-size | 14 | 14 | ok |
| States · multiple | dark | Value text | `a7WL.j` | font-weight | 400 | 400 | ok |
| States · multiple | dark | Value text | `a7WL.j` | line-height | 21 | 21 | ok |
| States · multiple | dark | Value text | `a7WL.j` | x in trigger | 13 | 13 | ok |
| States · multiple | dark | Value text | `a7WL.j` | width | 266 | 266 | ok |
| States · multiple | dark | Indicator | `a7WL.l` | size | 16 | 16 | ok |
| States · multiple | dark | Indicator | `a7WL.l` | right inset | 13 | 13 | ok |
| States · multiple | dark | Indicator | `a7WL.l` | y in trigger | 12 | 12 | ok |
| States · multiple | dark | Indicator | `a7WL.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · multiple | dark | Indicator | `a7WL.l` | rotate | none | none | ok |
| States · multiple | dark | Clear trigger | `a7WL.o` | present | absent | absent | ok |
| States · clearable, multiple | dark | Label | `a7WH.g` | text | Framework | Framework | ok |
| States · clearable, multiple | dark | Label | `a7WH.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · clearable, multiple | dark | Label | `a7WH.g` | font-size | 14 | 14 | ok |
| States · clearable, multiple | dark | Label | `a7WH.g` | font-weight | 500 | 500 | ok |
| States · clearable, multiple | dark | Label | `a7WH.g` | line-height | 21 | 21 | ok |
| States · clearable, multiple | dark | Label | `a7WH.g` | font-family | Geist | Geist | ok |
| States · clearable, multiple | dark | Trigger | `a7WH.i` | width | 320 | 320 | ok |
| States · clearable, multiple | dark | Trigger | `a7WH.i` | height | 40 | 40 | ok |
| States · clearable, multiple | dark | Trigger | `a7WH.i` | y from label (gap 8) | 29 | 29 | ok |
| States · clearable, multiple | dark | Trigger | `a7WH.i` | padding-left | 12 | 12 | ok |
| States · clearable, multiple | dark | Trigger | `a7WH.i` | padding-right | 64 | 64 | ok |
| States · clearable, multiple | dark | Trigger | `a7WH.i` | border-width | 1 | 1 | ok |
| States · clearable, multiple | dark | Trigger | `a7WH.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| States · clearable, multiple | dark | Trigger | `a7WH.i` | radius | 6 | 6 | ok |
| States · clearable, multiple | dark | Trigger | `a7WH.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| States · clearable, multiple | dark | Trigger | `a7WH.i` | outline | none | none | ok |
| States · clearable, multiple | dark | Value text | `a7WH.j` | text | React, Vue, Svelte, Solid | React, Vue, Svelte, Solid | ok |
| States · clearable, multiple | dark | Value text | `a7WH.j` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · clearable, multiple | dark | Value text | `a7WH.j` | font-size | 14 | 14 | ok |
| States · clearable, multiple | dark | Value text | `a7WH.j` | font-weight | 400 | 400 | ok |
| States · clearable, multiple | dark | Value text | `a7WH.j` | line-height | 21 | 21 | ok |
| States · clearable, multiple | dark | Value text | `a7WH.j` | x in trigger | 13 | 13 | ok |
| States · clearable, multiple | dark | Value text | `a7WH.j` | width | 242 | 242 | ok |
| States · clearable, multiple | dark | Indicator | `a7WH.l` | size | 16 | 16 | ok |
| States · clearable, multiple | dark | Indicator | `a7WH.l` | right inset | 13 | 13 | ok |
| States · clearable, multiple | dark | Indicator | `a7WH.l` | y in trigger | 12 | 12 | ok |
| States · clearable, multiple | dark | Indicator | `a7WH.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · clearable, multiple | dark | Indicator | `a7WH.l` | rotate | none | none | ok |
| States · clearable, multiple | dark | Clear trigger | `a7WI` | size | 24 | 24 | ok |
| States · clearable, multiple | dark | Clear trigger | `a7WI` | right inset | 32 | 32 | ok |
| States · clearable, multiple | dark | Clear trigger | `a7WI` | radius | 6 | 6 | ok |
| States · clearable, multiple | dark | Clear trigger | `a7WI` | background | transparent | transparent | ok |
| States · clearable, multiple | dark | Clear trigger | `a7WI` | icon fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · clearable, multiple | dark | Clear trigger | `a7WI` | icon size | 14 | 14 | ok |
| States · clearable (before play) | dark | Label | `a7WB.g` | text | Framework | Framework | ok |
| States · clearable (before play) | dark | Label | `a7WB.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · clearable (before play) | dark | Label | `a7WB.g` | font-size | 14 | 14 | ok |
| States · clearable (before play) | dark | Label | `a7WB.g` | font-weight | 500 | 500 | ok |
| States · clearable (before play) | dark | Label | `a7WB.g` | line-height | 21 | 21 | ok |
| States · clearable (before play) | dark | Label | `a7WB.g` | font-family | Geist | Geist | ok |
| States · clearable (before play) | dark | Trigger | `a7WB.i` | width | 320 | 320 | ok |
| States · clearable (before play) | dark | Trigger | `a7WB.i` | height | 40 | 40 | ok |
| States · clearable (before play) | dark | Trigger | `a7WB.i` | y from label (gap 8) | 29 | 29 | ok |
| States · clearable (before play) | dark | Trigger | `a7WB.i` | padding-left | 12 | 12 | ok |
| States · clearable (before play) | dark | Trigger | `a7WB.i` | padding-right | 64 | 64 | ok |
| States · clearable (before play) | dark | Trigger | `a7WB.i` | border-width | 1 | 1 | ok |
| States · clearable (before play) | dark | Trigger | `a7WB.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| States · clearable (before play) | dark | Trigger | `a7WB.i` | radius | 6 | 6 | ok |
| States · clearable (before play) | dark | Trigger | `a7WB.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| States · clearable (before play) | dark | Trigger | `a7WB.i` | outline | none | none | ok |
| States · clearable (before play) | dark | Value text | `a7WB.j` | text | Solid | Solid | ok |
| States · clearable (before play) | dark | Value text | `a7WB.j` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · clearable (before play) | dark | Value text | `a7WB.j` | font-size | 14 | 14 | ok |
| States · clearable (before play) | dark | Value text | `a7WB.j` | font-weight | 400 | 400 | ok |
| States · clearable (before play) | dark | Value text | `a7WB.j` | line-height | 21 | 21 | ok |
| States · clearable (before play) | dark | Value text | `a7WB.j` | x in trigger | 13 | 13 | ok |
| States · clearable (before play) | dark | Value text | `a7WB.j` | width | 242 | 242 | ok |
| States · clearable (before play) | dark | Indicator | `a7WB.l` | size | 16 | 16 | ok |
| States · clearable (before play) | dark | Indicator | `a7WB.l` | right inset | 13 | 13 | ok |
| States · clearable (before play) | dark | Indicator | `a7WB.l` | y in trigger | 12 | 12 | ok |
| States · clearable (before play) | dark | Indicator | `a7WB.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · clearable (before play) | dark | Indicator | `a7WB.l` | rotate | none | none | ok |
| States · clearable (before play) | dark | Clear trigger | `a7WC` | size | 24 | 24 | ok |
| States · clearable (before play) | dark | Clear trigger | `a7WC` | right inset | 32 | 32 | ok |
| States · clearable (before play) | dark | Clear trigger | `a7WC` | radius | 6 | 6 | ok |
| States · clearable (before play) | dark | Clear trigger | `a7WC` | background | transparent | transparent | ok |
| States · clearable (before play) | dark | Clear trigger | `a7WC` | icon fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · clearable (after play) | dark | Label | `a7W7.g` | text | Framework | Framework | ok |
| States · clearable (after play) | dark | Label | `a7W7.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| States · clearable (after play) | dark | Label | `a7W7.g` | font-size | 14 | 14 | ok |
| States · clearable (after play) | dark | Label | `a7W7.g` | font-weight | 500 | 500 | ok |
| States · clearable (after play) | dark | Label | `a7W7.g` | line-height | 21 | 21 | ok |
| States · clearable (after play) | dark | Label | `a7W7.g` | font-family | Geist | Geist | ok |
| States · clearable (after play) | dark | Trigger | `a7W7.i` | width | 320 | 320 | ok |
| States · clearable (after play) | dark | Trigger | `a7W7.i` | height | 40 | 40 | ok |
| States · clearable (after play) | dark | Trigger | `a7W7.i` | y from label (gap 8) | 29 | 29 | ok |
| States · clearable (after play) | dark | Trigger | `a7W7.i` | padding-left | 12 | 12 | ok |
| States · clearable (after play) | dark | Trigger | `a7W7.i` | padding-right | 40 | 40 | ok |
| States · clearable (after play) | dark | Trigger | `a7W7.i` | border-width | 1 | 1 | ok |
| States · clearable (after play) | dark | Trigger | `a7W7.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| States · clearable (after play) | dark | Trigger | `a7W7.i` | radius | 6 | 6 | ok |
| States · clearable (after play) | dark | Trigger | `a7W7.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| States · clearable (after play) | dark | Trigger | `a7W7.i` | outline | solid 2 | solid 2 | ok |
| States · clearable (after play) | dark | Trigger | `a7W7.i` | outline-color | oklch(0.7300 0.1410 258.0) | oklch(0.7300 0.1410 258.0) | ok |
| States · clearable (after play) | dark | Trigger | `a7W7.i` | outline-offset | 0 | 0 | ok |
| States · clearable (after play) | dark | Value text | `a7W7.j` | text | Pick a framework | Pick a framework | ok |
| States · clearable (after play) | dark | Value text | `a7W7.j` | color | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · clearable (after play) | dark | Value text | `a7W7.j` | font-size | 14 | 14 | ok |
| States · clearable (after play) | dark | Value text | `a7W7.j` | font-weight | 400 | 400 | ok |
| States · clearable (after play) | dark | Value text | `a7W7.j` | line-height | 21 | 21 | ok |
| States · clearable (after play) | dark | Value text | `a7W7.j` | x in trigger | 13 | 13 | ok |
| States · clearable (after play) | dark | Value text | `a7W7.j` | width | 266 | 266 | ok |
| States · clearable (after play) | dark | Indicator | `a7W7.l` | size | 16 | 16 | ok |
| States · clearable (after play) | dark | Indicator | `a7W7.l` | right inset | 13 | 13 | ok |
| States · clearable (after play) | dark | Indicator | `a7W7.l` | y in trigger | 12 | 12 | ok |
| States · clearable (after play) | dark | Indicator | `a7W7.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| States · clearable (after play) | dark | Indicator | `a7W7.l` | rotate | none | none | ok |
| States · clearable (after play) | dark | Clear trigger | `a7W7.o` | present | absent | absent | ok |
| Sizes · sm | dark | Label | `a7W1.g` | text | Framework | Framework | ok |
| Sizes · sm | dark | Label | `a7W1.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Sizes · sm | dark | Label | `a7W1.g` | font-size | 14 | 14 | ok |
| Sizes · sm | dark | Label | `a7W1.g` | font-weight | 500 | 500 | ok |
| Sizes · sm | dark | Label | `a7W1.g` | line-height | 21 | 21 | ok |
| Sizes · sm | dark | Label | `a7W1.g` | font-family | Geist | Geist | ok |
| Sizes · sm | dark | Trigger | `a7W1.i` | width | 320 | 320 | ok |
| Sizes · sm | dark | Trigger | `a7W1.i` | height | 32 | 32 | ok |
| Sizes · sm | dark | Trigger | `a7W1.i` | y from label (gap 8) | 29 | 29 | ok |
| Sizes · sm | dark | Trigger | `a7W1.i` | padding-left | 8 | 8 | ok |
| Sizes · sm | dark | Trigger | `a7W1.i` | padding-right | 32 | 32 | ok |
| Sizes · sm | dark | Trigger | `a7W1.i` | border-width | 1 | 1 | ok |
| Sizes · sm | dark | Trigger | `a7W1.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| Sizes · sm | dark | Trigger | `a7W1.i` | radius | 6 | 6 | ok |
| Sizes · sm | dark | Trigger | `a7W1.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| Sizes · sm | dark | Trigger | `a7W1.i` | outline | none | none | ok |
| Sizes · sm | dark | Value text | `a7W1.j` | text | React | React | ok |
| Sizes · sm | dark | Value text | `a7W1.j` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Sizes · sm | dark | Value text | `a7W1.j` | font-size | 14 | 14 | ok |
| Sizes · sm | dark | Value text | `a7W1.j` | font-weight | 400 | 400 | ok |
| Sizes · sm | dark | Value text | `a7W1.j` | line-height | 21 | 21 | ok |
| Sizes · sm | dark | Value text | `a7W1.j` | x in trigger | 9 | 9 | ok |
| Sizes · sm | dark | Value text | `a7W1.j` | width | 278 | 278 | ok |
| Sizes · sm | dark | Indicator | `a7W1.l` | size | 16 | 16 | ok |
| Sizes · sm | dark | Indicator | `a7W1.l` | right inset | 9 | 9 | ok |
| Sizes · sm | dark | Indicator | `a7W1.l` | y in trigger | 8 | 8 | ok |
| Sizes · sm | dark | Indicator | `a7W1.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| Sizes · sm | dark | Indicator | `a7W1.l` | rotate | none | none | ok |
| Sizes · sm | dark | Clear trigger | `a7W1.o` | present | absent | absent | ok |
| Sizes · md | dark | Label | `a7VY.g` | text | Framework | Framework | ok |
| Sizes · md | dark | Label | `a7VY.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Sizes · md | dark | Label | `a7VY.g` | font-size | 14 | 14 | ok |
| Sizes · md | dark | Label | `a7VY.g` | font-weight | 500 | 500 | ok |
| Sizes · md | dark | Label | `a7VY.g` | line-height | 21 | 21 | ok |
| Sizes · md | dark | Label | `a7VY.g` | font-family | Geist | Geist | ok |
| Sizes · md | dark | Trigger | `a7VY.i` | width | 320 | 320 | ok |
| Sizes · md | dark | Trigger | `a7VY.i` | height | 40 | 40 | ok |
| Sizes · md | dark | Trigger | `a7VY.i` | y from label (gap 8) | 29 | 29 | ok |
| Sizes · md | dark | Trigger | `a7VY.i` | padding-left | 12 | 12 | ok |
| Sizes · md | dark | Trigger | `a7VY.i` | padding-right | 40 | 40 | ok |
| Sizes · md | dark | Trigger | `a7VY.i` | border-width | 1 | 1 | ok |
| Sizes · md | dark | Trigger | `a7VY.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| Sizes · md | dark | Trigger | `a7VY.i` | radius | 6 | 6 | ok |
| Sizes · md | dark | Trigger | `a7VY.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| Sizes · md | dark | Trigger | `a7VY.i` | outline | none | none | ok |
| Sizes · md | dark | Value text | `a7VY.j` | text | React | React | ok |
| Sizes · md | dark | Value text | `a7VY.j` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Sizes · md | dark | Value text | `a7VY.j` | font-size | 14 | 14 | ok |
| Sizes · md | dark | Value text | `a7VY.j` | font-weight | 400 | 400 | ok |
| Sizes · md | dark | Value text | `a7VY.j` | line-height | 21 | 21 | ok |
| Sizes · md | dark | Value text | `a7VY.j` | x in trigger | 13 | 13 | ok |
| Sizes · md | dark | Value text | `a7VY.j` | width | 266 | 266 | ok |
| Sizes · md | dark | Indicator | `a7VY.l` | size | 16 | 16 | ok |
| Sizes · md | dark | Indicator | `a7VY.l` | right inset | 13 | 13 | ok |
| Sizes · md | dark | Indicator | `a7VY.l` | y in trigger | 12 | 12 | ok |
| Sizes · md | dark | Indicator | `a7VY.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| Sizes · md | dark | Indicator | `a7VY.l` | rotate | none | none | ok |
| Sizes · md | dark | Clear trigger | `a7VY.o` | present | absent | absent | ok |
| Sizes · lg | dark | Label | `a7VV.g` | text | Framework | Framework | ok |
| Sizes · lg | dark | Label | `a7VV.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Sizes · lg | dark | Label | `a7VV.g` | font-size | 14 | 14 | ok |
| Sizes · lg | dark | Label | `a7VV.g` | font-weight | 500 | 500 | ok |
| Sizes · lg | dark | Label | `a7VV.g` | line-height | 21 | 21 | ok |
| Sizes · lg | dark | Label | `a7VV.g` | font-family | Geist | Geist | ok |
| Sizes · lg | dark | Trigger | `a7VV.i` | width | 320 | 320 | ok |
| Sizes · lg | dark | Trigger | `a7VV.i` | height | 48 | 48 | ok |
| Sizes · lg | dark | Trigger | `a7VV.i` | y from label (gap 8) | 29 | 29 | ok |
| Sizes · lg | dark | Trigger | `a7VV.i` | padding-left | 16 | 16 | ok |
| Sizes · lg | dark | Trigger | `a7VV.i` | padding-right | 40 | 40 | ok |
| Sizes · lg | dark | Trigger | `a7VV.i` | border-width | 1 | 1 | ok |
| Sizes · lg | dark | Trigger | `a7VV.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| Sizes · lg | dark | Trigger | `a7VV.i` | radius | 6 | 6 | ok |
| Sizes · lg | dark | Trigger | `a7VV.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| Sizes · lg | dark | Trigger | `a7VV.i` | outline | none | none | ok |
| Sizes · lg | dark | Value text | `a7VV.j` | text | React | React | ok |
| Sizes · lg | dark | Value text | `a7VV.j` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Sizes · lg | dark | Value text | `a7VV.j` | font-size | 16 | 16 | ok |
| Sizes · lg | dark | Value text | `a7VV.j` | font-weight | 400 | 400 | ok |
| Sizes · lg | dark | Value text | `a7VV.j` | line-height | 24 | 24 | ok |
| Sizes · lg | dark | Value text | `a7VV.j` | x in trigger | 17 | 17 | ok |
| Sizes · lg | dark | Value text | `a7VV.j` | width | 262 | 262 | ok |
| Sizes · lg | dark | Indicator | `a7VV.l` | size | 16 | 16 | ok |
| Sizes · lg | dark | Indicator | `a7VV.l` | right inset | 17 | 17 | ok |
| Sizes · lg | dark | Indicator | `a7VV.l` | y in trigger | 16 | 16 | ok |
| Sizes · lg | dark | Indicator | `a7VV.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| Sizes · lg | dark | Indicator | `a7VV.l` | rotate | none | none | ok |
| Sizes · lg | dark | Clear trigger | `a7VV.o` | present | absent | absent | ok |
| Examples · Open | dark | Label | `a7VL.g` | text | Framework | Framework | ok |
| Examples · Open | dark | Label | `a7VL.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Open | dark | Label | `a7VL.g` | font-size | 14 | 14 | ok |
| Examples · Open | dark | Label | `a7VL.g` | font-weight | 500 | 500 | ok |
| Examples · Open | dark | Label | `a7VL.g` | line-height | 21 | 21 | ok |
| Examples · Open | dark | Label | `a7VL.g` | font-family | Geist | Geist | ok |
| Examples · Open | dark | Trigger | `a7VL.i` | width | 320 | 320 | ok |
| Examples · Open | dark | Trigger | `a7VL.i` | height | 40 | 40 | ok |
| Examples · Open | dark | Trigger | `a7VL.i` | y from label (gap 8) | 29 | 29 | ok |
| Examples · Open | dark | Trigger | `a7VL.i` | padding-left | 12 | 12 | ok |
| Examples · Open | dark | Trigger | `a7VL.i` | padding-right | 40 | 40 | ok |
| Examples · Open | dark | Trigger | `a7VL.i` | border-width | 1 | 1 | ok |
| Examples · Open | dark | Trigger | `a7VL.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| Examples · Open | dark | Trigger | `a7VL.i` | radius | 6 | 6 | ok |
| Examples · Open | dark | Trigger | `a7VL.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| Examples · Open | dark | Trigger | `a7VL.i` | outline | none | none | ok |
| Examples · Open | dark | Value text | `a7VL.j` | text | Vue | Vue | ok |
| Examples · Open | dark | Value text | `a7VL.j` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Open | dark | Value text | `a7VL.j` | font-size | 14 | 14 | ok |
| Examples · Open | dark | Value text | `a7VL.j` | font-weight | 400 | 400 | ok |
| Examples · Open | dark | Value text | `a7VL.j` | line-height | 21 | 21 | ok |
| Examples · Open | dark | Value text | `a7VL.j` | x in trigger | 13 | 13 | ok |
| Examples · Open | dark | Value text | `a7VL.j` | width | 266 | 266 | ok |
| Examples · Open | dark | Indicator | `a7VL.l` | size | 16 | 16 | ok |
| Examples · Open | dark | Indicator | `a7VL.l` | right inset | 13 | 13 | ok |
| Examples · Open | dark | Indicator | `a7VL.l` | y in trigger | 12 | 12 | ok |
| Examples · Open | dark | Indicator | `a7VL.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| Examples · Open | dark | Indicator | `a7VL.l` | rotate | 180deg | 180deg | ok |
| Examples · Open | dark | Clear trigger | `a7VL.o` | present | absent | absent | ok |
| Examples · Open | dark | Content | `a7VL.p` | gap below trigger | 8 | 8 | ok |
| Examples · Open | dark | Content | `a7VL.p` | width | 320 | 320 | ok |
| Examples · Open | dark | Content | `a7VL.p` | height | 186 | 186 | ok |
| Examples · Open | dark | Content | `a7VL.p` | padding | 4 | 4 | ok |
| Examples · Open | dark | Content | `a7VL.p` | radius | 8 | 8 | ok |
| Examples · Open | dark | Content | `a7VL.p` | border-color | oklch(0.4110 0.0150 259.8) | oklch(0.4112 0.0149 259.8) | ok |
| Examples · Open | dark | Content | `a7VL.p` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| Examples · Open | dark | Content | `a7VL.p` | box-shadow | oklch(0.0000 0.0000 0.0 / 0.40) 0 4 8 -2, oklch(0.0000 0.0000 0.0 / 0.30) 0 2 4 -2 | oklch(0.0000 0.0000 0.0 / 0.40) 0 4 8 -2, oklch(0.0000 0.0000 0.0 / 0.30) 0 2 4 -2 | ok |
| Examples · Open | dark | Content | `a7VL.p` | children | item,item,item,item,item | item,item,item,item,item | ok |
| Examples · Open | dark | Item 1 | `a7VQ` | width | 310 | 310 | ok |
| Examples · Open | dark | Item 1 | `a7VQ` | height | 32 | 32 | ok |
| Examples · Open | dark | Item 1 | `a7VQ` | x in content | 5 | 5 | ok |
| Examples · Open | dark | Item 1 | `a7VQ` | y in content | 5 | 5 | ok |
| Examples · Open | dark | Item 1 | `a7VQ` | background | transparent | transparent | ok |
| Examples · Open | dark | Item 1 | `a7VQ` | radius | 6 | 6 | ok |
| Examples · Open | dark | Item 1 | `a7VQ` | text color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Open | dark | Item 1 | `a7VQ` | font-weight | 400 | 400 | ok |
| Examples · Open | dark | Item 1 | `a7VQ` | line-height | 21 | 21 | ok |
| Examples · Open | dark | Item 1 | `a7VQ` | check | absent | absent | ok |
| Examples · Open | dark | Item 2 | `a7VP` | width | 310 | 310 | ok |
| Examples · Open | dark | Item 2 | `a7VP` | height | 32 | 32 | ok |
| Examples · Open | dark | Item 2 | `a7VP` | x in content | 5 | 5 | ok |
| Examples · Open | dark | Item 2 | `a7VP` | y in content | 41 | 41 | ok |
| Examples · Open | dark | Item 2 | `a7VP` | background | transparent | transparent | ok |
| Examples · Open | dark | Item 2 | `a7VP` | radius | 6 | 6 | ok |
| Examples · Open | dark | Item 2 | `a7VP` | text color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Open | dark | Item 2 | `a7VP` | font-weight | 500 | 500 | ok |
| Examples · Open | dark | Item 2 | `a7VP` | line-height | 21 | 21 | ok |
| Examples · Open | dark | Item 2 | `a7VP` | check size | 16 | 16 | ok |
| Examples · Open | dark | Item 2 | `a7VP` | check right inset | 8 | 8 | ok |
| Examples · Open | dark | Item 2 | `a7VP` | check fill | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Open | dark | Item 3 | `a7VO` | width | 310 | 310 | ok |
| Examples · Open | dark | Item 3 | `a7VO` | height | 32 | 32 | ok |
| Examples · Open | dark | Item 3 | `a7VO` | x in content | 5 | 5 | ok |
| Examples · Open | dark | Item 3 | `a7VO` | y in content | 77 | 77 | ok |
| Examples · Open | dark | Item 3 | `a7VO` | background | transparent | transparent | ok |
| Examples · Open | dark | Item 3 | `a7VO` | radius | 6 | 6 | ok |
| Examples · Open | dark | Item 3 | `a7VO` | text color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Open | dark | Item 3 | `a7VO` | font-weight | 400 | 400 | ok |
| Examples · Open | dark | Item 3 | `a7VO` | line-height | 21 | 21 | ok |
| Examples · Open | dark | Item 3 | `a7VO` | check | absent | absent | ok |
| Examples · Open | dark | Item 4 | `a7VN` | width | 310 | 310 | ok |
| Examples · Open | dark | Item 4 | `a7VN` | height | 32 | 32 | ok |
| Examples · Open | dark | Item 4 | `a7VN` | x in content | 5 | 5 | ok |
| Examples · Open | dark | Item 4 | `a7VN` | y in content | 113 | 113 | ok |
| Examples · Open | dark | Item 4 | `a7VN` | background | transparent | transparent | ok |
| Examples · Open | dark | Item 4 | `a7VN` | radius | 6 | 6 | ok |
| Examples · Open | dark | Item 4 | `a7VN` | text color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Open | dark | Item 4 | `a7VN` | font-weight | 400 | 400 | ok |
| Examples · Open | dark | Item 4 | `a7VN` | line-height | 21 | 21 | ok |
| Examples · Open | dark | Item 4 | `a7VN` | check | absent | absent | ok |
| Examples · Open | dark | Item 5 | `a7VM` | width | 310 | 310 | ok |
| Examples · Open | dark | Item 5 | `a7VM` | height | 32 | 32 | ok |
| Examples · Open | dark | Item 5 | `a7VM` | x in content | 5 | 5 | ok |
| Examples · Open | dark | Item 5 | `a7VM` | y in content | 149 | 149 | ok |
| Examples · Open | dark | Item 5 | `a7VM` | background | transparent | transparent | ok |
| Examples · Open | dark | Item 5 | `a7VM` | radius | 6 | 6 | ok |
| Examples · Open | dark | Item 5 | `a7VM` | text color | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| Examples · Open | dark | Item 5 | `a7VM` | font-weight | 400 | 400 | ok |
| Examples · Open | dark | Item 5 | `a7VM` | line-height | 21 | 21 | ok |
| Examples · Open | dark | Item 5 | `a7VM` | check | absent | absent | ok |
| Examples · Open, Svelte highlighted | dark | Label | `a7VD.g` | text | Framework | Framework | ok |
| Examples · Open, Svelte highlighted | dark | Label | `a7VD.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Open, Svelte highlighted | dark | Label | `a7VD.g` | font-size | 14 | 14 | ok |
| Examples · Open, Svelte highlighted | dark | Label | `a7VD.g` | font-weight | 500 | 500 | ok |
| Examples · Open, Svelte highlighted | dark | Label | `a7VD.g` | line-height | 21 | 21 | ok |
| Examples · Open, Svelte highlighted | dark | Label | `a7VD.g` | font-family | Geist | Geist | ok |
| Examples · Open, Svelte highlighted | dark | Trigger | `a7VD.i` | width | 320 | 320 | ok |
| Examples · Open, Svelte highlighted | dark | Trigger | `a7VD.i` | height | 40 | 40 | ok |
| Examples · Open, Svelte highlighted | dark | Trigger | `a7VD.i` | y from label (gap 8) | 29 | 29 | ok |
| Examples · Open, Svelte highlighted | dark | Trigger | `a7VD.i` | padding-left | 12 | 12 | ok |
| Examples · Open, Svelte highlighted | dark | Trigger | `a7VD.i` | padding-right | 40 | 40 | ok |
| Examples · Open, Svelte highlighted | dark | Trigger | `a7VD.i` | border-width | 1 | 1 | ok |
| Examples · Open, Svelte highlighted | dark | Trigger | `a7VD.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| Examples · Open, Svelte highlighted | dark | Trigger | `a7VD.i` | radius | 6 | 6 | ok |
| Examples · Open, Svelte highlighted | dark | Trigger | `a7VD.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| Examples · Open, Svelte highlighted | dark | Trigger | `a7VD.i` | outline | none | none | ok |
| Examples · Open, Svelte highlighted | dark | Value text | `a7VD.j` | text | Vue | Vue | ok |
| Examples · Open, Svelte highlighted | dark | Value text | `a7VD.j` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Open, Svelte highlighted | dark | Value text | `a7VD.j` | font-size | 14 | 14 | ok |
| Examples · Open, Svelte highlighted | dark | Value text | `a7VD.j` | font-weight | 400 | 400 | ok |
| Examples · Open, Svelte highlighted | dark | Value text | `a7VD.j` | line-height | 21 | 21 | ok |
| Examples · Open, Svelte highlighted | dark | Value text | `a7VD.j` | x in trigger | 13 | 13 | ok |
| Examples · Open, Svelte highlighted | dark | Value text | `a7VD.j` | width | 266 | 266 | ok |
| Examples · Open, Svelte highlighted | dark | Indicator | `a7VD.l` | size | 16 | 16 | ok |
| Examples · Open, Svelte highlighted | dark | Indicator | `a7VD.l` | right inset | 13 | 13 | ok |
| Examples · Open, Svelte highlighted | dark | Indicator | `a7VD.l` | y in trigger | 12 | 12 | ok |
| Examples · Open, Svelte highlighted | dark | Indicator | `a7VD.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| Examples · Open, Svelte highlighted | dark | Indicator | `a7VD.l` | rotate | 180deg | 180deg | ok |
| Examples · Open, Svelte highlighted | dark | Clear trigger | `a7VD.o` | present | absent | absent | ok |
| Examples · Open, Svelte highlighted | dark | Content | `a7VD.p` | gap below trigger | 8 | 8 | ok |
| Examples · Open, Svelte highlighted | dark | Content | `a7VD.p` | width | 320 | 320 | ok |
| Examples · Open, Svelte highlighted | dark | Content | `a7VD.p` | height | 186 | 186 | ok |
| Examples · Open, Svelte highlighted | dark | Content | `a7VD.p` | padding | 4 | 4 | ok |
| Examples · Open, Svelte highlighted | dark | Content | `a7VD.p` | radius | 8 | 8 | ok |
| Examples · Open, Svelte highlighted | dark | Content | `a7VD.p` | border-color | oklch(0.4110 0.0150 259.8) | oklch(0.4112 0.0149 259.8) | ok |
| Examples · Open, Svelte highlighted | dark | Content | `a7VD.p` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| Examples · Open, Svelte highlighted | dark | Content | `a7VD.p` | box-shadow | oklch(0.0000 0.0000 0.0 / 0.40) 0 4 8 -2, oklch(0.0000 0.0000 0.0 / 0.30) 0 2 4 -2 | oklch(0.0000 0.0000 0.0 / 0.40) 0 4 8 -2, oklch(0.0000 0.0000 0.0 / 0.30) 0 2 4 -2 | ok |
| Examples · Open, Svelte highlighted | dark | Content | `a7VD.p` | children | item,item,item,item,item | item,item,item,item,item | ok |
| Examples · Open, Svelte highlighted | dark | Item 1 | `a7VI` | width | 310 | 310 | ok |
| Examples · Open, Svelte highlighted | dark | Item 1 | `a7VI` | height | 32 | 32 | ok |
| Examples · Open, Svelte highlighted | dark | Item 1 | `a7VI` | x in content | 5 | 5 | ok |
| Examples · Open, Svelte highlighted | dark | Item 1 | `a7VI` | y in content | 5 | 5 | ok |
| Examples · Open, Svelte highlighted | dark | Item 1 | `a7VI` | background | transparent | transparent | ok |
| Examples · Open, Svelte highlighted | dark | Item 1 | `a7VI` | radius | 6 | 6 | ok |
| Examples · Open, Svelte highlighted | dark | Item 1 | `a7VI` | text color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Open, Svelte highlighted | dark | Item 1 | `a7VI` | font-weight | 400 | 400 | ok |
| Examples · Open, Svelte highlighted | dark | Item 1 | `a7VI` | line-height | 21 | 21 | ok |
| Examples · Open, Svelte highlighted | dark | Item 1 | `a7VI` | text width | 294 | 294 | ok |
| Examples · Open, Svelte highlighted | dark | Item 1 | `a7VI` | check | absent | absent | ok |
| Examples · Open, Svelte highlighted | dark | Item 2 | `a7VH` | width | 310 | 310 | ok |
| Examples · Open, Svelte highlighted | dark | Item 2 | `a7VH` | height | 32 | 32 | ok |
| Examples · Open, Svelte highlighted | dark | Item 2 | `a7VH` | x in content | 5 | 5 | ok |
| Examples · Open, Svelte highlighted | dark | Item 2 | `a7VH` | y in content | 41 | 41 | ok |
| Examples · Open, Svelte highlighted | dark | Item 2 | `a7VH` | background | transparent | transparent | ok |
| Examples · Open, Svelte highlighted | dark | Item 2 | `a7VH` | radius | 6 | 6 | ok |
| Examples · Open, Svelte highlighted | dark | Item 2 | `a7VH` | text color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Open, Svelte highlighted | dark | Item 2 | `a7VH` | font-weight | 500 | 500 | ok |
| Examples · Open, Svelte highlighted | dark | Item 2 | `a7VH` | line-height | 21 | 21 | ok |
| Examples · Open, Svelte highlighted | dark | Item 2 | `a7VH` | text width | 270 | 270 | ok |
| Examples · Open, Svelte highlighted | dark | Item 2 | `a7VH` | check size | 16 | 16 | ok |
| Examples · Open, Svelte highlighted | dark | Item 2 | `a7VH` | check right inset | 8 | 8 | ok |
| Examples · Open, Svelte highlighted | dark | Item 2 | `a7VH` | check fill | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Open, Svelte highlighted | dark | Item 3 | `a7VG` | width | 310 | 310 | ok |
| Examples · Open, Svelte highlighted | dark | Item 3 | `a7VG` | height | 32 | 32 | ok |
| Examples · Open, Svelte highlighted | dark | Item 3 | `a7VG` | x in content | 5 | 5 | ok |
| Examples · Open, Svelte highlighted | dark | Item 3 | `a7VG` | y in content | 77 | 77 | ok |
| Examples · Open, Svelte highlighted | dark | Item 3 | `a7VG` | background | oklch(0.4110 0.0150 259.8) | oklch(0.4112 0.0149 259.8) | ok |
| Examples · Open, Svelte highlighted | dark | Item 3 | `a7VG` | radius | 6 | 6 | ok |
| Examples · Open, Svelte highlighted | dark | Item 3 | `a7VG` | text color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Open, Svelte highlighted | dark | Item 3 | `a7VG` | font-weight | 400 | 400 | ok |
| Examples · Open, Svelte highlighted | dark | Item 3 | `a7VG` | line-height | 21 | 21 | ok |
| Examples · Open, Svelte highlighted | dark | Item 3 | `a7VG` | text width | 294 | 294 | ok |
| Examples · Open, Svelte highlighted | dark | Item 3 | `a7VG` | check | absent | absent | ok |
| Examples · Open, Svelte highlighted | dark | Item 4 | `a7VF` | width | 310 | 310 | ok |
| Examples · Open, Svelte highlighted | dark | Item 4 | `a7VF` | height | 32 | 32 | ok |
| Examples · Open, Svelte highlighted | dark | Item 4 | `a7VF` | x in content | 5 | 5 | ok |
| Examples · Open, Svelte highlighted | dark | Item 4 | `a7VF` | y in content | 113 | 113 | ok |
| Examples · Open, Svelte highlighted | dark | Item 4 | `a7VF` | background | transparent | transparent | ok |
| Examples · Open, Svelte highlighted | dark | Item 4 | `a7VF` | radius | 6 | 6 | ok |
| Examples · Open, Svelte highlighted | dark | Item 4 | `a7VF` | text color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Open, Svelte highlighted | dark | Item 4 | `a7VF` | font-weight | 400 | 400 | ok |
| Examples · Open, Svelte highlighted | dark | Item 4 | `a7VF` | line-height | 21 | 21 | ok |
| Examples · Open, Svelte highlighted | dark | Item 4 | `a7VF` | text width | 294 | 294 | ok |
| Examples · Open, Svelte highlighted | dark | Item 4 | `a7VF` | check | absent | absent | ok |
| Examples · Open, Svelte highlighted | dark | Item 5 | `a7VE` | width | 310 | 310 | ok |
| Examples · Open, Svelte highlighted | dark | Item 5 | `a7VE` | height | 32 | 32 | ok |
| Examples · Open, Svelte highlighted | dark | Item 5 | `a7VE` | x in content | 5 | 5 | ok |
| Examples · Open, Svelte highlighted | dark | Item 5 | `a7VE` | y in content | 149 | 149 | ok |
| Examples · Open, Svelte highlighted | dark | Item 5 | `a7VE` | background | transparent | transparent | ok |
| Examples · Open, Svelte highlighted | dark | Item 5 | `a7VE` | radius | 6 | 6 | ok |
| Examples · Open, Svelte highlighted | dark | Item 5 | `a7VE` | text color | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| Examples · Open, Svelte highlighted | dark | Item 5 | `a7VE` | font-weight | 400 | 400 | ok |
| Examples · Open, Svelte highlighted | dark | Item 5 | `a7VE` | line-height | 21 | 21 | ok |
| Examples · Open, Svelte highlighted | dark | Item 5 | `a7VE` | text width | 294 | 294 | ok |
| Examples · Open, Svelte highlighted | dark | Item 5 | `a7VE` | check | absent | absent | ok |
| Examples · MultipleOpen | dark | Label | `a7V5.g` | text | Framework | Framework | ok |
| Examples · MultipleOpen | dark | Label | `a7V5.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · MultipleOpen | dark | Label | `a7V5.g` | font-size | 14 | 14 | ok |
| Examples · MultipleOpen | dark | Label | `a7V5.g` | font-weight | 500 | 500 | ok |
| Examples · MultipleOpen | dark | Label | `a7V5.g` | line-height | 21 | 21 | ok |
| Examples · MultipleOpen | dark | Label | `a7V5.g` | font-family | Geist | Geist | ok |
| Examples · MultipleOpen | dark | Trigger | `a7V5.i` | width | 320 | 320 | ok |
| Examples · MultipleOpen | dark | Trigger | `a7V5.i` | height | 40 | 40 | ok |
| Examples · MultipleOpen | dark | Trigger | `a7V5.i` | y from label (gap 8) | 29 | 29 | ok |
| Examples · MultipleOpen | dark | Trigger | `a7V5.i` | padding-left | 12 | 12 | ok |
| Examples · MultipleOpen | dark | Trigger | `a7V5.i` | padding-right | 40 | 40 | ok |
| Examples · MultipleOpen | dark | Trigger | `a7V5.i` | border-width | 1 | 1 | ok |
| Examples · MultipleOpen | dark | Trigger | `a7V5.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| Examples · MultipleOpen | dark | Trigger | `a7V5.i` | radius | 6 | 6 | ok |
| Examples · MultipleOpen | dark | Trigger | `a7V5.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| Examples · MultipleOpen | dark | Trigger | `a7V5.i` | outline | none | none | ok |
| Examples · MultipleOpen | dark | Value text | `a7V5.j` | text | React, Svelte | React, Svelte | ok |
| Examples · MultipleOpen | dark | Value text | `a7V5.j` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · MultipleOpen | dark | Value text | `a7V5.j` | font-size | 14 | 14 | ok |
| Examples · MultipleOpen | dark | Value text | `a7V5.j` | font-weight | 400 | 400 | ok |
| Examples · MultipleOpen | dark | Value text | `a7V5.j` | line-height | 21 | 21 | ok |
| Examples · MultipleOpen | dark | Value text | `a7V5.j` | x in trigger | 13 | 13 | ok |
| Examples · MultipleOpen | dark | Value text | `a7V5.j` | width | 266 | 266 | ok |
| Examples · MultipleOpen | dark | Indicator | `a7V5.l` | size | 16 | 16 | ok |
| Examples · MultipleOpen | dark | Indicator | `a7V5.l` | right inset | 13 | 13 | ok |
| Examples · MultipleOpen | dark | Indicator | `a7V5.l` | y in trigger | 12 | 12 | ok |
| Examples · MultipleOpen | dark | Indicator | `a7V5.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| Examples · MultipleOpen | dark | Indicator | `a7V5.l` | rotate | 180deg | 180deg | ok |
| Examples · MultipleOpen | dark | Clear trigger | `a7V5.o` | present | absent | absent | ok |
| Examples · MultipleOpen | dark | Content | `a7V5.p` | gap below trigger | 8 | 8 | ok |
| Examples · MultipleOpen | dark | Content | `a7V5.p` | width | 320 | 320 | ok |
| Examples · MultipleOpen | dark | Content | `a7V5.p` | height | 186 | 186 | ok |
| Examples · MultipleOpen | dark | Content | `a7V5.p` | padding | 4 | 4 | ok |
| Examples · MultipleOpen | dark | Content | `a7V5.p` | radius | 8 | 8 | ok |
| Examples · MultipleOpen | dark | Content | `a7V5.p` | border-color | oklch(0.4110 0.0150 259.8) | oklch(0.4112 0.0149 259.8) | ok |
| Examples · MultipleOpen | dark | Content | `a7V5.p` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| Examples · MultipleOpen | dark | Content | `a7V5.p` | box-shadow | oklch(0.0000 0.0000 0.0 / 0.40) 0 4 8 -2, oklch(0.0000 0.0000 0.0 / 0.30) 0 2 4 -2 | oklch(0.0000 0.0000 0.0 / 0.40) 0 4 8 -2, oklch(0.0000 0.0000 0.0 / 0.30) 0 2 4 -2 | ok |
| Examples · MultipleOpen | dark | Content | `a7V5.p` | children | item,item,item,item,item | item,item,item,item,item | ok |
| Examples · MultipleOpen | dark | Item 1 | `a7VA` | width | 310 | 310 | ok |
| Examples · MultipleOpen | dark | Item 1 | `a7VA` | height | 32 | 32 | ok |
| Examples · MultipleOpen | dark | Item 1 | `a7VA` | x in content | 5 | 5 | ok |
| Examples · MultipleOpen | dark | Item 1 | `a7VA` | y in content | 5 | 5 | ok |
| Examples · MultipleOpen | dark | Item 1 | `a7VA` | background | transparent | transparent | ok |
| Examples · MultipleOpen | dark | Item 1 | `a7VA` | radius | 6 | 6 | ok |
| Examples · MultipleOpen | dark | Item 1 | `a7VA` | text color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · MultipleOpen | dark | Item 1 | `a7VA` | font-weight | 500 | 500 | ok |
| Examples · MultipleOpen | dark | Item 1 | `a7VA` | line-height | 21 | 21 | ok |
| Examples · MultipleOpen | dark | Item 1 | `a7VA` | check size | 16 | 16 | ok |
| Examples · MultipleOpen | dark | Item 1 | `a7VA` | check right inset | 8 | 8 | ok |
| Examples · MultipleOpen | dark | Item 1 | `a7VA` | check fill | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · MultipleOpen | dark | Item 2 | `a7V9` | width | 310 | 310 | ok |
| Examples · MultipleOpen | dark | Item 2 | `a7V9` | height | 32 | 32 | ok |
| Examples · MultipleOpen | dark | Item 2 | `a7V9` | x in content | 5 | 5 | ok |
| Examples · MultipleOpen | dark | Item 2 | `a7V9` | y in content | 41 | 41 | ok |
| Examples · MultipleOpen | dark | Item 2 | `a7V9` | background | transparent | transparent | ok |
| Examples · MultipleOpen | dark | Item 2 | `a7V9` | radius | 6 | 6 | ok |
| Examples · MultipleOpen | dark | Item 2 | `a7V9` | text color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · MultipleOpen | dark | Item 2 | `a7V9` | font-weight | 400 | 400 | ok |
| Examples · MultipleOpen | dark | Item 2 | `a7V9` | line-height | 21 | 21 | ok |
| Examples · MultipleOpen | dark | Item 2 | `a7V9` | check | absent | absent | ok |
| Examples · MultipleOpen | dark | Item 3 | `a7V8` | width | 310 | 310 | ok |
| Examples · MultipleOpen | dark | Item 3 | `a7V8` | height | 32 | 32 | ok |
| Examples · MultipleOpen | dark | Item 3 | `a7V8` | x in content | 5 | 5 | ok |
| Examples · MultipleOpen | dark | Item 3 | `a7V8` | y in content | 77 | 77 | ok |
| Examples · MultipleOpen | dark | Item 3 | `a7V8` | background | transparent | transparent | ok |
| Examples · MultipleOpen | dark | Item 3 | `a7V8` | radius | 6 | 6 | ok |
| Examples · MultipleOpen | dark | Item 3 | `a7V8` | text color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · MultipleOpen | dark | Item 3 | `a7V8` | font-weight | 500 | 500 | ok |
| Examples · MultipleOpen | dark | Item 3 | `a7V8` | line-height | 21 | 21 | ok |
| Examples · MultipleOpen | dark | Item 3 | `a7V8` | check size | 16 | 16 | ok |
| Examples · MultipleOpen | dark | Item 3 | `a7V8` | check right inset | 8 | 8 | ok |
| Examples · MultipleOpen | dark | Item 3 | `a7V8` | check fill | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · MultipleOpen | dark | Item 4 | `a7V7` | width | 310 | 310 | ok |
| Examples · MultipleOpen | dark | Item 4 | `a7V7` | height | 32 | 32 | ok |
| Examples · MultipleOpen | dark | Item 4 | `a7V7` | x in content | 5 | 5 | ok |
| Examples · MultipleOpen | dark | Item 4 | `a7V7` | y in content | 113 | 113 | ok |
| Examples · MultipleOpen | dark | Item 4 | `a7V7` | background | transparent | transparent | ok |
| Examples · MultipleOpen | dark | Item 4 | `a7V7` | radius | 6 | 6 | ok |
| Examples · MultipleOpen | dark | Item 4 | `a7V7` | text color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · MultipleOpen | dark | Item 4 | `a7V7` | font-weight | 400 | 400 | ok |
| Examples · MultipleOpen | dark | Item 4 | `a7V7` | line-height | 21 | 21 | ok |
| Examples · MultipleOpen | dark | Item 4 | `a7V7` | check | absent | absent | ok |
| Examples · MultipleOpen | dark | Item 5 | `a7V6` | width | 310 | 310 | ok |
| Examples · MultipleOpen | dark | Item 5 | `a7V6` | height | 32 | 32 | ok |
| Examples · MultipleOpen | dark | Item 5 | `a7V6` | x in content | 5 | 5 | ok |
| Examples · MultipleOpen | dark | Item 5 | `a7V6` | y in content | 149 | 149 | ok |
| Examples · MultipleOpen | dark | Item 5 | `a7V6` | background | transparent | transparent | ok |
| Examples · MultipleOpen | dark | Item 5 | `a7V6` | radius | 6 | 6 | ok |
| Examples · MultipleOpen | dark | Item 5 | `a7V6` | text color | oklch(0.5040 0.0150 255.6) | oklch(0.5043 0.0147 255.6) | ok |
| Examples · MultipleOpen | dark | Item 5 | `a7V6` | font-weight | 400 | 400 | ok |
| Examples · MultipleOpen | dark | Item 5 | `a7V6` | line-height | 21 | 21 | ok |
| Examples · MultipleOpen | dark | Item 5 | `a7V6` | check | absent | absent | ok |
| Examples · Grouped | dark | Label | `a7UV.g` | text | Preset | Preset | ok |
| Examples · Grouped | dark | Label | `a7UV.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Grouped | dark | Label | `a7UV.g` | font-size | 14 | 14 | ok |
| Examples · Grouped | dark | Label | `a7UV.g` | font-weight | 500 | 500 | ok |
| Examples · Grouped | dark | Label | `a7UV.g` | line-height | 21 | 21 | ok |
| Examples · Grouped | dark | Label | `a7UV.g` | font-family | Geist | Geist | ok |
| Examples · Grouped | dark | Trigger | `a7UV.i` | width | 320 | 320 | ok |
| Examples · Grouped | dark | Trigger | `a7UV.i` | height | 40 | 40 | ok |
| Examples · Grouped | dark | Trigger | `a7UV.i` | y from label (gap 8) | 29 | 29 | ok |
| Examples · Grouped | dark | Trigger | `a7UV.i` | padding-left | 12 | 12 | ok |
| Examples · Grouped | dark | Trigger | `a7UV.i` | padding-right | 40 | 40 | ok |
| Examples · Grouped | dark | Trigger | `a7UV.i` | border-width | 1 | 1 | ok |
| Examples · Grouped | dark | Trigger | `a7UV.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| Examples · Grouped | dark | Trigger | `a7UV.i` | radius | 6 | 6 | ok |
| Examples · Grouped | dark | Trigger | `a7UV.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| Examples · Grouped | dark | Trigger | `a7UV.i` | outline | none | none | ok |
| Examples · Grouped | dark | Value text | `a7UV.j` | text | Pick a preset | Pick a preset | ok |
| Examples · Grouped | dark | Value text | `a7UV.j` | color | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| Examples · Grouped | dark | Value text | `a7UV.j` | font-size | 14 | 14 | ok |
| Examples · Grouped | dark | Value text | `a7UV.j` | font-weight | 400 | 400 | ok |
| Examples · Grouped | dark | Value text | `a7UV.j` | line-height | 21 | 21 | ok |
| Examples · Grouped | dark | Value text | `a7UV.j` | x in trigger | 13 | 13 | ok |
| Examples · Grouped | dark | Value text | `a7UV.j` | width | 266 | 266 | ok |
| Examples · Grouped | dark | Indicator | `a7UV.l` | size | 16 | 16 | ok |
| Examples · Grouped | dark | Indicator | `a7UV.l` | right inset | 13 | 13 | ok |
| Examples · Grouped | dark | Indicator | `a7UV.l` | y in trigger | 12 | 12 | ok |
| Examples · Grouped | dark | Indicator | `a7UV.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| Examples · Grouped | dark | Indicator | `a7UV.l` | rotate | 180deg | 180deg | ok |
| Examples · Grouped | dark | Clear trigger | `a7UV.o` | present | absent | absent | ok |
| Examples · Grouped | dark | Content | `a7UV.p` | gap below trigger | 8 | 8 | ok |
| Examples · Grouped | dark | Content | `a7UV.p` | width | 320 | 320 | ok |
| Examples · Grouped | dark | Content | `a7UV.p` | height | 210 | 210 | ok |
| Examples · Grouped | dark | Content | `a7UV.p` | padding | 4 | 4 | ok |
| Examples · Grouped | dark | Content | `a7UV.p` | radius | 8 | 8 | ok |
| Examples · Grouped | dark | Content | `a7UV.p` | border-color | oklch(0.4110 0.0150 259.8) | oklch(0.4112 0.0149 259.8) | ok |
| Examples · Grouped | dark | Content | `a7UV.p` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| Examples · Grouped | dark | Content | `a7UV.p` | box-shadow | oklch(0.0000 0.0000 0.0 / 0.40) 0 4 8 -2, oklch(0.0000 0.0000 0.0 / 0.30) 0 2 4 -2 | oklch(0.0000 0.0000 0.0 / 0.40) 0 4 8 -2, oklch(0.0000 0.0000 0.0 / 0.30) 0 2 4 -2 | ok |
| Examples · Grouped | dark | Content | `a7UV.p` | children | glabel,item,item,glabel,item,item | glabel,item,item,glabel,item,item | ok |
| Examples · Grouped | dark | Group label 1 | `a7V1` | height | 26 | 26 | ok |
| Examples · Grouped | dark | Group label 1 | `a7V1` | x in content | 5 | 5 | ok |
| Examples · Grouped | dark | Group label 1 | `a7V1` | y in content | 5 | 5 | ok |
| Examples · Grouped | dark | Group label 1 | `a7V1` | color | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| Examples · Grouped | dark | Group label 1 | `a7V1` | font-size | 12 | 12 | ok |
| Examples · Grouped | dark | Group label 1 | `a7V1` | font-weight | 500 | 500 | ok |
| Examples · Grouped | dark | Group label 1 | `a7V1` | line-height | 18 | 18 | ok |
| Examples · Grouped | dark | Item 2 | `a7V0` | width | 310 | 310 | ok |
| Examples · Grouped | dark | Item 2 | `a7V0` | height | 32 | 32 | ok |
| Examples · Grouped | dark | Item 2 | `a7V0` | x in content | 5 | 5 | ok |
| Examples · Grouped | dark | Item 2 | `a7V0` | y in content | 35 | 35 | ok |
| Examples · Grouped | dark | Item 2 | `a7V0` | background | transparent | transparent | ok |
| Examples · Grouped | dark | Item 2 | `a7V0` | radius | 6 | 6 | ok |
| Examples · Grouped | dark | Item 2 | `a7V0` | text color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Grouped | dark | Item 2 | `a7V0` | font-weight | 400 | 400 | ok |
| Examples · Grouped | dark | Item 2 | `a7V0` | line-height | 21 | 21 | ok |
| Examples · Grouped | dark | Item 2 | `a7V0` | check | absent | absent | ok |
| Examples · Grouped | dark | Item 3 | `a7UZ` | width | 310 | 310 | ok |
| Examples · Grouped | dark | Item 3 | `a7UZ` | height | 32 | 32 | ok |
| Examples · Grouped | dark | Item 3 | `a7UZ` | x in content | 5 | 5 | ok |
| Examples · Grouped | dark | Item 3 | `a7UZ` | y in content | 71 | 71 | ok |
| Examples · Grouped | dark | Item 3 | `a7UZ` | background | transparent | transparent | ok |
| Examples · Grouped | dark | Item 3 | `a7UZ` | radius | 6 | 6 | ok |
| Examples · Grouped | dark | Item 3 | `a7UZ` | text color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Grouped | dark | Item 3 | `a7UZ` | font-weight | 400 | 400 | ok |
| Examples · Grouped | dark | Item 3 | `a7UZ` | line-height | 21 | 21 | ok |
| Examples · Grouped | dark | Item 3 | `a7UZ` | check | absent | absent | ok |
| Examples · Grouped | dark | Group label 4 | `a7UY` | height | 26 | 26 | ok |
| Examples · Grouped | dark | Group label 4 | `a7UY` | x in content | 5 | 5 | ok |
| Examples · Grouped | dark | Group label 4 | `a7UY` | y in content | 107 | 107 | ok |
| Examples · Grouped | dark | Group label 4 | `a7UY` | color | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| Examples · Grouped | dark | Group label 4 | `a7UY` | font-size | 12 | 12 | ok |
| Examples · Grouped | dark | Group label 4 | `a7UY` | font-weight | 500 | 500 | ok |
| Examples · Grouped | dark | Group label 4 | `a7UY` | line-height | 18 | 18 | ok |
| Examples · Grouped | dark | Item 5 | `a7UX` | width | 310 | 310 | ok |
| Examples · Grouped | dark | Item 5 | `a7UX` | height | 32 | 32 | ok |
| Examples · Grouped | dark | Item 5 | `a7UX` | x in content | 5 | 5 | ok |
| Examples · Grouped | dark | Item 5 | `a7UX` | y in content | 137 | 137 | ok |
| Examples · Grouped | dark | Item 5 | `a7UX` | background | transparent | transparent | ok |
| Examples · Grouped | dark | Item 5 | `a7UX` | radius | 6 | 6 | ok |
| Examples · Grouped | dark | Item 5 | `a7UX` | text color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Grouped | dark | Item 5 | `a7UX` | font-weight | 400 | 400 | ok |
| Examples · Grouped | dark | Item 5 | `a7UX` | line-height | 21 | 21 | ok |
| Examples · Grouped | dark | Item 5 | `a7UX` | check | absent | absent | ok |
| Examples · Grouped | dark | Item 6 | `a7UW` | width | 310 | 310 | ok |
| Examples · Grouped | dark | Item 6 | `a7UW` | height | 32 | 32 | ok |
| Examples · Grouped | dark | Item 6 | `a7UW` | x in content | 5 | 5 | ok |
| Examples · Grouped | dark | Item 6 | `a7UW` | y in content | 173 | 173 | ok |
| Examples · Grouped | dark | Item 6 | `a7UW` | background | transparent | transparent | ok |
| Examples · Grouped | dark | Item 6 | `a7UW` | radius | 6 | 6 | ok |
| Examples · Grouped | dark | Item 6 | `a7UW` | text color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Grouped | dark | Item 6 | `a7UW` | font-weight | 400 | 400 | ok |
| Examples · Grouped | dark | Item 6 | `a7UW` | line-height | 21 | 21 | ok |
| Examples · Grouped | dark | Item 6 | `a7UW` | check | absent | absent | ok |
| Examples · Default (after play) | dark | Label | `a7US.g` | text | Framework | Framework | ok |
| Examples · Default (after play) | dark | Label | `a7US.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Default (after play) | dark | Label | `a7US.g` | font-size | 14 | 14 | ok |
| Examples · Default (after play) | dark | Label | `a7US.g` | font-weight | 500 | 500 | ok |
| Examples · Default (after play) | dark | Label | `a7US.g` | line-height | 21 | 21 | ok |
| Examples · Default (after play) | dark | Label | `a7US.g` | font-family | Geist | Geist | ok |
| Examples · Default (after play) | dark | Trigger | `a7US.i` | width | 320 | 320 | ok |
| Examples · Default (after play) | dark | Trigger | `a7US.i` | height | 40 | 40 | ok |
| Examples · Default (after play) | dark | Trigger | `a7US.i` | y from label (gap 8) | 29 | 29 | ok |
| Examples · Default (after play) | dark | Trigger | `a7US.i` | padding-left | 12 | 12 | ok |
| Examples · Default (after play) | dark | Trigger | `a7US.i` | padding-right | 40 | 40 | ok |
| Examples · Default (after play) | dark | Trigger | `a7US.i` | border-width | 1 | 1 | ok |
| Examples · Default (after play) | dark | Trigger | `a7US.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| Examples · Default (after play) | dark | Trigger | `a7US.i` | radius | 6 | 6 | ok |
| Examples · Default (after play) | dark | Trigger | `a7US.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| Examples · Default (after play) | dark | Trigger | `a7US.i` | outline | solid 2 | solid 2 | ok |
| Examples · Default (after play) | dark | Trigger | `a7US.i` | outline-color | oklch(0.7300 0.1410 258.0) | oklch(0.7300 0.1410 258.0) | ok |
| Examples · Default (after play) | dark | Trigger | `a7US.i` | outline-offset | 0 | 0 | ok |
| Examples · Default (after play) | dark | Value text | `a7US.j` | text | Svelte | Svelte | ok |
| Examples · Default (after play) | dark | Value text | `a7US.j` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · Default (after play) | dark | Value text | `a7US.j` | font-size | 14 | 14 | ok |
| Examples · Default (after play) | dark | Value text | `a7US.j` | font-weight | 400 | 400 | ok |
| Examples · Default (after play) | dark | Value text | `a7US.j` | line-height | 21 | 21 | ok |
| Examples · Default (after play) | dark | Value text | `a7US.j` | x in trigger | 13 | 13 | ok |
| Examples · Default (after play) | dark | Value text | `a7US.j` | width | 266 | 266 | ok |
| Examples · Default (after play) | dark | Indicator | `a7US.l` | size | 16 | 16 | ok |
| Examples · Default (after play) | dark | Indicator | `a7US.l` | right inset | 13 | 13 | ok |
| Examples · Default (after play) | dark | Indicator | `a7US.l` | y in trigger | 12 | 12 | ok |
| Examples · Default (after play) | dark | Indicator | `a7US.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| Examples · Default (after play) | dark | Indicator | `a7US.l` | rotate | none | none | ok |
| Examples · Default (after play) | dark | Clear trigger | `a7US.o` | present | absent | absent | ok |
| Examples · WithField | dark | Label | `a7UP.g` | text | Framework | Framework | ok |
| Examples · WithField | dark | Label | `a7UP.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · WithField | dark | Label | `a7UP.g` | font-size | 14 | 14 | ok |
| Examples · WithField | dark | Label | `a7UP.g` | font-weight | 500 | 500 | ok |
| Examples · WithField | dark | Label | `a7UP.g` | line-height | 21 | 21 | ok |
| Examples · WithField | dark | Label | `a7UP.g` | font-family | Geist | Geist | ok |
| Examples · WithField | dark | Trigger | `a7UP.i` | width | 320 | 320 | ok |
| Examples · WithField | dark | Trigger | `a7UP.i` | height | 40 | 40 | ok |
| Examples · WithField | dark | Trigger | `a7UP.i` | y from label (gap 8) | 29 | 29 | ok |
| Examples · WithField | dark | Trigger | `a7UP.i` | padding-left | 12 | 12 | ok |
| Examples · WithField | dark | Trigger | `a7UP.i` | padding-right | 40 | 40 | ok |
| Examples · WithField | dark | Trigger | `a7UP.i` | border-width | 1 | 1 | ok |
| Examples · WithField | dark | Trigger | `a7UP.i` | border-color | oklch(0.5940 0.0150 258.4) | oklch(0.5944 0.0155 258.4) | ok |
| Examples · WithField | dark | Trigger | `a7UP.i` | radius | 6 | 6 | ok |
| Examples · WithField | dark | Trigger | `a7UP.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| Examples · WithField | dark | Trigger | `a7UP.i` | outline | none | none | ok |
| Examples · WithField | dark | Value text | `a7UP.j` | text | Pick a framework | Pick a framework | ok |
| Examples · WithField | dark | Value text | `a7UP.j` | color | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| Examples · WithField | dark | Value text | `a7UP.j` | font-size | 14 | 14 | ok |
| Examples · WithField | dark | Value text | `a7UP.j` | font-weight | 400 | 400 | ok |
| Examples · WithField | dark | Value text | `a7UP.j` | line-height | 21 | 21 | ok |
| Examples · WithField | dark | Value text | `a7UP.j` | x in trigger | 13 | 13 | ok |
| Examples · WithField | dark | Value text | `a7UP.j` | width | 266 | 266 | ok |
| Examples · WithField | dark | Indicator | `a7UP.l` | size | 16 | 16 | ok |
| Examples · WithField | dark | Indicator | `a7UP.l` | right inset | 13 | 13 | ok |
| Examples · WithField | dark | Indicator | `a7UP.l` | y in trigger | 12 | 12 | ok |
| Examples · WithField | dark | Indicator | `a7UP.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| Examples · WithField | dark | Indicator | `a7UP.l` | rotate | none | none | ok |
| Examples · WithField | dark | Clear trigger | `a7UP.o` | present | absent | absent | ok |
| Examples · WithFieldInvalid | dark | Label | `a7UL.g` | text | Framework | Framework | ok |
| Examples · WithFieldInvalid | dark | Label | `a7UL.g` | color | oklch(1.0000 0.0000 0.0) | oklch(1.0000 0.0000 260.0) | ok |
| Examples · WithFieldInvalid | dark | Label | `a7UL.g` | font-size | 14 | 14 | ok |
| Examples · WithFieldInvalid | dark | Label | `a7UL.g` | font-weight | 500 | 500 | ok |
| Examples · WithFieldInvalid | dark | Label | `a7UL.g` | line-height | 21 | 21 | ok |
| Examples · WithFieldInvalid | dark | Label | `a7UL.g` | font-family | Geist | Geist | ok |
| Examples · WithFieldInvalid | dark | Trigger | `a7UL.i` | width | 320 | 320 | ok |
| Examples · WithFieldInvalid | dark | Trigger | `a7UL.i` | height | 40 | 40 | ok |
| Examples · WithFieldInvalid | dark | Trigger | `a7UL.i` | y from label (gap 8) | 29 | 29 | ok |
| Examples · WithFieldInvalid | dark | Trigger | `a7UL.i` | padding-left | 12 | 12 | ok |
| Examples · WithFieldInvalid | dark | Trigger | `a7UL.i` | padding-right | 40 | 40 | ok |
| Examples · WithFieldInvalid | dark | Trigger | `a7UL.i` | border-width | 1 | 1 | ok |
| Examples · WithFieldInvalid | dark | Trigger | `a7UL.i` | border-color | oklch(0.7080 0.1840 25.2) | oklch(0.7077 0.1844 25.2) | ok |
| Examples · WithFieldInvalid | dark | Trigger | `a7UL.i` | radius | 6 | 6 | ok |
| Examples · WithFieldInvalid | dark | Trigger | `a7UL.i` | background | oklch(0.3200 0.0120 258.4) | oklch(0.3196 0.0121 258.4) | ok |
| Examples · WithFieldInvalid | dark | Trigger | `a7UL.i` | outline | none | none | ok |
| Examples · WithFieldInvalid | dark | Value text | `a7UL.j` | text | Pick a framework | Pick a framework | ok |
| Examples · WithFieldInvalid | dark | Value text | `a7UL.j` | color | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| Examples · WithFieldInvalid | dark | Value text | `a7UL.j` | font-size | 14 | 14 | ok |
| Examples · WithFieldInvalid | dark | Value text | `a7UL.j` | font-weight | 400 | 400 | ok |
| Examples · WithFieldInvalid | dark | Value text | `a7UL.j` | line-height | 21 | 21 | ok |
| Examples · WithFieldInvalid | dark | Value text | `a7UL.j` | x in trigger | 13 | 13 | ok |
| Examples · WithFieldInvalid | dark | Value text | `a7UL.j` | width | 266 | 266 | ok |
| Examples · WithFieldInvalid | dark | Indicator | `a7UL.l` | size | 16 | 16 | ok |
| Examples · WithFieldInvalid | dark | Indicator | `a7UL.l` | right inset | 13 | 13 | ok |
| Examples · WithFieldInvalid | dark | Indicator | `a7UL.l` | y in trigger | 12 | 12 | ok |
| Examples · WithFieldInvalid | dark | Indicator | `a7UL.l` | fill | oklch(0.8690 0.0110 261.8) | oklch(0.8689 0.0106 261.8) | ok |
| Examples · WithFieldInvalid | dark | Indicator | `a7UL.l` | rotate | none | none | ok |
| Examples · WithFieldInvalid | dark | Clear trigger | `a7UL.o` | present | absent | absent | ok |
