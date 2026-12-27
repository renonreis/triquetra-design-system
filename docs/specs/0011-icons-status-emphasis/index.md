# 0011. Icons (Remix Icon) and status emphasis

**Date**: 2026-12-18
**Status**: Accepted

## Summary

The DS adopts [Remix Icon](https://remixicon.com) as its icon set and adds a strong look for status. The few icons the components draw by hand today (Select, Checkbox, Dialog, Popover, Alert) are replaced by Remix's line icons, copied into the package from a pinned `remixicon` dev dependency and checked against it by a test, so the published package gains no runtime dependency and exports no icon library. With the set in place, Menu gets its trigger chevron (`Menu.Indicator`) and sized item icons, and Badge gets a dot and sized icons. Status emphasis adds two token pairs per status tone (`status.<tone>.bg-strong` and `status.<tone>.fg-on-strong`) and an `emphasis` variant (`soft`, the current look, or `strong`) on Badge and Alert. The new look is drawn in Paper first (light and dark) after the tokens reach Paper, then built to match and measured against it.

## Requirements

**User stories**:

- As a product developer, I want the DS icons to come from one known set, so that my own icons (from the same set) match the components.
- As a product developer, I want a strong Badge and Alert for status that must stand out, such as a "Failed" count or a blocking error, in light and dark with AA contrast.
- As a product developer, I want a chevron on the menu button and room for an icon in menu items and badges, sized and colored by the DS, so that I do not size SVGs by hand.
- As a screen reader user, I want icons hidden from the accessibility tree, so that the text alone carries the meaning.
- As the DS maintainer, I want no runtime dependency and no redistributed icon library, so that the package stays small and inside Remix Icon's license.

**Acceptance criteria**:

- **AC-1**: Gates, in order: (1) this spec is confirmed and merged to `main`; (2) the tokens PR (AC-2, AC-3) is merged and a token sync under spec 0001 brings Paper to `main` (the diff exits 0); (3) the maintainer approves a Paper write plan pinned to a `main` SHA and a Paper baseline (the _design first_ variant in `AGENTS.md`). No Paper write before all three; no component code that uses the new tokens before (2).
- **AC-2**: `themes/default/light.tokens.json` and `dark.tokens.json` add, for each of `positive`, `warning`, `negative` and `informative`, `color.status.<tone>.bg-strong` and `color.status.<tone>.fg-on-strong`, with the aliases in _Tokens_. No other token changes; the token build passes (same paths in light and dark).
- **AC-3**: `contrast.test.ts` adds `status.<tone>.fg-on-strong` on `status.<tone>.bg-strong` (4.5:1) for the four tones, and passes for every brand × theme × mode with the results in _Tokens_. The tokens PR carries a `minor` changeset (new CSS variables and utilities).
- **AC-4**: `remixicon` is a dev dependency of `packages/react`, pinned to an exact version (4.9.1 at the time of writing). `packages/react/src/icons/icons.tsx` holds the eight icons in _Icon set_ as path data, with a header comment naming Remix Icon, its version and the Remix Icon License v1.0. `icons.test.ts` reads each icon's SVG from the pinned package and checks that the path data is equal. The module is internal: `src/index.ts` exports no icon, and the published package has no `remixicon` or `@remixicon/*` dependency.
- **AC-5**: Every icon renders `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" data-icon="<name>">` with one `path`, sized by its box (`width` and `height` `100%`, or a size class), colored by `currentColor`.
- **AC-6**: The hand drawn icons are replaced as in _Icon set_, in boxes of the same size as today. Select's indicator, item indicator and clear trigger, Checkbox's check and dash, Dialog's and Popover's close triggers and Alert's tone icons keep their parts, props, `aria` and `data-*` attributes (Alert keeps `data-icon` with its current values). Button's spinner stays as it is.
- **AC-7**: `Badge` and `Alert.Root` take `emphasis?: 'soft' | 'strong'` (default `soft`, today's look). `strong` uses the classes in _Design values_ for each tone; `soft` is unchanged. `BadgeVariants` and `AlertVariants` include it.
- **AC-8**: `Badge` takes `dot?: boolean` (default `false`): a decorative `span` (`aria-hidden="true"`, `data-part="dot"`) before the children, in the text color. An `svg` passed as a direct child of `Badge` is sized 12 px (`sm`) or 16 px (`md`) and never shrinks.
- **AC-9**: `Menu.Indicator` wraps `ArkMenu.Indicator` (ref, props, `asChild`, `className` merge through `tv()`, Ark's `data-state`), renders the `arrow-down-s-line` icon when it has no children, is decorative (`aria-hidden="true"`), and turns 180° while the menu is open. `MenuIndicatorProps` is exported. An `svg` passed as a direct child of `Menu.Item` is 16 px and never shrinks. The trigger's and items' accessible names stay their text.
- **AC-10**: Paper: a new light artboard `Icons & Emphasis` and its sibling `Icons & Emphasis · Dark` on the Components page (`p-4-0`), with the content in _Artboard content and placement_, bound to the Paper tokens (the dark one to `-dark` tokens). The run follows spec 0002, spec 0009's _Procedure_ and the _design first_ variant; the maintainer reviews the pilot and both artboards before the run closes; the scope audit finds every existing artboard, its position and `contentHash.tokens` equal to the baseline.
- **AC-11**: Stories and tests per _Stories and tests_, light and dark, a11y addon in `error` mode, `axe` on every new state. Visual baselines from the Playwright Docker image (CI): the changed ones show only the icon swap (PR A) or are new (PR B), every changed PNG reviewed, then compare only mode passes.
- **AC-12**: `rationale.md` links the parity table [`icons-emphasis.md`](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0011-icons-status-emphasis/parity/icons-emphasis.md), measured on PR B's Storybook against the two artboards, with spec 0005's normalization plus icon geometry (the ordered `path` data and its box) and a read only negative control. Every row is `match` or resolved before PR B merges.
- **AC-13**: PR A (icon swap) carries a `patch` changeset (look only, no API). PR B carries a `minor` changeset (`emphasis`, `dot`, `Menu.Indicator`, `MenuIndicatorProps`).
- **AC-14**: The README and the Storybook introduction credit "Icons by Remix Icon (https://remixicon.com), licensed under the Remix Icon License v1.0", and a Storybook page `Foundations/Icons` shows the eight icons with their names and how to add more icons from the same set in a product.

## Decision

**Chosen option**: Option 1: Remix Icon line icons copied into the package as path data from a pinned dev dependency, checked by a test, internal only; Badge and Alert get `emphasis` with new `bg-strong` and `fg-on-strong` tokens; Menu gets `Indicator` and item icon sizing; Badge gets `dot` and icon sizing; designed in Paper first after the tokens sync.

It adds eight tokens per mode, four contrast pairs and one dev dependency, no runtime dependency, and three additive public API changes (`emphasis` on Badge and Alert, `dot` on Badge, `Menu.Indicator`).

**Implementation skills**: none listed in `AGENTS.md`; its conventions, spec 0001 (token sync), spec 0002 (Paper runs), spec 0005, 0006 and 0009 govern.

## Feature design

**Data model**: none. The surface is the tokens, the internal icon module, the React API below, the two Paper artboards and the parity table.

### Tokens

| Token                               | Light                           | Dark                            |
| ----------------------------------- | ------------------------------- | ------------------------------- |
| `status.positive.bg-strong`         | `{brand.color.positive.600}`    | `{brand.color.positive.400}`    |
| `status.warning.bg-strong`          | `{brand.color.warning.600}`     | `{brand.color.warning.400}`     |
| `status.negative.bg-strong`         | `{brand.color.negative.600}`    | `{brand.color.negative.400}`    |
| `status.informative.bg-strong`      | `{brand.color.informative.600}` | `{brand.color.informative.400}` |
| `status.<tone>.fg-on-strong` (each) | `{brand.color.neutral.0}`       | `{brand.color.neutral.900}`     |

The same ladder as `action.primary` (600 with white text in light, 400 with near black text in dark). Expected contrast of `fg-on-strong` on `bg-strong`, from the primitives' hex values: light positive 4.92, warning 5.22, negative 5.82, informative 5.37; dark positive 7.57, warning 6.51, negative 6.00, informative 7.01 (all ≥ 4.5). The `neutral` tone has no status role: its strong look uses `bg.inverse` and `fg.inverse`, a pair already tested.

### Icon set

All `-line` icons from `remixicon` 4.9.1, 24 px grid, filled paths.

| Icon (`data-icon`)     | Remix file                        | Used by                                                        | Box            |
| ---------------------- | --------------------------------- | -------------------------------------------------------------- | -------------- |
| `arrow-down-s-line`    | `Arrows/arrow-down-s-line.svg`    | Select indicator, `Menu.Indicator`                             | 16 px          |
| `check-line`           | `System/check-line.svg`           | Select item indicator; Checkbox checked (fills its control)    | 16 px; control |
| `subtract-line`        | `System/subtract-line.svg`        | Checkbox indeterminate (fills its control)                     | control        |
| `close-line`           | `System/close-line.svg`           | Select clear trigger (14 px), Dialog and Popover close (16 px) | as today       |
| `information-line`     | `System/information-line.svg`     | Alert `informative` and `neutral`                              | 20 px          |
| `checkbox-circle-line` | `System/checkbox-circle-line.svg` | Alert `positive`                                               | 20 px          |
| `alert-line`           | `System/alert-line.svg`           | Alert `warning`                                                | 20 px          |
| `close-circle-line`    | `System/close-circle-line.svg`    | Alert `negative`                                               | 20 px          |

Alert keeps its current `data-icon` values (`info`, `check`, `warning`, `error`) so its tests and consumers' selectors keep working; the other icons take the Remix name.

### API surface

| Export                                           | Change                                                                                              |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| `Badge`, `BadgeProps`, `BadgeVariants`           | `emphasis?: 'soft' \| 'strong'` (`soft`), `dot?: boolean` (`false`)                                 |
| `Alert.Root`, `AlertRootProps`, `AlertVariants`  | `emphasis?: 'soft' \| 'strong'` (`soft`); the context passes it to the parts' styles                |
| `Menu.Indicator`, `MenuIndicatorProps`           | new part: `forwardRef<HTMLDivElement>`, `ArkMenu.IndicatorProps`; default child `arrow-down-s-line` |
| `badgeVariants`, `alertVariants`, `menuVariants` | new `emphasis` variant (Badge, Alert); new slots `dot` (Badge) and `indicator` (Menu)               |

Usage:

```tsx
<Badge tone="negative" emphasis="strong" dot>Failed</Badge>

<Alert.Root tone="warning" emphasis="strong">
  <Alert.Indicator />
  <Alert.Content><Alert.Title>Trial ends today</Alert.Title></Alert.Content>
</Alert.Root>

<Menu.Root>
  <Menu.Trigger asChild>
    <Button variant="neutral">Actions <Menu.Indicator /></Button>
  </Menu.Trigger>
  <Menu.Content>
    <Menu.Item value="edit"><RiEditLine aria-hidden /> Edit</Menu.Item>
  </Menu.Content>
</Menu.Root>
```

(`RiEditLine` is the product's own import from `@remixicon/react`; the DS ships only the icons its components draw.)

### Design values

| Component · slot       | Classes                                                                                                                                                                     |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Badge · root, `strong` | `neutral`: `border-bg-inverse bg-bg-inverse text-fg-inverse`; each status tone: `border-status-<tone>-bg-strong bg-status-<tone>-bg-strong text-status-<tone>-fg-on-strong` |
| Badge · root, icons    | `[&>svg]:shrink-0`; `sm`: `[&>svg]:size-3`; `md`: `[&>svg]:size-4`                                                                                                          |
| Badge · dot            | `size-2 shrink-0 rounded-full bg-current`                                                                                                                                   |
| Alert · root, `strong` | as Badge `strong`, same mapping per tone                                                                                                                                    |
| Menu · indicator       | `flex size-4 shrink-0 items-center justify-center transition-transform duration-150 data-[state=open]:rotate-180`                                                           |
| Menu · item, icons     | `[&>svg]:size-4 [&>svg]:shrink-0`                                                                                                                                           |

Everything else keeps its current classes. The border in the strong look takes the background's color, so the box keeps its size between `soft` and `strong`. Badge's `gap-1` spaces the dot and an icon from the text; Menu items keep `gap-2`. `[&>svg]:` is a selector variant, not an arbitrary value: the sizes are spacing tokens.

### Artboard content and placement

- **Chrome**: as spec 0009 (template read with `get_jsx` at the baseline), eyebrow `Components / 17`, title `Icons & Emphasis`, description "The DS icon set (Remix Icon) and the strong look for status.", snippet `import { Badge, Alert, Menu } from '@renonreis/triquetra';`.
- **Sections**:
  - `Icons`: the eight icons at their box sizes (16 and 20 px), `fg.default`, each with its name as caption.
  - `Badge`: two rows, `soft` and `strong`, five tones each, `md`, label = tone name; a third row with `strong` `negative` with dot ("Failed"), `strong` `informative` with an `information-line` icon ("Info"), and `soft` `neutral` `sm` with dot ("Draft").
  - `Alert`: five `strong` alerts (one per tone) with indicator, title and description, copy as in spec 0006's tone stories.
  - `Menu`: a closed trigger (`Button` `neutral` `md`, "Actions" plus the indicator) and the same trigger open (indicator turned 180°) with a two item list whose items have a 16 px icon (`check-line`, `close-line`).
  - `Props`: `emphasis` · `'soft' | 'strong'` · `'soft'`; `dot` · `boolean` · `false`; `Menu.Indicator` · part · none.
- **Measured values**: Button, Badge `soft`, Alert `soft` and Menu read from their stories on `main` at the design SHA, light and dark; the strong colors come from _Design values_ and _Tokens_.
- **Placement**: light at world y 0, 80 px right of the rightmost artboard at y 0 (Menu today, at x 19760, 1440 wide, so x 21280); dark under it on the dark row, as spec 0009. Existing artboards never move and are never edited.

### Stories and tests

- **Badge**: new visual stories `Strong` (five tones, `md` and `sm`), `Dot` (soft and strong) and `WithIcon`; tests for `emphasis` classes per tone, `dot` (`aria-hidden`, before the text), icon sizing, `axe` for strong tones.
- **Alert**: new visual story `Strong` (five tones); tests for `emphasis` and the icon per tone (`data-icon` and path); `axe` for each strong tone.
- **Menu**: new visual story `WithIcons` (open, indicator and item icons, opened as a pointer opens it, as spec 0009); tests for `Indicator` (ref, props, default icon, `aria-hidden`, `data-state` open and closed, children replace the icon), item icon sizing, `axe` open.
- **Icons**: `icons.test.ts` (path data equal to the pinned SVGs; every icon `aria-hidden`, `focusable="false"`, `fill="currentColor"`); Select, Checkbox, Dialog, Popover and Alert tests keep passing unchanged except for checks of the old path data.

## Build plan

Tracer Bullet with design first.

1. Spec PR (this spec, scope row), merged, satisfies **AC-1** (1)
2. Tokens PR: the eight tokens per mode, the four contrast pairs, `minor` changeset, merged; then the token sync to Paper, satisfies **AC-1** (2), **AC-2**, **AC-3**
3. Code PR A: `remixicon` dev dependency, `src/icons/`, its test, the icon swap in five components, the changed baselines reviewed, `Foundations/Icons` page and credit, `patch` changeset, satisfies **AC-4** to **AC-6**, **AC-11** (PR A), **AC-13**, **AC-14**
4. Paper run: baseline, write plan approval, pilot light, review, dark, design review, scope audit, close; docs PR with the ledger summary, satisfies **AC-1** (3), **AC-10**
5. Code PR B: `emphasis`, `dot`, icon sizing and `Menu.Indicator`, stories, tests, new baselines, parity with negative control, `minor` changeset, satisfies **AC-7** to **AC-9**, **AC-11** (PR B), **AC-12**, **AC-13**

PR A does not depend on the tokens or the Paper run and may go before step 2.

## Consequences

**Positive**:

- One icon set for the DS and the products, from a maintained library with 3,000+ icons in the same style.
- No runtime dependency, no icon code shipped beyond the eight icons used; the test catches any drift from the pinned source.
- A strong status look with AA contrast in both modes, on the same ladder as the primary action.
- Unblocks three follow ups: Badge's icon or dot (spec 0005), Alert's icon set (spec 0006), Menu's chevron and item icons (spec 0009).

**Negative / tradeoffs**:

- The existing Paper artboards of Select, Checkbox, Dialog, Popover and Alert keep the old hand drawn icons until the artboard retrofit (Deferred); `Icons & Emphasis` is the reference for the new icons meanwhile.
- Remix's line icons are 2 px strokes on a 24 px grid: at 16 px they read about 1.33 px thick, a little lighter than today's 2 px strokes on Select and Dialog, and a little heavier than Alert's 1.5 px at 20 px.
- Products that want more icons add `@remixicon/react` (or the SVGs) themselves; the DS does not re-export the set (Remix Icon License, section 3.2).
- `[&>svg]:` sizing applies only to a direct `svg` child; an icon wrapped in another element keeps its own size.

**Neutral**:

- Button's spinner stays hand drawn: it is a progress indicator with a track, which Remix does not have.
- Menu shortcut text is not part of this spec: it needs no icon, and it waits for a product that needs it (`aria-keyshortcuts`, platform symbols).

## Follow-up

- [ ] Retrofit of the existing artboards (Deferred): redraw the icons of Select, Checkbox, Dialog, Popover and Alert in Paper with the Remix paths
- [ ] Menu shortcut text, when a product needs it
- [x] When PR B merges, tick the follow ups this spec closes: spec 0005's "Icon or dot part" and solid look, spec 0006's "Replace the inline icons" and "Solid look", and spec 0009's trigger chevron and item icons (its shortcut text stays open)
- [x] Strong look and Alert icons for the `notice` and `highlight` tones: shipped on 2026-12-26 with `megaphone-line` and `star-line` ([spec 0010](../0010-brand-palette/index.md))

## Rationale

Reasoning and options: see [rationale.md](rationale.md).
