# Run: Card

Spec 0013 rollout run, column 8 on `Library` (x 12160). Run on 2026-12-19 under the standing approval (spec 0013 _Approval_). The write plan was shown to the maintainer before the first write.

## Pin and sources

- **Pin:** `main` at `5f848de5`. Before the first write, `git diff 5f848de5 origin/main -- packages/react/src/components/card/ packages/react/tokens/` was empty, and `origin/main` was still `5f848de5` at the close.
- **Token gate:** a fresh `get_tokens` export (220 tokens, `contentHash.tokens` `894f8e09`). `tokens:paper:diff` on it exited 0.
- **Storybook:** the published [triquetra.renon.dev](https://triquetra.renon.dev). The newest successful `CI` run on `main` has head `5f848de5`, which is the pin itself.
- **Link version:** `git diff 6fa64bd0 5f848de5 -- packages/react/src/components/card/` is empty, so the link carries `version` `0.9.0`.

## API table

**Card** (`Ca9`), linked to the namespace export `Card` (`packages/react/src/components/card/card.tsx`).

| Code prop or part           | Code values and default                                             | Source                 | Paper prop    | Paper values and default                                   | Equal                    |
| --------------------------- | ------------------------------------------------------------------- | ---------------------- | ------------- | ---------------------------------------------------------- | ------------------------ |
| `Card.Root` `variant`       | `outline`, `elevated`; `outline`                                    | `tv()` variants        | `variant`     | same order; `outline`                                      | yes                      |
| `Card.Root` `size`          | `sm`, `md`, `lg`; `md`                                              | `tv()` variants        | `size`        | same order; `md`                                           | yes                      |
| `Card.Title` children       | `ReactNode`; story "Design tokens"                                  | `CardTitleProps`       | `title`       | `string`; `Design tokens`                                  | yes, as text (spec 0013) |
| `Card.Description` children | `ReactNode`; story "Brand, theme and mode, in one continuous loop." | `CardDescriptionProps` | `description` | `string`; same copy                                        | yes, as text (spec 0013) |
| `Card.Body` children        | `ReactNode`; story body text                                        | `CardBodyProps`        | `body`        | slot `JSX.Element[]`; a styled `Body text` span            | yes, as a named slot     |
| `Card.Footer` children      | `ReactNode`; story Buttons "Explore" and "Dismiss"                  | `CardFooterProps`      | `footer`      | slot `JSX.Element[]`; two `Button` (`Ca5`) instances, `sm` | yes, as a named slot     |
| none                        |                                                                     |                        | `mode`        | `light`, `dark`; `light`                                   | design only              |

- **Empty parts:** an empty `title` or `description` hides that part, as leaving it out does in code. An empty `body` or `footer` slot (`[]`) hides the part. The header is hidden when both texts are empty.
- **Left out of Paper:**
  - `asChild` on every part (behavior; `Card.Title asChild` changes the heading level, not the look).
  - `className` and the native element props (pass through only).
  - The context error a part throws outside `Card.Root`.
- **No `state`:** Card is static (no role, not focusable).
- **Width:** the root fills its parent, as the block-level `Card.Root` does. The `Library` cells are 384 px layout frames, the story's `24rem` wrapper.

## Part components

None. Card has no part that callers repeat (spec 0013 _Compound parts_): `Root`, `Header`, `Title` and `Description` are drawn by `Ca9`, and `Body` and `Footer` are named slots.

## Binding audit

The audit read `Ca9`'s code (`get_jsx_component`, saved as [components/card.tsx](../../0012-paper-components/components/card.tsx); the export inlines `Button` `Ca5`, whose part equals `button.tsx` byte for byte).

- **Tokens:** 33 `var()` references, every one a token of the export. There is no `--tq-brand-*` role and no built name. Every color has its `-dark` twin, and the light and dark sets are equal.
- **Colors:** `bg.surface`, `border.default`, `fg.default` and `fg.muted`, each in its light and dark form.
- **Other tokens:** radius `--tq-radius-surface`. Padding and gap use `--tq-space-{1,3,4,6,8}`. Type uses `--tq-font-family-body`, `--tq-font-size-{sm,md,lg,xl}`, `--tq-font-weight-semibold` and `--tq-font-line-height-{tight,normal}`.
- **Literals:**
  - `borderWidth` 1 (outline) or 0 (elevated);
  - `width: '100%'`;
  - the elevated shadow, written per mode exactly as `shadow.md` in `tokens/themes/default/{light,dark}.tokens.json` defines it (both layers, in order). Paper has no shadow tokens (spec 0001), and spec 0002 _Allowed literals_ allows this. Paper stores it as hex (`#1A1D2114`, `#1A1D210F`; dark `#00000066`, `#0000004D`), which equals the token after normalization (see the parity file).
- **No color literal** apart from the shadow.
- **Artboards:**
  - `get_tree_summary` (depth 8) of both artboards shows no `[override]`.
  - `find_nodes` finds no `-dark` token on `Card`.
  - On `Card · Dark`, every color match (75) is a `-dark` token.

## Slots and overlays

- **`body`:** its default is the story's body text, in a span styled `text-sm` and `leading-normal` with `fg.default`. Paper text does not inherit from the `Body` frame.
- **`footer`:** its default is the story's two Buttons, as `Button` (`Ca5`) instances (`size="sm"`; `primary` "Explore", `ghost` "Dismiss"). They follow the Card's `mode`.
- **Defaults and `mode`:** both slot defaults read `mode`, so in the destructuring they come after it. Slots are not value controls, so the Props panel order stays as spec 0013 sets it: root props, text props, `mode`.
- **Overlays:** none (Card is not an overlay).

## Cells

| Artboard section | Cells                                               | Story                       |
| ---------------- | --------------------------------------------------- | --------------------------- |
| Variants         | outline md, elevated md                             | `Outline`, `Elevated`       |
| Sizes            | sm, md, lg (outline)                                | `Small`, `Outline`, `Large` |
| Composition      | Header only (`title` "Rendered as h2", empty slots) | `CustomHeadingLevel`        |
| Props            | `variant`, `size`, `asChild`, plus a parts note     | `CardRootProps`             |

`WithForm` is not drawn (see Findings).

## Findings

- **Code follow up (title line height):** in `card.variants.ts`, the title slot's base `leading-tight` is dropped by tailwind-merge at `sm` and `lg`, because the variant's `text-md` or `text-xl` comes after it and tailwind-merge treats a font size class as overriding line height. `cardVariants({ size: 'sm' }).title()` returns `font-semibold text-fg-default text-md`. Storybook renders the title at 24 px (16 × 1.5, inherited) at `sm` and 30 px (20 × 1.5) at `lg`, against 22.5 px (18 × 1.25) at `md`. Paper draws what code renders (`Ca9` binds `--tq-font-line-height-normal` at `sm` and `lg`, with a comment). If 125% is meant at every size, the fix is in code: for example, add `leading-tight` next to `text-md` and `text-xl` in the size variants. That is a `patch` changeset with new visual baselines, and then a component sync of `Ca9`. **Fixed in code on 2026-12-28**, for every component: `src/tv.ts` tells the merge that our font sizes set no line height. `Ca9` stays as it was drawn, because Paper no longer follows the components.
- **Follow up (WithForm cell):** the `WithForm` story's body holds an `Input`. `Input` was not a registry component at the pin (its rollout run was in progress), so the cell is not drawn, and the run did not draw an Input. Once the Input row is on `main`, a later run or sync can add a Composition cell: a `Card` with `title="Newsletter"`, `description="One email per release. No spam."`, `body` = an `Input` instance and `footer` = a `Button` (`variant="secondary"`, `fullWidth`, "Subscribe"). It then needs its parity rows.
- **Placement:** `create_artboard` ignores `left` and `top` and puts the artboard in "the best empty spot" (here x 4560 and x 3040). Both artboards were moved to the column with `update_styles` (`left`, `top`) right after creation, before any content was written.
- **Empty slots:** a slot passed as `[]` from `write_jsx` reaches the component as an empty array, so a `body.length > 0` check hides the part cleanly with no override.
- **Shadow storage:** Paper keeps a written `oklch()` shadow as 8 digit hex.
- **Shared Downloads folder:** `export` writes PNGs to the maintainer's Downloads folder with numbered names (` (1)`, ` (4)`…), which parallel runs share. This run moved each file it exported to its scratch folder right away, using the exact path the tool returned.

## Rule proposals

- **Slot defaults that depend on `mode`:** they must come after `mode` in the destructuring, because a default can only read earlier props. Proposal for spec 0012 _Component rules_: "Slots go after `mode` in the parameter list when their default reads it; the Props panel order is unchanged, since slots are not value controls."
- **Placement step:** spec 0013 _Placement_ could say that a run moves a new artboard to its column with `update_styles` (`left`, `top`) right after `create_artboard`, since the tool does not place it there.
- **Composition across runs:** a story that composes a component still in rollout (Card with Input) leaves a cell for a later run. Spec 0013 could list these cross-run cells, so the run that adds the dependency, or a closing sweep, draws them.

## Ledger summary

- **Created** (in order):
  - component `Ca9` Card, linked: `exportName` `Card`, `filePath` `packages/react/src/components/card/card.tsx`, `importSource` `@renonreis/triquetra`, `repoUrl` `git@github.com:renonreis/triquetra-design-system.git`, `commit` `5f848de5`, `version` `0.9.0`;
  - artboard `Card` (`a6EB`), moved to (12160, 0);
  - its content: `DocHeader` `a6EQ`, and `DocSection` `a6F3` (Variants), `a6HM` (Sizes), `a6IW` (Composition) and `a6K7` (Props), with their layout frames, captions and 6 `Card` instances;
  - artboard `Card · Dark` (`a6KH`), moved to (12160, 3000), with `DocHeader` `a6LC`, `DocSection` `a6LG`, `a6MH`, `a6MS` and `a6NQ`, and 6 `Card` instances (`mode="dark"`).
- **Updated:**
  - `Ca9` was rewritten once (title line height per size), keeping every `$id`.
  - Both artboards were set to `height: fit-content` (1620 px each).
- **Not touched:** no write went to a node outside the ledger, to another page, to the `Components` page, to tokens, or to `Ca1`–`Ca5`.
- **Scope audit at the close:**
  - **`Components` (`p-4-0`):** 27 artboards, re-exported as 1x PNG. All 27 sha256 hashes equal the baseline.
  - **Other pages:** Overview (1), Brand (3) and Foundations (3) have the same inventory and positions.
  - **Tokens:** `contentHash.tokens` is still `894f8e09`.
  - **Components used:** the `get_jsx_component` text of `Ca1`, `Ca2`, `Ca3` and `Ca5` is unchanged, and so is `Ca5`'s link.
  - **`Library` column 8:** it holds only `a6EB` and `a6KH`.
  - **Other runs:** artboards and components that other rollout runs created on `Library` in their own columns (Input, Textarea, Checkbox, Switch, RadioGroup, Alert, Tabs, Tooltip, Popover, Select, Dialog and Menu, plus new cells on Badge) are listed here and are not drift.
- **Close:** `finish_working_on_nodes` with `a6EB` and `a6KH` only.
- **Errors:** none. Every write succeeded on the first try. One baseline export (`a5RR`) timed out and succeeded on retry.
