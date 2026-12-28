# AGENTS.md — Triquetra Design System

Triquetra is a React design system: design tokens, accessible components, and their documentation. It is a **pnpm + Turborepo monorepo**: `packages/*` are published, `apps/*` are private. The name comes from the triquetra knot: three interlaced arcs for design, technology and product in one continuous loop.

> Status: **pilot / bootstrapping**. Some commands below may not exist yet. If a command is missing, check `package.json` before inventing an alternative, and update this file in the same PR that adds or changes a script.

## Stack

- **Build:** Vite (library mode) + TypeScript (strict)
- **Styling:** Tailwind CSS v4 (CSS-first config) + `tailwind-variants` (`tv()`)
- **Primitives:** [Ark UI](https://ark-ui.com) (`@ark-ui/react`), headless, styled with Tailwind via `data-*` state attributes
- **Tokens:** W3C DTCG format ([2025.10](https://www.designtokens.org/tr/2025.10/format/)), compiled to CSS custom properties and a Tailwind `@theme`
- **Docs and dev environment:** Storybook (Vite builder)
- **Tests:** Vitest + Testing Library + axe (unit/a11y); Playwright (visual regression)
- **Releases:** Changesets
- **Package manager:** pnpm 12, pinned in `packageManager` and run through Corepack (do not use npm or yarn, and do not commit other lockfiles). Native build scripts must be allowed in `pnpm-workspace.yaml` (`allowBuilds`).
- **Runtime:** Node 24 (`.nvmrc`), `>=22.22` minimum
- **Monorepo:** pnpm workspaces (`pnpm-workspace.yaml`) + Turborepo (`turbo.json`). Run tasks from the root; Turborepo builds dependencies first (`^build`) and caches results.
- **Packages:** `@renonreis/triquetra` (`packages/react`), published to GitHub Packages (`.npmrc` maps the `@renonreis` scope). Consumers import components from `@renonreis/triquetra` and styles from `@renonreis/triquetra/styles.css`.

## Build approach

**Tracer Bullet** (each slice goes through every layer, working: tokens → component → stories and tests → visual baselines → changeset). Set in `docs/scope/scope.md`.

## Design sources

- **Tokens:** `packages/react/tokens/` (DTCG JSON) is the source of truth. Paper consumes them; it never defines them. A separate token manager product (not in this repo) will later distribute these tokens to Paper and to each DS or brand.
- **Component design:** the code and its Storybook stories are the source. When the maintainer designs something in the [Paper file](https://app.paper.design/file/01M7R4TP595GEKCEE8SHQCTJMX/p-2-0) first, the approved artboard is the source for that change: read exact values with the Paper MCP (`get_computed_styles`, `get_jsx`), never from screenshots. Agents never write to the Paper file, with three exceptions, each after approval: the token sync below (tokens only), the Paper artboards run below (new component artboards only) and the Brand page (see _Brand_).

## Brand

- Names: **Triquetra Design System** (full) and **Triquetra DS** (short).
- `assets/brand/` is the source of truth for the logo files; `assets/icon.svg` is the favicon and repository icon. The rules (versions, sizes, clear space, colors) live in the Storybook guide, `apps/storybook/src/brand/guide.mdx`. Don't redraw, recolor or distort the logo.
- The logo uses palette primitives as fixed hex values. A palette change doesn't change the logo: that is a separate maintainer decision.
- Paper mirrors the brand on the **Brand** page of the design file. Agents write there, or swap the logo on the Cover, only when the maintainer asks for it; tokens and other artboards stay off limits.

## Workflow

- Scope: `docs/scope/scope.md`. Specs: `docs/specs/NNNN-title.md`. Read both before building a feature.
- A feature with a real decision gets a spec first, confirmed by the maintainer. A feature you already know how to build can skip it, but a new component can't (_When to add a component_).
- A feature is `done` when its spec's acceptance criteria are checked (the spec's `verify.md`), its tests cover the durable ones and CI is green.

## Git

- integration: on
- branch prefix: feat/
- commit: per-milestone
- autonomy: full

## Setup commands

```bash
pnpm install            # install deps (also builds the tokens via `prepare`)
pnpm dev                # Storybook on http://localhost:6006 (main dev environment)
pnpm dev:sample         # Next.js sample app on http://localhost:3000
pnpm build              # every package: tokens + JS (Vite) + types (tsc) + CSS (Tailwind CLI) → packages/*/dist/
pnpm build-storybook    # static Storybook → apps/storybook/storybook-static/
pnpm --filter @renonreis/triquetra tokens:build   # compile tokens/ → src/styles/generated/
pnpm --filter @renonreis/triquetra tokens:diff [commit]   # what changes in the tokens since the last release, or since a commit
pnpm --filter @renonreis/triquetra tokens:paper:diff <export.json>   # compare tokens with a Paper export (0 ok, 1 drift, 2 error)
```

## Verification commands (run before every commit)

```bash
pnpm lint               # ESLint (incl. jsx-a11y and storybook plugins) + Prettier check
pnpm typecheck          # turbo: tsc --noEmit in every workspace
pnpm test               # turbo: unit + axe + contrast (packages/react) and stories in light/dark (apps/storybook)
pnpm test:visual:docker # Playwright visual regression in the Playwright Docker image (same as CI)
pnpm test:e2e           # builds apps/sample (Next.js) and runs its Playwright smoke tests
pnpm test:package       # packs the package, runs publint + attw, builds clean Vite and Next.js apps on the tarball
```

CI (`.github/workflows/ci.yml`) runs the same commands. These required checks block the merge into `main`:

| Check                       | Runs                                                                                                     |
| --------------------------- | -------------------------------------------------------------------------------------------------------- |
| `Lint & typecheck`          | `pnpm lint` (builds packages first, for typed lint of apps) + `pnpm typecheck`                           |
| `Unit & token tests`        | `turbo run test --filter=@renonreis/triquetra` (behavior, axe, contrast, published tokens)               |
| `Accessibility (Storybook)` | `turbo run test --filter=@triquetra/storybook` (every story in light and dark, a11y addon in `error`)    |
| `Visual regression`         | `playwright test` in `mcr.microsoft.com/playwright` (`visual` and `visual-brand` stories; high contrast) |
| `Build`                     | `turbo run build build-storybook`                                                                        |

CI also runs `Sample app (Next.js)`, which builds `apps/sample` against the package and runs its smoke tests (hydration, styles, behavior and axe in light and dark), and `Package (packed tarball)`, which runs `pnpm test:package`.

When a pull request changes tokens, `Token changes` comments which ones leave, change and arrive, with each color before and after. On the release PR, the comment sums up everything since the last release.

Don't skip, disable or `.only` tests to get green, and don't lower axe rules.

## Project structure

```
packages/
  react/                          # @renonreis/triquetra (published)
    tokens/                       # source of truth, DTCG JSON (*.tokens.json)
      primitives/                 # `primitive.*`: raw values (palettes 0–900, scales)
      brands/<brand>.tokens.json  # `brand.*`: roles mapped to primitives (same paths in every brand)
      themes/<theme>/
        base.tokens.json          # mode-agnostic semantics (space, radius, size, font, motion, focus width, layer) and component shape
        light.tokens.json         # semantic colors + shadows, light mode
        dark.tokens.json          # semantic colors + shadows, dark mode (same paths as light)
      contrast.test.ts            # measures the contrast pairs the colors declare (WCAG)
      contract.schema.json        # token contract: per file grammar (spec 0001)
      contract.test.ts            # checks every token file against the contract
      published.test.ts           # no token of the last release leaves without notice
      utilities.test.ts           # compiles theme.css: every token gives its utility
    scripts/build-tokens.ts       # Style Dictionary build + validation (Brand × Theme × Mode)
    scripts/token-rules.ts        # rules across the token files (pure), run by the validation
    scripts/token-contrast.ts     # contrast pairs the colors declare (pure): rule and measure
    scripts/token-changes.ts      # compares two versions of the tokens (pure): which ones may leave, and the report
    scripts/token-history.ts      # finds the last release and reads its token files, from git
    scripts/tokens-diff.ts        # CLI: the report of token-changes.ts, which CI comments on the PR
    scripts/class-rules.ts        # rules for the classes of a component; its test checks every component
    scripts/component-docs.ts     # reads the comments of the components, and the rules they follow
    scripts/component-status.ts   # counts what each component has; its test fails when one is not ready
    scripts/paper-tokens.ts       # Paper payload and diff (pure); paper-tokens-diff.ts is the CLI
    scripts/test-build.ts         # the token build on a copy: with a test brand and theme, or of another commit
    scripts/build-fonts.ts        # copies Geist Sans (@fontsource-variable/geist) and writes fonts.css
    src/
      components/<name>/
        <name>.tsx                # component (wraps Ark UI when a primitive exists)
        <name>.variants.ts        # tv() definition, the only place for class strings
        <name>.stories.tsx        # Storybook stories (run by apps/storybook, also as tests)
        <name>.test.tsx           # behavior + axe tests
        index.ts
      tv.ts                       # `tv()` that knows the names of our tokens
      responsive.ts               # one value per width: picks the classes from the table of a prop
      styles/
        generated/                # tokens.css, theme.css (Tailwind @theme), tokens.json, fonts.css + fonts/. NEVER edit by hand
        index.css                 # Tailwind entry: imports generated tokens + theme
      test/                       # Vitest setup and the axe matcher
      index.ts                    # public API, explicit named exports only
apps/
  storybook/                      # docs + dev environment (private)
    .storybook/                   # config; loads stories from packages/react/src
    src/brand/                    # brand guide and logo stories
    src/foundations/              # token documentation stories
    src/introduction.mdx
    src/component-status.mdx      # what each component has, counted at each build
    tests/docs/                   # Playwright checks on the built docs pages
    tests/preferences/            # Playwright check of every story in high contrast
    tests/tokens/                 # Playwright check of brand, theme and mode, with two of each
    tests/visual/                 # Playwright specs + committed snapshots
    tests/widths/                 # Playwright check of the layout components, Text and Heading at each width, and of Link, with no image
    scripts/visual-docker.sh
  sample/                         # Next.js App Router app consuming the package (private)
    src/app/                      # Server Component page + 'use client' islands
    tests/                        # Playwright smoke tests (run on `next start`)
assets/brand/, assets/icon.svg    # logo files, social image and favicon
tests/package/                    # standalone Vite and Next.js fixtures for `pnpm test:package`
.changeset/                       # Changesets (repo-wide)
turbo.json, pnpm-workspace.yaml, tsconfig.base.json, eslint.config.js (shared)
```

## Design tokens

Hierarchy: **Brand → Theme → Mode (light/dark)**.

1. **Primitive** (`tokens/primitives`, root group `primitive`): raw values, such as `primitive.color.blue.500`. Never emitted as CSS variables. Only brands reference them.
2. **Brand** (`tokens/brands/<brand>.tokens.json`, root group `brand`): roles such as `brand.color.primary.900`, `brand.color.secondary.600`, `brand.color.neutral.*`, `brand.font.family.sans` and `brand.radius.control`. Emitted as `--tq-brand-*` and scoped by `[data-brand]`. Every brand must define exactly the same paths as the default brand.
3. **Semantic** (`tokens/themes/<theme>/`): intent-based, such as `color.bg.surface`, `color.fg.muted`, `color.border.focus`, `color.action.primary.bg`, `radius.control` and `shadow.md`. Semantic tokens reference brand roles, so they are emitted as `var(--tq-brand-…)` and work with any brand. `base` holds mode-agnostic tokens. `light` and `dark` hold colors and shadows.
4. **Component** (`component.<name>` in `base`, sparing): the shape of one component, by the name of its folder, such as `component.button.radius`. It holds only `radius`, an alias to `radius.*` or `primitive.radius.*`, and `height`, one alias per size (`sm`, `md`, `lg`) to `space.*` or `primitive.space.*`; colors stay semantic. The `default` theme points them at the shared tokens, so a theme that changes only `radius.control` still changes `Button`. Add one only when a theme has to change one component and not the others.

For pill buttons, a theme changes `component.button.radius`. Never point `radius.control` at `full`: a Checkbox becomes a circle, like a Radio, and the border of a Textarea cuts its text. With 8 px or more there, the small Checkbox (16 px) is already a circle, so the theme also changes `component.checkbox.radius`, and the focus ring of a Tabs panel cuts its text, so it also changes `component.tabs.radius`.

`Button`, `Input` and `Select` have the same height at each size, so they line up on a row. A theme that changes `component.button.height` undoes that for the size it changes. `aesquina` changes only `lg`, the size for the one goal of a view: next to an `lg` field, its button takes the height of the field with `className="h-12"`.

Themes: `default` is complete and mandatory. Another theme (such as `aesquina`, for the brand of the same name) contains **only overrides** on top of `default`. If it overrides a token in one mode, it must also override it in the other.

Rules:

- Follow DTCG 2025.10:
  - `$value`, `$type`, `$description`, `$extensions` and `$deprecated`
  - aliases written as `{group.token}`
  - structured `color` values in OKLCH (`colorSpace` + `components`, plus a `hex` fallback on primitives)
  - `dimension` and `duration` values as `{ value, unit }`
  - files named `*.tokens.json`
- Naming: lowercase, dot-separated groups in JSON. They become `--tq-<path>` CSS variables, for example `--tq-color-bg-surface`.
- The token build (`tokens:build` in `packages/react`) **fails** when:
  - a file breaks the grammar of `tokens/contract.schema.json`: names, `$` keys, the shape of each value
  - light and dark don't define the same token paths, or give a token another `$type`, `$description`, `$extensions` or `$deprecated`
  - a brand is missing a role, defines an extra one or changes its `$type`
  - another theme defines a token that `default` doesn't have, or gives it another `$type`, `$description`, `$extensions` or `$deprecated` (it may leave out the last three)
  - an alias points to a token that doesn't exist, or back to itself
  - a token points outside the source of its own group (`scripts/token-rules.ts`), such as a semantic color at a `primitive.*` instead of a brand role, or a radius at a spacing primitive
  - a `component.<name>` holds anything other than `radius` and `height`, such as a color
  - a token above the primitives holds a literal value (only `color.bg.overlay` and `shadow.*` may)
  - a mode file holds anything other than colors and shadows
  - a color named after a status role (`status.negative.fg`, `border.negative`) uses another role (`neutral` is allowed)
  - a semantic token has no Tailwind utility (map its group in `NAMESPACES`, `scripts/token-rules.ts`)
  - a color or a shadow has no `$description`, or a token of a scale has none and its group doesn't either
  - a color declares no contrast, or a background that doesn't exist (see below)
- `$description` says when to use the token, in one short sentence, not which color it is.
- Every color of the `default` theme declares in `$extensions` where it is read: `{ "dev.renon.triquetra": { "contrast": { "min": 4.5, "on": ["bg.canvas", "bg.surface"] } } }`. `min` is 4.5 for text and 3 for control borders and focus; `on` takes paths with no `color.` and no braces. A color nobody has to read says why instead: `{ "exempt": "disabled" }` or `{ "exempt": "decorative" }`. In high contrast, a `color.fg.*` with `disabled` becomes the gray of the system. Only the background of another color may declare nothing.
- `packages/react/tokens/contrast.test.ts` measures those pairs (WCAG 2.2 AA) for every brand × theme × mode, always the ones of `default`. When a component puts a color on a new background, add the background to the token. Fix the token, never the minimum.
- To remove a token, first set `$deprecated` on it: `true`, or what to use instead. Not on a group: the build would not pass it to the tokens inside. Consumers get it as `deprecated` in `tokens.json`. After a release with that notice, remove it with a `major` changeset. To rename a token, add the new one and remove the old one this way. `tokens/published.test.ts` compares with the last release and fails otherwise. A token that no release has yet may change freely.
- Runtime selection uses `data-brand`, `data-theme` and `data-mode="light|dark"`, usually all on `<html>`. With no attribute set, the defaults are the default brand, the default theme and `prefers-color-scheme`. A part of the page can switch too:
  - `data-mode` alone switches its mode.
  - To switch its brand or theme, set the three attributes on the same element, and on every element inside it that sets any of them.
  - Dialog, Menu, Popover, Select, Toast and Tooltip open in `body`, so they follow `<html>`, not the part that opens them.
- Tailwind utilities map 1:1 to semantic tokens (`packages/react/src/styles/generated/theme.css`). The default Tailwind theme is disabled (`--*: initial`), so palette classes such as `bg-blue-500` don't exist:

  | Token                        | Utility                |
  | ---------------------------- | ---------------------- |
  | `color.bg.surface`           | `bg-bg-surface`        |
  | `color.fg.muted`             | `text-fg-muted`        |
  | `color.border.strong`        | `border-border-strong` |
  | `color.action.primary.bg`    | `bg-action-primary-bg` |
  | `color.border.focus`         | `ring-border-focus`    |
  | `radius.control`             | `rounded-control`      |
  | `shadow.md`                  | `shadow-md`            |
  | `space.4`                    | `p-4`, `gap-4`… (1rem) |
  | `size.container.md`          | `max-w-md` (28rem)     |
  | `font.size.sm`               | `text-sm`              |
  | `font.letter-spacing.sm`     | `text-sm`, too         |
  | `font.weight.medium`         | `font-medium`          |
  | `font.family.mono`           | `font-mono`            |
  | `font.line-height.tight`     | `leading-tight`        |
  | `motion.duration.fast`       | `duration-fast`        |
  | `motion.easing.standard`     | `ease-standard`        |
  | `border-width.focus`         | `border-focus`         |
  | `z-index.overlay`            | `z-overlay`            |
  | `component.button.radius`    | `rounded-button`       |
  | `component.button.height.lg` | `h-button-lg`          |

- A size brings the space between its letters, so every step of `font.size.*` has one in `font.letter-spacing.*`, also when it is zero: without its own, a small text inside a large title would take the one of the title. `tokens/utilities.test.ts` fails when one is missing.
- After editing tokens, run `pnpm --filter @renonreis/triquetra tokens:build` (`dev`, `test`, `build` and `prepare` already run it). Commit only the source JSON. Generated files are git-ignored.
- **Contract** ([spec 0001](docs/specs/0001-token-contract-paper-parity/index.md)): the token files are the contract a future token manager reads and writes. `tokens/contract.schema.json` holds the per file grammar, and `scripts/token-rules.ts` and `scripts/token-contrast.ts` the rules across files. `validate()` runs them all. Change the schema and the spec together.
- Published entry points:
  - `styles.css`: everything compiled (includes the font)
  - `fonts.css`: `@font-face` for Geist Sans, the sans font of `triquetra` (files in `dist/fonts/`, SIL OFL 1.1). An app with `aesquina` loads Archivo itself
  - `tokens.css`: CSS variables only
  - `theme.css`: the Tailwind v4 `@theme` and the `focus-ring` utility, for apps that use Tailwind themselves
  - `tokens.json`: resolved values, with each token's own `description` and `deprecated`

## Paper token sync

Paper mirrors the tokens of the default brand and theme ([spec 0001](docs/specs/0001-token-contract-paper-parity/index.md)): brand roles, base semantics and light colors under their CSS names, dark colors under the same names plus `-dark` (Paper has no modes). `shadow.*`, `motion.*`, `border-width.*` and `z-index.*` stay in code only until Paper supports those types, and `component.*` because Paper doesn't mirror the components. `tokens:build` writes the payload to `src/styles/generated/paper-tokens.json`.

- **When:** at each release: after the `chore: release` PR is merged, when the release changes `packages/react/tokens/`. Paper follows the last published version, never a branch. On demand, also before a Paper artboards run that needs tokens merged to `main` but not yet released; the run's gate stays the same (Paper equals its pinned base).
- **How** (agent, with the Paper MCP, file `01M7R4TP595GEKCEE8SHQCTJMX`):
  1. On `main` at a known SHA, `get_tokens` (JSON) and save it as the before export.
  2. Run `tokens:paper:diff` on it. Exit 0: done.
  3. Show the maintainer the diff and the planned calls; they pick renames (old → new), deletes, and what to do with type drift.
  4. Pilot batch first (an alias, a color, a font family, a line height), export again and check the diff treats them as equal.
  5. Export again; if Paper changed since approval, start over. Then apply: renames (`set_tokens` `newName`, which keeps artboard bindings), creates (`create_tokens`, payload order), updates (`set_tokens`), approved deletes last. Stop on any error.
  6. Export again: the diff must exit 0. A stopped run restarts from step 1 with a new approval.
- **Never** call a Paper tool that edits nodes, artboards or components during a token sync (only an approved Paper artboards run, below, or requested Brand page work may), and never replay an old plan.

## Paper artboards

No component needs an artboard to ship. When the maintainer asks for one, agents may create **new** component artboards in Paper ([spec 0002](docs/specs/0002-paper-component-artboards/index.md)), drawn from the shipped code (or from a spec, design first) and bound to the Paper tokens, with a light artboard and a `<Component> · Dark` sibling (dark colors use the `-dark` tokens).

- **Scope:** only the Components page (`p-4-0`) of file `01M7R4TP595GEKCEE8SHQCTJMX`, only for a component listed in an accepted spec, and only nodes the run itself created (the run ledger). Existing artboards, other pages and tokens stay off limits; tokens change only through the token sync.
- **Gates, in order:** the spec is accepted, the docs that allow the run are merged, then the maintainer approves a write plan pinned to a `main` SHA and a Paper baseline. No write before all three.
- **Tools:** only `create_artboard`, `write_html`, `update_styles`, `set_text_content`, `duplicate_nodes`, `rename_nodes`, `move_nodes`, `delete_nodes` and `finish_working_on_nodes`, each only on node IDs in the run ledger (for `create_artboard` and `write_html`, a parent in the ledger or the page `p-4-0`). Check the target against the ledger before every call.
- **How:**
  1. Baseline: pin `main` at a SHA, `tokens:paper:diff` on a fresh `get_tokens` export must exit 0, save `get_basic_info` and `get_jsx` of the existing artboards, and measure the code values in Storybook (computed styles, light and dark).
  2. Show the maintainer the write plan (SHA, baseline, artboard content, state inventory, placement, expected calls) and wait for an explicit OK.
  3. Read the baseline again before the first write; if `main` or Paper changed, start over at step 1.
  4. Draw a pilot (one light artboard), audit its token bindings, fill its parity table (a working file, never committed), and wait for the maintainer's review. Read the baseline again before continuing.
  5. Draw the rest, fill a parity table per component the same way and resolve every difference: artboard fixed, `code fix` (own PR with a `patch` changeset), or `design change` / `deviation` (maintainer approval plus a follow up). The result goes in the PR that closes the run, as a summary: how many values were compared, the negative control and each difference with its resolution. Don't paste the full table: most are over GitHub's limit of 65,536 characters.
  6. Scope audit: inventory, `get_jsx` and positions of the existing artboards and `contentHash.tokens` equal the baseline. Then `finish_working_on_nodes` with the run's artboard IDs only (never without IDs).
- **Stops:** on any tool error, timeout or unclear result, stop writing, reconcile read only against the ledger and report. Deleting the run's nodes is its own approved step, only on roots the ledger proves are the run's. A stopped run restarts at step 1 with a new approval.
- **Design first** ([spec 0003](docs/specs/0003-textarea/index.md)): a run may also draw a component before its code exists. Then the rules above change in four places, and only there:
  - Scope and gates: a spec the maintainer confirmed and merged is enough (status `Proposed`), in place of an accepted spec.
  - Step 1: the values come from the spec's design values; states shared with an existing component are measured on that component's stories in Storybook, light and dark.
  - Steps 4 and 5: no parity table yet. Before the scope audit in step 6, the maintainer reviews both artboards; any change is drawn, read back and written into the spec.
  - Parity is measured on the code PR, and its summary goes there. After the run closes, a difference is fixed in code, or in Paper only under a new approved write plan.
- **Never** edit or delete a node the run did not create, write to another page or file, or replay an old plan.

## Paper components (frozen)

Paper mirrors the tokens, not the components. The maintainer stopped the component mirror on 2026-12-26, after the whole catalog was drawn at 0.9.0 ([spec 0012](docs/specs/0012-paper-components/index.md)). The definitions, their links and the `Library` page stay in the Paper file as they are, and nothing keeps them in step with the code.

- The code is the source and Storybook is the documentation. Don't read a component's props, values or states from Paper.
- No component sync at a release, no new definitions, no updates to the [registry](docs/specs/0012-paper-components/registry.md) or to the saved exports.
- Only the maintainer reopens this, for a component they want to design with in Paper. The component rules of spec 0012 then apply to that component alone.

## When to add a component

The catalog grows by need. Before a new component, answer these four questions, in order:

1. **Is it a variation of one we have?** Then add a variant, a size, a tone or a part to it.
2. **Is it a difference of brand or theme?** Then change a token, such as `component.button.radius`.
3. **Can the ones we have compose it?** Then it is a recipe. It lives in the product that needs it, as `danger-zone-card.tsx` does in `apps/sample`, and becomes a component when a second product needs it too. Note it in _Deferred_ (`docs/scope/scope.md`), so the second one finds it.
4. **Which product needs it, and in which screen?** With no answer, it waits in _Deferred_. This repository is public: describe a private product, don't name it.

When the first three are "no", or a second product needs the recipe, and the fourth has an answer, write its spec. It opens with `## Why a component`: the name in code marks, then the four answers as a numbered list.

A component is **ready** when it has that section, tests of its behavior, tests with axe, stories, images and the text that says when to use it. `scripts/component-status.test.ts` fails while something is missing, and the page "Component status" of Storybook says what.

## Component conventions

- Wrap an **Ark UI** primitive when one exists (Field, Dialog, Menu…). Use `ark.<element>` for simple elements. Do not reimplement focus management, keyboard handling or ARIA that Ark already provides.
- All styling goes through `tv()` in `<name>.variants.ts`. Use **semantic token utilities only**: no hex values, no arbitrary values (`bg-[#…]`, `p-[13px]`), no primitive palette classes, no number in `duration-`, `delay-`, `z-` or `outline-`. `scripts/class-rules.test.ts` fails on those and on a class that generates no CSS, such as a token name with a typo.
- A utility with the name of a component, such as `rounded-button` or `h-button-lg`, is for that component only: `scripts/class-rules.test.ts` fails when another one uses it, and `tokens/utilities.test.ts` when its own component doesn't. In the default theme a mix-up looks right, so no image shows it.
- Import `tv` from `src/tv.ts`, never from `tailwind-variants` (ESLint fails): only ours knows the names of the tokens, so a class of the app replaces the one of the component, and that our `text-*` sets no line height, unlike the one of Tailwind, so a `leading-*` stays. `tokens/utilities.test.ts` fails when a new token is missing there.
- **Layout:** `Flex`, `Grid`, `Container` and `Box` put things in place ([spec 0014](docs/specs/0014-layout-components/index.md)). In `apps/sample` and in new stories, use them and not loose classes such as `flex gap-4`: people copy those examples, and an app without Tailwind doesn't have the classes. The parts inside a component keep their classes in `tv()`.
- **Text:** in the same places, a title is a `Heading` and any other text a `Text` ([spec 0015](docs/specs/0015-text-heading/index.md)), not loose classes such as `text-sm text-fg-muted`. A component with a part for the text, such as `Card.Title` or `Field.HelperText`, keeps using it.
- **Links:** in the same places, a link in a text or on its own is a `Link` ([spec 0017](docs/specs/0017-link/index.md)), not loose classes such as `text-fg-link underline`. One that has to stand out like an action is a `Button`, with `asChild` around an `a`.
- **A value per width** (`columns={{ initial: '1', lg: '2' }}`): the prop has a table in `<name>.variants.ts`, with one whole class for each value at each width. Never build a class from parts (`` `${width}:gap-4` ``), because Tailwind doesn't find it, and never write a `style`, which a strict Content Security Policy ignores in the HTML of the server. A new value, or a new step of `space.*` or `font.size.*`, goes into the tables, and `src/responsive.test.tsx` checks each one by its rule: a class in the wrong place exists too, so `class-rules.test.ts` passes.
- **Motion:** a change of color is `duration-fast`, what turns or slides is `duration-normal`, a large surface is `duration-slow`. Don't write `motion-reduce:` or `motion-safe:`: with reduced motion, the tokens are already zero.
- **High contrast** (forced colors): the browser replaces the colors and drops the shadows. A shape that only a background or a shadow draws needs `forced-colors:border`, and a state needs more than a color, such as a thicker border. A disabled text needs only `text-fg-disabled`, which takes the gray of the system. `apps/storybook/tests/preferences` opens every story that way and fails when a shape is gone. It can't guess the states: add a new one to its list.
- **Never use `dark:` in components.** Modes switch through tokens, not through class variants.
- Style Ark state with its data attributes (`data-[disabled]:`, `data-[invalid]:`, `data-[state=open]:`), not with JS-computed class names.
- Merge user classes through `tv`'s built-in `class`/`className` handling (tailwind-merge). Don't concatenate strings.
- Composed components use the **compound pattern** (`Card.Root`, `Card.Header`…) and keep each part's API close to Ark's.
- Relative imports in `packages/react/src` use explicit `.js` extensions (`./button.js`, `../input/index.js`). The type build uses `NodeNext` and fails without them, so the published `.d.ts` files work under every `moduleResolution`.
- The build writes one file per module (`preserveModules`), so an app gets only the code of the components it uses. Each file starts with `'use client'` (Vite `banner`), so it can be imported from React Server Components. The entry doesn't: with the directive there, a page of Next.js gets every component. `pnpm test:package` checks both. Server code can't access compound parts with a dot, so consumers use them inside their own client components. When a change affects SSR or RSC, check it with `pnpm test:e2e`.
- Forward refs, spread remaining props onto the root element, and export prop types (`ButtonProps`).
- **Document when to use it** in the comment of the exported component, the only copy: Storybook opens the docs page with it and the published types carry it. It starts with what the component is for, then `## When to use` and `## When not to use`, which names the alternative (`` Use `Select` ``: names in code marks become links). Add `## Which variant`, `## Which tone` or `## Which size` when there is a choice, and update the text when you add an option.
- The comment of a part goes on its key in the exported object (`export const Card = { /** … */ Root }`), never on the inner `const`, which TypeScript leaves out of the types. `scripts/component-docs.test.ts` fails without these texts, and `pnpm test:package` checks them in the tarball.
- Visible focus is mandatory: `focus-visible:focus-ring`. Where the ring has to touch the element, add `focus-visible:outline-offset-0` or `focus-visible:-outline-offset-2`.
- Overlays (tooltip, popover, menu, select, dialog) follow the _Overlay pattern_ of [spec 0007](docs/specs/0007-tooltip/index.md): `Content` owns `Portal` → `Positioner` → content; `Root` defaults `lazyMount` and `unmountOnExit` to `true`; default positioning merges under the caller's (`{ ...defaults, ...positioning }`); every positioner uses `z-overlay`; visual stories open with the controlled `open` prop and wait for `data-placement` before the screenshot.
- `Toast` ([spec 0016](docs/specs/0016-toast/index.md)) is not an overlay of that pattern: it has no trigger, and Ark puts its region above every overlay, so a toast shows over an open `Dialog`. How long a toast stays is not an option of the app: an error, or a toast with an action, waits for the person.
- Names: files `kebab-case`, components `PascalCase`, variants `camelCase`. Named exports only, no default exports (except Storybook meta).
- Every public export goes through `packages/react/src/index.ts`. Adding a public export is a `minor` changeset. Removing or renaming one is a `major` changeset.

## Testing instructions

- Tag stories that should be screenshotted with `tags: ['visual']` (usually the meta, so every story of a component counts).
- Add `visual-brand` to the few stories that together show what a brand changes: every variant, the text, a field with an error, what opens. `tests/visual` screenshots them in `aesquina` too, only in dark, the mode it was designed for. It fails when a component has none, unless it only puts things in place, such as `Flex`. A new brand goes into the `looks` of `stories.spec.ts`.
- Each component needs:
  - `*.test.tsx`: behavior with Testing Library (query by role and accessible name, not by test-id or class) plus `expect(await axe(container)).toHaveNoViolations()` for every meaningful state.
  - `*.stories.tsx`: one story per variant and state (default, hover via `pseudo`, disabled, invalid, loading…), rendered in **light and dark** modes. Stories are run as tests and checked with the a11y addon in `error` mode.
  - The docs page shows the code of each story, and people and agents copy it. Share markup between stories with a plain function (`render: example`, `{example(args)}`), never with a component: the code would show only its name. `apps/storybook/.storybook/story-code.ts` writes that code, and `tests/docs` fails when an example has a syntax error or a component the package does not export.
  - Visual snapshots: Playwright screenshots the stories tagged `visual`, on a screen 1024 px wide. What changes with the width goes in `apps/storybook/tests/widths`, which measures it on both sides of each breakpoint.
- Visual snapshots are OS- and architecture-sensitive. Generate and update them **only in the Playwright Docker image** (`linux/amd64`, the same as CI):
  - `pnpm test:visual:docker` compares against the committed baselines in `apps/storybook/tests/visual/__screenshots__/`.
  - `pnpm test:visual:update` rewrites them. Review every changed PNG before committing.
  - Both accept a filter on the story title: `pnpm test:visual:docker -g Button`. The image is emulated on Apple Silicon and is heavy there, so agents don't start Docker on the maintainer's Mac without asking: CI runs the full suite on every PR in about 5 minutes.
  - The comparison is strict (`threshold: 0.01`): a small color change fails too, and the PR that causes it updates the images from the `visual-report` artifact of its CI run.
  - Never commit snapshots generated on macOS. Docker (OrbStack) must be running.
  - When you bump `@playwright/test`, also bump the image tag in `.github/workflows/ci.yml`.
- Run one test file: `pnpm --filter @renonreis/triquetra exec vitest run src/components/button`.
- Run one Playwright folder, in `apps/storybook`: `pnpm exec playwright test tests/widths`. Keep the `tests/`: the filter reads the whole path, so in a folder named `feat-layout`, `layout` alone runs every test, and the ones in `tests/visual` write macOS images.
- Add or update tests for any change in behavior, even if nobody asked.

## PR and commit instructions

- Branch from `main`. Never push directly to `main`.
- Use Conventional Commits (`feat(button): add loading state`, `fix(tokens): …`, `chore: …`).
- Any change that affects consumers (components, tokens, CSS output, public types) **requires a changeset**: run `pnpm changeset`. Docs, tests and CI-only changes don't need one.
- Before you open a PR, run `pnpm lint && pnpm typecheck && pnpm test && pnpm build-storybook`.
- Each PR from this repository gets a Storybook preview on Cloudflare Pages at `https://pr-<number>.triquetra-storybook.pages.dev`, posted as a PR comment. `main` deploys to [triquetra.renon.dev](https://triquetra.renon.dev). Link the relevant stories in the PR description.
- Releases (`.github/workflows/release.yml`): when changesets are pending on `main`, Changesets opens or updates a `chore: release` PR. Merging it publishes to GitHub Packages. The workflow opens that PR with a GitHub App token (`RELEASE_APP_CLIENT_ID` variable + `RELEASE_APP_PRIVATE_KEY` secret), so CI runs on it like on any other PR.
- Merge the release PR with a message of its own. GitHub's default message adds a `Co-authored-by` line, because a bot opened the PR (on the website, delete that line before you confirm):

  ```sh
  gh api -X PUT repos/renonreis/triquetra-design-system/pulls/<number>/merge \
    -f merge_method=squash -f sha=<head of the PR> \
    -f commit_title='chore: release (#<number>)' \
    -f commit_message='Publishes @renonreis/triquetra <version> to GitHub Packages.'
  ```

- Keep PRs scoped: one component or one token concern per PR when possible.
- **Review gate: [Pullfrog](https://pullfrog.com) (Claude Opus). Paused since 2026-11-19 to save tokens:** reviews are off (`review.mode=none`) and `pullfrog-approval` is not a required check on `main`, so PRs don't wait for it. Only the maintainer turns it back on. When it is on, it reviews every PR on open and on each push, and approves or requests changes; `pullfrog-approval` is a required check. Its checklist is `.github/pullfrog/review.md` (keep it in sync with this file; after editing it, run `pnpm dlx pullfrog config set prompts.review --file .github/pullfrog/review.md`). Address its requested changes and resolve its threads until it approves. Mention `@pullfrog` in a PR comment to ask for a re-review. The workflow (`.github/workflows/pullfrog.yml`) is dispatched by the Pullfrog GitHub App; don't add `pull_request` triggers to it.
- The maintainer is involved only for decisions: anything under **Ask first** below, or a Pullfrog review that starts with "Needs maintainer decision:". Don't wait for or request a human review otherwise.

## Boundaries

- **Always:** use semantic tokens, add stories and tests with components, keep light and dark in parity, and run the verification commands.
- **Ask first:** adding a runtime dependency, changing the token naming scheme or hierarchy, changing the public API of an existing component, or changing CI or release workflows.
- **Never:** edit `packages/react/src/styles/generated/` or any `dist/`, commit secrets or `.env` files, publish manually (`npm publish`) outside the Changesets workflow, update visual snapshots to hide an unexplained diff, disable a11y rules, or write to the Paper file outside the token sync, an approved Paper artboards run and requested Brand page work.
