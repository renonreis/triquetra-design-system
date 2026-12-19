# Parity: Icons & Emphasis · spec 0011

Code side: PR B's Storybook, built from `72fc800` (the measurement SHA; `a8bda91` plus the Icons page caption) and served locally. Each story was opened at 1280 × 720 in light and dark, after its `play` finished and fonts loaded, and read with `getComputedStyle`, `getBoundingClientRect` and text ranges.

Paper side: the `get_jsx` of the run's sections, unchanged since the run closed (`contentHash.tokens` `894f8e09`):

- light `a5RR`: `Icons` `a5SV`, `Badge` `a5WG`, `Alert` `a5YF`, `Menu` `a5ZX`;
- dark `a66K`: `a6AP`, `a69H`, `a680`, `a673`.

Token references were resolved from `tokens.json` at the measurement SHA, with `-dark` names mapped to the dark mode value. The sections were laid out in the same Chromium with Geist and read with the same code. Parts are found:

- in code, by `data-scope` and `data-part` (`dot` for the Badge dot) or the story's rows;
- in Paper, by layer name, in DOM order.

| Paper cell | Code story |
| --- | --- |
| `Icons`, 8 icons at 16 and 20 px | `Foundations/Icons` · `Set` |
| `Badge` · `soft` row | `Badge` · `Sizes`, `md` row |
| `Badge` · `strong` row | `Badge` · `Strong`, `md` row |
| `Badge` · `dot and icon` 1 (strong negative, dot) | `Badge` · `Dot`, `md` strong row, `Failed` |
| `Badge` · `dot and icon` 2 (strong informative, icon) | `Badge` · `WithIcon`, `md` row, `Info` |
| `Badge` · `dot and icon` 3 (soft neutral `sm`, dot) | `Badge` · `Dot`, `sm` soft row, `Draft` |
| `Alert`, five strong alerts | `Alert` · `Strong` |
| `Menu` · `Closed` | `Menu` · `IndicatorClosed` |
| `Menu` · `Open` | `Menu` · `WithIcons` |

Normalization follows spec 0005:

- px rounded to 0.5;
- OKLCH components rounded half up to 3 decimals, hue `-` at zero chroma;
- first font family;
- radius `full` when at least half the height;
- shadows compared layer by layer, as in spec 0009.

Icon geometry adds:

- the `viewBox`;
- the box size;
- the path fill;
- the ordered `path` data, with every number rounded to 3 decimals the way Paper stores it (`toFixed(3)` of the binary value, so `10.5865` becomes `10.586`).

The rounding gap is at most 0.0005 of the 24 px grid; see _Icon path precision_ in [rationale.md](../rationale.md#paper-run-ledger-summary). Trigger widths compare with a 1 px tolerance. Offsets are measured from the part's box: text left, dot and icon left, vertical centering, the indicator's gap to the label and its inset.

Excluded: Paper only chrome (headers, captions, row labels, Props) and exact text box widths. The badge labels are the same in both.

**Result: 1230 rows, 1230 `match`, 0 `DIFF`.**

## Negative control

In the comparison input only, with no Paper write: on the `strong` row, the Paper fill of the positive badge was swapped from `status.positive.bg-strong` to `status.positive.bg`. The comparison reported:

| Cell | Mode | Part | Paper node | Property | Code value | Paper value | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| badge strong | light | badge 2 | a5X3 | background | oklch(0.531 0.139 152.12) | oklch(0.969 0.04 152.16) | DIFF |
| badge strong | dark | badge 2 | a6A4 | background | oklch(0.731 0.162 151.9) | oklch(0.271 0.071 152.12) | DIFF |

## Rows

| Cell | Mode | Part | Paper node | Property | Code value | Paper value | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| icons | light | arrow-down-s-line 16 | a5T3 | width | 16 | 16 | match |
| icons | light | arrow-down-s-line 16 | a5T3 | height | 16 | 16 | match |
| icons | light | arrow-down-s-line 16 | a5T3 | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | light | arrow-down-s-line 16 | a5T3 | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| icons | light | arrow-down-s-line 16 | a5T3 | path | M12 13.171L16.95 8.222L18.364 9.636L12 16L5.636 9.636L7.05 8.222L12 13.171Z | M12 13.171L16.95 8.222L18.364 9.636L12 16L5.636 9.636L7.05 8.222L12 13.171Z | match |
| icons | light | arrow-down-s-line 16 | a5T3 | center y offset | 0 | 0 | match |
| icons | light | arrow-down-s-line 20 | a5T5 | width | 20 | 20 | match |
| icons | light | arrow-down-s-line 20 | a5T5 | height | 20 | 20 | match |
| icons | light | arrow-down-s-line 20 | a5T5 | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | light | arrow-down-s-line 20 | a5T5 | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| icons | light | arrow-down-s-line 20 | a5T5 | path | M12 13.171L16.95 8.222L18.364 9.636L12 16L5.636 9.636L7.05 8.222L12 13.171Z | M12 13.171L16.95 8.222L18.364 9.636L12 16L5.636 9.636L7.05 8.222L12 13.171Z | match |
| icons | light | arrow-down-s-line 20 | a5T5 | center y offset | 0 | 0 | match |
| icons | light | check-line 16 | a5TC | width | 16 | 16 | match |
| icons | light | check-line 16 | a5TC | height | 16 | 16 | match |
| icons | light | check-line 16 | a5TC | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | light | check-line 16 | a5TC | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| icons | light | check-line 16 | a5TC | path | M10 15.171L19.192 5.979L20.606 7.393L10 17.999L3.636 11.635L5.05 10.221L10 15.171Z | M10 15.171L19.192 5.979L20.606 7.393L10 17.999L3.636 11.635L5.05 10.221L10 15.171Z | match |
| icons | light | check-line 16 | a5TC | center y offset | 0 | 0 | match |
| icons | light | check-line 20 | a5TE | width | 20 | 20 | match |
| icons | light | check-line 20 | a5TE | height | 20 | 20 | match |
| icons | light | check-line 20 | a5TE | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | light | check-line 20 | a5TE | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| icons | light | check-line 20 | a5TE | path | M10 15.171L19.192 5.979L20.606 7.393L10 17.999L3.636 11.635L5.05 10.221L10 15.171Z | M10 15.171L19.192 5.979L20.606 7.393L10 17.999L3.636 11.635L5.05 10.221L10 15.171Z | match |
| icons | light | check-line 20 | a5TE | center y offset | 0 | 0 | match |
| icons | light | subtract-line 16 | a5TL | width | 16 | 16 | match |
| icons | light | subtract-line 16 | a5TL | height | 16 | 16 | match |
| icons | light | subtract-line 16 | a5TL | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | light | subtract-line 16 | a5TL | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| icons | light | subtract-line 16 | a5TL | path | M5 11V13H19V11H5Z | M5 11V13H19V11H5Z | match |
| icons | light | subtract-line 16 | a5TL | center y offset | 0 | 0 | match |
| icons | light | subtract-line 20 | a5TN | width | 20 | 20 | match |
| icons | light | subtract-line 20 | a5TN | height | 20 | 20 | match |
| icons | light | subtract-line 20 | a5TN | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | light | subtract-line 20 | a5TN | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| icons | light | subtract-line 20 | a5TN | path | M5 11V13H19V11H5Z | M5 11V13H19V11H5Z | match |
| icons | light | subtract-line 20 | a5TN | center y offset | 0 | 0 | match |
| icons | light | close-line 16 | a5TU | width | 16 | 16 | match |
| icons | light | close-line 16 | a5TU | height | 16 | 16 | match |
| icons | light | close-line 16 | a5TU | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | light | close-line 16 | a5TU | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| icons | light | close-line 16 | a5TU | path | M12 10.586L16.95 5.637L18.364 7.051L13.414 12.001L18.364 16.95L16.95 18.365L12 13.415L7.05 18.365L5.636 16.95L10.585 12.001L5.636 7.051L7.05 5.637L12 10.586Z | M12 10.586L16.95 5.637L18.364 7.051L13.414 12.001L18.364 16.95L16.95 18.365L12 13.415L7.05 18.365L5.636 16.95L10.585 12.001L5.636 7.051L7.05 5.637L12 10.586Z | match |
| icons | light | close-line 16 | a5TU | center y offset | 0 | 0 | match |
| icons | light | close-line 20 | a5TW | width | 20 | 20 | match |
| icons | light | close-line 20 | a5TW | height | 20 | 20 | match |
| icons | light | close-line 20 | a5TW | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | light | close-line 20 | a5TW | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| icons | light | close-line 20 | a5TW | path | M12 10.586L16.95 5.637L18.364 7.051L13.414 12.001L18.364 16.95L16.95 18.365L12 13.415L7.05 18.365L5.636 16.95L10.585 12.001L5.636 7.051L7.05 5.637L12 10.586Z | M12 10.586L16.95 5.637L18.364 7.051L13.414 12.001L18.364 16.95L16.95 18.365L12 13.415L7.05 18.365L5.636 16.95L10.585 12.001L5.636 7.051L7.05 5.637L12 10.586Z | match |
| icons | light | close-line 20 | a5TW | center y offset | 0 | 0 | match |
| icons | light | information-line 16 | a5U4 | width | 16 | 16 | match |
| icons | light | information-line 16 | a5U4 | height | 16 | 16 | match |
| icons | light | information-line 16 | a5U4 | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | light | information-line 16 | a5U4 | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| icons | light | information-line 16 | a5U4 | path | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM11 7H13V9H11V7ZM11 11H13V17H11V11Z | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM11 7H13V9H11V7ZM11 11H13V17H11V11Z | match |
| icons | light | information-line 16 | a5U4 | center y offset | 0 | 0 | match |
| icons | light | information-line 20 | a5U6 | width | 20 | 20 | match |
| icons | light | information-line 20 | a5U6 | height | 20 | 20 | match |
| icons | light | information-line 20 | a5U6 | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | light | information-line 20 | a5U6 | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| icons | light | information-line 20 | a5U6 | path | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM11 7H13V9H11V7ZM11 11H13V17H11V11Z | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM11 7H13V9H11V7ZM11 11H13V17H11V11Z | match |
| icons | light | information-line 20 | a5U6 | center y offset | 0 | 0 | match |
| icons | light | checkbox-circle-line 16 | a5UD | width | 16 | 16 | match |
| icons | light | checkbox-circle-line 16 | a5UD | height | 16 | 16 | match |
| icons | light | checkbox-circle-line 16 | a5UD | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | light | checkbox-circle-line 16 | a5UD | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| icons | light | checkbox-circle-line 16 | a5UD | path | M4 12C4 7.582 7.582 4 12 4C16.418 4 20 7.582 20 12C20 16.418 16.418 20 12 20C7.582 20 4 16.418 4 12ZM12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2ZM17.457 9.457L16.043 8.043L11 13.086L8.207 10.293L6.793 11.707L11 15.914L17.457 9.457Z | M4 12C4 7.582 7.582 4 12 4C16.418 4 20 7.582 20 12C20 16.418 16.418 20 12 20C7.582 20 4 16.418 4 12ZM12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2ZM17.457 9.457L16.043 8.043L11 13.086L8.207 10.293L6.793 11.707L11 15.914L17.457 9.457Z | match |
| icons | light | checkbox-circle-line 16 | a5UD | center y offset | 0 | 0 | match |
| icons | light | checkbox-circle-line 20 | a5UF | width | 20 | 20 | match |
| icons | light | checkbox-circle-line 20 | a5UF | height | 20 | 20 | match |
| icons | light | checkbox-circle-line 20 | a5UF | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | light | checkbox-circle-line 20 | a5UF | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| icons | light | checkbox-circle-line 20 | a5UF | path | M4 12C4 7.582 7.582 4 12 4C16.418 4 20 7.582 20 12C20 16.418 16.418 20 12 20C7.582 20 4 16.418 4 12ZM12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2ZM17.457 9.457L16.043 8.043L11 13.086L8.207 10.293L6.793 11.707L11 15.914L17.457 9.457Z | M4 12C4 7.582 7.582 4 12 4C16.418 4 20 7.582 20 12C20 16.418 16.418 20 12 20C7.582 20 4 16.418 4 12ZM12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2ZM17.457 9.457L16.043 8.043L11 13.086L8.207 10.293L6.793 11.707L11 15.914L17.457 9.457Z | match |
| icons | light | checkbox-circle-line 20 | a5UF | center y offset | 0 | 0 | match |
| icons | light | alert-line 16 | a5UM | width | 16 | 16 | match |
| icons | light | alert-line 16 | a5UM | height | 16 | 16 | match |
| icons | light | alert-line 16 | a5UM | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | light | alert-line 16 | a5UM | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| icons | light | alert-line 16 | a5UM | path | M12.866 3L22.392 19.5C22.668 19.979 22.505 20.59 22.026 20.866C21.874 20.954 21.702 21 21.526 21H2.474C1.921 21 1.474 20.552 1.474 20C1.474 19.825 1.52 19.652 1.608 19.5L11.134 3C11.41 2.522 12.022 2.358 12.5 2.634C12.652 2.722 12.778 2.848 12.866 3ZM4.206 19H19.794L12 5.5L4.206 19ZM11 16H13V18H11V16ZM11 9H13V14H11V9Z | M12.866 3L22.392 19.5C22.668 19.979 22.505 20.59 22.026 20.866C21.874 20.954 21.702 21 21.526 21H2.474C1.921 21 1.474 20.552 1.474 20C1.474 19.825 1.52 19.652 1.608 19.5L11.134 3C11.41 2.522 12.022 2.358 12.5 2.634C12.652 2.722 12.778 2.848 12.866 3ZM4.206 19H19.794L12 5.5L4.206 19ZM11 16H13V18H11V16ZM11 9H13V14H11V9Z | match |
| icons | light | alert-line 16 | a5UM | center y offset | 0 | 0 | match |
| icons | light | alert-line 20 | a5UO | width | 20 | 20 | match |
| icons | light | alert-line 20 | a5UO | height | 20 | 20 | match |
| icons | light | alert-line 20 | a5UO | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | light | alert-line 20 | a5UO | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| icons | light | alert-line 20 | a5UO | path | M12.866 3L22.392 19.5C22.668 19.979 22.505 20.59 22.026 20.866C21.874 20.954 21.702 21 21.526 21H2.474C1.921 21 1.474 20.552 1.474 20C1.474 19.825 1.52 19.652 1.608 19.5L11.134 3C11.41 2.522 12.022 2.358 12.5 2.634C12.652 2.722 12.778 2.848 12.866 3ZM4.206 19H19.794L12 5.5L4.206 19ZM11 16H13V18H11V16ZM11 9H13V14H11V9Z | M12.866 3L22.392 19.5C22.668 19.979 22.505 20.59 22.026 20.866C21.874 20.954 21.702 21 21.526 21H2.474C1.921 21 1.474 20.552 1.474 20C1.474 19.825 1.52 19.652 1.608 19.5L11.134 3C11.41 2.522 12.022 2.358 12.5 2.634C12.652 2.722 12.778 2.848 12.866 3ZM4.206 19H19.794L12 5.5L4.206 19ZM11 16H13V18H11V16ZM11 9H13V14H11V9Z | match |
| icons | light | alert-line 20 | a5UO | center y offset | 0 | 0 | match |
| icons | light | close-circle-line 16 | a5UV | width | 16 | 16 | match |
| icons | light | close-circle-line 16 | a5UV | height | 16 | 16 | match |
| icons | light | close-circle-line 16 | a5UV | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | light | close-circle-line 16 | a5UV | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| icons | light | close-circle-line 16 | a5UV | path | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM12 10.586L14.828 7.757L16.243 9.172L13.414 12L16.243 14.828L14.828 16.243L12 13.414L9.172 16.243L7.757 14.828L10.586 12L7.757 9.172L9.172 7.757L12 10.586Z | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM12 10.586L14.828 7.757L16.243 9.172L13.414 12L16.243 14.828L14.828 16.243L12 13.414L9.172 16.243L7.757 14.828L10.586 12L7.757 9.172L9.172 7.757L12 10.586Z | match |
| icons | light | close-circle-line 16 | a5UV | center y offset | 0 | 0 | match |
| icons | light | close-circle-line 20 | a5UX | width | 20 | 20 | match |
| icons | light | close-circle-line 20 | a5UX | height | 20 | 20 | match |
| icons | light | close-circle-line 20 | a5UX | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | light | close-circle-line 20 | a5UX | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| icons | light | close-circle-line 20 | a5UX | path | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM12 10.586L14.828 7.757L16.243 9.172L13.414 12L16.243 14.828L14.828 16.243L12 13.414L9.172 16.243L7.757 14.828L10.586 12L7.757 9.172L9.172 7.757L12 10.586Z | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM12 10.586L14.828 7.757L16.243 9.172L13.414 12L16.243 14.828L14.828 16.243L12 13.414L9.172 16.243L7.757 14.828L10.586 12L7.757 9.172L9.172 7.757L12 10.586Z | match |
| icons | light | close-circle-line 20 | a5UX | center y offset | 0 | 0 | match |
| badge soft | light | badge 1 | a5WO | height | 24 | 24 | match |
| badge soft | light | badge 1 | a5WO | padding left | 8 | 8 | match |
| badge soft | light | badge 1 | a5WO | padding right | 8 | 8 | match |
| badge soft | light | badge 1 | a5WO | gap | 4 | 4 | match |
| badge soft | light | badge 1 | a5WO | radius | full | full | match |
| badge soft | light | badge 1 | a5WO | background | oklch(0.961 0.005 258.32) | oklch(0.961 0.005 258.32) | match |
| badge soft | light | badge 1 | a5WO | border width | 1 | 1 | match |
| badge soft | light | badge 1 | a5WO | border style | solid | solid | match |
| badge soft | light | badge 1 | a5WO | border color | oklch(0.869 0.011 261.79) | oklch(0.869 0.011 261.79) | match |
| badge soft | light | badge 1 | a5WO | color | oklch(0.504 0.015 255.57) | oklch(0.504 0.015 255.57) | match |
| badge soft | light | badge 1 | a5WO | font family | Geist | Geist | match |
| badge soft | light | badge 1 | a5WO | font size | 14 | 14 | match |
| badge soft | light | badge 1 | a5WO | font weight | 500 | 500 | match |
| badge soft | light | badge 1 | a5WO | line height | 20 | 20 | match |
| badge soft | light | badge 1 | a5WO | lines | 1 | 1 | match |
| badge soft | light | badge 1 | a5WO | text left | 9 | 9 | match |
| badge soft | light | badge 1 dot |  | present | no | no | match |
| badge soft | light | badge 1 icon |  | present | no | no | match |
| badge soft | light | badge 2 | a5WQ | height | 24 | 24 | match |
| badge soft | light | badge 2 | a5WQ | padding left | 8 | 8 | match |
| badge soft | light | badge 2 | a5WQ | padding right | 8 | 8 | match |
| badge soft | light | badge 2 | a5WQ | gap | 4 | 4 | match |
| badge soft | light | badge 2 | a5WQ | radius | full | full | match |
| badge soft | light | badge 2 | a5WQ | background | oklch(0.969 0.04 152.16) | oklch(0.969 0.04 152.16) | match |
| badge soft | light | badge 2 | a5WQ | border width | 1 | 1 | match |
| badge soft | light | badge 2 | a5WQ | border style | solid | solid | match |
| badge soft | light | badge 2 | a5WQ | border color | oklch(0.795 0.136 152.01) | oklch(0.795 0.136 152.01) | match |
| badge soft | light | badge 2 | a5WQ | color | oklch(0.444 0.117 152.09) | oklch(0.444 0.117 152.09) | match |
| badge soft | light | badge 2 | a5WQ | font family | Geist | Geist | match |
| badge soft | light | badge 2 | a5WQ | font size | 14 | 14 | match |
| badge soft | light | badge 2 | a5WQ | font weight | 500 | 500 | match |
| badge soft | light | badge 2 | a5WQ | line height | 20 | 20 | match |
| badge soft | light | badge 2 | a5WQ | lines | 1 | 1 | match |
| badge soft | light | badge 2 | a5WQ | text left | 9 | 9 | match |
| badge soft | light | badge 2 dot |  | present | no | no | match |
| badge soft | light | badge 2 icon |  | present | no | no | match |
| badge soft | light | badge 3 | a5WS | height | 24 | 24 | match |
| badge soft | light | badge 3 | a5WS | padding left | 8 | 8 | match |
| badge soft | light | badge 3 | a5WS | padding right | 8 | 8 | match |
| badge soft | light | badge 3 | a5WS | gap | 4 | 4 | match |
| badge soft | light | badge 3 | a5WS | radius | full | full | match |
| badge soft | light | badge 3 | a5WS | background | oklch(0.97 0.042 92.2) | oklch(0.97 0.042 92.2) | match |
| badge soft | light | badge 3 | a5WS | border width | 1 | 1 | match |
| badge soft | light | badge 3 | a5WS | border style | solid | solid | match |
| badge soft | light | badge 3 | a5WS | border color | oklch(0.791 0.162 92.01) | oklch(0.791 0.162 92.01) | match |
| badge soft | light | badge 3 | a5WS | color | oklch(0.358 0.073 92.75) | oklch(0.358 0.073 92.75) | match |
| badge soft | light | badge 3 | a5WS | font family | Geist | Geist | match |
| badge soft | light | badge 3 | a5WS | font size | 14 | 14 | match |
| badge soft | light | badge 3 | a5WS | font weight | 500 | 500 | match |
| badge soft | light | badge 3 | a5WS | line height | 20 | 20 | match |
| badge soft | light | badge 3 | a5WS | lines | 1 | 1 | match |
| badge soft | light | badge 3 | a5WS | text left | 9 | 9 | match |
| badge soft | light | badge 3 dot |  | present | no | no | match |
| badge soft | light | badge 3 icon |  | present | no | no | match |
| badge soft | light | badge 4 | a5WU | height | 24 | 24 | match |
| badge soft | light | badge 4 | a5WU | padding left | 8 | 8 | match |
| badge soft | light | badge 4 | a5WU | padding right | 8 | 8 | match |
| badge soft | light | badge 4 | a5WU | gap | 4 | 4 | match |
| badge soft | light | badge 4 | a5WU | radius | full | full | match |
| badge soft | light | badge 4 | a5WU | background | oklch(0.971 0.014 28.01) | oklch(0.971 0.014 28.01) | match |
| badge soft | light | badge 4 | a5WU | border width | 1 | 1 | match |
| badge soft | light | badge 4 | a5WU | border style | solid | solid | match |
| badge soft | light | badge 4 | a5WU | border color | oklch(0.794 0.118 24.46) | oklch(0.794 0.118 24.46) | match |
| badge soft | light | badge 4 | a5WU | color | oklch(0.445 0.177 25.04) | oklch(0.445 0.177 25.04) | match |
| badge soft | light | badge 4 | a5WU | font family | Geist | Geist | match |
| badge soft | light | badge 4 | a5WU | font size | 14 | 14 | match |
| badge soft | light | badge 4 | a5WU | font weight | 500 | 500 | match |
| badge soft | light | badge 4 | a5WU | line height | 20 | 20 | match |
| badge soft | light | badge 4 | a5WU | lines | 1 | 1 | match |
| badge soft | light | badge 4 | a5WU | text left | 9 | 9 | match |
| badge soft | light | badge 4 dot |  | present | no | no | match |
| badge soft | light | badge 4 icon |  | present | no | no | match |
| badge soft | light | badge 5 | a5WW | height | 24 | 24 | match |
| badge soft | light | badge 5 | a5WW | padding left | 8 | 8 | match |
| badge soft | light | badge 5 | a5WW | padding right | 8 | 8 | match |
| badge soft | light | badge 5 | a5WW | gap | 4 | 4 | match |
| badge soft | light | badge 5 | a5WW | radius | full | full | match |
| badge soft | light | badge 5 | a5WW | background | oklch(0.971 0.014 254.6) | oklch(0.971 0.014 254.6) | match |
| badge soft | light | badge 5 | a5WW | border width | 1 | 1 | match |
| badge soft | light | badge 5 | a5WW | border style | solid | solid | match |
| badge soft | light | badge 5 | a5WW | border color | oklch(0.795 0.104 257.99) | oklch(0.795 0.104 257.99) | match |
| badge soft | light | badge 5 | a5WW | color | oklch(0.445 0.166 258.16) | oklch(0.445 0.166 258.16) | match |
| badge soft | light | badge 5 | a5WW | font family | Geist | Geist | match |
| badge soft | light | badge 5 | a5WW | font size | 14 | 14 | match |
| badge soft | light | badge 5 | a5WW | font weight | 500 | 500 | match |
| badge soft | light | badge 5 | a5WW | line height | 20 | 20 | match |
| badge soft | light | badge 5 | a5WW | lines | 1 | 1 | match |
| badge soft | light | badge 5 | a5WW | text left | 9 | 9 | match |
| badge soft | light | badge 5 dot |  | present | no | no | match |
| badge soft | light | badge 5 icon |  | present | no | no | match |
| badge strong | light | badge 1 | a5X1 | height | 24 | 24 | match |
| badge strong | light | badge 1 | a5X1 | padding left | 8 | 8 | match |
| badge strong | light | badge 1 | a5X1 | padding right | 8 | 8 | match |
| badge strong | light | badge 1 | a5X1 | gap | 4 | 4 | match |
| badge strong | light | badge 1 | a5X1 | radius | full | full | match |
| badge strong | light | badge 1 | a5X1 | background | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| badge strong | light | badge 1 | a5X1 | border width | 1 | 1 | match |
| badge strong | light | badge 1 | a5X1 | border style | solid | solid | match |
| badge strong | light | badge 1 | a5X1 | border color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| badge strong | light | badge 1 | a5X1 | color | oklch(1 0 -) | oklch(1 0 -) | match |
| badge strong | light | badge 1 | a5X1 | font family | Geist | Geist | match |
| badge strong | light | badge 1 | a5X1 | font size | 14 | 14 | match |
| badge strong | light | badge 1 | a5X1 | font weight | 500 | 500 | match |
| badge strong | light | badge 1 | a5X1 | line height | 20 | 20 | match |
| badge strong | light | badge 1 | a5X1 | lines | 1 | 1 | match |
| badge strong | light | badge 1 | a5X1 | text left | 9 | 9 | match |
| badge strong | light | badge 1 dot |  | present | no | no | match |
| badge strong | light | badge 1 icon |  | present | no | no | match |
| badge strong | light | badge 2 | a5X3 | height | 24 | 24 | match |
| badge strong | light | badge 2 | a5X3 | padding left | 8 | 8 | match |
| badge strong | light | badge 2 | a5X3 | padding right | 8 | 8 | match |
| badge strong | light | badge 2 | a5X3 | gap | 4 | 4 | match |
| badge strong | light | badge 2 | a5X3 | radius | full | full | match |
| badge strong | light | badge 2 | a5X3 | background | oklch(0.531 0.139 152.12) | oklch(0.531 0.139 152.12) | match |
| badge strong | light | badge 2 | a5X3 | border width | 1 | 1 | match |
| badge strong | light | badge 2 | a5X3 | border style | solid | solid | match |
| badge strong | light | badge 2 | a5X3 | border color | oklch(0.531 0.139 152.12) | oklch(0.531 0.139 152.12) | match |
| badge strong | light | badge 2 | a5X3 | color | oklch(1 0 -) | oklch(1 0 -) | match |
| badge strong | light | badge 2 | a5X3 | font family | Geist | Geist | match |
| badge strong | light | badge 2 | a5X3 | font size | 14 | 14 | match |
| badge strong | light | badge 2 | a5X3 | font weight | 500 | 500 | match |
| badge strong | light | badge 2 | a5X3 | line height | 20 | 20 | match |
| badge strong | light | badge 2 | a5X3 | lines | 1 | 1 | match |
| badge strong | light | badge 2 | a5X3 | text left | 9 | 9 | match |
| badge strong | light | badge 2 dot |  | present | no | no | match |
| badge strong | light | badge 2 icon |  | present | no | no | match |
| badge strong | light | badge 3 | a5X5 | height | 24 | 24 | match |
| badge strong | light | badge 3 | a5X5 | padding left | 8 | 8 | match |
| badge strong | light | badge 3 | a5X5 | padding right | 8 | 8 | match |
| badge strong | light | badge 3 | a5X5 | gap | 4 | 4 | match |
| badge strong | light | badge 3 | a5X5 | radius | full | full | match |
| badge strong | light | badge 3 | a5X5 | background | oklch(0.533 0.109 92.51) | oklch(0.533 0.109 92.51) | match |
| badge strong | light | badge 3 | a5X5 | border width | 1 | 1 | match |
| badge strong | light | badge 3 | a5X5 | border style | solid | solid | match |
| badge strong | light | badge 3 | a5X5 | border color | oklch(0.533 0.109 92.51) | oklch(0.533 0.109 92.51) | match |
| badge strong | light | badge 3 | a5X5 | color | oklch(1 0 -) | oklch(1 0 -) | match |
| badge strong | light | badge 3 | a5X5 | font family | Geist | Geist | match |
| badge strong | light | badge 3 | a5X5 | font size | 14 | 14 | match |
| badge strong | light | badge 3 | a5X5 | font weight | 500 | 500 | match |
| badge strong | light | badge 3 | a5X5 | line height | 20 | 20 | match |
| badge strong | light | badge 3 | a5X5 | lines | 1 | 1 | match |
| badge strong | light | badge 3 | a5X5 | text left | 9 | 9 | match |
| badge strong | light | badge 3 dot |  | present | no | no | match |
| badge strong | light | badge 3 icon |  | present | no | no | match |
| badge strong | light | badge 4 | a5X7 | height | 24 | 24 | match |
| badge strong | light | badge 4 | a5X7 | padding left | 8 | 8 | match |
| badge strong | light | badge 4 | a5X7 | padding right | 8 | 8 | match |
| badge strong | light | badge 4 | a5X7 | gap | 4 | 4 | match |
| badge strong | light | badge 4 | a5X7 | radius | full | full | match |
| badge strong | light | badge 4 | a5X7 | background | oklch(0.532 0.2 25.1) | oklch(0.532 0.2 25.1) | match |
| badge strong | light | badge 4 | a5X7 | border width | 1 | 1 | match |
| badge strong | light | badge 4 | a5X7 | border style | solid | solid | match |
| badge strong | light | badge 4 | a5X7 | border color | oklch(0.532 0.2 25.1) | oklch(0.532 0.2 25.1) | match |
| badge strong | light | badge 4 | a5X7 | color | oklch(1 0 -) | oklch(1 0 -) | match |
| badge strong | light | badge 4 | a5X7 | font family | Geist | Geist | match |
| badge strong | light | badge 4 | a5X7 | font size | 14 | 14 | match |
| badge strong | light | badge 4 | a5X7 | font weight | 500 | 500 | match |
| badge strong | light | badge 4 | a5X7 | line height | 20 | 20 | match |
| badge strong | light | badge 4 | a5X7 | lines | 1 | 1 | match |
| badge strong | light | badge 4 | a5X7 | text left | 9 | 9 | match |
| badge strong | light | badge 4 dot |  | present | no | no | match |
| badge strong | light | badge 4 icon |  | present | no | no | match |
| badge strong | light | badge 5 | a5X9 | height | 24 | 24 | match |
| badge strong | light | badge 5 | a5X9 | padding left | 8 | 8 | match |
| badge strong | light | badge 5 | a5X9 | padding right | 8 | 8 | match |
| badge strong | light | badge 5 | a5X9 | gap | 4 | 4 | match |
| badge strong | light | badge 5 | a5X9 | radius | full | full | match |
| badge strong | light | badge 5 | a5X9 | background | oklch(0.533 0.193 258.1) | oklch(0.533 0.193 258.1) | match |
| badge strong | light | badge 5 | a5X9 | border width | 1 | 1 | match |
| badge strong | light | badge 5 | a5X9 | border style | solid | solid | match |
| badge strong | light | badge 5 | a5X9 | border color | oklch(0.533 0.193 258.1) | oklch(0.533 0.193 258.1) | match |
| badge strong | light | badge 5 | a5X9 | color | oklch(1 0 -) | oklch(1 0 -) | match |
| badge strong | light | badge 5 | a5X9 | font family | Geist | Geist | match |
| badge strong | light | badge 5 | a5X9 | font size | 14 | 14 | match |
| badge strong | light | badge 5 | a5X9 | font weight | 500 | 500 | match |
| badge strong | light | badge 5 | a5X9 | line height | 20 | 20 | match |
| badge strong | light | badge 5 | a5X9 | lines | 1 | 1 | match |
| badge strong | light | badge 5 | a5X9 | text left | 9 | 9 | match |
| badge strong | light | badge 5 dot |  | present | no | no | match |
| badge strong | light | badge 5 icon |  | present | no | no | match |
| badge strong dot | light | badge 1 | a5XE | height | 24 | 24 | match |
| badge strong dot | light | badge 1 | a5XE | padding left | 8 | 8 | match |
| badge strong dot | light | badge 1 | a5XE | padding right | 8 | 8 | match |
| badge strong dot | light | badge 1 | a5XE | gap | 4 | 4 | match |
| badge strong dot | light | badge 1 | a5XE | radius | full | full | match |
| badge strong dot | light | badge 1 | a5XE | background | oklch(0.532 0.2 25.1) | oklch(0.532 0.2 25.1) | match |
| badge strong dot | light | badge 1 | a5XE | border width | 1 | 1 | match |
| badge strong dot | light | badge 1 | a5XE | border style | solid | solid | match |
| badge strong dot | light | badge 1 | a5XE | border color | oklch(0.532 0.2 25.1) | oklch(0.532 0.2 25.1) | match |
| badge strong dot | light | badge 1 | a5XE | color | oklch(1 0 -) | oklch(1 0 -) | match |
| badge strong dot | light | badge 1 | a5XE | font family | Geist | Geist | match |
| badge strong dot | light | badge 1 | a5XE | font size | 14 | 14 | match |
| badge strong dot | light | badge 1 | a5XE | font weight | 500 | 500 | match |
| badge strong dot | light | badge 1 | a5XE | line height | 20 | 20 | match |
| badge strong dot | light | badge 1 | a5XE | lines | 1 | 1 | match |
| badge strong dot | light | badge 1 | a5XE | text left | 21 | 21 | match |
| badge strong dot | light | badge 1 dot | a5XF | width | 8 | 8 | match |
| badge strong dot | light | badge 1 dot | a5XF | height | 8 | 8 | match |
| badge strong dot | light | badge 1 dot | a5XF | radius | full | full | match |
| badge strong dot | light | badge 1 dot | a5XF | background | oklch(1 0 -) | oklch(1 0 -) | match |
| badge strong dot | light | badge 1 dot | a5XF | left | 9 | 9 | match |
| badge strong dot | light | badge 1 dot | a5XF | center y offset | 0 | 0 | match |
| badge strong dot | light | badge 1 icon |  | present | no | no | match |
| badge strong icon | light | badge 2 | a5XH | height | 24 | 24 | match |
| badge strong icon | light | badge 2 | a5XH | padding left | 8 | 8 | match |
| badge strong icon | light | badge 2 | a5XH | padding right | 8 | 8 | match |
| badge strong icon | light | badge 2 | a5XH | gap | 4 | 4 | match |
| badge strong icon | light | badge 2 | a5XH | radius | full | full | match |
| badge strong icon | light | badge 2 | a5XH | background | oklch(0.533 0.193 258.1) | oklch(0.533 0.193 258.1) | match |
| badge strong icon | light | badge 2 | a5XH | border width | 1 | 1 | match |
| badge strong icon | light | badge 2 | a5XH | border style | solid | solid | match |
| badge strong icon | light | badge 2 | a5XH | border color | oklch(0.533 0.193 258.1) | oklch(0.533 0.193 258.1) | match |
| badge strong icon | light | badge 2 | a5XH | color | oklch(1 0 -) | oklch(1 0 -) | match |
| badge strong icon | light | badge 2 | a5XH | font family | Geist | Geist | match |
| badge strong icon | light | badge 2 | a5XH | font size | 14 | 14 | match |
| badge strong icon | light | badge 2 | a5XH | font weight | 500 | 500 | match |
| badge strong icon | light | badge 2 | a5XH | line height | 20 | 20 | match |
| badge strong icon | light | badge 2 | a5XH | lines | 1 | 1 | match |
| badge strong icon | light | badge 2 | a5XH | text left | 29 | 29 | match |
| badge strong icon | light | badge 2 dot |  | present | no | no | match |
| badge strong icon | light | badge 2 icon | a5XI | width | 16 | 16 | match |
| badge strong icon | light | badge 2 icon | a5XI | height | 16 | 16 | match |
| badge strong icon | light | badge 2 icon | a5XI | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| badge strong icon | light | badge 2 icon | a5XI | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| badge strong icon | light | badge 2 icon | a5XI | path | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM11 7H13V9H11V7ZM11 11H13V17H11V11Z | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM11 7H13V9H11V7ZM11 11H13V17H11V11Z | match |
| badge strong icon | light | badge 2 icon | a5XI | center y offset | 0 | 0 | match |
| badge strong icon | light | badge 2 icon | a5XI | left | 9 | 9 | match |
| badge soft sm dot | light | badge 3 | a5XL | height | 20 | 20 | match |
| badge soft sm dot | light | badge 3 | a5XL | padding left | 8 | 8 | match |
| badge soft sm dot | light | badge 3 | a5XL | padding right | 8 | 8 | match |
| badge soft sm dot | light | badge 3 | a5XL | gap | 4 | 4 | match |
| badge soft sm dot | light | badge 3 | a5XL | radius | full | full | match |
| badge soft sm dot | light | badge 3 | a5XL | background | oklch(0.961 0.005 258.32) | oklch(0.961 0.005 258.32) | match |
| badge soft sm dot | light | badge 3 | a5XL | border width | 1 | 1 | match |
| badge soft sm dot | light | badge 3 | a5XL | border style | solid | solid | match |
| badge soft sm dot | light | badge 3 | a5XL | border color | oklch(0.869 0.011 261.79) | oklch(0.869 0.011 261.79) | match |
| badge soft sm dot | light | badge 3 | a5XL | color | oklch(0.504 0.015 255.57) | oklch(0.504 0.015 255.57) | match |
| badge soft sm dot | light | badge 3 | a5XL | font family | Geist | Geist | match |
| badge soft sm dot | light | badge 3 | a5XL | font size | 12 | 12 | match |
| badge soft sm dot | light | badge 3 | a5XL | font weight | 500 | 500 | match |
| badge soft sm dot | light | badge 3 | a5XL | line height | 16 | 16 | match |
| badge soft sm dot | light | badge 3 | a5XL | lines | 1 | 1 | match |
| badge soft sm dot | light | badge 3 | a5XL | text left | 21 | 21 | match |
| badge soft sm dot | light | badge 3 dot | a5XM | width | 8 | 8 | match |
| badge soft sm dot | light | badge 3 dot | a5XM | height | 8 | 8 | match |
| badge soft sm dot | light | badge 3 dot | a5XM | radius | full | full | match |
| badge soft sm dot | light | badge 3 dot | a5XM | background | oklch(0.504 0.015 255.57) | oklch(0.504 0.015 255.57) | match |
| badge soft sm dot | light | badge 3 dot | a5XM | left | 9 | 9 | match |
| badge soft sm dot | light | badge 3 dot | a5XM | center y offset | 0 | 0 | match |
| badge soft sm dot | light | badge 3 icon |  | present | no | no | match |
| alert strong | light | informative | a5YM | width | 448 | 448 | match |
| alert strong | light | informative | a5YM | height | 98 | 98 | match |
| alert strong | light | informative | a5YM | padding | 16 16 16 16 | 16 16 16 16 | match |
| alert strong | light | informative | a5YM | gap | 12 | 12 | match |
| alert strong | light | informative | a5YM | radius | 8 | 8 | match |
| alert strong | light | informative | a5YM | background | oklch(0.533 0.193 258.1) | oklch(0.533 0.193 258.1) | match |
| alert strong | light | informative | a5YM | border width | 1 | 1 | match |
| alert strong | light | informative | a5YM | border style | solid | solid | match |
| alert strong | light | informative | a5YM | border color | oklch(0.533 0.193 258.1) | oklch(0.533 0.193 258.1) | match |
| alert strong | light | informative indicator | a5YN | width | 20 | 20 | match |
| alert strong | light | informative indicator | a5YN | height | 20 | 20 | match |
| alert strong | light | informative indicator | a5YN | left | 17 | 17 | match |
| alert strong | light | informative indicator | a5YN | top | 17 | 17 | match |
| alert strong | light | informative icon | a5YO | width | 20 | 20 | match |
| alert strong | light | informative icon | a5YO | height | 20 | 20 | match |
| alert strong | light | informative icon | a5YO | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| alert strong | light | informative icon | a5YO | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| alert strong | light | informative icon | a5YO | path | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM11 7H13V9H11V7ZM11 11H13V17H11V11Z | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM11 7H13V9H11V7ZM11 11H13V17H11V11Z | match |
| alert strong | light | informative icon | a5YO | center y offset | 0 | 0 | match |
| alert strong | light | informative content | a5YQ | gap | 4 | 4 | match |
| alert strong | light | informative content | a5YQ | left | 49 | 49 | match |
| alert strong | light | informative content | a5YQ | width | 382 | 382 | match |
| alert strong | light | informative title | a5YR | color | oklch(1 0 -) | oklch(1 0 -) | match |
| alert strong | light | informative title | a5YR | font family | Geist | Geist | match |
| alert strong | light | informative title | a5YR | font size | 14 | 14 | match |
| alert strong | light | informative title | a5YR | font weight | 600 | 600 | match |
| alert strong | light | informative title | a5YR | line height | 20 | 20 | match |
| alert strong | light | informative title | a5YR | lines | 1 | 1 | match |
| alert strong | light | informative description | a5YS | color | oklch(1 0 -) | oklch(1 0 -) | match |
| alert strong | light | informative description | a5YS | font family | Geist | Geist | match |
| alert strong | light | informative description | a5YS | font size | 14 | 14 | match |
| alert strong | light | informative description | a5YS | font weight | 400 | 400 | match |
| alert strong | light | informative description | a5YS | line height | 20 | 20 | match |
| alert strong | light | informative description | a5YS | lines | 2 | 2 | match |
| alert strong | light | neutral | a5YV | width | 448 | 448 | match |
| alert strong | light | neutral | a5YV | height | 98 | 98 | match |
| alert strong | light | neutral | a5YV | padding | 16 16 16 16 | 16 16 16 16 | match |
| alert strong | light | neutral | a5YV | gap | 12 | 12 | match |
| alert strong | light | neutral | a5YV | radius | 8 | 8 | match |
| alert strong | light | neutral | a5YV | background | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| alert strong | light | neutral | a5YV | border width | 1 | 1 | match |
| alert strong | light | neutral | a5YV | border style | solid | solid | match |
| alert strong | light | neutral | a5YV | border color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| alert strong | light | neutral indicator | a5YW | width | 20 | 20 | match |
| alert strong | light | neutral indicator | a5YW | height | 20 | 20 | match |
| alert strong | light | neutral indicator | a5YW | left | 17 | 17 | match |
| alert strong | light | neutral indicator | a5YW | top | 17 | 17 | match |
| alert strong | light | neutral icon | a5YX | width | 20 | 20 | match |
| alert strong | light | neutral icon | a5YX | height | 20 | 20 | match |
| alert strong | light | neutral icon | a5YX | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| alert strong | light | neutral icon | a5YX | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| alert strong | light | neutral icon | a5YX | path | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM11 7H13V9H11V7ZM11 11H13V17H11V11Z | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM11 7H13V9H11V7ZM11 11H13V17H11V11Z | match |
| alert strong | light | neutral icon | a5YX | center y offset | 0 | 0 | match |
| alert strong | light | neutral content | a5YZ | gap | 4 | 4 | match |
| alert strong | light | neutral content | a5YZ | left | 49 | 49 | match |
| alert strong | light | neutral content | a5YZ | width | 382 | 382 | match |
| alert strong | light | neutral title | a5Z0 | color | oklch(1 0 -) | oklch(1 0 -) | match |
| alert strong | light | neutral title | a5Z0 | font family | Geist | Geist | match |
| alert strong | light | neutral title | a5Z0 | font size | 14 | 14 | match |
| alert strong | light | neutral title | a5Z0 | font weight | 600 | 600 | match |
| alert strong | light | neutral title | a5Z0 | line height | 20 | 20 | match |
| alert strong | light | neutral title | a5Z0 | lines | 1 | 1 | match |
| alert strong | light | neutral description | a5Z1 | color | oklch(1 0 -) | oklch(1 0 -) | match |
| alert strong | light | neutral description | a5Z1 | font family | Geist | Geist | match |
| alert strong | light | neutral description | a5Z1 | font size | 14 | 14 | match |
| alert strong | light | neutral description | a5Z1 | font weight | 400 | 400 | match |
| alert strong | light | neutral description | a5Z1 | line height | 20 | 20 | match |
| alert strong | light | neutral description | a5Z1 | lines | 2 | 2 | match |
| alert strong | light | positive | a5Z5 | width | 448 | 448 | match |
| alert strong | light | positive | a5Z5 | height | 98 | 98 | match |
| alert strong | light | positive | a5Z5 | padding | 16 16 16 16 | 16 16 16 16 | match |
| alert strong | light | positive | a5Z5 | gap | 12 | 12 | match |
| alert strong | light | positive | a5Z5 | radius | 8 | 8 | match |
| alert strong | light | positive | a5Z5 | background | oklch(0.531 0.139 152.12) | oklch(0.531 0.139 152.12) | match |
| alert strong | light | positive | a5Z5 | border width | 1 | 1 | match |
| alert strong | light | positive | a5Z5 | border style | solid | solid | match |
| alert strong | light | positive | a5Z5 | border color | oklch(0.531 0.139 152.12) | oklch(0.531 0.139 152.12) | match |
| alert strong | light | positive indicator | a5Z6 | width | 20 | 20 | match |
| alert strong | light | positive indicator | a5Z6 | height | 20 | 20 | match |
| alert strong | light | positive indicator | a5Z6 | left | 17 | 17 | match |
| alert strong | light | positive indicator | a5Z6 | top | 17 | 17 | match |
| alert strong | light | positive icon | a5Z7 | width | 20 | 20 | match |
| alert strong | light | positive icon | a5Z7 | height | 20 | 20 | match |
| alert strong | light | positive icon | a5Z7 | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| alert strong | light | positive icon | a5Z7 | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| alert strong | light | positive icon | a5Z7 | path | M4 12C4 7.582 7.582 4 12 4C16.418 4 20 7.582 20 12C20 16.418 16.418 20 12 20C7.582 20 4 16.418 4 12ZM12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2ZM17.457 9.457L16.043 8.043L11 13.086L8.207 10.293L6.793 11.707L11 15.914L17.457 9.457Z | M4 12C4 7.582 7.582 4 12 4C16.418 4 20 7.582 20 12C20 16.418 16.418 20 12 20C7.582 20 4 16.418 4 12ZM12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2ZM17.457 9.457L16.043 8.043L11 13.086L8.207 10.293L6.793 11.707L11 15.914L17.457 9.457Z | match |
| alert strong | light | positive icon | a5Z7 | center y offset | 0 | 0 | match |
| alert strong | light | positive content | a5Z9 | gap | 4 | 4 | match |
| alert strong | light | positive content | a5Z9 | left | 49 | 49 | match |
| alert strong | light | positive content | a5Z9 | width | 382 | 382 | match |
| alert strong | light | positive title | a5ZA | color | oklch(1 0 -) | oklch(1 0 -) | match |
| alert strong | light | positive title | a5ZA | font family | Geist | Geist | match |
| alert strong | light | positive title | a5ZA | font size | 14 | 14 | match |
| alert strong | light | positive title | a5ZA | font weight | 600 | 600 | match |
| alert strong | light | positive title | a5ZA | line height | 20 | 20 | match |
| alert strong | light | positive title | a5ZA | lines | 1 | 1 | match |
| alert strong | light | positive description | a5ZB | color | oklch(1 0 -) | oklch(1 0 -) | match |
| alert strong | light | positive description | a5ZB | font family | Geist | Geist | match |
| alert strong | light | positive description | a5ZB | font size | 14 | 14 | match |
| alert strong | light | positive description | a5ZB | font weight | 400 | 400 | match |
| alert strong | light | positive description | a5ZB | line height | 20 | 20 | match |
| alert strong | light | positive description | a5ZB | lines | 2 | 2 | match |
| alert strong | light | warning | a5ZE | width | 448 | 448 | match |
| alert strong | light | warning | a5ZE | height | 98 | 98 | match |
| alert strong | light | warning | a5ZE | padding | 16 16 16 16 | 16 16 16 16 | match |
| alert strong | light | warning | a5ZE | gap | 12 | 12 | match |
| alert strong | light | warning | a5ZE | radius | 8 | 8 | match |
| alert strong | light | warning | a5ZE | background | oklch(0.533 0.109 92.51) | oklch(0.533 0.109 92.51) | match |
| alert strong | light | warning | a5ZE | border width | 1 | 1 | match |
| alert strong | light | warning | a5ZE | border style | solid | solid | match |
| alert strong | light | warning | a5ZE | border color | oklch(0.533 0.109 92.51) | oklch(0.533 0.109 92.51) | match |
| alert strong | light | warning indicator | a5ZF | width | 20 | 20 | match |
| alert strong | light | warning indicator | a5ZF | height | 20 | 20 | match |
| alert strong | light | warning indicator | a5ZF | left | 17 | 17 | match |
| alert strong | light | warning indicator | a5ZF | top | 17 | 17 | match |
| alert strong | light | warning icon | a5ZG | width | 20 | 20 | match |
| alert strong | light | warning icon | a5ZG | height | 20 | 20 | match |
| alert strong | light | warning icon | a5ZG | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| alert strong | light | warning icon | a5ZG | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| alert strong | light | warning icon | a5ZG | path | M12.866 3L22.392 19.5C22.668 19.979 22.505 20.59 22.026 20.866C21.874 20.954 21.702 21 21.526 21H2.474C1.921 21 1.474 20.552 1.474 20C1.474 19.825 1.52 19.652 1.608 19.5L11.134 3C11.41 2.522 12.022 2.358 12.5 2.634C12.652 2.722 12.778 2.848 12.866 3ZM4.206 19H19.794L12 5.5L4.206 19ZM11 16H13V18H11V16ZM11 9H13V14H11V9Z | M12.866 3L22.392 19.5C22.668 19.979 22.505 20.59 22.026 20.866C21.874 20.954 21.702 21 21.526 21H2.474C1.921 21 1.474 20.552 1.474 20C1.474 19.825 1.52 19.652 1.608 19.5L11.134 3C11.41 2.522 12.022 2.358 12.5 2.634C12.652 2.722 12.778 2.848 12.866 3ZM4.206 19H19.794L12 5.5L4.206 19ZM11 16H13V18H11V16ZM11 9H13V14H11V9Z | match |
| alert strong | light | warning icon | a5ZG | center y offset | 0 | 0 | match |
| alert strong | light | warning content | a5ZI | gap | 4 | 4 | match |
| alert strong | light | warning content | a5ZI | left | 49 | 49 | match |
| alert strong | light | warning content | a5ZI | width | 382 | 382 | match |
| alert strong | light | warning title | a5ZJ | color | oklch(1 0 -) | oklch(1 0 -) | match |
| alert strong | light | warning title | a5ZJ | font family | Geist | Geist | match |
| alert strong | light | warning title | a5ZJ | font size | 14 | 14 | match |
| alert strong | light | warning title | a5ZJ | font weight | 600 | 600 | match |
| alert strong | light | warning title | a5ZJ | line height | 20 | 20 | match |
| alert strong | light | warning title | a5ZJ | lines | 1 | 1 | match |
| alert strong | light | warning description | a5ZK | color | oklch(1 0 -) | oklch(1 0 -) | match |
| alert strong | light | warning description | a5ZK | font family | Geist | Geist | match |
| alert strong | light | warning description | a5ZK | font size | 14 | 14 | match |
| alert strong | light | warning description | a5ZK | font weight | 400 | 400 | match |
| alert strong | light | warning description | a5ZK | line height | 20 | 20 | match |
| alert strong | light | warning description | a5ZK | lines | 2 | 2 | match |
| alert strong | light | negative | a5ZO | width | 448 | 448 | match |
| alert strong | light | negative | a5ZO | height | 98 | 98 | match |
| alert strong | light | negative | a5ZO | padding | 16 16 16 16 | 16 16 16 16 | match |
| alert strong | light | negative | a5ZO | gap | 12 | 12 | match |
| alert strong | light | negative | a5ZO | radius | 8 | 8 | match |
| alert strong | light | negative | a5ZO | background | oklch(0.532 0.2 25.1) | oklch(0.532 0.2 25.1) | match |
| alert strong | light | negative | a5ZO | border width | 1 | 1 | match |
| alert strong | light | negative | a5ZO | border style | solid | solid | match |
| alert strong | light | negative | a5ZO | border color | oklch(0.532 0.2 25.1) | oklch(0.532 0.2 25.1) | match |
| alert strong | light | negative indicator | a5ZP | width | 20 | 20 | match |
| alert strong | light | negative indicator | a5ZP | height | 20 | 20 | match |
| alert strong | light | negative indicator | a5ZP | left | 17 | 17 | match |
| alert strong | light | negative indicator | a5ZP | top | 17 | 17 | match |
| alert strong | light | negative icon | a5ZQ | width | 20 | 20 | match |
| alert strong | light | negative icon | a5ZQ | height | 20 | 20 | match |
| alert strong | light | negative icon | a5ZQ | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| alert strong | light | negative icon | a5ZQ | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| alert strong | light | negative icon | a5ZQ | path | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM12 10.586L14.828 7.757L16.243 9.172L13.414 12L16.243 14.828L14.828 16.243L12 13.414L9.172 16.243L7.757 14.828L10.586 12L7.757 9.172L9.172 7.757L12 10.586Z | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM12 10.586L14.828 7.757L16.243 9.172L13.414 12L16.243 14.828L14.828 16.243L12 13.414L9.172 16.243L7.757 14.828L10.586 12L7.757 9.172L9.172 7.757L12 10.586Z | match |
| alert strong | light | negative icon | a5ZQ | center y offset | 0 | 0 | match |
| alert strong | light | negative content | a5ZS | gap | 4 | 4 | match |
| alert strong | light | negative content | a5ZS | left | 49 | 49 | match |
| alert strong | light | negative content | a5ZS | width | 382 | 382 | match |
| alert strong | light | negative title | a5ZT | color | oklch(1 0 -) | oklch(1 0 -) | match |
| alert strong | light | negative title | a5ZT | font family | Geist | Geist | match |
| alert strong | light | negative title | a5ZT | font size | 14 | 14 | match |
| alert strong | light | negative title | a5ZT | font weight | 600 | 600 | match |
| alert strong | light | negative title | a5ZT | line height | 20 | 20 | match |
| alert strong | light | negative title | a5ZT | lines | 1 | 1 | match |
| alert strong | light | negative description | a5ZU | color | oklch(1 0 -) | oklch(1 0 -) | match |
| alert strong | light | negative description | a5ZU | font family | Geist | Geist | match |
| alert strong | light | negative description | a5ZU | font size | 14 | 14 | match |
| alert strong | light | negative description | a5ZU | font weight | 400 | 400 | match |
| alert strong | light | negative description | a5ZU | line height | 20 | 20 | match |
| alert strong | light | negative description | a5ZU | lines | 2 | 2 | match |
| menu closed | light | trigger | a606 | width | 105.5 | 105.5 | match |
| menu closed | light | trigger | a606 | height | 40 | 40 | match |
| menu closed | light | trigger | a606 | padding inline | 16 16 | 16 16 | match |
| menu closed | light | trigger | a606 | gap | 8 | 8 | match |
| menu closed | light | trigger | a606 | radius | 6 | 6 | match |
| menu closed | light | trigger | a606 | background | oklch(0.961 0.005 258.32) | oklch(0.961 0.005 258.32) | match |
| menu closed | light | trigger | a606 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| menu closed | light | trigger | a606 | font family | Geist | Geist | match |
| menu closed | light | trigger | a606 | font size | 14 | 14 | match |
| menu closed | light | trigger | a606 | font weight | 500 | 500 | match |
| menu closed | light | trigger | a606 | line height | 21 | 21 | match |
| menu closed | light | trigger | a606 | lines | 1 | 1 | match |
| menu closed | light | indicator | a608 | width | 16 | 16 | match |
| menu closed | light | indicator | a608 | height | 16 | 16 | match |
| menu closed | light | indicator | a608 | rotate | none | none | match |
| menu closed | light | indicator | a608 | gap to label | 8 | 8 | match |
| menu closed | light | indicator | a608 | right inset | 16 | 16 | match |
| menu closed | light | indicator | a608 | center y offset | 0 | 0 | match |
| menu closed | light | indicator icon | a609 | width | 16 | 16 | match |
| menu closed | light | indicator icon | a609 | height | 16 | 16 | match |
| menu closed | light | indicator icon | a609 | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| menu closed | light | indicator icon | a609 | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| menu closed | light | indicator icon | a609 | path | M12 13.171L16.95 8.222L18.364 9.636L12 16L5.636 9.636L7.05 8.222L12 13.171Z | M12 13.171L16.95 8.222L18.364 9.636L12 16L5.636 9.636L7.05 8.222L12 13.171Z | match |
| menu closed | light | indicator icon | a609 | center y offset | 0 | 0 | match |
| menu open | light | trigger | a60F | width | 105.5 | 105.5 | match |
| menu open | light | trigger | a60F | height | 40 | 40 | match |
| menu open | light | trigger | a60F | padding inline | 16 16 | 16 16 | match |
| menu open | light | trigger | a60F | gap | 8 | 8 | match |
| menu open | light | trigger | a60F | radius | 6 | 6 | match |
| menu open | light | trigger | a60F | background | oklch(0.961 0.005 258.32) | oklch(0.961 0.005 258.32) | match |
| menu open | light | trigger | a60F | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| menu open | light | trigger | a60F | font family | Geist | Geist | match |
| menu open | light | trigger | a60F | font size | 14 | 14 | match |
| menu open | light | trigger | a60F | font weight | 500 | 500 | match |
| menu open | light | trigger | a60F | line height | 21 | 21 | match |
| menu open | light | trigger | a60F | lines | 1 | 1 | match |
| menu open | light | indicator | a60H | width | 16 | 16 | match |
| menu open | light | indicator | a60H | height | 16 | 16 | match |
| menu open | light | indicator | a60H | rotate | 180deg | 180deg | match |
| menu open | light | indicator | a60H | gap to label | 8 | 8 | match |
| menu open | light | indicator | a60H | right inset | 16 | 16 | match |
| menu open | light | indicator | a60H | center y offset | 0 | 0 | match |
| menu open | light | indicator icon | a60I | width | 16 | 16 | match |
| menu open | light | indicator icon | a60I | height | 16 | 16 | match |
| menu open | light | indicator icon | a60I | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| menu open | light | indicator icon | a60I | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| menu open | light | indicator icon | a60I | path | M12 13.171L16.95 8.222L18.364 9.636L12 16L5.636 9.636L7.05 8.222L12 13.171Z | M12 13.171L16.95 8.222L18.364 9.636L12 16L5.636 9.636L7.05 8.222L12 13.171Z | match |
| menu open | light | indicator icon | a60I | center y offset | 0 | 0 | match |
| menu open | light | list | a60K | width | 103 | 103 | match |
| menu open | light | list | a60K | height | 78 | 78 | match |
| menu open | light | list | a60K | padding | 4 4 4 4 | 4 4 4 4 | match |
| menu open | light | list | a60K | gap | 4 | 4 | match |
| menu open | light | list | a60K | radius | 8 | 8 | match |
| menu open | light | list | a60K | background | oklch(1 0 -) | oklch(1 0 -) | match |
| menu open | light | list | a60K | border width | 1 | 1 | match |
| menu open | light | list | a60K | border color | oklch(0.869 0.011 261.79) | oklch(0.869 0.011 261.79) | match |
| menu open | light | list | a60K | box shadow | 0px 4px 8px -2px rgb(26 29 33) a 0.08; 0px 2px 4px -2px rgb(26 29 33) a 0.06 | 0px 4px 8px -2px rgb(26 29 33) a 0.08; 0px 2px 4px -2px rgb(26 29 33) a 0.06 | match |
| menu open | light | list | a60K | gap to trigger | 8 | 8 | match |
| menu open | light | list | a60K | start edge offset | 0 | 0 | match |
| menu open | light | item 1 | a60L | height | 32 | 32 | match |
| menu open | light | item 1 | a60L | padding side | 8 8 | 8 8 | match |
| menu open | light | item 1 | a60L | padding vertical | 4 4 | 4 4 | match |
| menu open | light | item 1 | a60L | gap | 8 | 8 | match |
| menu open | light | item 1 | a60L | radius | 6 | 6 | match |
| menu open | light | item 1 | a60L | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| menu open | light | item 1 | a60L | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| menu open | light | item 1 | a60L | font family | Geist | Geist | match |
| menu open | light | item 1 | a60L | font size | 14 | 14 | match |
| menu open | light | item 1 | a60L | font weight | 400 | 400 | match |
| menu open | light | item 1 | a60L | line height | 21 | 21 | match |
| menu open | light | item 1 | a60L | lines | 1 | 1 | match |
| menu open | light | item 1 | a60L | text left | 32 | 32 | match |
| menu open | light | item 1 icon | a60M | width | 16 | 16 | match |
| menu open | light | item 1 icon | a60M | height | 16 | 16 | match |
| menu open | light | item 1 icon | a60M | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| menu open | light | item 1 icon | a60M | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| menu open | light | item 1 icon | a60M | path | M10 15.171L19.192 5.979L20.606 7.393L10 17.999L3.636 11.635L5.05 10.221L10 15.171Z | M10 15.171L19.192 5.979L20.606 7.393L10 17.999L3.636 11.635L5.05 10.221L10 15.171Z | match |
| menu open | light | item 1 icon | a60M | center y offset | 0 | 0 | match |
| menu open | light | item 1 icon | a60M | left | 8 | 8 | match |
| menu open | light | item 2 | a60P | height | 32 | 32 | match |
| menu open | light | item 2 | a60P | padding side | 8 8 | 8 8 | match |
| menu open | light | item 2 | a60P | padding vertical | 4 4 | 4 4 | match |
| menu open | light | item 2 | a60P | gap | 8 | 8 | match |
| menu open | light | item 2 | a60P | radius | 6 | 6 | match |
| menu open | light | item 2 | a60P | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| menu open | light | item 2 | a60P | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| menu open | light | item 2 | a60P | font family | Geist | Geist | match |
| menu open | light | item 2 | a60P | font size | 14 | 14 | match |
| menu open | light | item 2 | a60P | font weight | 400 | 400 | match |
| menu open | light | item 2 | a60P | line height | 21 | 21 | match |
| menu open | light | item 2 | a60P | lines | 1 | 1 | match |
| menu open | light | item 2 | a60P | text left | 32 | 32 | match |
| menu open | light | item 2 icon | a60Q | width | 16 | 16 | match |
| menu open | light | item 2 icon | a60Q | height | 16 | 16 | match |
| menu open | light | item 2 icon | a60Q | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| menu open | light | item 2 icon | a60Q | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| menu open | light | item 2 icon | a60Q | path | M12 10.586L16.95 5.637L18.364 7.051L13.414 12.001L18.364 16.95L16.95 18.365L12 13.415L7.05 18.365L5.636 16.95L10.585 12.001L5.636 7.051L7.05 5.637L12 10.586Z | M12 10.586L16.95 5.637L18.364 7.051L13.414 12.001L18.364 16.95L16.95 18.365L12 13.415L7.05 18.365L5.636 16.95L10.585 12.001L5.636 7.051L7.05 5.637L12 10.586Z | match |
| menu open | light | item 2 icon | a60Q | center y offset | 0 | 0 | match |
| menu open | light | item 2 icon | a60Q | left | 8 | 8 | match |
| icons | dark | arrow-down-s-line 16 | a6CR | width | 16 | 16 | match |
| icons | dark | arrow-down-s-line 16 | a6CR | height | 16 | 16 | match |
| icons | dark | arrow-down-s-line 16 | a6CR | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | dark | arrow-down-s-line 16 | a6CR | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| icons | dark | arrow-down-s-line 16 | a6CR | path | M12 13.171L16.95 8.222L18.364 9.636L12 16L5.636 9.636L7.05 8.222L12 13.171Z | M12 13.171L16.95 8.222L18.364 9.636L12 16L5.636 9.636L7.05 8.222L12 13.171Z | match |
| icons | dark | arrow-down-s-line 16 | a6CR | center y offset | 0 | 0 | match |
| icons | dark | arrow-down-s-line 20 | a6CP | width | 20 | 20 | match |
| icons | dark | arrow-down-s-line 20 | a6CP | height | 20 | 20 | match |
| icons | dark | arrow-down-s-line 20 | a6CP | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | dark | arrow-down-s-line 20 | a6CP | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| icons | dark | arrow-down-s-line 20 | a6CP | path | M12 13.171L16.95 8.222L18.364 9.636L12 16L5.636 9.636L7.05 8.222L12 13.171Z | M12 13.171L16.95 8.222L18.364 9.636L12 16L5.636 9.636L7.05 8.222L12 13.171Z | match |
| icons | dark | arrow-down-s-line 20 | a6CP | center y offset | 0 | 0 | match |
| icons | dark | check-line 16 | a6CI | width | 16 | 16 | match |
| icons | dark | check-line 16 | a6CI | height | 16 | 16 | match |
| icons | dark | check-line 16 | a6CI | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | dark | check-line 16 | a6CI | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| icons | dark | check-line 16 | a6CI | path | M10 15.171L19.192 5.979L20.606 7.393L10 17.999L3.636 11.635L5.05 10.221L10 15.171Z | M10 15.171L19.192 5.979L20.606 7.393L10 17.999L3.636 11.635L5.05 10.221L10 15.171Z | match |
| icons | dark | check-line 16 | a6CI | center y offset | 0 | 0 | match |
| icons | dark | check-line 20 | a6CG | width | 20 | 20 | match |
| icons | dark | check-line 20 | a6CG | height | 20 | 20 | match |
| icons | dark | check-line 20 | a6CG | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | dark | check-line 20 | a6CG | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| icons | dark | check-line 20 | a6CG | path | M10 15.171L19.192 5.979L20.606 7.393L10 17.999L3.636 11.635L5.05 10.221L10 15.171Z | M10 15.171L19.192 5.979L20.606 7.393L10 17.999L3.636 11.635L5.05 10.221L10 15.171Z | match |
| icons | dark | check-line 20 | a6CG | center y offset | 0 | 0 | match |
| icons | dark | subtract-line 16 | a6C9 | width | 16 | 16 | match |
| icons | dark | subtract-line 16 | a6C9 | height | 16 | 16 | match |
| icons | dark | subtract-line 16 | a6C9 | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | dark | subtract-line 16 | a6C9 | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| icons | dark | subtract-line 16 | a6C9 | path | M5 11V13H19V11H5Z | M5 11V13H19V11H5Z | match |
| icons | dark | subtract-line 16 | a6C9 | center y offset | 0 | 0 | match |
| icons | dark | subtract-line 20 | a6C7 | width | 20 | 20 | match |
| icons | dark | subtract-line 20 | a6C7 | height | 20 | 20 | match |
| icons | dark | subtract-line 20 | a6C7 | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | dark | subtract-line 20 | a6C7 | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| icons | dark | subtract-line 20 | a6C7 | path | M5 11V13H19V11H5Z | M5 11V13H19V11H5Z | match |
| icons | dark | subtract-line 20 | a6C7 | center y offset | 0 | 0 | match |
| icons | dark | close-line 16 | a6C0 | width | 16 | 16 | match |
| icons | dark | close-line 16 | a6C0 | height | 16 | 16 | match |
| icons | dark | close-line 16 | a6C0 | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | dark | close-line 16 | a6C0 | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| icons | dark | close-line 16 | a6C0 | path | M12 10.586L16.95 5.637L18.364 7.051L13.414 12.001L18.364 16.95L16.95 18.365L12 13.415L7.05 18.365L5.636 16.95L10.585 12.001L5.636 7.051L7.05 5.637L12 10.586Z | M12 10.586L16.95 5.637L18.364 7.051L13.414 12.001L18.364 16.95L16.95 18.365L12 13.415L7.05 18.365L5.636 16.95L10.585 12.001L5.636 7.051L7.05 5.637L12 10.586Z | match |
| icons | dark | close-line 16 | a6C0 | center y offset | 0 | 0 | match |
| icons | dark | close-line 20 | a6BY | width | 20 | 20 | match |
| icons | dark | close-line 20 | a6BY | height | 20 | 20 | match |
| icons | dark | close-line 20 | a6BY | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | dark | close-line 20 | a6BY | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| icons | dark | close-line 20 | a6BY | path | M12 10.586L16.95 5.637L18.364 7.051L13.414 12.001L18.364 16.95L16.95 18.365L12 13.415L7.05 18.365L5.636 16.95L10.585 12.001L5.636 7.051L7.05 5.637L12 10.586Z | M12 10.586L16.95 5.637L18.364 7.051L13.414 12.001L18.364 16.95L16.95 18.365L12 13.415L7.05 18.365L5.636 16.95L10.585 12.001L5.636 7.051L7.05 5.637L12 10.586Z | match |
| icons | dark | close-line 20 | a6BY | center y offset | 0 | 0 | match |
| icons | dark | information-line 16 | a6BQ | width | 16 | 16 | match |
| icons | dark | information-line 16 | a6BQ | height | 16 | 16 | match |
| icons | dark | information-line 16 | a6BQ | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | dark | information-line 16 | a6BQ | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| icons | dark | information-line 16 | a6BQ | path | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM11 7H13V9H11V7ZM11 11H13V17H11V11Z | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM11 7H13V9H11V7ZM11 11H13V17H11V11Z | match |
| icons | dark | information-line 16 | a6BQ | center y offset | 0 | 0 | match |
| icons | dark | information-line 20 | a6BO | width | 20 | 20 | match |
| icons | dark | information-line 20 | a6BO | height | 20 | 20 | match |
| icons | dark | information-line 20 | a6BO | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | dark | information-line 20 | a6BO | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| icons | dark | information-line 20 | a6BO | path | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM11 7H13V9H11V7ZM11 11H13V17H11V11Z | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM11 7H13V9H11V7ZM11 11H13V17H11V11Z | match |
| icons | dark | information-line 20 | a6BO | center y offset | 0 | 0 | match |
| icons | dark | checkbox-circle-line 16 | a6BH | width | 16 | 16 | match |
| icons | dark | checkbox-circle-line 16 | a6BH | height | 16 | 16 | match |
| icons | dark | checkbox-circle-line 16 | a6BH | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | dark | checkbox-circle-line 16 | a6BH | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| icons | dark | checkbox-circle-line 16 | a6BH | path | M4 12C4 7.582 7.582 4 12 4C16.418 4 20 7.582 20 12C20 16.418 16.418 20 12 20C7.582 20 4 16.418 4 12ZM12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2ZM17.457 9.457L16.043 8.043L11 13.086L8.207 10.293L6.793 11.707L11 15.914L17.457 9.457Z | M4 12C4 7.582 7.582 4 12 4C16.418 4 20 7.582 20 12C20 16.418 16.418 20 12 20C7.582 20 4 16.418 4 12ZM12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2ZM17.457 9.457L16.043 8.043L11 13.086L8.207 10.293L6.793 11.707L11 15.914L17.457 9.457Z | match |
| icons | dark | checkbox-circle-line 16 | a6BH | center y offset | 0 | 0 | match |
| icons | dark | checkbox-circle-line 20 | a6BF | width | 20 | 20 | match |
| icons | dark | checkbox-circle-line 20 | a6BF | height | 20 | 20 | match |
| icons | dark | checkbox-circle-line 20 | a6BF | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | dark | checkbox-circle-line 20 | a6BF | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| icons | dark | checkbox-circle-line 20 | a6BF | path | M4 12C4 7.582 7.582 4 12 4C16.418 4 20 7.582 20 12C20 16.418 16.418 20 12 20C7.582 20 4 16.418 4 12ZM12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2ZM17.457 9.457L16.043 8.043L11 13.086L8.207 10.293L6.793 11.707L11 15.914L17.457 9.457Z | M4 12C4 7.582 7.582 4 12 4C16.418 4 20 7.582 20 12C20 16.418 16.418 20 12 20C7.582 20 4 16.418 4 12ZM12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2ZM17.457 9.457L16.043 8.043L11 13.086L8.207 10.293L6.793 11.707L11 15.914L17.457 9.457Z | match |
| icons | dark | checkbox-circle-line 20 | a6BF | center y offset | 0 | 0 | match |
| icons | dark | alert-line 16 | a6B8 | width | 16 | 16 | match |
| icons | dark | alert-line 16 | a6B8 | height | 16 | 16 | match |
| icons | dark | alert-line 16 | a6B8 | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | dark | alert-line 16 | a6B8 | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| icons | dark | alert-line 16 | a6B8 | path | M12.866 3L22.392 19.5C22.668 19.979 22.505 20.59 22.026 20.866C21.874 20.954 21.702 21 21.526 21H2.474C1.921 21 1.474 20.552 1.474 20C1.474 19.825 1.52 19.652 1.608 19.5L11.134 3C11.41 2.522 12.022 2.358 12.5 2.634C12.652 2.722 12.778 2.848 12.866 3ZM4.206 19H19.794L12 5.5L4.206 19ZM11 16H13V18H11V16ZM11 9H13V14H11V9Z | M12.866 3L22.392 19.5C22.668 19.979 22.505 20.59 22.026 20.866C21.874 20.954 21.702 21 21.526 21H2.474C1.921 21 1.474 20.552 1.474 20C1.474 19.825 1.52 19.652 1.608 19.5L11.134 3C11.41 2.522 12.022 2.358 12.5 2.634C12.652 2.722 12.778 2.848 12.866 3ZM4.206 19H19.794L12 5.5L4.206 19ZM11 16H13V18H11V16ZM11 9H13V14H11V9Z | match |
| icons | dark | alert-line 16 | a6B8 | center y offset | 0 | 0 | match |
| icons | dark | alert-line 20 | a6B6 | width | 20 | 20 | match |
| icons | dark | alert-line 20 | a6B6 | height | 20 | 20 | match |
| icons | dark | alert-line 20 | a6B6 | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | dark | alert-line 20 | a6B6 | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| icons | dark | alert-line 20 | a6B6 | path | M12.866 3L22.392 19.5C22.668 19.979 22.505 20.59 22.026 20.866C21.874 20.954 21.702 21 21.526 21H2.474C1.921 21 1.474 20.552 1.474 20C1.474 19.825 1.52 19.652 1.608 19.5L11.134 3C11.41 2.522 12.022 2.358 12.5 2.634C12.652 2.722 12.778 2.848 12.866 3ZM4.206 19H19.794L12 5.5L4.206 19ZM11 16H13V18H11V16ZM11 9H13V14H11V9Z | M12.866 3L22.392 19.5C22.668 19.979 22.505 20.59 22.026 20.866C21.874 20.954 21.702 21 21.526 21H2.474C1.921 21 1.474 20.552 1.474 20C1.474 19.825 1.52 19.652 1.608 19.5L11.134 3C11.41 2.522 12.022 2.358 12.5 2.634C12.652 2.722 12.778 2.848 12.866 3ZM4.206 19H19.794L12 5.5L4.206 19ZM11 16H13V18H11V16ZM11 9H13V14H11V9Z | match |
| icons | dark | alert-line 20 | a6B6 | center y offset | 0 | 0 | match |
| icons | dark | close-circle-line 16 | a6AZ | width | 16 | 16 | match |
| icons | dark | close-circle-line 16 | a6AZ | height | 16 | 16 | match |
| icons | dark | close-circle-line 16 | a6AZ | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | dark | close-circle-line 16 | a6AZ | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| icons | dark | close-circle-line 16 | a6AZ | path | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM12 10.586L14.828 7.757L16.243 9.172L13.414 12L16.243 14.828L14.828 16.243L12 13.414L9.172 16.243L7.757 14.828L10.586 12L7.757 9.172L9.172 7.757L12 10.586Z | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM12 10.586L14.828 7.757L16.243 9.172L13.414 12L16.243 14.828L14.828 16.243L12 13.414L9.172 16.243L7.757 14.828L10.586 12L7.757 9.172L9.172 7.757L12 10.586Z | match |
| icons | dark | close-circle-line 16 | a6AZ | center y offset | 0 | 0 | match |
| icons | dark | close-circle-line 20 | a6AX | width | 20 | 20 | match |
| icons | dark | close-circle-line 20 | a6AX | height | 20 | 20 | match |
| icons | dark | close-circle-line 20 | a6AX | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| icons | dark | close-circle-line 20 | a6AX | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| icons | dark | close-circle-line 20 | a6AX | path | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM12 10.586L14.828 7.757L16.243 9.172L13.414 12L16.243 14.828L14.828 16.243L12 13.414L9.172 16.243L7.757 14.828L10.586 12L7.757 9.172L9.172 7.757L12 10.586Z | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM12 10.586L14.828 7.757L16.243 9.172L13.414 12L16.243 14.828L14.828 16.243L12 13.414L9.172 16.243L7.757 14.828L10.586 12L7.757 9.172L9.172 7.757L12 10.586Z | match |
| icons | dark | close-circle-line 20 | a6AX | center y offset | 0 | 0 | match |
| badge soft | dark | badge 1 | a6AJ | height | 24 | 24 | match |
| badge soft | dark | badge 1 | a6AJ | padding left | 8 | 8 | match |
| badge soft | dark | badge 1 | a6AJ | padding right | 8 | 8 | match |
| badge soft | dark | badge 1 | a6AJ | gap | 4 | 4 | match |
| badge soft | dark | badge 1 | a6AJ | radius | full | full | match |
| badge soft | dark | badge 1 | a6AJ | background | oklch(0.411 0.015 259.82) | oklch(0.411 0.015 259.82) | match |
| badge soft | dark | badge 1 | a6AJ | border width | 1 | 1 | match |
| badge soft | dark | badge 1 | a6AJ | border style | solid | solid | match |
| badge soft | dark | badge 1 | a6AJ | border color | oklch(0.411 0.015 259.82) | oklch(0.411 0.015 259.82) | match |
| badge soft | dark | badge 1 | a6AJ | color | oklch(0.869 0.011 261.79) | oklch(0.869 0.011 261.79) | match |
| badge soft | dark | badge 1 | a6AJ | font family | Geist | Geist | match |
| badge soft | dark | badge 1 | a6AJ | font size | 14 | 14 | match |
| badge soft | dark | badge 1 | a6AJ | font weight | 500 | 500 | match |
| badge soft | dark | badge 1 | a6AJ | line height | 20 | 20 | match |
| badge soft | dark | badge 1 | a6AJ | lines | 1 | 1 | match |
| badge soft | dark | badge 1 | a6AJ | text left | 9 | 9 | match |
| badge soft | dark | badge 1 dot |  | present | no | no | match |
| badge soft | dark | badge 1 icon |  | present | no | no | match |
| badge soft | dark | badge 2 | a6AH | height | 24 | 24 | match |
| badge soft | dark | badge 2 | a6AH | padding left | 8 | 8 | match |
| badge soft | dark | badge 2 | a6AH | padding right | 8 | 8 | match |
| badge soft | dark | badge 2 | a6AH | gap | 4 | 4 | match |
| badge soft | dark | badge 2 | a6AH | radius | full | full | match |
| badge soft | dark | badge 2 | a6AH | background | oklch(0.271 0.071 152.12) | oklch(0.271 0.071 152.12) | match |
| badge soft | dark | badge 2 | a6AH | border width | 1 | 1 | match |
| badge soft | dark | badge 2 | a6AH | border style | solid | solid | match |
| badge soft | dark | badge 2 | a6AH | border color | oklch(0.444 0.117 152.09) | oklch(0.444 0.117 152.09) | match |
| badge soft | dark | badge 2 | a6AH | color | oklch(0.882 0.097 152.31) | oklch(0.882 0.097 152.31) | match |
| badge soft | dark | badge 2 | a6AH | font family | Geist | Geist | match |
| badge soft | dark | badge 2 | a6AH | font size | 14 | 14 | match |
| badge soft | dark | badge 2 | a6AH | font weight | 500 | 500 | match |
| badge soft | dark | badge 2 | a6AH | line height | 20 | 20 | match |
| badge soft | dark | badge 2 | a6AH | lines | 1 | 1 | match |
| badge soft | dark | badge 2 | a6AH | text left | 9 | 9 | match |
| badge soft | dark | badge 2 dot |  | present | no | no | match |
| badge soft | dark | badge 2 icon |  | present | no | no | match |
| badge soft | dark | badge 3 | a6AF | height | 24 | 24 | match |
| badge soft | dark | badge 3 | a6AF | padding left | 8 | 8 | match |
| badge soft | dark | badge 3 | a6AF | padding right | 8 | 8 | match |
| badge soft | dark | badge 3 | a6AF | gap | 4 | 4 | match |
| badge soft | dark | badge 3 | a6AF | radius | full | full | match |
| badge soft | dark | badge 3 | a6AF | background | oklch(0.27 0.055 91.9) | oklch(0.27 0.055 91.9) | match |
| badge soft | dark | badge 3 | a6AF | border width | 1 | 1 | match |
| badge soft | dark | badge 3 | a6AF | border style | solid | solid | match |
| badge soft | dark | badge 3 | a6AF | border color | oklch(0.446 0.091 92.51) | oklch(0.446 0.091 92.51) | match |
| badge soft | dark | badge 3 | a6AF | color | oklch(0.883 0.09 91.53) | oklch(0.883 0.09 91.53) | match |
| badge soft | dark | badge 3 | a6AF | font family | Geist | Geist | match |
| badge soft | dark | badge 3 | a6AF | font size | 14 | 14 | match |
| badge soft | dark | badge 3 | a6AF | font weight | 500 | 500 | match |
| badge soft | dark | badge 3 | a6AF | line height | 20 | 20 | match |
| badge soft | dark | badge 3 | a6AF | lines | 1 | 1 | match |
| badge soft | dark | badge 3 | a6AF | text left | 9 | 9 | match |
| badge soft | dark | badge 3 dot |  | present | no | no | match |
| badge soft | dark | badge 3 icon |  | present | no | no | match |
| badge soft | dark | badge 4 | a6AD | height | 24 | 24 | match |
| badge soft | dark | badge 4 | a6AD | padding left | 8 | 8 | match |
| badge soft | dark | badge 4 | a6AD | padding right | 8 | 8 | match |
| badge soft | dark | badge 4 | a6AD | gap | 4 | 4 | match |
| badge soft | dark | badge 4 | a6AD | radius | full | full | match |
| badge soft | dark | badge 4 | a6AD | background | oklch(0.27 0.09 24.8) | oklch(0.27 0.09 24.8) | match |
| badge soft | dark | badge 4 | a6AD | border width | 1 | 1 | match |
| badge soft | dark | badge 4 | a6AD | border style | solid | solid | match |
| badge soft | dark | badge 4 | a6AD | border color | oklch(0.445 0.177 25.04) | oklch(0.445 0.177 25.04) | match |
| badge soft | dark | badge 4 | a6AD | color | oklch(0.882 0.062 24.52) | oklch(0.882 0.062 24.52) | match |
| badge soft | dark | badge 4 | a6AD | font family | Geist | Geist | match |
| badge soft | dark | badge 4 | a6AD | font size | 14 | 14 | match |
| badge soft | dark | badge 4 | a6AD | font weight | 500 | 500 | match |
| badge soft | dark | badge 4 | a6AD | line height | 20 | 20 | match |
| badge soft | dark | badge 4 | a6AD | lines | 1 | 1 | match |
| badge soft | dark | badge 4 | a6AD | text left | 9 | 9 | match |
| badge soft | dark | badge 4 dot |  | present | no | no | match |
| badge soft | dark | badge 4 icon |  | present | no | no | match |
| badge soft | dark | badge 5 | a6AB | height | 24 | 24 | match |
| badge soft | dark | badge 5 | a6AB | padding left | 8 | 8 | match |
| badge soft | dark | badge 5 | a6AB | padding right | 8 | 8 | match |
| badge soft | dark | badge 5 | a6AB | gap | 4 | 4 | match |
| badge soft | dark | badge 5 | a6AB | radius | full | full | match |
| badge soft | dark | badge 5 | a6AB | background | oklch(0.269 0.09 258.4) | oklch(0.269 0.09 258.4) | match |
| badge soft | dark | badge 5 | a6AB | border width | 1 | 1 | match |
| badge soft | dark | badge 5 | a6AB | border style | solid | solid | match |
| badge soft | dark | badge 5 | a6AB | border color | oklch(0.445 0.166 258.16) | oklch(0.445 0.166 258.16) | match |
| badge soft | dark | badge 5 | a6AB | color | oklch(0.882 0.058 258.07) | oklch(0.882 0.058 258.07) | match |
| badge soft | dark | badge 5 | a6AB | font family | Geist | Geist | match |
| badge soft | dark | badge 5 | a6AB | font size | 14 | 14 | match |
| badge soft | dark | badge 5 | a6AB | font weight | 500 | 500 | match |
| badge soft | dark | badge 5 | a6AB | line height | 20 | 20 | match |
| badge soft | dark | badge 5 | a6AB | lines | 1 | 1 | match |
| badge soft | dark | badge 5 | a6AB | text left | 9 | 9 | match |
| badge soft | dark | badge 5 dot |  | present | no | no | match |
| badge soft | dark | badge 5 icon |  | present | no | no | match |
| badge strong | dark | badge 1 | a6A6 | height | 24 | 24 | match |
| badge strong | dark | badge 1 | a6A6 | padding left | 8 | 8 | match |
| badge strong | dark | badge 1 | a6A6 | padding right | 8 | 8 | match |
| badge strong | dark | badge 1 | a6A6 | gap | 4 | 4 | match |
| badge strong | dark | badge 1 | a6A6 | radius | full | full | match |
| badge strong | dark | badge 1 | a6A6 | background | oklch(1 0 -) | oklch(1 0 -) | match |
| badge strong | dark | badge 1 | a6A6 | border width | 1 | 1 | match |
| badge strong | dark | badge 1 | a6A6 | border style | solid | solid | match |
| badge strong | dark | badge 1 | a6A6 | border color | oklch(1 0 -) | oklch(1 0 -) | match |
| badge strong | dark | badge 1 | a6A6 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| badge strong | dark | badge 1 | a6A6 | font family | Geist | Geist | match |
| badge strong | dark | badge 1 | a6A6 | font size | 14 | 14 | match |
| badge strong | dark | badge 1 | a6A6 | font weight | 500 | 500 | match |
| badge strong | dark | badge 1 | a6A6 | line height | 20 | 20 | match |
| badge strong | dark | badge 1 | a6A6 | lines | 1 | 1 | match |
| badge strong | dark | badge 1 | a6A6 | text left | 9 | 9 | match |
| badge strong | dark | badge 1 dot |  | present | no | no | match |
| badge strong | dark | badge 1 icon |  | present | no | no | match |
| badge strong | dark | badge 2 | a6A4 | height | 24 | 24 | match |
| badge strong | dark | badge 2 | a6A4 | padding left | 8 | 8 | match |
| badge strong | dark | badge 2 | a6A4 | padding right | 8 | 8 | match |
| badge strong | dark | badge 2 | a6A4 | gap | 4 | 4 | match |
| badge strong | dark | badge 2 | a6A4 | radius | full | full | match |
| badge strong | dark | badge 2 | a6A4 | background | oklch(0.731 0.162 151.9) | oklch(0.731 0.162 151.9) | match |
| badge strong | dark | badge 2 | a6A4 | border width | 1 | 1 | match |
| badge strong | dark | badge 2 | a6A4 | border style | solid | solid | match |
| badge strong | dark | badge 2 | a6A4 | border color | oklch(0.731 0.162 151.9) | oklch(0.731 0.162 151.9) | match |
| badge strong | dark | badge 2 | a6A4 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| badge strong | dark | badge 2 | a6A4 | font family | Geist | Geist | match |
| badge strong | dark | badge 2 | a6A4 | font size | 14 | 14 | match |
| badge strong | dark | badge 2 | a6A4 | font weight | 500 | 500 | match |
| badge strong | dark | badge 2 | a6A4 | line height | 20 | 20 | match |
| badge strong | dark | badge 2 | a6A4 | lines | 1 | 1 | match |
| badge strong | dark | badge 2 | a6A4 | text left | 9 | 9 | match |
| badge strong | dark | badge 2 dot |  | present | no | no | match |
| badge strong | dark | badge 2 icon |  | present | no | no | match |
| badge strong | dark | badge 3 | a6A2 | height | 24 | 24 | match |
| badge strong | dark | badge 3 | a6A2 | padding left | 8 | 8 | match |
| badge strong | dark | badge 3 | a6A2 | padding right | 8 | 8 | match |
| badge strong | dark | badge 3 | a6A2 | gap | 4 | 4 | match |
| badge strong | dark | badge 3 | a6A2 | radius | full | full | match |
| badge strong | dark | badge 3 | a6A2 | background | oklch(0.708 0.139 92.01) | oklch(0.708 0.139 92.01) | match |
| badge strong | dark | badge 3 | a6A2 | border width | 1 | 1 | match |
| badge strong | dark | badge 3 | a6A2 | border style | solid | solid | match |
| badge strong | dark | badge 3 | a6A2 | border color | oklch(0.708 0.139 92.01) | oklch(0.708 0.139 92.01) | match |
| badge strong | dark | badge 3 | a6A2 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| badge strong | dark | badge 3 | a6A2 | font family | Geist | Geist | match |
| badge strong | dark | badge 3 | a6A2 | font size | 14 | 14 | match |
| badge strong | dark | badge 3 | a6A2 | font weight | 500 | 500 | match |
| badge strong | dark | badge 3 | a6A2 | line height | 20 | 20 | match |
| badge strong | dark | badge 3 | a6A2 | lines | 1 | 1 | match |
| badge strong | dark | badge 3 | a6A2 | text left | 9 | 9 | match |
| badge strong | dark | badge 3 dot |  | present | no | no | match |
| badge strong | dark | badge 3 icon |  | present | no | no | match |
| badge strong | dark | badge 4 | a6A0 | height | 24 | 24 | match |
| badge strong | dark | badge 4 | a6A0 | padding left | 8 | 8 | match |
| badge strong | dark | badge 4 | a6A0 | padding right | 8 | 8 | match |
| badge strong | dark | badge 4 | a6A0 | gap | 4 | 4 | match |
| badge strong | dark | badge 4 | a6A0 | radius | full | full | match |
| badge strong | dark | badge 4 | a6A0 | background | oklch(0.708 0.184 25.22) | oklch(0.708 0.184 25.22) | match |
| badge strong | dark | badge 4 | a6A0 | border width | 1 | 1 | match |
| badge strong | dark | badge 4 | a6A0 | border style | solid | solid | match |
| badge strong | dark | badge 4 | a6A0 | border color | oklch(0.708 0.184 25.22) | oklch(0.708 0.184 25.22) | match |
| badge strong | dark | badge 4 | a6A0 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| badge strong | dark | badge 4 | a6A0 | font family | Geist | Geist | match |
| badge strong | dark | badge 4 | a6A0 | font size | 14 | 14 | match |
| badge strong | dark | badge 4 | a6A0 | font weight | 500 | 500 | match |
| badge strong | dark | badge 4 | a6A0 | line height | 20 | 20 | match |
| badge strong | dark | badge 4 | a6A0 | lines | 1 | 1 | match |
| badge strong | dark | badge 4 | a6A0 | text left | 9 | 9 | match |
| badge strong | dark | badge 4 dot |  | present | no | no | match |
| badge strong | dark | badge 4 icon |  | present | no | no | match |
| badge strong | dark | badge 5 | a69Y | height | 24 | 24 | match |
| badge strong | dark | badge 5 | a69Y | padding left | 8 | 8 | match |
| badge strong | dark | badge 5 | a69Y | padding right | 8 | 8 | match |
| badge strong | dark | badge 5 | a69Y | gap | 4 | 4 | match |
| badge strong | dark | badge 5 | a69Y | radius | full | full | match |
| badge strong | dark | badge 5 | a69Y | background | oklch(0.73 0.141 258) | oklch(0.73 0.141 258) | match |
| badge strong | dark | badge 5 | a69Y | border width | 1 | 1 | match |
| badge strong | dark | badge 5 | a69Y | border style | solid | solid | match |
| badge strong | dark | badge 5 | a69Y | border color | oklch(0.73 0.141 258) | oklch(0.73 0.141 258) | match |
| badge strong | dark | badge 5 | a69Y | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| badge strong | dark | badge 5 | a69Y | font family | Geist | Geist | match |
| badge strong | dark | badge 5 | a69Y | font size | 14 | 14 | match |
| badge strong | dark | badge 5 | a69Y | font weight | 500 | 500 | match |
| badge strong | dark | badge 5 | a69Y | line height | 20 | 20 | match |
| badge strong | dark | badge 5 | a69Y | lines | 1 | 1 | match |
| badge strong | dark | badge 5 | a69Y | text left | 9 | 9 | match |
| badge strong | dark | badge 5 dot |  | present | no | no | match |
| badge strong | dark | badge 5 icon |  | present | no | no | match |
| badge strong dot | dark | badge 1 | a69S | height | 24 | 24 | match |
| badge strong dot | dark | badge 1 | a69S | padding left | 8 | 8 | match |
| badge strong dot | dark | badge 1 | a69S | padding right | 8 | 8 | match |
| badge strong dot | dark | badge 1 | a69S | gap | 4 | 4 | match |
| badge strong dot | dark | badge 1 | a69S | radius | full | full | match |
| badge strong dot | dark | badge 1 | a69S | background | oklch(0.708 0.184 25.22) | oklch(0.708 0.184 25.22) | match |
| badge strong dot | dark | badge 1 | a69S | border width | 1 | 1 | match |
| badge strong dot | dark | badge 1 | a69S | border style | solid | solid | match |
| badge strong dot | dark | badge 1 | a69S | border color | oklch(0.708 0.184 25.22) | oklch(0.708 0.184 25.22) | match |
| badge strong dot | dark | badge 1 | a69S | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| badge strong dot | dark | badge 1 | a69S | font family | Geist | Geist | match |
| badge strong dot | dark | badge 1 | a69S | font size | 14 | 14 | match |
| badge strong dot | dark | badge 1 | a69S | font weight | 500 | 500 | match |
| badge strong dot | dark | badge 1 | a69S | line height | 20 | 20 | match |
| badge strong dot | dark | badge 1 | a69S | lines | 1 | 1 | match |
| badge strong dot | dark | badge 1 | a69S | text left | 21 | 21 | match |
| badge strong dot | dark | badge 1 dot | a69U | width | 8 | 8 | match |
| badge strong dot | dark | badge 1 dot | a69U | height | 8 | 8 | match |
| badge strong dot | dark | badge 1 dot | a69U | radius | full | full | match |
| badge strong dot | dark | badge 1 dot | a69U | background | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| badge strong dot | dark | badge 1 dot | a69U | left | 9 | 9 | match |
| badge strong dot | dark | badge 1 dot | a69U | center y offset | 0 | 0 | match |
| badge strong dot | dark | badge 1 icon |  | present | no | no | match |
| badge strong icon | dark | badge 2 | a69O | height | 24 | 24 | match |
| badge strong icon | dark | badge 2 | a69O | padding left | 8 | 8 | match |
| badge strong icon | dark | badge 2 | a69O | padding right | 8 | 8 | match |
| badge strong icon | dark | badge 2 | a69O | gap | 4 | 4 | match |
| badge strong icon | dark | badge 2 | a69O | radius | full | full | match |
| badge strong icon | dark | badge 2 | a69O | background | oklch(0.73 0.141 258) | oklch(0.73 0.141 258) | match |
| badge strong icon | dark | badge 2 | a69O | border width | 1 | 1 | match |
| badge strong icon | dark | badge 2 | a69O | border style | solid | solid | match |
| badge strong icon | dark | badge 2 | a69O | border color | oklch(0.73 0.141 258) | oklch(0.73 0.141 258) | match |
| badge strong icon | dark | badge 2 | a69O | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| badge strong icon | dark | badge 2 | a69O | font family | Geist | Geist | match |
| badge strong icon | dark | badge 2 | a69O | font size | 14 | 14 | match |
| badge strong icon | dark | badge 2 | a69O | font weight | 500 | 500 | match |
| badge strong icon | dark | badge 2 | a69O | line height | 20 | 20 | match |
| badge strong icon | dark | badge 2 | a69O | lines | 1 | 1 | match |
| badge strong icon | dark | badge 2 | a69O | text left | 29 | 29 | match |
| badge strong icon | dark | badge 2 dot |  | present | no | no | match |
| badge strong icon | dark | badge 2 icon | a69Q | width | 16 | 16 | match |
| badge strong icon | dark | badge 2 icon | a69Q | height | 16 | 16 | match |
| badge strong icon | dark | badge 2 icon | a69Q | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| badge strong icon | dark | badge 2 icon | a69Q | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| badge strong icon | dark | badge 2 icon | a69Q | path | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM11 7H13V9H11V7ZM11 11H13V17H11V11Z | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM11 7H13V9H11V7ZM11 11H13V17H11V11Z | match |
| badge strong icon | dark | badge 2 icon | a69Q | center y offset | 0 | 0 | match |
| badge strong icon | dark | badge 2 icon | a69Q | left | 9 | 9 | match |
| badge soft sm dot | dark | badge 3 | a69L | height | 20 | 20 | match |
| badge soft sm dot | dark | badge 3 | a69L | padding left | 8 | 8 | match |
| badge soft sm dot | dark | badge 3 | a69L | padding right | 8 | 8 | match |
| badge soft sm dot | dark | badge 3 | a69L | gap | 4 | 4 | match |
| badge soft sm dot | dark | badge 3 | a69L | radius | full | full | match |
| badge soft sm dot | dark | badge 3 | a69L | background | oklch(0.411 0.015 259.82) | oklch(0.411 0.015 259.82) | match |
| badge soft sm dot | dark | badge 3 | a69L | border width | 1 | 1 | match |
| badge soft sm dot | dark | badge 3 | a69L | border style | solid | solid | match |
| badge soft sm dot | dark | badge 3 | a69L | border color | oklch(0.411 0.015 259.82) | oklch(0.411 0.015 259.82) | match |
| badge soft sm dot | dark | badge 3 | a69L | color | oklch(0.869 0.011 261.79) | oklch(0.869 0.011 261.79) | match |
| badge soft sm dot | dark | badge 3 | a69L | font family | Geist | Geist | match |
| badge soft sm dot | dark | badge 3 | a69L | font size | 12 | 12 | match |
| badge soft sm dot | dark | badge 3 | a69L | font weight | 500 | 500 | match |
| badge soft sm dot | dark | badge 3 | a69L | line height | 16 | 16 | match |
| badge soft sm dot | dark | badge 3 | a69L | lines | 1 | 1 | match |
| badge soft sm dot | dark | badge 3 | a69L | text left | 21 | 21 | match |
| badge soft sm dot | dark | badge 3 dot | a69N | width | 8 | 8 | match |
| badge soft sm dot | dark | badge 3 dot | a69N | height | 8 | 8 | match |
| badge soft sm dot | dark | badge 3 dot | a69N | radius | full | full | match |
| badge soft sm dot | dark | badge 3 dot | a69N | background | oklch(0.869 0.011 261.79) | oklch(0.869 0.011 261.79) | match |
| badge soft sm dot | dark | badge 3 dot | a69N | left | 9 | 9 | match |
| badge soft sm dot | dark | badge 3 dot | a69N | center y offset | 0 | 0 | match |
| badge soft sm dot | dark | badge 3 icon |  | present | no | no | match |
| alert strong | dark | informative | a697 | width | 448 | 448 | match |
| alert strong | dark | informative | a697 | height | 98 | 98 | match |
| alert strong | dark | informative | a697 | padding | 16 16 16 16 | 16 16 16 16 | match |
| alert strong | dark | informative | a697 | gap | 12 | 12 | match |
| alert strong | dark | informative | a697 | radius | 8 | 8 | match |
| alert strong | dark | informative | a697 | background | oklch(0.73 0.141 258) | oklch(0.73 0.141 258) | match |
| alert strong | dark | informative | a697 | border width | 1 | 1 | match |
| alert strong | dark | informative | a697 | border style | solid | solid | match |
| alert strong | dark | informative | a697 | border color | oklch(0.73 0.141 258) | oklch(0.73 0.141 258) | match |
| alert strong | dark | informative indicator | a69B | width | 20 | 20 | match |
| alert strong | dark | informative indicator | a69B | height | 20 | 20 | match |
| alert strong | dark | informative indicator | a69B | left | 17 | 17 | match |
| alert strong | dark | informative indicator | a69B | top | 17 | 17 | match |
| alert strong | dark | informative icon | a69C | width | 20 | 20 | match |
| alert strong | dark | informative icon | a69C | height | 20 | 20 | match |
| alert strong | dark | informative icon | a69C | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| alert strong | dark | informative icon | a69C | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| alert strong | dark | informative icon | a69C | path | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM11 7H13V9H11V7ZM11 11H13V17H11V11Z | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM11 7H13V9H11V7ZM11 11H13V17H11V11Z | match |
| alert strong | dark | informative icon | a69C | center y offset | 0 | 0 | match |
| alert strong | dark | informative content | a698 | gap | 4 | 4 | match |
| alert strong | dark | informative content | a698 | left | 49 | 49 | match |
| alert strong | dark | informative content | a698 | width | 382 | 382 | match |
| alert strong | dark | informative title | a69A | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| alert strong | dark | informative title | a69A | font family | Geist | Geist | match |
| alert strong | dark | informative title | a69A | font size | 14 | 14 | match |
| alert strong | dark | informative title | a69A | font weight | 600 | 600 | match |
| alert strong | dark | informative title | a69A | line height | 20 | 20 | match |
| alert strong | dark | informative title | a69A | lines | 1 | 1 | match |
| alert strong | dark | informative description | a699 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| alert strong | dark | informative description | a699 | font family | Geist | Geist | match |
| alert strong | dark | informative description | a699 | font size | 14 | 14 | match |
| alert strong | dark | informative description | a699 | font weight | 400 | 400 | match |
| alert strong | dark | informative description | a699 | line height | 20 | 20 | match |
| alert strong | dark | informative description | a699 | lines | 2 | 2 | match |
| alert strong | dark | neutral | a68Y | width | 448 | 448 | match |
| alert strong | dark | neutral | a68Y | height | 98 | 98 | match |
| alert strong | dark | neutral | a68Y | padding | 16 16 16 16 | 16 16 16 16 | match |
| alert strong | dark | neutral | a68Y | gap | 12 | 12 | match |
| alert strong | dark | neutral | a68Y | radius | 8 | 8 | match |
| alert strong | dark | neutral | a68Y | background | oklch(1 0 -) | oklch(1 0 -) | match |
| alert strong | dark | neutral | a68Y | border width | 1 | 1 | match |
| alert strong | dark | neutral | a68Y | border style | solid | solid | match |
| alert strong | dark | neutral | a68Y | border color | oklch(1 0 -) | oklch(1 0 -) | match |
| alert strong | dark | neutral indicator | a692 | width | 20 | 20 | match |
| alert strong | dark | neutral indicator | a692 | height | 20 | 20 | match |
| alert strong | dark | neutral indicator | a692 | left | 17 | 17 | match |
| alert strong | dark | neutral indicator | a692 | top | 17 | 17 | match |
| alert strong | dark | neutral icon | a693 | width | 20 | 20 | match |
| alert strong | dark | neutral icon | a693 | height | 20 | 20 | match |
| alert strong | dark | neutral icon | a693 | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| alert strong | dark | neutral icon | a693 | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| alert strong | dark | neutral icon | a693 | path | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM11 7H13V9H11V7ZM11 11H13V17H11V11Z | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM11 7H13V9H11V7ZM11 11H13V17H11V11Z | match |
| alert strong | dark | neutral icon | a693 | center y offset | 0 | 0 | match |
| alert strong | dark | neutral content | a68Z | gap | 4 | 4 | match |
| alert strong | dark | neutral content | a68Z | left | 49 | 49 | match |
| alert strong | dark | neutral content | a68Z | width | 382 | 382 | match |
| alert strong | dark | neutral title | a691 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| alert strong | dark | neutral title | a691 | font family | Geist | Geist | match |
| alert strong | dark | neutral title | a691 | font size | 14 | 14 | match |
| alert strong | dark | neutral title | a691 | font weight | 600 | 600 | match |
| alert strong | dark | neutral title | a691 | line height | 20 | 20 | match |
| alert strong | dark | neutral title | a691 | lines | 1 | 1 | match |
| alert strong | dark | neutral description | a690 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| alert strong | dark | neutral description | a690 | font family | Geist | Geist | match |
| alert strong | dark | neutral description | a690 | font size | 14 | 14 | match |
| alert strong | dark | neutral description | a690 | font weight | 400 | 400 | match |
| alert strong | dark | neutral description | a690 | line height | 20 | 20 | match |
| alert strong | dark | neutral description | a690 | lines | 2 | 2 | match |
| alert strong | dark | positive | a68O | width | 448 | 448 | match |
| alert strong | dark | positive | a68O | height | 98 | 98 | match |
| alert strong | dark | positive | a68O | padding | 16 16 16 16 | 16 16 16 16 | match |
| alert strong | dark | positive | a68O | gap | 12 | 12 | match |
| alert strong | dark | positive | a68O | radius | 8 | 8 | match |
| alert strong | dark | positive | a68O | background | oklch(0.731 0.162 151.9) | oklch(0.731 0.162 151.9) | match |
| alert strong | dark | positive | a68O | border width | 1 | 1 | match |
| alert strong | dark | positive | a68O | border style | solid | solid | match |
| alert strong | dark | positive | a68O | border color | oklch(0.731 0.162 151.9) | oklch(0.731 0.162 151.9) | match |
| alert strong | dark | positive indicator | a68S | width | 20 | 20 | match |
| alert strong | dark | positive indicator | a68S | height | 20 | 20 | match |
| alert strong | dark | positive indicator | a68S | left | 17 | 17 | match |
| alert strong | dark | positive indicator | a68S | top | 17 | 17 | match |
| alert strong | dark | positive icon | a68T | width | 20 | 20 | match |
| alert strong | dark | positive icon | a68T | height | 20 | 20 | match |
| alert strong | dark | positive icon | a68T | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| alert strong | dark | positive icon | a68T | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| alert strong | dark | positive icon | a68T | path | M4 12C4 7.582 7.582 4 12 4C16.418 4 20 7.582 20 12C20 16.418 16.418 20 12 20C7.582 20 4 16.418 4 12ZM12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2ZM17.457 9.457L16.043 8.043L11 13.086L8.207 10.293L6.793 11.707L11 15.914L17.457 9.457Z | M4 12C4 7.582 7.582 4 12 4C16.418 4 20 7.582 20 12C20 16.418 16.418 20 12 20C7.582 20 4 16.418 4 12ZM12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2ZM17.457 9.457L16.043 8.043L11 13.086L8.207 10.293L6.793 11.707L11 15.914L17.457 9.457Z | match |
| alert strong | dark | positive icon | a68T | center y offset | 0 | 0 | match |
| alert strong | dark | positive content | a68P | gap | 4 | 4 | match |
| alert strong | dark | positive content | a68P | left | 49 | 49 | match |
| alert strong | dark | positive content | a68P | width | 382 | 382 | match |
| alert strong | dark | positive title | a68R | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| alert strong | dark | positive title | a68R | font family | Geist | Geist | match |
| alert strong | dark | positive title | a68R | font size | 14 | 14 | match |
| alert strong | dark | positive title | a68R | font weight | 600 | 600 | match |
| alert strong | dark | positive title | a68R | line height | 20 | 20 | match |
| alert strong | dark | positive title | a68R | lines | 1 | 1 | match |
| alert strong | dark | positive description | a68Q | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| alert strong | dark | positive description | a68Q | font family | Geist | Geist | match |
| alert strong | dark | positive description | a68Q | font size | 14 | 14 | match |
| alert strong | dark | positive description | a68Q | font weight | 400 | 400 | match |
| alert strong | dark | positive description | a68Q | line height | 20 | 20 | match |
| alert strong | dark | positive description | a68Q | lines | 2 | 2 | match |
| alert strong | dark | warning | a68F | width | 448 | 448 | match |
| alert strong | dark | warning | a68F | height | 98 | 98 | match |
| alert strong | dark | warning | a68F | padding | 16 16 16 16 | 16 16 16 16 | match |
| alert strong | dark | warning | a68F | gap | 12 | 12 | match |
| alert strong | dark | warning | a68F | radius | 8 | 8 | match |
| alert strong | dark | warning | a68F | background | oklch(0.708 0.139 92.01) | oklch(0.708 0.139 92.01) | match |
| alert strong | dark | warning | a68F | border width | 1 | 1 | match |
| alert strong | dark | warning | a68F | border style | solid | solid | match |
| alert strong | dark | warning | a68F | border color | oklch(0.708 0.139 92.01) | oklch(0.708 0.139 92.01) | match |
| alert strong | dark | warning indicator | a68J | width | 20 | 20 | match |
| alert strong | dark | warning indicator | a68J | height | 20 | 20 | match |
| alert strong | dark | warning indicator | a68J | left | 17 | 17 | match |
| alert strong | dark | warning indicator | a68J | top | 17 | 17 | match |
| alert strong | dark | warning icon | a68K | width | 20 | 20 | match |
| alert strong | dark | warning icon | a68K | height | 20 | 20 | match |
| alert strong | dark | warning icon | a68K | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| alert strong | dark | warning icon | a68K | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| alert strong | dark | warning icon | a68K | path | M12.866 3L22.392 19.5C22.668 19.979 22.505 20.59 22.026 20.866C21.874 20.954 21.702 21 21.526 21H2.474C1.921 21 1.474 20.552 1.474 20C1.474 19.825 1.52 19.652 1.608 19.5L11.134 3C11.41 2.522 12.022 2.358 12.5 2.634C12.652 2.722 12.778 2.848 12.866 3ZM4.206 19H19.794L12 5.5L4.206 19ZM11 16H13V18H11V16ZM11 9H13V14H11V9Z | M12.866 3L22.392 19.5C22.668 19.979 22.505 20.59 22.026 20.866C21.874 20.954 21.702 21 21.526 21H2.474C1.921 21 1.474 20.552 1.474 20C1.474 19.825 1.52 19.652 1.608 19.5L11.134 3C11.41 2.522 12.022 2.358 12.5 2.634C12.652 2.722 12.778 2.848 12.866 3ZM4.206 19H19.794L12 5.5L4.206 19ZM11 16H13V18H11V16ZM11 9H13V14H11V9Z | match |
| alert strong | dark | warning icon | a68K | center y offset | 0 | 0 | match |
| alert strong | dark | warning content | a68G | gap | 4 | 4 | match |
| alert strong | dark | warning content | a68G | left | 49 | 49 | match |
| alert strong | dark | warning content | a68G | width | 382 | 382 | match |
| alert strong | dark | warning title | a68I | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| alert strong | dark | warning title | a68I | font family | Geist | Geist | match |
| alert strong | dark | warning title | a68I | font size | 14 | 14 | match |
| alert strong | dark | warning title | a68I | font weight | 600 | 600 | match |
| alert strong | dark | warning title | a68I | line height | 20 | 20 | match |
| alert strong | dark | warning title | a68I | lines | 1 | 1 | match |
| alert strong | dark | warning description | a68H | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| alert strong | dark | warning description | a68H | font family | Geist | Geist | match |
| alert strong | dark | warning description | a68H | font size | 14 | 14 | match |
| alert strong | dark | warning description | a68H | font weight | 400 | 400 | match |
| alert strong | dark | warning description | a68H | line height | 20 | 20 | match |
| alert strong | dark | warning description | a68H | lines | 2 | 2 | match |
| alert strong | dark | negative | a685 | width | 448 | 448 | match |
| alert strong | dark | negative | a685 | height | 98 | 98 | match |
| alert strong | dark | negative | a685 | padding | 16 16 16 16 | 16 16 16 16 | match |
| alert strong | dark | negative | a685 | gap | 12 | 12 | match |
| alert strong | dark | negative | a685 | radius | 8 | 8 | match |
| alert strong | dark | negative | a685 | background | oklch(0.708 0.184 25.22) | oklch(0.708 0.184 25.22) | match |
| alert strong | dark | negative | a685 | border width | 1 | 1 | match |
| alert strong | dark | negative | a685 | border style | solid | solid | match |
| alert strong | dark | negative | a685 | border color | oklch(0.708 0.184 25.22) | oklch(0.708 0.184 25.22) | match |
| alert strong | dark | negative indicator | a689 | width | 20 | 20 | match |
| alert strong | dark | negative indicator | a689 | height | 20 | 20 | match |
| alert strong | dark | negative indicator | a689 | left | 17 | 17 | match |
| alert strong | dark | negative indicator | a689 | top | 17 | 17 | match |
| alert strong | dark | negative icon | a68A | width | 20 | 20 | match |
| alert strong | dark | negative icon | a68A | height | 20 | 20 | match |
| alert strong | dark | negative icon | a68A | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| alert strong | dark | negative icon | a68A | fill | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| alert strong | dark | negative icon | a68A | path | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM12 10.586L14.828 7.757L16.243 9.172L13.414 12L16.243 14.828L14.828 16.243L12 13.414L9.172 16.243L7.757 14.828L10.586 12L7.757 9.172L9.172 7.757L12 10.586Z | M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 20C16.418 20 20 16.418 20 12C20 7.582 16.418 4 12 4C7.582 4 4 7.582 4 12C4 16.418 7.582 20 12 20ZM12 10.586L14.828 7.757L16.243 9.172L13.414 12L16.243 14.828L14.828 16.243L12 13.414L9.172 16.243L7.757 14.828L10.586 12L7.757 9.172L9.172 7.757L12 10.586Z | match |
| alert strong | dark | negative icon | a68A | center y offset | 0 | 0 | match |
| alert strong | dark | negative content | a686 | gap | 4 | 4 | match |
| alert strong | dark | negative content | a686 | left | 49 | 49 | match |
| alert strong | dark | negative content | a686 | width | 382 | 382 | match |
| alert strong | dark | negative title | a688 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| alert strong | dark | negative title | a688 | font family | Geist | Geist | match |
| alert strong | dark | negative title | a688 | font size | 14 | 14 | match |
| alert strong | dark | negative title | a688 | font weight | 600 | 600 | match |
| alert strong | dark | negative title | a688 | line height | 20 | 20 | match |
| alert strong | dark | negative title | a688 | lines | 1 | 1 | match |
| alert strong | dark | negative description | a687 | color | oklch(0.229 0.009 255.6) | oklch(0.229 0.009 255.6) | match |
| alert strong | dark | negative description | a687 | font family | Geist | Geist | match |
| alert strong | dark | negative description | a687 | font size | 14 | 14 | match |
| alert strong | dark | negative description | a687 | font weight | 400 | 400 | match |
| alert strong | dark | negative description | a687 | line height | 20 | 20 | match |
| alert strong | dark | negative description | a687 | lines | 2 | 2 | match |
| menu closed | dark | trigger | a67S | width | 105.5 | 105.5 | match |
| menu closed | dark | trigger | a67S | height | 40 | 40 | match |
| menu closed | dark | trigger | a67S | padding inline | 16 16 | 16 16 | match |
| menu closed | dark | trigger | a67S | gap | 8 | 8 | match |
| menu closed | dark | trigger | a67S | radius | 6 | 6 | match |
| menu closed | dark | trigger | a67S | background | oklch(0.411 0.015 259.82) | oklch(0.411 0.015 259.82) | match |
| menu closed | dark | trigger | a67S | color | oklch(1 0 -) | oklch(1 0 -) | match |
| menu closed | dark | trigger | a67S | font family | Geist | Geist | match |
| menu closed | dark | trigger | a67S | font size | 14 | 14 | match |
| menu closed | dark | trigger | a67S | font weight | 500 | 500 | match |
| menu closed | dark | trigger | a67S | line height | 21 | 21 | match |
| menu closed | dark | trigger | a67S | lines | 1 | 1 | match |
| menu closed | dark | indicator | a67T | width | 16 | 16 | match |
| menu closed | dark | indicator | a67T | height | 16 | 16 | match |
| menu closed | dark | indicator | a67T | rotate | none | none | match |
| menu closed | dark | indicator | a67T | gap to label | 8 | 8 | match |
| menu closed | dark | indicator | a67T | right inset | 16 | 16 | match |
| menu closed | dark | indicator | a67T | center y offset | 0 | 0 | match |
| menu closed | dark | indicator icon | a67U | width | 16 | 16 | match |
| menu closed | dark | indicator icon | a67U | height | 16 | 16 | match |
| menu closed | dark | indicator icon | a67U | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| menu closed | dark | indicator icon | a67U | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| menu closed | dark | indicator icon | a67U | path | M12 13.171L16.95 8.222L18.364 9.636L12 16L5.636 9.636L7.05 8.222L12 13.171Z | M12 13.171L16.95 8.222L18.364 9.636L12 16L5.636 9.636L7.05 8.222L12 13.171Z | match |
| menu closed | dark | indicator icon | a67U | center y offset | 0 | 0 | match |
| menu open | dark | trigger | a67J | width | 105.5 | 105.5 | match |
| menu open | dark | trigger | a67J | height | 40 | 40 | match |
| menu open | dark | trigger | a67J | padding inline | 16 16 | 16 16 | match |
| menu open | dark | trigger | a67J | gap | 8 | 8 | match |
| menu open | dark | trigger | a67J | radius | 6 | 6 | match |
| menu open | dark | trigger | a67J | background | oklch(0.411 0.015 259.82) | oklch(0.411 0.015 259.82) | match |
| menu open | dark | trigger | a67J | color | oklch(1 0 -) | oklch(1 0 -) | match |
| menu open | dark | trigger | a67J | font family | Geist | Geist | match |
| menu open | dark | trigger | a67J | font size | 14 | 14 | match |
| menu open | dark | trigger | a67J | font weight | 500 | 500 | match |
| menu open | dark | trigger | a67J | line height | 21 | 21 | match |
| menu open | dark | trigger | a67J | lines | 1 | 1 | match |
| menu open | dark | indicator | a67K | width | 16 | 16 | match |
| menu open | dark | indicator | a67K | height | 16 | 16 | match |
| menu open | dark | indicator | a67K | rotate | 180deg | 180deg | match |
| menu open | dark | indicator | a67K | gap to label | 8 | 8 | match |
| menu open | dark | indicator | a67K | right inset | 16 | 16 | match |
| menu open | dark | indicator | a67K | center y offset | 0 | 0 | match |
| menu open | dark | indicator icon | a67L | width | 16 | 16 | match |
| menu open | dark | indicator icon | a67L | height | 16 | 16 | match |
| menu open | dark | indicator icon | a67L | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| menu open | dark | indicator icon | a67L | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| menu open | dark | indicator icon | a67L | path | M12 13.171L16.95 8.222L18.364 9.636L12 16L5.636 9.636L7.05 8.222L12 13.171Z | M12 13.171L16.95 8.222L18.364 9.636L12 16L5.636 9.636L7.05 8.222L12 13.171Z | match |
| menu open | dark | indicator icon | a67L | center y offset | 0 | 0 | match |
| menu open | dark | list | a67A | width | 103 | 103 | match |
| menu open | dark | list | a67A | height | 78 | 78 | match |
| menu open | dark | list | a67A | padding | 4 4 4 4 | 4 4 4 4 | match |
| menu open | dark | list | a67A | gap | 4 | 4 | match |
| menu open | dark | list | a67A | radius | 8 | 8 | match |
| menu open | dark | list | a67A | background | oklch(0.32 0.012 258.37) | oklch(0.32 0.012 258.37) | match |
| menu open | dark | list | a67A | border width | 1 | 1 | match |
| menu open | dark | list | a67A | border color | oklch(0.411 0.015 259.82) | oklch(0.411 0.015 259.82) | match |
| menu open | dark | list | a67A | box shadow | 0px 4px 8px -2px rgb(0 0 0) a 0.4; 0px 2px 4px -2px rgb(0 0 0) a 0.3 | 0px 4px 8px -2px rgb(0 0 0) a 0.4; 0px 2px 4px -2px rgb(0 0 0) a 0.3 | match |
| menu open | dark | list | a67A | gap to trigger | 8 | 8 | match |
| menu open | dark | list | a67A | start edge offset | 0 | 0 | match |
| menu open | dark | item 1 | a67F | height | 32 | 32 | match |
| menu open | dark | item 1 | a67F | padding side | 8 8 | 8 8 | match |
| menu open | dark | item 1 | a67F | padding vertical | 4 4 | 4 4 | match |
| menu open | dark | item 1 | a67F | gap | 8 | 8 | match |
| menu open | dark | item 1 | a67F | radius | 6 | 6 | match |
| menu open | dark | item 1 | a67F | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| menu open | dark | item 1 | a67F | color | oklch(1 0 -) | oklch(1 0 -) | match |
| menu open | dark | item 1 | a67F | font family | Geist | Geist | match |
| menu open | dark | item 1 | a67F | font size | 14 | 14 | match |
| menu open | dark | item 1 | a67F | font weight | 400 | 400 | match |
| menu open | dark | item 1 | a67F | line height | 21 | 21 | match |
| menu open | dark | item 1 | a67F | lines | 1 | 1 | match |
| menu open | dark | item 1 | a67F | text left | 32 | 32 | match |
| menu open | dark | item 1 icon | a67H | width | 16 | 16 | match |
| menu open | dark | item 1 icon | a67H | height | 16 | 16 | match |
| menu open | dark | item 1 icon | a67H | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| menu open | dark | item 1 icon | a67H | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| menu open | dark | item 1 icon | a67H | path | M10 15.171L19.192 5.979L20.606 7.393L10 17.999L3.636 11.635L5.05 10.221L10 15.171Z | M10 15.171L19.192 5.979L20.606 7.393L10 17.999L3.636 11.635L5.05 10.221L10 15.171Z | match |
| menu open | dark | item 1 icon | a67H | center y offset | 0 | 0 | match |
| menu open | dark | item 1 icon | a67H | left | 8 | 8 | match |
| menu open | dark | item 2 | a67B | height | 32 | 32 | match |
| menu open | dark | item 2 | a67B | padding side | 8 8 | 8 8 | match |
| menu open | dark | item 2 | a67B | padding vertical | 4 4 | 4 4 | match |
| menu open | dark | item 2 | a67B | gap | 8 | 8 | match |
| menu open | dark | item 2 | a67B | radius | 6 | 6 | match |
| menu open | dark | item 2 | a67B | background | rgb(0 0 0) a 0 | rgb(0 0 0) a 0 | match |
| menu open | dark | item 2 | a67B | color | oklch(1 0 -) | oklch(1 0 -) | match |
| menu open | dark | item 2 | a67B | font family | Geist | Geist | match |
| menu open | dark | item 2 | a67B | font size | 14 | 14 | match |
| menu open | dark | item 2 | a67B | font weight | 400 | 400 | match |
| menu open | dark | item 2 | a67B | line height | 21 | 21 | match |
| menu open | dark | item 2 | a67B | lines | 1 | 1 | match |
| menu open | dark | item 2 | a67B | text left | 32 | 32 | match |
| menu open | dark | item 2 icon | a67D | width | 16 | 16 | match |
| menu open | dark | item 2 icon | a67D | height | 16 | 16 | match |
| menu open | dark | item 2 icon | a67D | viewBox | 0 0 24 24 | 0 0 24 24 | match |
| menu open | dark | item 2 icon | a67D | fill | oklch(1 0 -) | oklch(1 0 -) | match |
| menu open | dark | item 2 icon | a67D | path | M12 10.586L16.95 5.637L18.364 7.051L13.414 12.001L18.364 16.95L16.95 18.365L12 13.415L7.05 18.365L5.636 16.95L10.585 12.001L5.636 7.051L7.05 5.637L12 10.586Z | M12 10.586L16.95 5.637L18.364 7.051L13.414 12.001L18.364 16.95L16.95 18.365L12 13.415L7.05 18.365L5.636 16.95L10.585 12.001L5.636 7.051L7.05 5.637L12 10.586Z | match |
| menu open | dark | item 2 icon | a67D | center y offset | 0 | 0 | match |
| menu open | dark | item 2 icon | a67D | left | 8 | 8 | match |
