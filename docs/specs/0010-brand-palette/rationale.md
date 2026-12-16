# 0010. Rationale

## Context

The token palette predates the brand. Its primitives were generic OKLCH ramps, `primary` was graphite and `secondary` was blue, so the primary button was near black and links and focus used the secondary role. The brand (PR #92, Paper file _Triquetra · Marca_) settled on blue for technology, orange for design and graphite for the logo, plus green, red and yellow in its palette.

The Estudo C study (`docs/studies/palette-brand-ref/`, revision 3, in Portuguese) built a new scale from the brand file:

- The four chromatic anchors share L ≈ 0.629 in OKLCH and the dark variants share L ≈ 0.73. So the study uses one lightness ladder for every hue (0.97 → 0.27, step 0.0875), with step 500 snapped to the exact brand hex. Yellow is the exception: its anchor `#E0B600` sits at step 300.
- Every hue passes the five step rule (any two steps five apart reach 4.5:1): 36 of 36 pairs. `contrast.mjs --validate` checks this.
- Graphite text works on steps 100 to 500 and white text from 600 up. Red 500 and grey 500 are exceptions, documented in `usage.md`.

On 2026-12-16 the maintainer reviewed the study in Paper (two proposal artboards on the Foundations page) and then a before and after comparison of every semantic token and contrast pair in light and dark.

## Options considered

### Option 1: Estudo C primitives, step 400 snapped to the brand's dark variants (chosen)

Steps 100 to 900 come from the study, except step 400 of blue, orange and green, which takes the brand's dark variants (`#6EA8FF`, `#FD801A`, `#45C473`). These differ from the ladder by ΔEOK 0.024 to 0.035. In the dark theme, step 400 is the primary button, the focus ring and the secondary button, so they show the brand's own dark colors. Their contrast also rises a little: graphite text on blue 400 goes from 6.48 to 7.01 and on orange 400 from 6.20 to 6.67, and blue 400 on the dark surface goes from 4.87 to 5.27.

### Option 2: Estudo C primitives, pure ladder

The ramp stays mathematically uniform. Every pair still passes, but the dark primary button and focus ring sit on a blue a little off the brand's dark variant. Rejected by the maintainer in favor of option 1.

### Option 3: Keep the current primitives, remap the roles only

Moving `primary` to the current blue fixes the primary button, but grey, orange and green would not match the brand, and the palette has no orange or purple. Rejected: the study exists to bring the brand into the primitives.

## Role decisions

- **`primary` = blue, with links and focus.** The brand's main color is blue. Links and the focus ring follow the primary role. The secondary role no longer drives them.
- **`secondary` = orange.** It follows the brand pairing (blue for technology, orange for design). The secondary button turns orange. The maintainer accepted this and may refine the token later.
- **Names stay `positive` and `negative`.** The study says success and error. The repo names are kept, and the Paper proposal artboards were relabeled to match.
- **No `notice` or `highlight` role yet.** Notice repeats orange and highlight is the new purple. Adding a role means every brand must define it, so it waits for a component that needs it.

## Dark theme adjustments

- `action.primary` moves from white (step 0) to blue 400 with graphite text (hover 300, active 200). This matches the secondary and negative actions, which already use 400/300/200 in dark.
- `fg.muted` moves from `neutral.300` to `neutral.200`. With the new grey ramp, 300 on `bg.subtle` (neutral 700) gives 4.35 and fails 4.5. Step 200 gives 5.90 on `bg.subtle` and more on canvas and surface.
- `fg.link` and `border.focus` keep their steps (300 and 400) and only switch from the secondary role to the primary role.
