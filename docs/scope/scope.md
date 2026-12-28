# Scope: Triquetra Design System

A React design system (DTCG tokens, accessible components on Ark UI, Storybook docs) published as `@renonreis/triquetra`. It is an engine for new products, first of all the maintainer's own: each one starts with the components ready. A new brand comes in through the tokens, with zero or very few adjustments to the components. A product or a team that needs its own path can start another design system from this one.

**Build approach:** Tracer Bullet (each slice goes through every layer, working: tokens → component → stories and tests → visual baselines → changeset).
**Workflow:** a feature with a real decision gets a spec in `docs/specs/` first; a feature you already know how to build goes straight to code, but a new component always gets one (_When to add a component_ in `AGENTS.md`). A feature closes `done` when its acceptance criteria are verified and tested and CI is green.

_These are recommendations to keep your build orderly, not requirements. Skip anything that does not fit. You decide when a feature is `done`._

One scope for the whole monorepo: `apps/storybook` and `apps/sample` exist only to document and prove `packages/react`, so they are not separate products.

## At a glance

| #   | Feature                                                         | Phase    | Status      |
| --- | --------------------------------------------------------------- | -------- | ----------- |
| A   | Token pipeline (Brand × Theme × Mode)                           | Existing | existing    |
| B   | Base components (Button, Input, Card, Field, Dialog)            | Existing | existing    |
| C   | Form and navigation components (Checkbox, Switch, Select, Tabs) | Existing | existing    |
| D   | Storybook docs and PR previews                                  | Existing | existing    |
| E   | Next.js sample app                                              | Existing | existing    |
| F   | Quality gates (CI, a11y, contrast, visual, packed tarball)      | Existing | existing    |
| G   | Release pipeline (Changesets, GitHub Packages)                  | Existing | existing    |
| H   | AI review gate (Pullfrog)                                       | Existing | existing    |
| 1   | UI foundation: token contract and Paper parity                  | Slice 1  | done        |
| 2   | Paper artboards for Checkbox, Switch, Select, Tabs              | Slice 1  | done        |
| 3   | Next components                                                 | Slice 2  | done        |
| 4   | Textarea                                                        | Slice 2  | done        |
| 5   | Radio Group                                                     | Slice 2  | done        |
| 6   | Badge                                                           | Slice 2  | done        |
| 7   | Alert                                                           | Slice 2  | done        |
| 8   | Tooltip                                                         | Slice 2  | done        |
| 9   | Popover                                                         | Slice 3  | done        |
| 10  | Menu                                                            | Slice 3  | done        |
| 11  | Brand palette (Estudo C)                                        | Slice 4  | done        |
| 12  | Icons (Remix Icon) and status emphasis                          | Slice 5  | done        |
| 13  | Paper components linked to code: pilot (Badge, Button)          | Slice 6  | done        |
| 14  | Paper components: catalog rollout and retirement                | Slice 6  | dropped     |
| 15  | Notice and highlight roles (tokens, Badge, Alert)               | Slice 7  | done        |
| 16  | Layout components (Flex, Grid, Container, Box)                  | Slice 8  | done        |
| 17  | Text and Heading                                                | Slice 9  | done        |
| 18  | Toast                                                           | Slice 10 | in-progress |
| 19  | Link                                                            | Slice 11 | done        |

## Already built

### A. Token pipeline (Brand × Theme × Mode) · existing

DTCG 2025.10 source in `packages/react/tokens/` (primitives, brands `triquetra` and `aesquina`, themes `default` and `aesquina` in light and dark), compiled by Style Dictionary into CSS variables, a Tailwind v4 `@theme` and `tokens.json`, with build time validation and WCAG contrast tests. Geist Sans, the font of `triquetra`, ships with the package. code in `packages/react/tokens/`, `packages/react/scripts/`

### B. Base components (Button, Input, Card, Field, Dialog) · existing

Ark UI based, styled through `tv()` with semantic utilities only, each with behavior and axe tests, stories in light and dark, and visual baselines. code in `packages/react/src/components/`

### C. Form and navigation components (Checkbox, Switch, Select, Tabs) · existing

Same conventions as B, released in 0.4.0. Drawn in Paper, light and dark (feature 2, spec 0002). code in `packages/react/src/components/`

### D. Storybook docs and PR previews · existing

Storybook is the dev environment and the docs site: token foundations, a story per variant and state, a page with what each component has, previews per PR on Cloudflare Pages, `main` on triquetra.renon.dev. code in `apps/storybook/`

### E. Next.js sample app · existing

App Router consumer that proves SSR and RSC use (`'use client'` bundle), with Playwright smoke tests in light and dark. code in `apps/sample/`

### F. Quality gates (CI, a11y, contrast, visual, packed tarball) · existing

Required checks on `main`: lint and typecheck, unit and token tests, Storybook accessibility, visual regression and high contrast in the Playwright Docker image, build. Also the sample app and the packed tarball (publint, attw, clean Vite and Next.js apps). A PR that changes tokens gets a comment with each value before and after. code in `.github/workflows/ci.yml`, `tests/package/`

### G. Release pipeline (Changesets, GitHub Packages) · existing

Pending changesets open a `chore: release` PR through a GitHub App token; merging it publishes to GitHub Packages. code in `.github/workflows/release.yml`, `.changeset/`

### H. AI review gate (Pullfrog) · existing

Pullfrog (Claude Opus) reviews PRs against `.github/pullfrog/review.md`. Paused since 2026-11-19 to save tokens; only the maintainer turns it back on. code in `.github/workflows/pullfrog.yml`, `.github/pullfrog/`

## Slice 1: UI foundation

### 1. UI foundation: token contract and Paper parity · done

Write down that `packages/react/tokens/` is the source of truth for tokens and Paper is a consumer, and fix the contract a future token manager (a separate product) will read and write. Then bring the Paper file in line with it, since Paper today mirrors only part of the code: light mode only, no `brand.color.primary` or `brand.color.informative` roles (informative status points at secondary), no shadow, motion or container tokens, no `font.family.heading`, `space.0` or `radius.none`, and a stray `--untitled` token.
**Done when:** a spec records the token source of truth, the token contract (paths, naming, brand and theme axes, what the build validates) and how tokens reach Paper until the manager exists; every semantic token in the code has a matching Paper variable in both modes (or a recorded reason why not); a repeatable parity check reports drift between the code and Paper.

- [x] Design it (spec)
- [x] Build it
  - [x] Thin thread: color payload and diff against the live Paper export, read only (AC-3, AC-4, AC-5)
  - [x] Full payload for every mapped type, with payload and diff tests (AC-3, AC-4, AC-5)
  - [x] Token contract: schema, checker and contract test (AC-1, AC-2)
  - [x] AGENTS.md: contract, Paper token exception, sync procedure (AC-2, AC-7, AC-9)
  - [x] First Paper sync after merge, diff clean (AC-6, AC-7, AC-8): `main` 8c38be0 synced 2026-11-20, before export in the spec folder
- [x] Verify it
- [x] Test it

Spec [0001](../specs/0001-token-contract-paper-parity/index.md) · code in `packages/react/scripts/`, `packages/react/tokens/`

### 2. Paper artboards for Checkbox, Switch, Select, Tabs · done

Paper is the source of component design, but these four shipped without artboards. An agent draws them from the code under spec 0002 (only an approved artboard run writes to Paper); then the code is checked against them.
**Done when:** each of the four has a Paper artboard with every variant and state its stories cover, in light and dark, and any difference from the shipped component is either fixed in code (with a changeset) or recorded as a design change.

- [x] Design it (spec)
- [x] Build it
  - [x] Docs PR: Paper artboards exception in AGENTS.md, spec 0001 invariant and this feature's text reconciled (AC-1)
  - [x] Baseline, Storybook measurement and write plan approval (AC-5, AC-8)
  - [x] Pilot: Checkbox light, then Checkbox dark, with parity table (AC-2 to AC-6)
  - [x] Switch, Select, Tabs in light and dark, with parity tables (AC-2 to AC-6)
  - [x] Every difference resolved, then scope audit (AC-7, AC-8)
- [x] Verify it
- [x] Test it (not applicable: docs and Paper only, no code to test; the parity tables and negative controls are the checks)

Spec [0002](../specs/0002-paper-component-artboards/index.md)

## Slice 2: Catalog growth

### 3. Next components · done

Grow the catalog one component per PR, each designed in Paper first, then built end to end (Tracer Bullet). Picked on 2026-11-20: finish forms and feedback first, simplest first, and Tooltip last because it sets the floating pattern (positioning, portal). Slice 2 starts after feature 2 is `done`, so the Paper artboard procedure from spec 0002 is proven first.
**Done when:** features 4 to 8 are enrolled and ordered.

- [x] Pick and order the components

Each component below is designed in Paper first: an agent drafts its artboard with tokens under the spec 0002 rules, you approve it, and the code follows it. Each adds a public export (`minor` changeset).
**Done when** (for each): the component has a Paper artboard in light and dark, the component, stories in light and dark, axe tests, visual baselines and a `minor` changeset.

### 4. Textarea · done

A multi line text field that matches Input and works inside Field (label, helper, error).

- [x] Design it (spec)
- [x] Build it
  - [x] Docs PR: design first variant of the Paper artboards rule in AGENTS.md (AC-1)
  - [x] Paper run: baseline, write plan approval, pilot light, then dark (AC-1 to AC-4)
  - [ ] Design review of both artboards, scope audit, close and ledger summary (AC-5)
  - [x] Code PR: component, Field.Textarea, stories, tests, baselines, parity and changeset (AC-6 to AC-13)
- [x] Verify it
- [x] Test it

Spec [0003](../specs/0003-textarea/index.md) · code in `packages/react/src/components/textarea/`

### 5. Radio Group · done

A single choice group on Ark's Radio Group, the counterpart of the Checkbox group. It is named by its own label (Ark's radio group reads Fieldset, not Field); group helper and error text wait for the Fieldset item in Deferred.

- [x] Design it (spec)
- [x] Build it
  - [x] Paper run: baseline with JSX hashes, write plan approval, pilot light, then dark (AC-1 to AC-4)
  - [ ] Design review of both artboards, scope audit, close and ledger summary (AC-5)
  - [x] Code PR: component, stories, tests, baselines, parity and changeset (AC-6 to AC-12)
- [x] Verify it
- [x] Test it

Spec [0004](../specs/0004-radio-group/index.md) · code in `packages/react/src/components/radio-group/`

### 6. Badge · done

A small static label for status and counts, using the status color roles. Five tones (neutral plus the four status roles), soft look with a border, pill shape, sizes `sm` and `md`, static (no focus, no role). Solid look, icons and interactive tags are follow ups in the spec.

- [x] Design it (spec)
- [ ] Build it
  - [x] Paper run: baseline with JSX and PNG hashes, write plan approval, pilot light, then dark (AC-1 to AC-4)
  - [ ] Design review of both artboards, scope audit, close and ledger summary (AC-5)
  - [x] Code PR: component, stories, tests, baselines, parity and changeset (AC-6 to AC-12)
- [x] Verify it
- [x] Test it

Spec [0005](../specs/0005-badge/index.md) · code in `packages/react/src/components/badge/`

### 7. Alert · done

An inline message with a status, title, description and optional icon. Compound parts (`Root`, `Indicator`, `Content`, `Title`, `Description`, `Actions`), Badge's five tones (default `informative`), soft look with a border, built in tone icons, no default role (the caller passes `status` or `alert` for a message inserted later). `Alert.Actions` holds one or two buttons under the description (added on 2026-12-27). A close button is a follow up in the spec.

- [x] Design it (spec)
- [ ] Build it
  - [x] Paper run: baseline with JSX and PNG hashes, write plan approval, pilot light, then dark (AC-1 to AC-4)
  - [ ] Design review of both artboards, scope audit, close and ledger summary (AC-5)
  - [x] Code PR: component, stories, tests, baselines, parity and changeset (AC-6 to AC-12)
- [x] Verify it
- [x] Test it

Spec [0006](../specs/0006-alert/index.md) · code in `packages/react/src/components/alert/`

### 8. Tooltip · done

A short hint on hover and focus, on Ark's Tooltip. The first floating component, so its spec also sets the positioning and portal pattern later overlays reuse. Compound parts (`Root`, `Trigger`, `Content`), inverse surface, top placement, Ark's delays, hoverable content, no arrow, shadow or animation. The spec's _Overlay pattern_ (portal in `Content`, mount only while open, default positioning merged under the caller's, one `z-50` layer) is the rule later overlays follow. Arrow, overlay motion and a z index scale are follow ups in the spec.

- [x] Design it (spec)
- [ ] Build it
  - [x] Paper run: baseline with JSX and PNG hashes, Button and line count measurement, write plan approval, pilot light, then dark (AC-1 to AC-4)
  - [ ] Design review of both artboards, scope audit, close and ledger summary (AC-5)
  - [x] Code PR: component, stories, tests, baselines, parity and changeset (AC-6 to AC-12)
- [x] Verify it
- [x] Test it

Spec [0007](../specs/0007-tooltip/index.md) · code in `packages/react/src/components/tooltip/`

## Slice 3: Overlays

Picked on 2026-11-21: the two overlays the catalog misses most, built on the _Overlay pattern_ of spec 0007 so it is proven on interactive surfaces (focus moves into the overlay, keyboard navigation). Popover first because it is the plain interactive surface Menu builds on. Each is designed in Paper first, then built end to end, and adds a public export (`minor` changeset).
**Done when** (for each): the component has a Paper artboard in light and dark, the component, stories in light and dark, axe tests, visual baselines and a `minor` changeset.

### 9. Popover · done

A floating panel opened by a trigger click that holds interactive content (text, links, a small form), on Ark's Popover with the Select surface. It settles focus handling, close behavior and sizing that later overlays reuse.
**Done when:** a click on the trigger opens the panel next to it, focus moves in and returns to the trigger on close, Escape and an outside click close it, and it works in light and dark with axe passing.

- [x] Design it (spec)
- [x] Build it
  - [x] Paper run: baseline with JSX and PNG hashes, Button and Field measurement, write plan approval, pilot light, then dark (AC-1 to AC-4)
  - [x] Design review of both artboards, scope audit, close and ledger summary (AC-5)
  - [x] Code PR: component, stories, tests, baselines, parity and changeset (AC-6 to AC-14)
- [x] Verify it
- [x] Test it

Spec [0008](../specs/0008-popover/index.md) · code in `packages/react/src/components/popover/`

### 10. Menu · done

A list of actions opened from a button, on Ark's Menu: items, separators, groups and disabled items, with full keyboard navigation and typeahead from Ark.
**Done when:** the trigger opens the menu, arrow keys move between items, Enter runs an item and closes the menu, disabled items are skipped, and it works in light and dark with axe passing.

- [x] Design it (spec)
- [x] Build it
  - [x] Paper run: baseline with JSX and PNG hashes, Button measurement, write plan approval, pilot light, then dark (AC-1 to AC-4)
  - [x] Design review of both artboards, scope audit, close and ledger summary (AC-5)
  - [x] Code PR: component, stories, tests, baselines, parity and changeset (AC-6 to AC-14)
- [x] Verify it
- [x] Test it

Spec [0009](../specs/0009-menu/index.md) · code in `packages/react/src/components/menu/`

## Slice 4: Brand

### 11. Brand palette (Estudo C) · done

Move the color primitives to the Estudo C palette, built on the brand's own colors, and map `primary` to blue and `secondary` to orange, so components, Storybook and Paper show the brand.
**Done when:** the primitives, brand roles and light and dark mappings match spec 0010, every contrast pair passes, the visual baselines are regenerated and reviewed, a `minor` changeset is in, and Paper is synced to `main`.

- [x] Design it (spec)
- [x] Build it
  - [x] Tokens PR: primitives, roles, mappings, round trip test, baselines and changeset (AC-1 to AC-10)
  - [x] Token sync after the merge, diff clean (AC-11): `main` 0e37ef1 synced 2026-12-16
- [x] Verify it
- [x] Test it

Spec [0010](../specs/0010-brand-palette/index.md) · study in `docs/studies/palette-brand-ref/` · code in `packages/react/tokens/`

## Slice 5: Icons and emphasis

Picked on 2026-12-18: Remix Icon becomes the DS icon set, and status gets a strong look. Closes the icon and solid look follow ups of Badge, Alert and Menu.

### 12. Icons (Remix Icon) and status emphasis · done

Replace the hand drawn icons with Remix Icon line icons (copied from a pinned dev dependency, no runtime dependency), add `status.<tone>.bg-strong` and `fg-on-strong` tokens and an `emphasis` look on Badge and Alert, a dot and icon sizing on Badge, and `Menu.Indicator` with item icon sizing.
**Done when:** the components draw Remix icons, the strong look passes contrast in light and dark, Paper shows the new look and icons on its own artboards, and parity is measured.

- [x] Design it (spec)
- [x] Build it
  - [x] Tokens PR and token sync (AC-2, AC-3)
  - [x] Code PR A: icon swap, `Foundations/Icons`, credit (AC-4 to AC-6, AC-14)
  - [x] Paper run: `Icons & Emphasis` light and dark, design review, close (AC-10)
  - [x] Code PR B: `emphasis`, `dot`, `Menu.Indicator`, icon sizing, parity (AC-7 to AC-9, AC-12)
- [x] Verify it ([verify.md](../specs/0011-icons-status-emphasis/verify.md))
- [x] Test it

Spec [0011](../specs/0011-icons-status-emphasis/index.md) · code in `packages/react/src/icons/` and the Badge, Alert and Menu folders

## Slice 6: Paper components

Picked on 2026-12-18, after Paper launched components (public beta): one Paper definition per DS component, props equal to the code's plus design only `state` and `mode`, linked to the export at a `main` commit, documentation rebuilt from instances on a new `Library` page, and a component sync at each release (decided 2026-12-18; it was after each merge).

### 13. Paper components linked to code: pilot (Badge, Button) · done

Set the rules and the sync for Paper components, then make Badge and Button components linked to their exports, with documentation chrome as components and four `Library` artboards built from instances.
**Done when:** both components are linked and in the registry, their code passes the binding audit, their API and parity tables match in light and dark, the artboards carry no overrides, and the scope audit shows nothing else changed.

- [x] Design it (spec)
- [x] Build it
  - [x] Docs PR: spec, `AGENTS.md`, spec 0001 invariant, scope (AC-1)
  - [x] Paper run: baseline, write plan approval, Badge pilot and review, then Button, both modes (AC-2 to AC-10)
  - [x] Review, scope audit, sync rehearsal, close; docs PR with ledger, registry, API and parity tables (AC-10 to AC-12)
- [x] Verify it ([verify.md](../specs/0012-paper-components/verify.md))
- [x] Test it: no code changes in this feature; the parity tables and the saved component exports are the proof (the API drift check is deferred)

Spec [0012](../specs/0012-paper-components/index.md)

### 14. Paper components: catalog rollout and retirement · dropped

**Dropped on 2026-12-26.** The rollout runs finished, with the 16 exported components in the registry, and then the maintainer stopped the component mirror (_Retirement_ in [spec 0012](../specs/0012-paper-components/index.md)). Paper keeps only the tokens in step with the code (feature 1). The drawn `Components` page is not archived. The original goal follows, for history.

Every other DS component as a linked Paper component with `Library` artboards: controls (Input, Textarea, Checkbox, Switch, Radio Group), compositions with slots (Field, Card, Alert, Tabs), then overlays in a fixed open state (Tooltip, Popover, Select, Dialog, Menu). Then the drawn `Components` page is renamed `Archive · Drawn artboards` and moved after a divider; nothing is deleted.
**Done when:** every exported component is in the registry with matching parity in light and dark, and the drawn page is archived with the maintainer's approval.

- [x] Design it (spec): compound parts and their links, slot design per composition, overlay states ([spec 0013](../specs/0013-paper-catalog-rollout/index.md))
- [ ] Build it
- [ ] Verify it
- [ ] Test it

## Slice 7: Status roles

### 15. Notice and highlight roles · done

Add the two roles spec 0010 had left for later: `notice` (orange) for announcements and maintenance advisories, and `highlight` (purple) for featured content and upsells. Each one gets its `color.status` colors and a tone on Badge and Alert, soft and strong, with its own Alert icon (a megaphone and a star).
**Done when:** every contrast pair passes in light and dark, the maintainer approves the look and the icons, the visual baselines are reviewed and a `minor` changeset is in. Paper follows at the release, through the token sync.

- [x] Design it (spec): an amendment to spec 0010, approved with the look on 2026-12-26
- [x] Build it
- [x] Verify it
- [x] Test it

Spec [0010](../specs/0010-brand-palette/index.md) · code in `packages/react/tokens/` and the Badge and Alert folders

## Slice 8: Layout

### 16. Layout components · done

Put the other components in place: `Flex` for a row or a column, `Grid` for columns, `Container` for the width of a page and `Box` for one block inside the others. Almost every value may change with the width of the screen. They only write classes, so they work on a page that comes from the server under a strict Content Security Policy, and in an app without Tailwind. The first product that needs them is a public site rendered on the server.
**Done when:** the four components work at every width in a browser, no `style` reaches the HTML of the server, `apps/sample` is laid out only with them, the visual baselines are reviewed and a `minor` changeset is in. Paper gets the new token, the width of a page, at the release, through the token sync.

- [x] Design it (spec): the maintainer confirmed the proposal and its API on 2026-12-28
- [x] Build it
- [x] Verify it ([verify.md](../specs/0014-layout-components/verify.md))
- [x] Test it

Spec [0014](../specs/0014-layout-components/index.md) · code in `packages/react/src/responsive.ts` and the Flex, Grid, Container and Box folders

## Slice 9: Text

### 17. Text and Heading · done

The titles and the texts of a page, in the sizes, the weights and the colors of the theme. `Heading` asks for the level, and takes the font, the weight and the lines from the theme. `Text` keeps from what is around it all it does not get. Each size also brings the space between its letters, a new token, which the `aesquina` theme closes in large titles. The first product that needs them is the one of feature 16.
**Done when:** both work at every width in a browser, in a theme where the space between the letters is not zero too, no `style` reaches the HTML of the server, `apps/sample` writes its titles and texts with them, no image of another component changes, and a `minor` changeset is in. Paper gets the new tokens at the release, through the token sync.

- [x] Design it (spec): the maintainer confirmed the API and the changes to the `aesquina` theme on 2026-12-28
- [x] Build it
- [x] Verify it ([verify.md](../specs/0015-text-heading/verify.md))
- [x] Test it

Spec [0015](../specs/0015-text-heading/index.md) · code in the Text and Heading folders and `packages/react/tokens/`

## Slice 10: Feedback

### 18. Toast · in-progress

A short message on top of the page about something that just happened (issue #30), shown from any place in the code of the app: `success`, `error` or `info`, with one optional action. An error, or a toast with an action, stays until the person closes it.
**Done when:** the acceptance criteria of the spec are verified, the images made by CI are reviewed and committed, and CI is green.

- [x] Design it (spec): the maintainer confirmed the main decisions and then chose this version on 2026-12-28
- [x] Build it
- [ ] Verify it: the images of CI and a screen reader are missing
- [x] Test it

Spec [0016](../specs/0016-toast/index.md) · code in `packages/react/src/components/toast/`

## Slice 11: Links

### 19. Link · done

A link in a text of the page, or on its own. It takes the size and the weight of the text around it, and has the line, what the pointer does and the ring of the keyboard. The line is always there, except in a link on its own that shows it only under the pointer. In the `aesquina` theme, its color is now the one of the text. The first product that needs it is the one of feature 16.
**Done when:** in a browser, in both themes, the line, the ring and the size of what people touch are the ones of the spec, a link with no address looks like a text, the links written by hand are gone, no image of another component changes, and a `minor` changeset is in.

- [x] Design it (spec): the maintainer confirmed what it does and the color of the `aesquina` theme on 2026-12-28
- [x] Build it
- [x] Verify it ([verify.md](../specs/0017-link/verify.md))
- [x] Test it

Spec [0017](../specs/0017-link/index.md) · code in `packages/react/src/components/link/` and `packages/react/tokens/themes/aesquina/`

## Deferred

Out of scope for the current build pass, kept so the plan stays honest. A component here waits for a product that needs it, and a recipe for a second one (_When to add a component_ in `AGENTS.md`).

- **Campaign theme** (e.g. `black-friday`, overrides only; issue #31): the only theme besides `default` is `aesquina`, made for a brand. One for a campaign depends on the maintainer · needs a decision
- **Shadow and motion tokens in Paper** (from spec 0001): technical debt, revisit when Paper supports those token types
- **Fieldset component** (from spec 0004): Fieldset on Ark Fieldset for `Checkbox.Group` and `RadioGroup` (legend, helper, error, required marker) · needs a decision
- **Interactive or removable tag** (from spec 0005): its own component with a focus ring and a remove button · needs a decision
- **Dismissible alert** (from spec 0006): `Alert.CloseTrigger` with an `onDismiss` pattern · needs a decision
- **Overlay follow ups** (from spec 0007): `Tooltip.Arrow` once an arrow size token exists, enter and exit motion for every overlay with the `motion.*` tokens, and a z index scale when two overlay layers conflict (today the layer is one token, `z-index.overlay`) · needs a decision
- **Menu follow ups** (from spec 0009): checkbox and radio items, submenus and the context menu trigger; shortcut text (the trigger chevron and item icons move to feature 12, and the destructive item tone is done) · needs a decision
- **Ready-made blocks** (from spec 0014): a form, a list with filters and the header of a page. They are recipes made of our components, so they stay in the product until a second one needs them
- **A weight between `regular` and `medium`** (from spec 0015): in the `aesquina` theme, `medium` is already 600, so a text has nothing between 400 and 600. A theme can only change the weights that exist, so this is a new token · needs a decision
- **Toast follow ups** (from spec 0016): the `warning` type, a toast that follows a request while it runs, another corner, and reaching a toast with the keyboard while a `Dialog` is open · needs a decision
- **Link in the color of the text around it** (from spec 0017): for a `strong` `Alert` or another background with a color, where neither tone can be read. Until then, a `Button` goes there · needs a decision
- **Right-to-left languages**: with only `dir="rtl"` on `<html>`, the disc of a checked `Switch` leaves its track, because Ark writes `dir="ltr"` on each component unless the app uses its `LocaleProvider`. The other components were not checked · needs a decision
- **Token manager**: a separate product in the portfolio, not this repo; Triquetra only keeps the contract it consumes (feature 1)

## Legend

**The decision box.** Every feature carries exactly one, the sub task whose label ends with `(spec)`. It is ticked when the spec is captured; every other box is an execution box.

- **Next step** = the first unticked box (a tracked milestone).
- **needs a decision** = write the spec first; otherwise straight to code. The tag drops once the spec is captured.
- **Atomic build tasks live in the spec's `## Build plan`, not here**: the scope carries only the milestone rollup.
- **Status** `planned` → `in-progress` → `done`, plus `existing` (built before this plan, left as is) and `dropped` (de-scoped, kept for history).
- **Pointer line** (`spec <n> · code in <path>`): the spec link, added when the spec is captured, and the code path, added when the code lands.
