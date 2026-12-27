# 0011. Rationale

## Context

Three earlier specs left the same two gaps as follow ups. Badge (spec 0005) has no icon, dot or solid look; Alert (spec 0006) draws its four tone icons by hand and has only the soft look; Menu (spec 0009) has no trigger chevron and no sizing for item icons. Select, Checkbox, Dialog and Popover also draw their icons by hand (chevron, check, dash, close), each with its own stroke width (1.5 or 2) and grid (16, 20 or 24). The scope listed this as Deferred, "Status emphasis and icons", needing a decision.

On 2026-12-18 the maintainer picked [Remix Icon](https://remixicon.com) as the icon set. What the packages contain (checked on npm that day):

- `remixicon` 4.9.1: 3,268 SVG files in category folders (`icons/<Category>/<name>.svg`), plus the icon font; `package.json` says `Apache-2.0`, but the `License` file it ships is the Remix Icon License v1.0 (January 2026).
- `@remixicon/react` 4.9.0: one React component per icon in a single 5 MB module, `sideEffects: false`, license "Remix Icon License 1.0". `attw` reports "Used fallback condition" for `bundler` and `node16` from ESM, and "Masquerading as CJS" (its `exports` lists `types` after `import`).
- The Remix Icon License v1.0 allows use in commercial products and design systems, modified or not, with attribution appreciated but not required. It forbids selling or distributing the icons as a standalone pack or library (3.1), using them to build a competing icon library (3.2), and using them as a logo or brand mark (3.3). Distributing the complete library or substantial portions should include the license.

Brand role ladders (hex fallbacks of the primitives, contrast against `neutral.0` white and `neutral.900`): step 600 of each status hue passes 4.5:1 with white (4.92 to 5.82), step 400 passes with `neutral.900` (6.00 to 7.57). `action.primary` already uses 600 with white in light and 400 with `neutral.900` in dark.

Tailwind (the package's own build) compiles `bg-current`, `border-transparent` and `[&>svg]:size-3` with the default theme turned off; the sizes resolve to the space tokens.

## Options considered

### Option 1: Copy the used icons from a pinned dev dependency, internal only; `emphasis` on Badge and Alert; Menu `Indicator`; Badge `dot`

**Pros**: no runtime dependency (not an _Ask first_ item); ships only eight paths; a test proves each path equals the pinned source; nothing re-exported, so clearly inside the license; a strong look on the primary action's ladder.
**Cons**: products that want more icons install the set themselves; adding an icon to the DS is a code change (path plus test).

### Option 2: Depend on `@remixicon/react` at runtime and use its components

**Pros**: no copied paths; a product that already uses `@remixicon/react` shares the module.
**Cons**: a new runtime dependency (_Ask first_); its type resolution falls back and masquerades as CJS, which `pnpm test:package` (`attw`) could start to flag through the DS's own types; a 5 MB module for eight icons, relying on every consumer's tree shaking.

### Option 3: Re-export the whole set from `@renonreis/triquetra` (for example `Icon.Edit`)

**Pros**: one import for products.
**Cons**: redistributes the library as part of the DS, close to what section 3.2 forbids; grows the public API by thousands of exports to version.

### Option 4: Icons only, status emphasis in a later spec

**Pros**: two smaller specs.
**Cons**: the scope item, Badge's and Alert's follow ups and the Paper run tie them together; one design first run covers both.

## Rationale

Option 1. It gives the DS one icon language with no runtime cost and no license doubt, and closes the three follow ups in one design first pass.

Picks, each with the runner up:

- **Line icons** (`-line`): closest to today's outline icons and to the text weight. Runner up: `-fill` for Alert (stronger, but heavier than the title).
- **Same box sizes as today**: the swap changes only the glyphs, so PR A's baseline diffs show only icons. Runner up: one size for all control icons (would move layouts).
- **Alert keeps its `data-icon` values** (`info`, `check`, `warning`, `error`): its tests and consumers' selectors keep working. Runner up: Remix names everywhere.
- **Negative alert icon `close-circle-line`**, warning `alert-line` (triangle), informative and neutral `information-line`, positive `checkbox-circle-line`: the same shapes as today's hand drawn icons. Runner up: `error-warning-line` (circle with `!`) for negative.
- **Button's spinner stays**: it is a progress indicator with a track; Remix's loaders have no track.
- **Prop name `emphasis`** with `soft` and `strong`: says what changes, and leaves `variant` free. Runner up: `appearance` (spec 0005's draft name), which reads as any visual change.
- **Strong border in the background color**: the box keeps its size between looks. Runner up: no border (one pixel smaller per side).
- **Neutral strong on `bg.inverse` and `fg.inverse`**: an existing, tested pair; no `status.neutral` role is invented. Runner up: a new `neutral` strong token pair.
- **Dot as a `span` in `currentColor`** (8 px, `space.2`): follows the tone in both looks with no new token. Runner up: a Remix circle icon (an extra path for a plain circle).
- **Icon sizing through `[&>svg]:`** on Badge and Menu items, no `Icon` part: products pass any SVG component; the parts stay as they are. Runner up: `Badge.Icon` and `Menu.ItemIcon` parts (more API, and Badge is not compound, spec 0005).
- **Menu shortcut text left out**: it needs no icon; it waits for a product.
- **Credit in the README and Storybook**: the license does not require it for eight icons, but it asks for it and it costs one line. The license file is not copied into the package: eight icons are not a substantial portion.
- **PR A before the tokens**: the swap needs no token, so it can ship first and shrink PR B.
- **Existing artboards not touched**: spec 0002 forbids editing them; the retrofit stays a Deferred item and now also covers the icons.

## Parity

Measured on PR B (AC-12): [`icons-emphasis.md`](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0011-icons-status-emphasis/parity/icons-emphasis.md), 1230 rows, all `match`, negative control DIFF in both modes. Verification steps: [`verify.md`](verify.md).

## Paper run ledger summary

| Item                          | Value                                                                                                                                                                                                                                                                                                                                     |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Design SHA                    | `8a041d9` (`main`), unchanged from the baseline to the close                                                                                                                                                                                                                                                                              |
| Paper file and page           | `01M7R4TP595GEKCEE8SHQCTJMX`, `p-4-0` (Components)                                                                                                                                                                                                                                                                                        |
| Baseline `contentHash.tokens` | `894f8e09` before and after the run (220 tokens after the token sync, `tokens:paper:diff`: no drift)                                                                                                                                                                                                                                      |
| Storybook measurement         | on `main`, 1280 × 720, light and dark: Badge `md` 24 px high and `sm` 20 px, 8 px side padding, 4 px gap, full radius, 1 px border, 14/20 and 12/16 medium text; Alert 448 px wide, 16 px padding, 12 px gap, 8 px radius, 20 px indicator, 4 px content gap; Button `neutral` `md` 40 px high, 16 px side padding, 8 px gap, 6 px radius |
| Approvals                     | all on 2026-12-18, by the maintainer: the write plan on `8a041d9`; the light pilot; both artboards as drawn (design review)                                                                                                                                                                                                               |
| Ledger                        | 12 write calls, every target a node the run created or the page `p-4-0`: `create_artboard` 1, `write_html` 6 (header, Icons, Badge, Alert, Menu, Props), `update_styles` 3 (light height, dark position with one test fill, dark color batch), `duplicate_nodes` 1 (the dark artboard), `rename_nodes` 1; no tool error                   |
| Light artboard                | `a5RR` Icons & Emphasis at x 21280, y 0, 1440 × 1954, height `fit-content`                                                                                                                                                                                                                                                                |
| Dark artboard                 | `a66K` Icons & Emphasis · Dark at x 21280, y 3990; a `duplicate_nodes` of the light one plus one `update_styles` batch that maps every color of the light artboard to its `-dark` token (155 color settings, including the 18 icon fills) and the list shadow to its dark value                                                           |
| Binding audit                 | light: every color a semantic token, none `-dark`; dark: every color a `-dark` token; icon fills bound to tokens in both; literals only the list shadow (no shadow tokens in Paper), the template's widths, type sizes and line heights, and the indicator's 180° turn                                                                    |
| Recheck before the dark draw  | `main` unchanged; the 25 baseline artboards at their positions plus `a5RR`; `contentHash.tokens` unchanged                                                                                                                                                                                                                                |
| Scope audit                   | page holds the 25 baseline artboards plus these 2; IDs, positions, `contentHash.tokens` and the SHA-256 of the 1x PNG export of all 25 equal the baseline                                                                                                                                                                                 |
| Close                         | `finish_working_on_nodes` with `a5RR` and `a66K`                                                                                                                                                                                                                                                                                          |

Differences from the spec, recorded in this run:

- **Icon path precision**: Paper stores SVG path data with three decimals (`11.9999` becomes `12`), at most 0.0003 of the 24 px grid; the drawing is the same, and the code keeps the pinned paths from `remixicon` 4.9.1.
- **Icons captions**: each icon also shows where the components use it, under its name.
- **Indicator turn**: Paper stores the open indicator's `transform: rotate(180deg)` as `rotate: 180deg` with a centered origin; the drawing is the same.

## Review

The maintainer reviews this spec in its PR. The questions for the maintainer: the API additions on existing components (`emphasis`, `dot`, `Menu.Indicator`), the token names and values, the copy over dependency approach, and leaving the old artboards' icons until the retrofit.
