# 0010. Brand palette (Estudo C)

**Date**: 2026-12-16
**Status**: Accepted
**Amended**: 2026-12-26, the brand has the `notice` (orange) and `highlight` (purple) roles, with their `color.status` colors. Before, this spec left both out until a component needed them.

## Summary

The color primitives move to the palette of the Estudo C study (revision 3, `docs/studies/palette-brand-ref/`), built on the Triquetra brand's own colors: one lightness ladder for every hue, the brand hex at step 500, and the brand's dark variants at step 400 of blue, orange and green. A purple primitive is added. The brand roles change in two places: `primary` becomes blue (it was graphite) and `secondary` becomes orange (it was blue). The default theme moves links, the focus ring and the primary action to the new primary, and the dark `fg.muted` moves one step lighter to keep its contrast. Every pair in `contrast.test.ts` still passes, with no threshold change.

## Requirements

**User stories**:

- As the DS maintainer, I want the token palette to come from the brand, so that components, Storybook and Paper show the same blue, orange and graphite as the logo.
- As a consumer of `@renonreis/triquetra`, I want the primary action, links and focus to use the brand blue, with AA contrast in light and dark.
- As the designer working in Paper, I want the Paper variables to follow the new palette through the token sync, so that the component artboards show the real colors.

**Acceptance criteria**:

- **AC-1**: In `primitives/color.tokens.json`, steps 100 to 900 of `grey`, `blue`, `orange`, `green`, `red` and `yellow` take the values in _Primitives_ below, and step 0 of each keeps its current value. Step 400 of `blue`, `orange` and `green` is the brand's dark variant (`#6EA8FF`, `#FD801A`, `#45C473`), and the other steps come from `palettes.json` revision 3.
- **AC-2**: A new `purple` primitive has steps 0 to 900, with step 0 `#FBF9FF` and the rest from the study's `highlight` scale (500 = `#9A70DB`, H 300°).
- **AC-3**: Every new or changed primitive is written as OKLCH `components` plus a `hex` fallback, with the components rounded so that they convert back to the same hex. A test checks this round trip for every primitive.
- **AC-4**: In `brands/triquetra.tokens.json`, `primary` aliases `blue` and `secondary` aliases `orange`. `neutral` (grey), `positive` (green), `warning` (yellow), `negative` (red) and `informative` (blue) keep their primitives. No new role is added. The `$description` of `primary` and `secondary` matches their new use.
- **AC-5**: The light theme maps the tokens in _Light_ below, and every other light token keeps its alias.
- **AC-6**: The dark theme maps the tokens in _Dark_ below, and every other dark token keeps its alias.
- **AC-7**: `contrast.test.ts` passes for every brand × theme × mode with its current pairs and thresholds. The expected results are in _Contrast_ below.
- **AC-8**: The logo files, the brand guide and every hex in `assets/brand/` stay unchanged.
- **AC-9**: The visual baselines are regenerated in the Playwright image used by CI, and every changed PNG is reviewed against the comparison in _Design_. Only color changes appear (no layout change).
- **AC-10**: The tokens PR carries a `minor` changeset that describes the visual change (primary action, links, focus and secondary action change color).
- **AC-11**: After the merge, a token sync under spec 0001 brings Paper to `main`: the diff on a fresh export exits 0. The two proposal artboards on the Foundations page are then handled as the maintainer decides (see _Follow-up_).

## Decision

Adopt the Estudo C palette as the primitives, snap step 400 of blue, orange and green to the brand's dark variants, map `primary` to blue and `secondary` to orange, and keep the role names (`positive`, `negative`, no `notice` or `highlight` role yet). The maintainer took these picks on 2026-12-16 after reviewing the before and after comparison. The options are in [rationale.md](rationale.md).

## Design

### Primitives

New values for steps 100 to 900. Step 0 is unchanged, except for the new purple. Step 400 of blue, orange and green is the brand's dark variant.

| Step | grey      | blue      | orange    | green     | red       | yellow    | purple (new) |
| ---- | --------- | --------- | --------- | --------- | --------- | --------- | ------------ |
| 0    | `#FFFFFF` | `#F7FAFF` | `#FFF9F5` | `#F4FDF6` | `#FFF8F8` | `#FFFCF2` | `#FBF9FF`    |
| 100  | `#F0F2F5` | `#EFF6FF` | `#FFF2EB` | `#E2FDE8` | `#FFF2F0` | `#FFF5D6` | `#F7F3FF`    |
| 200  | `#D0D4DB` | `#C1DAFF` | `#FFCCAE` | `#A7EBB9` | `#FFC9C4` | `#EED793` | `#DFCFFF`    |
| 300  | `#B1B7BF` | `#92BEFF` | `#FFA268` | `#72D590` | `#FF9D96` | `#E0B600` | `#C8AAFF`    |
| 400  | `#949BA4` | `#6EA8FF` | `#FD801A` | `#45C473` | `#FF6963` | `#C09D19` | `#B088F1`    |
| 500  | `#797F88` | `#2C84FF` | `#D26600` | `#00A453` | `#ED4042` | `#A28300` | `#9A70DB`    |
| 600  | `#5F656D` | `#0966D9` | `#A85000` | `#008241` | `#C61D28` | `#836A00` | `#7B52B7`    |
| 700  | `#464B53` | `#004EAD` | `#833D00` | `#006531` | `#9F0719` | `#665200` | `#613D94`    |
| 800  | `#2F3339` | `#003880` | `#612B00` | `#004A22` | `#740811` | `#4A3B00` | `#47296F`    |
| 900  | `#1A1D21` | `#052451` | `#401A00` | `#003014` | `#490D0E` | `#302500` | `#2E194B`    |

Brand anchors: blue 500 `#2C84FF`, orange 500 `#D26600`, green 500 `#00A453`, red 500 `#ED4042`, yellow 300 `#E0B600`, grey 900 `#1A1D21` (the logo graphite).

### Brand roles

| Role          | Before | After  |
| ------------- | ------ | ------ |
| `primary`     | grey   | blue   |
| `secondary`   | blue   | orange |
| `neutral`     | grey   | grey   |
| `positive`    | green  | green  |
| `warning`     | yellow | yellow |
| `negative`    | red    | red    |
| `informative` | blue   | blue   |

### Light

| Token                                   | Before                  | After                     |
| --------------------------------------- | ----------------------- | ------------------------- |
| `color.fg.link`                         | `secondary.600`         | `primary.600` (`#0966D9`) |
| `color.border.focus`                    | `secondary.500`         | `primary.500` (`#2C84FF`) |
| `color.action.primary.bg`               | `primary.900`           | `primary.600` (`#0966D9`) |
| `color.action.primary.bg-hover`         | `primary.800`           | `primary.700` (`#004EAD`) |
| `color.action.primary.bg-active`        | `primary.700`           | `primary.800` (`#003880`) |
| `color.action.primary.fg`               | `neutral.0`             | unchanged                 |
| `color.action.secondary.*` (alias kept) | blue 600/700/800, white | orange 600/700/800, white |

### Dark

| Token                                   | Before                     | After                        |
| --------------------------------------- | -------------------------- | ---------------------------- |
| `color.fg.muted`                        | `neutral.300`              | `neutral.200` (`#D0D4DB`)    |
| `color.fg.link`                         | `secondary.300`            | `primary.300` (`#92BEFF`)    |
| `color.border.focus`                    | `secondary.400`            | `primary.400` (`#6EA8FF`)    |
| `color.action.primary.bg`               | `primary.0`                | `primary.400` (`#6EA8FF`)    |
| `color.action.primary.bg-hover`         | `primary.100`              | `primary.300` (`#92BEFF`)    |
| `color.action.primary.bg-active`        | `primary.200`              | `primary.200` (`#C1DAFF`)    |
| `color.action.primary.fg`               | `neutral.900`              | unchanged                    |
| `color.action.secondary.*` (alias kept) | blue 400/300/200, graphite | orange 400/300/200, graphite |

Tokens that keep their alias still change value where their primitive changed (for example `bg.muted`, `border.default` and `border.strong`, through the new grey 200 and 500).

### Contrast

Computed on the hex values for the 34 pairs of `contrast.test.ts`, in light and dark: 0 failures before and 0 after. The real test resolves the OKLCH values, which can move a ratio by about ±0.02.

| Pair                                          | Min | Light before → after | Dark before → after |
| --------------------------------------------- | --- | -------------------- | ------------------- |
| `action.primary.fg` / `action.primary.bg`     | 4.5 | 16.91 → 5.37         | 16.91 → 7.01        |
| `action.secondary.fg` / `action.secondary.bg` | 4.5 | 5.40 → 5.51          | 7.01 → 6.67         |
| `fg.link` / `bg.surface`                      | 4.5 | 5.40 → 5.37          | 7.17 → 6.67         |
| `fg.muted` / `bg.subtle`                      | 4.5 | 4.71 → 5.25          | 4.74 → 5.90         |
| `border.focus` / `bg.surface`                 | 3   | 3.59 → 3.59          | 5.04 → 5.27         |
| `border.strong` / `bg.surface`                | 3   | 3.48 → 4.04          | 3.49 → 3.15         |

The tightest pairs after the change: light `fg.muted` / `bg.subtle` 5.25 and `fg.link` / `bg.surface` 5.37; dark `border.strong` / `bg.surface` 3.15. With the dark `fg.muted` left at `neutral.300`, the new grey ramp gives 4.35 on `bg.subtle` and fails, which is why it moves to `neutral.200`.

## Build plan

1. Docs PR: this spec, its rationale and verify, the study in `docs/studies/palette-brand-ref/`, and the scope entry.
2. Tokens PR (`feat/`): primitives (AC-1, AC-2, AC-3), brand roles (AC-4), light and dark mappings (AC-5, AC-6), the round trip test, `contrast.test.ts` green (AC-7), and the `minor` changeset (AC-10).
3. In the same PR: regenerate the visual baselines in the Playwright image and review every changed PNG (AC-9). Check that the brand stories are unchanged (AC-8).
4. After the merge: the token sync under spec 0001, with the diff shown and approved first (AC-11).

## Consequences

- The primary button changes from graphite to blue in light, and from white to blue in dark. Every story that shows a primary button, a link, a focus ring or a secondary button changes its baseline.
- The secondary action becomes orange. The maintainer accepted this for now and may refine the token later.
- The grey ramp gets slightly lighter in the middle steps (for example 200 `#DEE1E7` → `#D0D4DB`), so borders and muted backgrounds change a little in every component.
- The dark `border.strong` margin drops to 3.15 (minimum 3). A later change to grey 500 or to dark surfaces must recheck it.
- Purple has no role yet. It exists only as a primitive, so it emits no CSS variable and is not in Paper.
- In Paper, the brand role values and the aliases above change through the token sync. Artboards bound to the tokens follow without being edited.

## Follow-up

- `notice` and `highlight` roles (notice = orange, highlight = purple): added on 2026-12-26, with the Badge and Alert tones that use them.
- Secondary action color: review after using orange in real screens.
- The two proposal artboards on Paper's Foundations page: retitled as the accepted palette ("Color · Paleta da marca") on 2026-12-16, by the maintainer's decision. Their swatches show the values in the code since 2026-12-26; before, step 400 of blue, orange and green showed the study's.

## Rationale

See [rationale.md](rationale.md).
