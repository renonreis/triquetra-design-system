# Parity: Menu · spec 0009

Code side: the PR's Storybook preview (`https://pr-99.triquetra-storybook.pages.dev`), built by CI from `0ed21e9` (the measurement SHA); each visual story opened at 1280 × 720 in light and dark, after its `play` finished and fonts loaded, read with `getComputedStyle` and `getBoundingClientRect`. Later commits of the PR change baselines and docs only.

Paper side: the `get_jsx` of the run's nodes on `a5JC` (light: `States` `a5JM`, `Content` `a5KP`) and `a5N1` (dark: `a5PC`, `a5O4`), token references resolved from `tokens.json` at the measurement SHA (`-dark` names to the dark mode value), laid out in the same Chromium with Geist and read with the same code. Parts are found by `data-scope="menu"` and `data-part` in code and by layer name in Paper, in DOM order.

Normalization follows spec 0005: px rounded to 0.5; OKLCH components rounded half up to 3 decimals, hue `-` at zero chroma; first font family. Shadows are compared layer by layer, as geometry plus 8 bit RGB and alpha to 2 decimals, because Paper stores shadow colors as 8 bit hex; Tailwind's empty ring layers (`0 0 0 0` transparent), which draw nothing, are dropped. Gap to the trigger and start edge offset are rounded to whole px (half up). Item lines are counted with `Range.getClientRects()` on the text node in code and as the text box height over its line height in Paper. Trigger widths compare with a 1 px tolerance.

Excluded: Paper only chrome and exact text box widths.

**Result: 652 rows, 650 `match`, 2 `DIFF`, both accepted as a `deviation`** (see _Differences_).

## Differences

| Story | Mode | Part | Paper node | Property | Code value | Paper value | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| groups | light | list | a5L0 | start edge offset | 1 | 0 | DIFF |
| groups | dark | list | a5OR | start edge offset | 1 | 0 | DIFF |

The raw offset is 0.5 px in both modes. The `Project` trigger is 79 px wide, so the story's centered layout puts its start edge on a half pixel (600.5); Ark's positioning (Floating UI) places the list on a whole pixel (601). The other three stories have 81.5 px triggers, whose start edge (599.25) snaps to an offset below 0.25 px, which rounds to 0. Paper places the list and the trigger in one column, so its offset is exactly 0.

**Resolution**: `deviation`, approved by the maintainer on 2026-12-17. A measurement artefact of the story layout, not a design difference: no code or Paper change. Follow up in [index.md](../index.md#follow-up): give the start edge offset the same 1 px tolerance as trigger widths at the next overlay parity.

## Negative control

In the comparison input only, no Paper write: on `highlighted`, the Paper background of the "Duplicate" item was swapped from `bg.subtle` to `bg.surface`. The comparison reported:

| Story | Mode | Part | Paper node | Property | Code value | Paper value | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| highlighted | light | item 2 | a5KJ | background | oklch(0.961 0.005 258.32) | oklch(1 0 -) | DIFF |
| highlighted | dark | item 2 | a5PP | background | oklch(0.411 0.015 259.82) | oklch(0.32 0.012 258.37) | DIFF |

## Rows

| Story | Mode | Part | Paper node | Property | Code value | Paper value | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| default | light | list | a5JX | width | 96 | 96 | match |
| default | light | list | a5JX | height | 155 | 155 | match |
| default | light | list | a5JX | padding top | 4 | 4 | match |
| default | light | list | a5JX | padding right | 4 | 4 | match |
| default | light | list | a5JX | padding bottom | 4 | 4 | match |
| default | light | list | a5JX | padding left | 4 | 4 | match |
| default | light | list | a5JX | gap | 4 | 4 | match |
| default | light | list | a5JX | radius | 8 | 8 | match |
| default | light | list | a5JX | background | oklch(1 0 -) | oklch(1 0 -) | match |
| default | light | list | a5JX | border width | 1 | 1 | match |
| default | light | list | a5JX | border color | oklch(0.869 0.011 261.79) | oklch(0.869 0.011 261.79) | match |
| default | light | list | a5JX | box shadow | 0px 4px 8px -2px rgb(26 29 33) a 0.08; 0px 2px 4px -2px rgb(26 29 33) a 0.06 | 0px 4px 8px -2px rgb(26 29 33) a 0.08; 0px 2px 4px -2px rgb(26 29 33) a 0.06 | match |
| default | light | list | a5JX | placement | bottom-start | bottom-start | match |
| default | light | list | a5JX | gap to trigger | 8 | 8 | match |
| default | light | list | a5JX | start edge offset | 0 | 0 | match |
| default | light | item 1 | a5JY | height | 32 | 32 | match |
| default | light | item 1 | a5JY | padding side | 8 8 | 8 8 | match |
| default | light | item 1 | a5JY | padding vertical | 4 4 | 4 4 | match |
| default | light | item 1 | a5JY | radius | 6 | 6 | match |
| default | light | item 1 | a5JY | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| default | light | item 1 | a5JY | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| default | light | item 1 | a5JY | font family | Geist | Geist | match |
| default | light | item 1 | a5JY | font size | 14 | 14 | match |
| default | light | item 1 | a5JY | font weight | 400 | 400 | match |
| default | light | item 1 | a5JY | line height | 21 | 21 | match |
| default | light | item 1 | a5JY | lines | 1 | 1 | match |
| default | light | item 2 | a5K0 | height | 32 | 32 | match |
| default | light | item 2 | a5K0 | padding side | 8 8 | 8 8 | match |
| default | light | item 2 | a5K0 | padding vertical | 4 4 | 4 4 | match |
| default | light | item 2 | a5K0 | radius | 6 | 6 | match |
| default | light | item 2 | a5K0 | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| default | light | item 2 | a5K0 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| default | light | item 2 | a5K0 | font family | Geist | Geist | match |
| default | light | item 2 | a5K0 | font size | 14 | 14 | match |
| default | light | item 2 | a5K0 | font weight | 400 | 400 | match |
| default | light | item 2 | a5K0 | line height | 21 | 21 | match |
| default | light | item 2 | a5K0 | lines | 1 | 1 | match |
| default | light | item 3 | a5K2 | height | 32 | 32 | match |
| default | light | item 3 | a5K2 | padding side | 8 8 | 8 8 | match |
| default | light | item 3 | a5K2 | padding vertical | 4 4 | 4 4 | match |
| default | light | item 3 | a5K2 | radius | 6 | 6 | match |
| default | light | item 3 | a5K2 | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| default | light | item 3 | a5K2 | color | oklch(0.687 0.016 254.64) | oklch(0.687 0.016 254.64) | match |
| default | light | item 3 | a5K2 | font family | Geist | Geist | match |
| default | light | item 3 | a5K2 | font size | 14 | 14 | match |
| default | light | item 3 | a5K2 | font weight | 400 | 400 | match |
| default | light | item 3 | a5K2 | line height | 21 | 21 | match |
| default | light | item 3 | a5K2 | lines | 1 | 1 | match |
| default | light | item 4 | a5K5 | height | 32 | 32 | match |
| default | light | item 4 | a5K5 | padding side | 8 8 | 8 8 | match |
| default | light | item 4 | a5K5 | padding vertical | 4 4 | 4 4 | match |
| default | light | item 4 | a5K5 | radius | 6 | 6 | match |
| default | light | item 4 | a5K5 | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| default | light | item 4 | a5K5 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| default | light | item 4 | a5K5 | font family | Geist | Geist | match |
| default | light | item 4 | a5K5 | font size | 14 | 14 | match |
| default | light | item 4 | a5K5 | font weight | 400 | 400 | match |
| default | light | item 4 | a5K5 | line height | 21 | 21 | match |
| default | light | item 4 | a5K5 | lines | 1 | 1 | match |
| default | light | groups |  | count | 0 | 0 | match |
| default | light | separators |  | count | 1 | 1 | match |
| default | light | separator 1 | a5K4 | height | 1 | 1 | match |
| default | light | separator 1 | a5K4 | color | oklch(0.869 0.011 261.79) | oklch(0.869 0.011 261.79) | match |
| default | light | separator 1 | a5K4 | width minus list width | -2 | -2 | match |
| default | light | separator 1 | a5K4 | left in list | 1 | 1 | match |
| default | light | separator 1 | a5K4 | space above | 4 | 4 | match |
| default | light | separator 1 | a5K4 | space below | 4 | 4 | match |
| default | light | trigger | a5JV | width | 81.5 | 81.5 | match |
| default | light | trigger | a5JV | height | 40 | 40 | match |
| default | light | trigger | a5JV | padding inline | 16 16 | 16 16 | match |
| default | light | trigger | a5JV | radius | 6 | 6 | match |
| default | light | trigger | a5JV | background | oklch(0.961 0.005 258.32) | oklch(0.961 0.005 258.32) | match |
| default | light | trigger | a5JV | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| default | light | trigger | a5JV | font family | Geist | Geist | match |
| default | light | trigger | a5JV | font size | 14 | 14 | match |
| default | light | trigger | a5JV | font weight | 500 | 500 | match |
| default | light | trigger | a5JV | line height | 21 | 21 | match |
| highlighted | light | list | a5KD | width | 96 | 96 | match |
| highlighted | light | list | a5KD | height | 155 | 155 | match |
| highlighted | light | list | a5KD | padding top | 4 | 4 | match |
| highlighted | light | list | a5KD | padding right | 4 | 4 | match |
| highlighted | light | list | a5KD | padding bottom | 4 | 4 | match |
| highlighted | light | list | a5KD | padding left | 4 | 4 | match |
| highlighted | light | list | a5KD | gap | 4 | 4 | match |
| highlighted | light | list | a5KD | radius | 8 | 8 | match |
| highlighted | light | list | a5KD | background | oklch(1 0 -) | oklch(1 0 -) | match |
| highlighted | light | list | a5KD | border width | 1 | 1 | match |
| highlighted | light | list | a5KD | border color | oklch(0.869 0.011 261.79) | oklch(0.869 0.011 261.79) | match |
| highlighted | light | list | a5KD | box shadow | 0px 4px 8px -2px rgb(26 29 33) a 0.08; 0px 2px 4px -2px rgb(26 29 33) a 0.06 | 0px 4px 8px -2px rgb(26 29 33) a 0.08; 0px 2px 4px -2px rgb(26 29 33) a 0.06 | match |
| highlighted | light | list | a5KD | placement | bottom-start | bottom-start | match |
| highlighted | light | list | a5KD | gap to trigger | 8 | 8 | match |
| highlighted | light | list | a5KD | start edge offset | 0 | 0 | match |
| highlighted | light | item 1 | a5KL | height | 32 | 32 | match |
| highlighted | light | item 1 | a5KL | padding side | 8 8 | 8 8 | match |
| highlighted | light | item 1 | a5KL | padding vertical | 4 4 | 4 4 | match |
| highlighted | light | item 1 | a5KL | radius | 6 | 6 | match |
| highlighted | light | item 1 | a5KL | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| highlighted | light | item 1 | a5KL | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| highlighted | light | item 1 | a5KL | font family | Geist | Geist | match |
| highlighted | light | item 1 | a5KL | font size | 14 | 14 | match |
| highlighted | light | item 1 | a5KL | font weight | 400 | 400 | match |
| highlighted | light | item 1 | a5KL | line height | 21 | 21 | match |
| highlighted | light | item 1 | a5KL | lines | 1 | 1 | match |
| highlighted | light | item 2 | a5KJ | height | 32 | 32 | match |
| highlighted | light | item 2 | a5KJ | padding side | 8 8 | 8 8 | match |
| highlighted | light | item 2 | a5KJ | padding vertical | 4 4 | 4 4 | match |
| highlighted | light | item 2 | a5KJ | radius | 6 | 6 | match |
| highlighted | light | item 2 | a5KJ | background | oklch(0.961 0.005 258.32) | oklch(0.961 0.005 258.32) | match |
| highlighted | light | item 2 | a5KJ | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| highlighted | light | item 2 | a5KJ | font family | Geist | Geist | match |
| highlighted | light | item 2 | a5KJ | font size | 14 | 14 | match |
| highlighted | light | item 2 | a5KJ | font weight | 400 | 400 | match |
| highlighted | light | item 2 | a5KJ | line height | 21 | 21 | match |
| highlighted | light | item 2 | a5KJ | lines | 1 | 1 | match |
| highlighted | light | item 3 | a5KH | height | 32 | 32 | match |
| highlighted | light | item 3 | a5KH | padding side | 8 8 | 8 8 | match |
| highlighted | light | item 3 | a5KH | padding vertical | 4 4 | 4 4 | match |
| highlighted | light | item 3 | a5KH | radius | 6 | 6 | match |
| highlighted | light | item 3 | a5KH | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| highlighted | light | item 3 | a5KH | color | oklch(0.687 0.016 254.64) | oklch(0.687 0.016 254.64) | match |
| highlighted | light | item 3 | a5KH | font family | Geist | Geist | match |
| highlighted | light | item 3 | a5KH | font size | 14 | 14 | match |
| highlighted | light | item 3 | a5KH | font weight | 400 | 400 | match |
| highlighted | light | item 3 | a5KH | line height | 21 | 21 | match |
| highlighted | light | item 3 | a5KH | lines | 1 | 1 | match |
| highlighted | light | item 4 | a5KE | height | 32 | 32 | match |
| highlighted | light | item 4 | a5KE | padding side | 8 8 | 8 8 | match |
| highlighted | light | item 4 | a5KE | padding vertical | 4 4 | 4 4 | match |
| highlighted | light | item 4 | a5KE | radius | 6 | 6 | match |
| highlighted | light | item 4 | a5KE | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| highlighted | light | item 4 | a5KE | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| highlighted | light | item 4 | a5KE | font family | Geist | Geist | match |
| highlighted | light | item 4 | a5KE | font size | 14 | 14 | match |
| highlighted | light | item 4 | a5KE | font weight | 400 | 400 | match |
| highlighted | light | item 4 | a5KE | line height | 21 | 21 | match |
| highlighted | light | item 4 | a5KE | lines | 1 | 1 | match |
| highlighted | light | groups |  | count | 0 | 0 | match |
| highlighted | light | separators |  | count | 1 | 1 | match |
| highlighted | light | separator 1 | a5KG | height | 1 | 1 | match |
| highlighted | light | separator 1 | a5KG | color | oklch(0.869 0.011 261.79) | oklch(0.869 0.011 261.79) | match |
| highlighted | light | separator 1 | a5KG | width minus list width | -2 | -2 | match |
| highlighted | light | separator 1 | a5KG | left in list | 1 | 1 | match |
| highlighted | light | separator 1 | a5KG | space above | 4 | 4 | match |
| highlighted | light | separator 1 | a5KG | space below | 4 | 4 | match |
| highlighted | light | trigger | a5KN | width | 81.5 | 81.5 | match |
| highlighted | light | trigger | a5KN | height | 40 | 40 | match |
| highlighted | light | trigger | a5KN | padding inline | 16 16 | 16 16 | match |
| highlighted | light | trigger | a5KN | radius | 6 | 6 | match |
| highlighted | light | trigger | a5KN | background | oklch(0.961 0.005 258.32) | oklch(0.961 0.005 258.32) | match |
| highlighted | light | trigger | a5KN | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| highlighted | light | trigger | a5KN | font family | Geist | Geist | match |
| highlighted | light | trigger | a5KN | font size | 14 | 14 | match |
| highlighted | light | trigger | a5KN | font weight | 500 | 500 | match |
| highlighted | light | trigger | a5KN | line height | 21 | 21 | match |
| groups | light | list | a5L0 | width | 108 | 108 | match |
| groups | light | list | a5L0 | height | 215 | 215 | match |
| groups | light | list | a5L0 | padding top | 4 | 4 | match |
| groups | light | list | a5L0 | padding right | 4 | 4 | match |
| groups | light | list | a5L0 | padding bottom | 4 | 4 | match |
| groups | light | list | a5L0 | padding left | 4 | 4 | match |
| groups | light | list | a5L0 | gap | 4 | 4 | match |
| groups | light | list | a5L0 | radius | 8 | 8 | match |
| groups | light | list | a5L0 | background | oklch(1 0 -) | oklch(1 0 -) | match |
| groups | light | list | a5L0 | border width | 1 | 1 | match |
| groups | light | list | a5L0 | border color | oklch(0.869 0.011 261.79) | oklch(0.869 0.011 261.79) | match |
| groups | light | list | a5L0 | box shadow | 0px 4px 8px -2px rgb(26 29 33) a 0.08; 0px 2px 4px -2px rgb(26 29 33) a 0.06 | 0px 4px 8px -2px rgb(26 29 33) a 0.08; 0px 2px 4px -2px rgb(26 29 33) a 0.06 | match |
| groups | light | list | a5L0 | placement | bottom-start | bottom-start | match |
| groups | light | list | a5L0 | gap to trigger | 8 | 8 | match |
| groups | light | list | a5L0 | start edge offset | 1 | 0 | DIFF |
| groups | light | item 1 | a5L4 | height | 32 | 32 | match |
| groups | light | item 1 | a5L4 | padding side | 8 8 | 8 8 | match |
| groups | light | item 1 | a5L4 | padding vertical | 4 4 | 4 4 | match |
| groups | light | item 1 | a5L4 | radius | 6 | 6 | match |
| groups | light | item 1 | a5L4 | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| groups | light | item 1 | a5L4 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| groups | light | item 1 | a5L4 | font family | Geist | Geist | match |
| groups | light | item 1 | a5L4 | font size | 14 | 14 | match |
| groups | light | item 1 | a5L4 | font weight | 400 | 400 | match |
| groups | light | item 1 | a5L4 | line height | 21 | 21 | match |
| groups | light | item 1 | a5L4 | lines | 1 | 1 | match |
| groups | light | item 2 | a5L6 | height | 32 | 32 | match |
| groups | light | item 2 | a5L6 | padding side | 8 8 | 8 8 | match |
| groups | light | item 2 | a5L6 | padding vertical | 4 4 | 4 4 | match |
| groups | light | item 2 | a5L6 | radius | 6 | 6 | match |
| groups | light | item 2 | a5L6 | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| groups | light | item 2 | a5L6 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| groups | light | item 2 | a5L6 | font family | Geist | Geist | match |
| groups | light | item 2 | a5L6 | font size | 14 | 14 | match |
| groups | light | item 2 | a5L6 | font weight | 400 | 400 | match |
| groups | light | item 2 | a5L6 | line height | 21 | 21 | match |
| groups | light | item 2 | a5L6 | lines | 1 | 1 | match |
| groups | light | item 3 | a5LC | height | 32 | 32 | match |
| groups | light | item 3 | a5LC | padding side | 8 8 | 8 8 | match |
| groups | light | item 3 | a5LC | padding vertical | 4 4 | 4 4 | match |
| groups | light | item 3 | a5LC | radius | 6 | 6 | match |
| groups | light | item 3 | a5LC | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| groups | light | item 3 | a5LC | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| groups | light | item 3 | a5LC | font family | Geist | Geist | match |
| groups | light | item 3 | a5LC | font size | 14 | 14 | match |
| groups | light | item 3 | a5LC | font weight | 400 | 400 | match |
| groups | light | item 3 | a5LC | line height | 21 | 21 | match |
| groups | light | item 3 | a5LC | lines | 1 | 1 | match |
| groups | light | item 4 | a5LE | height | 32 | 32 | match |
| groups | light | item 4 | a5LE | padding side | 8 8 | 8 8 | match |
| groups | light | item 4 | a5LE | padding vertical | 4 4 | 4 4 | match |
| groups | light | item 4 | a5LE | radius | 6 | 6 | match |
| groups | light | item 4 | a5LE | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| groups | light | item 4 | a5LE | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| groups | light | item 4 | a5LE | font family | Geist | Geist | match |
| groups | light | item 4 | a5LE | font size | 14 | 14 | match |
| groups | light | item 4 | a5LE | font weight | 400 | 400 | match |
| groups | light | item 4 | a5LE | line height | 21 | 21 | match |
| groups | light | item 4 | a5LE | lines | 1 | 1 | match |
| groups | light | groups |  | count | 2 | 2 | match |
| groups | light | group 1 | a5L1 | gap | 4 | 4 | match |
| groups | light | group 1 | a5L1 | height | 98 | 98 | match |
| groups | light | group 2 | a5L9 | gap | 4 | 4 | match |
| groups | light | group 2 | a5L9 | height | 98 | 98 | match |
| groups | light | group label 1 | a5L2 | padding | 4 8 4 8 | 4 8 4 8 | match |
| groups | light | group label 1 | a5L2 | height | 26 | 26 | match |
| groups | light | group label 1 | a5L2 | color | oklch(0.504 0.015 255.57) | oklch(0.504 0.015 255.57) | match |
| groups | light | group label 1 | a5L2 | font family | Geist | Geist | match |
| groups | light | group label 1 | a5L2 | font size | 12 | 12 | match |
| groups | light | group label 1 | a5L2 | font weight | 500 | 500 | match |
| groups | light | group label 1 | a5L2 | line height | 18 | 18 | match |
| groups | light | group label 2 | a5LA | padding | 4 8 4 8 | 4 8 4 8 | match |
| groups | light | group label 2 | a5LA | height | 26 | 26 | match |
| groups | light | group label 2 | a5LA | color | oklch(0.504 0.015 255.57) | oklch(0.504 0.015 255.57) | match |
| groups | light | group label 2 | a5LA | font family | Geist | Geist | match |
| groups | light | group label 2 | a5LA | font size | 12 | 12 | match |
| groups | light | group label 2 | a5LA | font weight | 500 | 500 | match |
| groups | light | group label 2 | a5LA | line height | 18 | 18 | match |
| groups | light | separators |  | count | 1 | 1 | match |
| groups | light | separator 1 | a5L8 | height | 1 | 1 | match |
| groups | light | separator 1 | a5L8 | color | oklch(0.869 0.011 261.79) | oklch(0.869 0.011 261.79) | match |
| groups | light | separator 1 | a5L8 | width minus list width | -2 | -2 | match |
| groups | light | separator 1 | a5L8 | left in list | 1 | 1 | match |
| groups | light | separator 1 | a5L8 | space above | 4 | 4 | match |
| groups | light | separator 1 | a5L8 | space below | 4 | 4 | match |
| groups | light | trigger | a5KY | width | 79 | 79 | match |
| groups | light | trigger | a5KY | height | 40 | 40 | match |
| groups | light | trigger | a5KY | padding inline | 16 16 | 16 16 | match |
| groups | light | trigger | a5KY | radius | 6 | 6 | match |
| groups | light | trigger | a5KY | background | oklch(0.961 0.005 258.32) | oklch(0.961 0.005 258.32) | match |
| groups | light | trigger | a5KY | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| groups | light | trigger | a5KY | font family | Geist | Geist | match |
| groups | light | trigger | a5KY | font size | 14 | 14 | match |
| groups | light | trigger | a5KY | font weight | 500 | 500 | match |
| groups | light | trigger | a5KY | line height | 21 | 21 | match |
| long-label | light | list | a5LM | width | 320 | 320 | match |
| long-label | light | list | a5LM | height | 173 | 173 | match |
| long-label | light | list | a5LM | padding top | 4 | 4 | match |
| long-label | light | list | a5LM | padding right | 4 | 4 | match |
| long-label | light | list | a5LM | padding bottom | 4 | 4 | match |
| long-label | light | list | a5LM | padding left | 4 | 4 | match |
| long-label | light | list | a5LM | gap | 4 | 4 | match |
| long-label | light | list | a5LM | radius | 8 | 8 | match |
| long-label | light | list | a5LM | background | oklch(1 0 -) | oklch(1 0 -) | match |
| long-label | light | list | a5LM | border width | 1 | 1 | match |
| long-label | light | list | a5LM | border color | oklch(0.869 0.011 261.79) | oklch(0.869 0.011 261.79) | match |
| long-label | light | list | a5LM | box shadow | 0px 4px 8px -2px rgb(26 29 33) a 0.08; 0px 2px 4px -2px rgb(26 29 33) a 0.06 | 0px 4px 8px -2px rgb(26 29 33) a 0.08; 0px 2px 4px -2px rgb(26 29 33) a 0.06 | match |
| long-label | light | list | a5LM | placement | bottom-start | bottom-start | match |
| long-label | light | list | a5LM | gap to trigger | 8 | 8 | match |
| long-label | light | list | a5LM | start edge offset | 0 | 0 | match |
| long-label | light | item 1 | a5LU | height | 50 | 50 | match |
| long-label | light | item 1 | a5LU | padding side | 8 8 | 8 8 | match |
| long-label | light | item 1 | a5LU | padding vertical | 4 4 | 4 4 | match |
| long-label | light | item 1 | a5LU | radius | 6 | 6 | match |
| long-label | light | item 1 | a5LU | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| long-label | light | item 1 | a5LU | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| long-label | light | item 1 | a5LU | font family | Geist | Geist | match |
| long-label | light | item 1 | a5LU | font size | 14 | 14 | match |
| long-label | light | item 1 | a5LU | font weight | 400 | 400 | match |
| long-label | light | item 1 | a5LU | line height | 21 | 21 | match |
| long-label | light | item 1 | a5LU | lines | 2 | 2 | match |
| long-label | light | item 2 | a5LS | height | 32 | 32 | match |
| long-label | light | item 2 | a5LS | padding side | 8 8 | 8 8 | match |
| long-label | light | item 2 | a5LS | padding vertical | 4 4 | 4 4 | match |
| long-label | light | item 2 | a5LS | radius | 6 | 6 | match |
| long-label | light | item 2 | a5LS | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| long-label | light | item 2 | a5LS | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| long-label | light | item 2 | a5LS | font family | Geist | Geist | match |
| long-label | light | item 2 | a5LS | font size | 14 | 14 | match |
| long-label | light | item 2 | a5LS | font weight | 400 | 400 | match |
| long-label | light | item 2 | a5LS | line height | 21 | 21 | match |
| long-label | light | item 2 | a5LS | lines | 1 | 1 | match |
| long-label | light | item 3 | a5LQ | height | 32 | 32 | match |
| long-label | light | item 3 | a5LQ | padding side | 8 8 | 8 8 | match |
| long-label | light | item 3 | a5LQ | padding vertical | 4 4 | 4 4 | match |
| long-label | light | item 3 | a5LQ | radius | 6 | 6 | match |
| long-label | light | item 3 | a5LQ | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| long-label | light | item 3 | a5LQ | color | oklch(0.687 0.016 254.64) | oklch(0.687 0.016 254.64) | match |
| long-label | light | item 3 | a5LQ | font family | Geist | Geist | match |
| long-label | light | item 3 | a5LQ | font size | 14 | 14 | match |
| long-label | light | item 3 | a5LQ | font weight | 400 | 400 | match |
| long-label | light | item 3 | a5LQ | line height | 21 | 21 | match |
| long-label | light | item 3 | a5LQ | lines | 1 | 1 | match |
| long-label | light | item 4 | a5LN | height | 32 | 32 | match |
| long-label | light | item 4 | a5LN | padding side | 8 8 | 8 8 | match |
| long-label | light | item 4 | a5LN | padding vertical | 4 4 | 4 4 | match |
| long-label | light | item 4 | a5LN | radius | 6 | 6 | match |
| long-label | light | item 4 | a5LN | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| long-label | light | item 4 | a5LN | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| long-label | light | item 4 | a5LN | font family | Geist | Geist | match |
| long-label | light | item 4 | a5LN | font size | 14 | 14 | match |
| long-label | light | item 4 | a5LN | font weight | 400 | 400 | match |
| long-label | light | item 4 | a5LN | line height | 21 | 21 | match |
| long-label | light | item 4 | a5LN | lines | 1 | 1 | match |
| long-label | light | groups |  | count | 0 | 0 | match |
| long-label | light | separators |  | count | 1 | 1 | match |
| long-label | light | separator 1 | a5LP | height | 1 | 1 | match |
| long-label | light | separator 1 | a5LP | color | oklch(0.869 0.011 261.79) | oklch(0.869 0.011 261.79) | match |
| long-label | light | separator 1 | a5LP | width minus list width | -2 | -2 | match |
| long-label | light | separator 1 | a5LP | left in list | 1 | 1 | match |
| long-label | light | separator 1 | a5LP | space above | 4 | 4 | match |
| long-label | light | separator 1 | a5LP | space below | 4 | 4 | match |
| long-label | light | trigger | a5LW | width | 81.5 | 81.5 | match |
| long-label | light | trigger | a5LW | height | 40 | 40 | match |
| long-label | light | trigger | a5LW | padding inline | 16 16 | 16 16 | match |
| long-label | light | trigger | a5LW | radius | 6 | 6 | match |
| long-label | light | trigger | a5LW | background | oklch(0.961 0.005 258.32) | oklch(0.961 0.005 258.32) | match |
| long-label | light | trigger | a5LW | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| long-label | light | trigger | a5LW | font family | Geist | Geist | match |
| long-label | light | trigger | a5LW | font size | 14 | 14 | match |
| long-label | light | trigger | a5LW | font weight | 500 | 500 | match |
| long-label | light | trigger | a5LW | line height | 21 | 21 | match |
| default | dark | list | a5PZ | width | 96 | 96 | match |
| default | dark | list | a5PZ | height | 155 | 155 | match |
| default | dark | list | a5PZ | padding top | 4 | 4 | match |
| default | dark | list | a5PZ | padding right | 4 | 4 | match |
| default | dark | list | a5PZ | padding bottom | 4 | 4 | match |
| default | dark | list | a5PZ | padding left | 4 | 4 | match |
| default | dark | list | a5PZ | gap | 4 | 4 | match |
| default | dark | list | a5PZ | radius | 8 | 8 | match |
| default | dark | list | a5PZ | background | oklch(0.32 0.012 258.37) | oklch(0.32 0.012 258.37) | match |
| default | dark | list | a5PZ | border width | 1 | 1 | match |
| default | dark | list | a5PZ | border color | oklch(0.411 0.015 259.82) | oklch(0.411 0.015 259.82) | match |
| default | dark | list | a5PZ | box shadow | 0px 4px 8px -2px rgb(0 0 0) a 0.4; 0px 2px 4px -2px rgb(0 0 0) a 0.3 | 0px 4px 8px -2px rgb(0 0 0) a 0.4; 0px 2px 4px -2px rgb(0 0 0) a 0.3 | match |
| default | dark | list | a5PZ | placement | bottom-start | bottom-start | match |
| default | dark | list | a5PZ | gap to trigger | 8 | 8 | match |
| default | dark | list | a5PZ | start edge offset | 0 | 0 | match |
| default | dark | item 1 | a5Q7 | height | 32 | 32 | match |
| default | dark | item 1 | a5Q7 | padding side | 8 8 | 8 8 | match |
| default | dark | item 1 | a5Q7 | padding vertical | 4 4 | 4 4 | match |
| default | dark | item 1 | a5Q7 | radius | 6 | 6 | match |
| default | dark | item 1 | a5Q7 | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| default | dark | item 1 | a5Q7 | color | oklch(1 0 -) | oklch(1 0 -) | match |
| default | dark | item 1 | a5Q7 | font family | Geist | Geist | match |
| default | dark | item 1 | a5Q7 | font size | 14 | 14 | match |
| default | dark | item 1 | a5Q7 | font weight | 400 | 400 | match |
| default | dark | item 1 | a5Q7 | line height | 21 | 21 | match |
| default | dark | item 1 | a5Q7 | lines | 1 | 1 | match |
| default | dark | item 2 | a5Q5 | height | 32 | 32 | match |
| default | dark | item 2 | a5Q5 | padding side | 8 8 | 8 8 | match |
| default | dark | item 2 | a5Q5 | padding vertical | 4 4 | 4 4 | match |
| default | dark | item 2 | a5Q5 | radius | 6 | 6 | match |
| default | dark | item 2 | a5Q5 | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| default | dark | item 2 | a5Q5 | color | oklch(1 0 -) | oklch(1 0 -) | match |
| default | dark | item 2 | a5Q5 | font family | Geist | Geist | match |
| default | dark | item 2 | a5Q5 | font size | 14 | 14 | match |
| default | dark | item 2 | a5Q5 | font weight | 400 | 400 | match |
| default | dark | item 2 | a5Q5 | line height | 21 | 21 | match |
| default | dark | item 2 | a5Q5 | lines | 1 | 1 | match |
| default | dark | item 3 | a5Q3 | height | 32 | 32 | match |
| default | dark | item 3 | a5Q3 | padding side | 8 8 | 8 8 | match |
| default | dark | item 3 | a5Q3 | padding vertical | 4 4 | 4 4 | match |
| default | dark | item 3 | a5Q3 | radius | 6 | 6 | match |
| default | dark | item 3 | a5Q3 | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| default | dark | item 3 | a5Q3 | color | oklch(0.504 0.015 255.57) | oklch(0.504 0.015 255.57) | match |
| default | dark | item 3 | a5Q3 | font family | Geist | Geist | match |
| default | dark | item 3 | a5Q3 | font size | 14 | 14 | match |
| default | dark | item 3 | a5Q3 | font weight | 400 | 400 | match |
| default | dark | item 3 | a5Q3 | line height | 21 | 21 | match |
| default | dark | item 3 | a5Q3 | lines | 1 | 1 | match |
| default | dark | item 4 | a5Q0 | height | 32 | 32 | match |
| default | dark | item 4 | a5Q0 | padding side | 8 8 | 8 8 | match |
| default | dark | item 4 | a5Q0 | padding vertical | 4 4 | 4 4 | match |
| default | dark | item 4 | a5Q0 | radius | 6 | 6 | match |
| default | dark | item 4 | a5Q0 | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| default | dark | item 4 | a5Q0 | color | oklch(1 0 -) | oklch(1 0 -) | match |
| default | dark | item 4 | a5Q0 | font family | Geist | Geist | match |
| default | dark | item 4 | a5Q0 | font size | 14 | 14 | match |
| default | dark | item 4 | a5Q0 | font weight | 400 | 400 | match |
| default | dark | item 4 | a5Q0 | line height | 21 | 21 | match |
| default | dark | item 4 | a5Q0 | lines | 1 | 1 | match |
| default | dark | groups |  | count | 0 | 0 | match |
| default | dark | separators |  | count | 1 | 1 | match |
| default | dark | separator 1 | a5Q2 | height | 1 | 1 | match |
| default | dark | separator 1 | a5Q2 | color | oklch(0.411 0.015 259.82) | oklch(0.411 0.015 259.82) | match |
| default | dark | separator 1 | a5Q2 | width minus list width | -2 | -2 | match |
| default | dark | separator 1 | a5Q2 | left in list | 1 | 1 | match |
| default | dark | separator 1 | a5Q2 | space above | 4 | 4 | match |
| default | dark | separator 1 | a5Q2 | space below | 4 | 4 | match |
| default | dark | trigger | a5Q9 | width | 81.5 | 81.5 | match |
| default | dark | trigger | a5Q9 | height | 40 | 40 | match |
| default | dark | trigger | a5Q9 | padding inline | 16 16 | 16 16 | match |
| default | dark | trigger | a5Q9 | radius | 6 | 6 | match |
| default | dark | trigger | a5Q9 | background | oklch(0.411 0.015 259.82) | oklch(0.411 0.015 259.82) | match |
| default | dark | trigger | a5Q9 | color | oklch(1 0 -) | oklch(1 0 -) | match |
| default | dark | trigger | a5Q9 | font family | Geist | Geist | match |
| default | dark | trigger | a5Q9 | font size | 14 | 14 | match |
| default | dark | trigger | a5Q9 | font weight | 500 | 500 | match |
| default | dark | trigger | a5Q9 | line height | 21 | 21 | match |
| highlighted | dark | list | a5PJ | width | 96 | 96 | match |
| highlighted | dark | list | a5PJ | height | 155 | 155 | match |
| highlighted | dark | list | a5PJ | padding top | 4 | 4 | match |
| highlighted | dark | list | a5PJ | padding right | 4 | 4 | match |
| highlighted | dark | list | a5PJ | padding bottom | 4 | 4 | match |
| highlighted | dark | list | a5PJ | padding left | 4 | 4 | match |
| highlighted | dark | list | a5PJ | gap | 4 | 4 | match |
| highlighted | dark | list | a5PJ | radius | 8 | 8 | match |
| highlighted | dark | list | a5PJ | background | oklch(0.32 0.012 258.37) | oklch(0.32 0.012 258.37) | match |
| highlighted | dark | list | a5PJ | border width | 1 | 1 | match |
| highlighted | dark | list | a5PJ | border color | oklch(0.411 0.015 259.82) | oklch(0.411 0.015 259.82) | match |
| highlighted | dark | list | a5PJ | box shadow | 0px 4px 8px -2px rgb(0 0 0) a 0.4; 0px 2px 4px -2px rgb(0 0 0) a 0.3 | 0px 4px 8px -2px rgb(0 0 0) a 0.4; 0px 2px 4px -2px rgb(0 0 0) a 0.3 | match |
| highlighted | dark | list | a5PJ | placement | bottom-start | bottom-start | match |
| highlighted | dark | list | a5PJ | gap to trigger | 8 | 8 | match |
| highlighted | dark | list | a5PJ | start edge offset | 0 | 0 | match |
| highlighted | dark | item 1 | a5PR | height | 32 | 32 | match |
| highlighted | dark | item 1 | a5PR | padding side | 8 8 | 8 8 | match |
| highlighted | dark | item 1 | a5PR | padding vertical | 4 4 | 4 4 | match |
| highlighted | dark | item 1 | a5PR | radius | 6 | 6 | match |
| highlighted | dark | item 1 | a5PR | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| highlighted | dark | item 1 | a5PR | color | oklch(1 0 -) | oklch(1 0 -) | match |
| highlighted | dark | item 1 | a5PR | font family | Geist | Geist | match |
| highlighted | dark | item 1 | a5PR | font size | 14 | 14 | match |
| highlighted | dark | item 1 | a5PR | font weight | 400 | 400 | match |
| highlighted | dark | item 1 | a5PR | line height | 21 | 21 | match |
| highlighted | dark | item 1 | a5PR | lines | 1 | 1 | match |
| highlighted | dark | item 2 | a5PP | height | 32 | 32 | match |
| highlighted | dark | item 2 | a5PP | padding side | 8 8 | 8 8 | match |
| highlighted | dark | item 2 | a5PP | padding vertical | 4 4 | 4 4 | match |
| highlighted | dark | item 2 | a5PP | radius | 6 | 6 | match |
| highlighted | dark | item 2 | a5PP | background | oklch(0.411 0.015 259.82) | oklch(0.411 0.015 259.82) | match |
| highlighted | dark | item 2 | a5PP | color | oklch(1 0 -) | oklch(1 0 -) | match |
| highlighted | dark | item 2 | a5PP | font family | Geist | Geist | match |
| highlighted | dark | item 2 | a5PP | font size | 14 | 14 | match |
| highlighted | dark | item 2 | a5PP | font weight | 400 | 400 | match |
| highlighted | dark | item 2 | a5PP | line height | 21 | 21 | match |
| highlighted | dark | item 2 | a5PP | lines | 1 | 1 | match |
| highlighted | dark | item 3 | a5PN | height | 32 | 32 | match |
| highlighted | dark | item 3 | a5PN | padding side | 8 8 | 8 8 | match |
| highlighted | dark | item 3 | a5PN | padding vertical | 4 4 | 4 4 | match |
| highlighted | dark | item 3 | a5PN | radius | 6 | 6 | match |
| highlighted | dark | item 3 | a5PN | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| highlighted | dark | item 3 | a5PN | color | oklch(0.504 0.015 255.57) | oklch(0.504 0.015 255.57) | match |
| highlighted | dark | item 3 | a5PN | font family | Geist | Geist | match |
| highlighted | dark | item 3 | a5PN | font size | 14 | 14 | match |
| highlighted | dark | item 3 | a5PN | font weight | 400 | 400 | match |
| highlighted | dark | item 3 | a5PN | line height | 21 | 21 | match |
| highlighted | dark | item 3 | a5PN | lines | 1 | 1 | match |
| highlighted | dark | item 4 | a5PK | height | 32 | 32 | match |
| highlighted | dark | item 4 | a5PK | padding side | 8 8 | 8 8 | match |
| highlighted | dark | item 4 | a5PK | padding vertical | 4 4 | 4 4 | match |
| highlighted | dark | item 4 | a5PK | radius | 6 | 6 | match |
| highlighted | dark | item 4 | a5PK | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| highlighted | dark | item 4 | a5PK | color | oklch(1 0 -) | oklch(1 0 -) | match |
| highlighted | dark | item 4 | a5PK | font family | Geist | Geist | match |
| highlighted | dark | item 4 | a5PK | font size | 14 | 14 | match |
| highlighted | dark | item 4 | a5PK | font weight | 400 | 400 | match |
| highlighted | dark | item 4 | a5PK | line height | 21 | 21 | match |
| highlighted | dark | item 4 | a5PK | lines | 1 | 1 | match |
| highlighted | dark | groups |  | count | 0 | 0 | match |
| highlighted | dark | separators |  | count | 1 | 1 | match |
| highlighted | dark | separator 1 | a5PM | height | 1 | 1 | match |
| highlighted | dark | separator 1 | a5PM | color | oklch(0.411 0.015 259.82) | oklch(0.411 0.015 259.82) | match |
| highlighted | dark | separator 1 | a5PM | width minus list width | -2 | -2 | match |
| highlighted | dark | separator 1 | a5PM | left in list | 1 | 1 | match |
| highlighted | dark | separator 1 | a5PM | space above | 4 | 4 | match |
| highlighted | dark | separator 1 | a5PM | space below | 4 | 4 | match |
| highlighted | dark | trigger | a5PT | width | 81.5 | 81.5 | match |
| highlighted | dark | trigger | a5PT | height | 40 | 40 | match |
| highlighted | dark | trigger | a5PT | padding inline | 16 16 | 16 16 | match |
| highlighted | dark | trigger | a5PT | radius | 6 | 6 | match |
| highlighted | dark | trigger | a5PT | background | oklch(0.411 0.015 259.82) | oklch(0.411 0.015 259.82) | match |
| highlighted | dark | trigger | a5PT | color | oklch(1 0 -) | oklch(1 0 -) | match |
| highlighted | dark | trigger | a5PT | font family | Geist | Geist | match |
| highlighted | dark | trigger | a5PT | font size | 14 | 14 | match |
| highlighted | dark | trigger | a5PT | font weight | 500 | 500 | match |
| highlighted | dark | trigger | a5PT | line height | 21 | 21 | match |
| groups | dark | list | a5OR | width | 108 | 108 | match |
| groups | dark | list | a5OR | height | 215 | 215 | match |
| groups | dark | list | a5OR | padding top | 4 | 4 | match |
| groups | dark | list | a5OR | padding right | 4 | 4 | match |
| groups | dark | list | a5OR | padding bottom | 4 | 4 | match |
| groups | dark | list | a5OR | padding left | 4 | 4 | match |
| groups | dark | list | a5OR | gap | 4 | 4 | match |
| groups | dark | list | a5OR | radius | 8 | 8 | match |
| groups | dark | list | a5OR | background | oklch(0.32 0.012 258.37) | oklch(0.32 0.012 258.37) | match |
| groups | dark | list | a5OR | border width | 1 | 1 | match |
| groups | dark | list | a5OR | border color | oklch(0.411 0.015 259.82) | oklch(0.411 0.015 259.82) | match |
| groups | dark | list | a5OR | box shadow | 0px 4px 8px -2px rgb(0 0 0) a 0.4; 0px 2px 4px -2px rgb(0 0 0) a 0.3 | 0px 4px 8px -2px rgb(0 0 0) a 0.4; 0px 2px 4px -2px rgb(0 0 0) a 0.3 | match |
| groups | dark | list | a5OR | placement | bottom-start | bottom-start | match |
| groups | dark | list | a5OR | gap to trigger | 8 | 8 | match |
| groups | dark | list | a5OR | start edge offset | 1 | 0 | DIFF |
| groups | dark | item 1 | a5P3 | height | 32 | 32 | match |
| groups | dark | item 1 | a5P3 | padding side | 8 8 | 8 8 | match |
| groups | dark | item 1 | a5P3 | padding vertical | 4 4 | 4 4 | match |
| groups | dark | item 1 | a5P3 | radius | 6 | 6 | match |
| groups | dark | item 1 | a5P3 | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| groups | dark | item 1 | a5P3 | color | oklch(1 0 -) | oklch(1 0 -) | match |
| groups | dark | item 1 | a5P3 | font family | Geist | Geist | match |
| groups | dark | item 1 | a5P3 | font size | 14 | 14 | match |
| groups | dark | item 1 | a5P3 | font weight | 400 | 400 | match |
| groups | dark | item 1 | a5P3 | line height | 21 | 21 | match |
| groups | dark | item 1 | a5P3 | lines | 1 | 1 | match |
| groups | dark | item 2 | a5P1 | height | 32 | 32 | match |
| groups | dark | item 2 | a5P1 | padding side | 8 8 | 8 8 | match |
| groups | dark | item 2 | a5P1 | padding vertical | 4 4 | 4 4 | match |
| groups | dark | item 2 | a5P1 | radius | 6 | 6 | match |
| groups | dark | item 2 | a5P1 | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| groups | dark | item 2 | a5P1 | color | oklch(1 0 -) | oklch(1 0 -) | match |
| groups | dark | item 2 | a5P1 | font family | Geist | Geist | match |
| groups | dark | item 2 | a5P1 | font size | 14 | 14 | match |
| groups | dark | item 2 | a5P1 | font weight | 400 | 400 | match |
| groups | dark | item 2 | a5P1 | line height | 21 | 21 | match |
| groups | dark | item 2 | a5P1 | lines | 1 | 1 | match |
| groups | dark | item 3 | a5OV | height | 32 | 32 | match |
| groups | dark | item 3 | a5OV | padding side | 8 8 | 8 8 | match |
| groups | dark | item 3 | a5OV | padding vertical | 4 4 | 4 4 | match |
| groups | dark | item 3 | a5OV | radius | 6 | 6 | match |
| groups | dark | item 3 | a5OV | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| groups | dark | item 3 | a5OV | color | oklch(1 0 -) | oklch(1 0 -) | match |
| groups | dark | item 3 | a5OV | font family | Geist | Geist | match |
| groups | dark | item 3 | a5OV | font size | 14 | 14 | match |
| groups | dark | item 3 | a5OV | font weight | 400 | 400 | match |
| groups | dark | item 3 | a5OV | line height | 21 | 21 | match |
| groups | dark | item 3 | a5OV | lines | 1 | 1 | match |
| groups | dark | item 4 | a5OT | height | 32 | 32 | match |
| groups | dark | item 4 | a5OT | padding side | 8 8 | 8 8 | match |
| groups | dark | item 4 | a5OT | padding vertical | 4 4 | 4 4 | match |
| groups | dark | item 4 | a5OT | radius | 6 | 6 | match |
| groups | dark | item 4 | a5OT | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| groups | dark | item 4 | a5OT | color | oklch(1 0 -) | oklch(1 0 -) | match |
| groups | dark | item 4 | a5OT | font family | Geist | Geist | match |
| groups | dark | item 4 | a5OT | font size | 14 | 14 | match |
| groups | dark | item 4 | a5OT | font weight | 400 | 400 | match |
| groups | dark | item 4 | a5OT | line height | 21 | 21 | match |
| groups | dark | item 4 | a5OT | lines | 1 | 1 | match |
| groups | dark | groups |  | count | 2 | 2 | match |
| groups | dark | group 1 | a5P0 | gap | 4 | 4 | match |
| groups | dark | group 1 | a5P0 | height | 98 | 98 | match |
| groups | dark | group 2 | a5OS | gap | 4 | 4 | match |
| groups | dark | group 2 | a5OS | height | 98 | 98 | match |
| groups | dark | group label 1 | a5P5 | padding | 4 8 4 8 | 4 8 4 8 | match |
| groups | dark | group label 1 | a5P5 | height | 26 | 26 | match |
| groups | dark | group label 1 | a5P5 | color | oklch(0.869 0.011 261.79) | oklch(0.869 0.011 261.79) | match |
| groups | dark | group label 1 | a5P5 | font family | Geist | Geist | match |
| groups | dark | group label 1 | a5P5 | font size | 12 | 12 | match |
| groups | dark | group label 1 | a5P5 | font weight | 500 | 500 | match |
| groups | dark | group label 1 | a5P5 | line height | 18 | 18 | match |
| groups | dark | group label 2 | a5OX | padding | 4 8 4 8 | 4 8 4 8 | match |
| groups | dark | group label 2 | a5OX | height | 26 | 26 | match |
| groups | dark | group label 2 | a5OX | color | oklch(0.869 0.011 261.79) | oklch(0.869 0.011 261.79) | match |
| groups | dark | group label 2 | a5OX | font family | Geist | Geist | match |
| groups | dark | group label 2 | a5OX | font size | 12 | 12 | match |
| groups | dark | group label 2 | a5OX | font weight | 500 | 500 | match |
| groups | dark | group label 2 | a5OX | line height | 18 | 18 | match |
| groups | dark | separators |  | count | 1 | 1 | match |
| groups | dark | separator 1 | a5OZ | height | 1 | 1 | match |
| groups | dark | separator 1 | a5OZ | color | oklch(0.411 0.015 259.82) | oklch(0.411 0.015 259.82) | match |
| groups | dark | separator 1 | a5OZ | width minus list width | -2 | -2 | match |
| groups | dark | separator 1 | a5OZ | left in list | 1 | 1 | match |
| groups | dark | separator 1 | a5OZ | space above | 4 | 4 | match |
| groups | dark | separator 1 | a5OZ | space below | 4 | 4 | match |
| groups | dark | trigger | a5P7 | width | 79 | 79 | match |
| groups | dark | trigger | a5P7 | height | 40 | 40 | match |
| groups | dark | trigger | a5P7 | padding inline | 16 16 | 16 16 | match |
| groups | dark | trigger | a5P7 | radius | 6 | 6 | match |
| groups | dark | trigger | a5P7 | background | oklch(0.411 0.015 259.82) | oklch(0.411 0.015 259.82) | match |
| groups | dark | trigger | a5P7 | color | oklch(1 0 -) | oklch(1 0 -) | match |
| groups | dark | trigger | a5P7 | font family | Geist | Geist | match |
| groups | dark | trigger | a5P7 | font size | 14 | 14 | match |
| groups | dark | trigger | a5P7 | font weight | 500 | 500 | match |
| groups | dark | trigger | a5P7 | line height | 21 | 21 | match |
| long-label | dark | list | a5OB | width | 320 | 320 | match |
| long-label | dark | list | a5OB | height | 173 | 173 | match |
| long-label | dark | list | a5OB | padding top | 4 | 4 | match |
| long-label | dark | list | a5OB | padding right | 4 | 4 | match |
| long-label | dark | list | a5OB | padding bottom | 4 | 4 | match |
| long-label | dark | list | a5OB | padding left | 4 | 4 | match |
| long-label | dark | list | a5OB | gap | 4 | 4 | match |
| long-label | dark | list | a5OB | radius | 8 | 8 | match |
| long-label | dark | list | a5OB | background | oklch(0.32 0.012 258.37) | oklch(0.32 0.012 258.37) | match |
| long-label | dark | list | a5OB | border width | 1 | 1 | match |
| long-label | dark | list | a5OB | border color | oklch(0.411 0.015 259.82) | oklch(0.411 0.015 259.82) | match |
| long-label | dark | list | a5OB | box shadow | 0px 4px 8px -2px rgb(0 0 0) a 0.4; 0px 2px 4px -2px rgb(0 0 0) a 0.3 | 0px 4px 8px -2px rgb(0 0 0) a 0.4; 0px 2px 4px -2px rgb(0 0 0) a 0.3 | match |
| long-label | dark | list | a5OB | placement | bottom-start | bottom-start | match |
| long-label | dark | list | a5OB | gap to trigger | 8 | 8 | match |
| long-label | dark | list | a5OB | start edge offset | 0 | 0 | match |
| long-label | dark | item 1 | a5OJ | height | 50 | 50 | match |
| long-label | dark | item 1 | a5OJ | padding side | 8 8 | 8 8 | match |
| long-label | dark | item 1 | a5OJ | padding vertical | 4 4 | 4 4 | match |
| long-label | dark | item 1 | a5OJ | radius | 6 | 6 | match |
| long-label | dark | item 1 | a5OJ | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| long-label | dark | item 1 | a5OJ | color | oklch(1 0 -) | oklch(1 0 -) | match |
| long-label | dark | item 1 | a5OJ | font family | Geist | Geist | match |
| long-label | dark | item 1 | a5OJ | font size | 14 | 14 | match |
| long-label | dark | item 1 | a5OJ | font weight | 400 | 400 | match |
| long-label | dark | item 1 | a5OJ | line height | 21 | 21 | match |
| long-label | dark | item 1 | a5OJ | lines | 2 | 2 | match |
| long-label | dark | item 2 | a5OH | height | 32 | 32 | match |
| long-label | dark | item 2 | a5OH | padding side | 8 8 | 8 8 | match |
| long-label | dark | item 2 | a5OH | padding vertical | 4 4 | 4 4 | match |
| long-label | dark | item 2 | a5OH | radius | 6 | 6 | match |
| long-label | dark | item 2 | a5OH | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| long-label | dark | item 2 | a5OH | color | oklch(1 0 -) | oklch(1 0 -) | match |
| long-label | dark | item 2 | a5OH | font family | Geist | Geist | match |
| long-label | dark | item 2 | a5OH | font size | 14 | 14 | match |
| long-label | dark | item 2 | a5OH | font weight | 400 | 400 | match |
| long-label | dark | item 2 | a5OH | line height | 21 | 21 | match |
| long-label | dark | item 2 | a5OH | lines | 1 | 1 | match |
| long-label | dark | item 3 | a5OF | height | 32 | 32 | match |
| long-label | dark | item 3 | a5OF | padding side | 8 8 | 8 8 | match |
| long-label | dark | item 3 | a5OF | padding vertical | 4 4 | 4 4 | match |
| long-label | dark | item 3 | a5OF | radius | 6 | 6 | match |
| long-label | dark | item 3 | a5OF | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| long-label | dark | item 3 | a5OF | color | oklch(0.504 0.015 255.57) | oklch(0.504 0.015 255.57) | match |
| long-label | dark | item 3 | a5OF | font family | Geist | Geist | match |
| long-label | dark | item 3 | a5OF | font size | 14 | 14 | match |
| long-label | dark | item 3 | a5OF | font weight | 400 | 400 | match |
| long-label | dark | item 3 | a5OF | line height | 21 | 21 | match |
| long-label | dark | item 3 | a5OF | lines | 1 | 1 | match |
| long-label | dark | item 4 | a5OC | height | 32 | 32 | match |
| long-label | dark | item 4 | a5OC | padding side | 8 8 | 8 8 | match |
| long-label | dark | item 4 | a5OC | padding vertical | 4 4 | 4 4 | match |
| long-label | dark | item 4 | a5OC | radius | 6 | 6 | match |
| long-label | dark | item 4 | a5OC | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| long-label | dark | item 4 | a5OC | color | oklch(1 0 -) | oklch(1 0 -) | match |
| long-label | dark | item 4 | a5OC | font family | Geist | Geist | match |
| long-label | dark | item 4 | a5OC | font size | 14 | 14 | match |
| long-label | dark | item 4 | a5OC | font weight | 400 | 400 | match |
| long-label | dark | item 4 | a5OC | line height | 21 | 21 | match |
| long-label | dark | item 4 | a5OC | lines | 1 | 1 | match |
| long-label | dark | groups |  | count | 0 | 0 | match |
| long-label | dark | separators |  | count | 1 | 1 | match |
| long-label | dark | separator 1 | a5OE | height | 1 | 1 | match |
| long-label | dark | separator 1 | a5OE | color | oklch(0.411 0.015 259.82) | oklch(0.411 0.015 259.82) | match |
| long-label | dark | separator 1 | a5OE | width minus list width | -2 | -2 | match |
| long-label | dark | separator 1 | a5OE | left in list | 1 | 1 | match |
| long-label | dark | separator 1 | a5OE | space above | 4 | 4 | match |
| long-label | dark | separator 1 | a5OE | space below | 4 | 4 | match |
| long-label | dark | trigger | a5OL | width | 81.5 | 81.5 | match |
| long-label | dark | trigger | a5OL | height | 40 | 40 | match |
| long-label | dark | trigger | a5OL | padding inline | 16 16 | 16 16 | match |
| long-label | dark | trigger | a5OL | radius | 6 | 6 | match |
| long-label | dark | trigger | a5OL | background | oklch(0.411 0.015 259.82) | oklch(0.411 0.015 259.82) | match |
| long-label | dark | trigger | a5OL | color | oklch(1 0 -) | oklch(1 0 -) | match |
| long-label | dark | trigger | a5OL | font family | Geist | Geist | match |
| long-label | dark | trigger | a5OL | font size | 14 | 14 | match |
| long-label | dark | trigger | a5OL | font weight | 500 | 500 | match |
| long-label | dark | trigger | a5OL | line height | 21 | 21 | match |
