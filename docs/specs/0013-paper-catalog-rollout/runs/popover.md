# Run: Popover

Spec 0013 rollout, wave 1, `Library` column 12 (x 18240). Run on 2026-12-19.

## Pin and sources

- **Pin:** `main` at `5f848de5`. `tokens:paper:diff` on a fresh `get_tokens` export exited 0 (`contentHash.tokens` `894f8e09`). It was checked again before the first write: `git diff 5f848de5 origin/main -- packages/react/src/components/popover/ packages/react/tokens/` was empty and column 12 on `Library` was still empty.
- **Version:** the `popover` folder has no diff to the `0.9.0` release commit `6fa64bd0`, so the link carries `version` `0.9.0`.
- **Storybook:** published, [triquetra.renon.dev](https://triquetra.renon.dev). The newest successful `CI` run on `main` had head `5f848de5`, the pin itself. Measured headless (Playwright's Chromium, 1280 × 800) in light and dark. No local build, no `pnpm dev`, no Docker.
- **Copy and eyebrow:** the stories, and the drawn `Popover` artboard on `Components` (`462-0`, read only): eyebrow `Components / 15`, its description, section notes, Props rows and note.

## API table

Code from `popover.tsx`, `popover.variants.ts` (slots only, no variants) and the stories. Paper from `get_jsx_component` of `CaE`.

| Code                                                          | Code values and default                                          | Source                         | Paper prop     | Paper values and default                                                       | Equal                                           |
| ------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------ | -------------- | ------------------------------------------------------------------------------ | ----------------------------------------------- |
| `Popover.Root` `open`                                         | `boolean`; closed unless set (Ark)                               | `PopoverRootProps`             | `open`         | `boolean`; `false`                                                             | yes                                             |
| `Popover.Title` children                                      | `ReactNode`; story "Share project"                               | `Default` story                | `title`        | `string`; "Share project"; `''` leaves the part out                            | yes, as text                                    |
| `Popover.Description` children                                | `ReactNode`; story "Anyone with the link can view this project." | `Default` story                | `description`  | `string`; same copy; `''` leaves the part out                                  | yes, as text                                    |
| `<Popover.CloseTrigger />` (no children) rendered or left out | the corner "×" named "Close"; rendered in `Default`              | `popover.tsx`, `Default` story | `closeTrigger` | `boolean`; `true`                                                              | yes: the part's presence (see _Rule proposals_) |
| `Popover.Trigger` (usually `asChild` around a `Button`)       | story `Button variant="neutral"` "Share"                         | `Default` story                | `trigger`      | slot, `JSX.Element`; `Button` `Ca5` neutral "Share"                            | yes                                             |
| `Popover.Body` children                                       | free content; not in `Default`                                   | `WithForm`, `BodyOnly`         | `body`         | slot, `JSX.Element[]`; empty (part left out)                                   | yes                                             |
| `Popover.Footer` children                                     | free content; story `Button size="sm"` "Copy link"               | `Default` story                | `footer`       | slot, `JSX.Element[]`; `Button` `Ca5` sm "Copy link"; `[]` leaves the part out | yes                                             |
| `Popover.Header`                                              | wraps title and description, `pe-8` for the corner button        | `popover.variants.ts`          | none           | drawn when `title` or `description` is not empty                               | yes, derived                                    |
| none                                                          |                                                                  |                                | `mode`         | `light`, `dark`; `light`                                                       | design only                                     |

No `state`: no story shows a state of the panel or the corner button (spec 0008 _State inventory_), and the trigger and footer buttons are `Button` instances with their own `state`.

Left out (behavior, spec 0013 _Overlays_; listed in the artboard's Props table): `positioning` (`{ placement: 'bottom', fitViewport: true }`), `modal`, `autoFocus`, `closeOnEscape`, `closeOnInteractOutside`, `lazyMount`, `unmountOnExit`, `defaultOpen`, `initialFocusEl`, `onOpenChange` and the other Ark callbacks. Also left out: `aria-label` on `Popover.Content` (it names the panel and draws nothing), `CloseTrigger asChild` (in Paper that is a footer `Button`, as `WithForm` shows), and `className` on every part. Portal and Positioner are not drawn.

## Part components

None. Popover has no part that callers repeat with their own props. `Title` and `Description` are text props, and `Body`, `Footer` and `Trigger` are slots. The registry gets no parts table for Popover.

## Binding audit

- **`CaE` (Popover), from its `get_jsx_component` text:**
  - Every color is a full semantic literal with its `-dark` twin: `color.fg.default`, `color.fg.muted`, `color.border.default` and `color.bg.surface`.
  - Spacing, radius, size and type are tokens: `space.1/2/3/4/8`, `radius.surface`, `radius.control`, `size.container.xs`, `font.family.body`, `font.size.sm/md`, `font.weight.regular/semibold`, `font.line-height.tight/normal`.
  - None of the following: a `--tq-brand-*` role, a built name, a color literal.
  - The literals are all allowed:
    - `borderWidth: 1`, the 16 px icon box and the `close-line` path (Remix Icon, as `icons.tsx` at the pin);
    - `width: '100%'` and `'fit-content'`;
    - `shadow.md` per mode, as spec 0002 lists it (`tokens/themes/default/{light,dark}.tokens.json`). Paper stores it as hex: `#1A1D2114 0px 4px 8px -2px, #1A1D210F 0px 2px 4px -2px` light, `#00000066 …, #0000004D …` dark.
- **`Ca5` (Button):** used as an instance only. Its exported code equals the saved `button.tsx`.
- **Artboards:**
  - `find_nodes` on `Popover` finds no value with `-dark`.
  - On `Popover · Dark`, all 75 color references found are `-dark` tokens, the artboard fill (`color.bg.canvas-dark`) included.
  - Cell chrome uses only spec 0008's layout literals: 608 px cells, a 448 × 288 stage bound to `size.container.md` with `space.6` padding, and the pilot's 11/14 px captions and 18 px note line height.
- **Overrides:** `get_tree_summary` (depth 10) of both artboards shows no `[override]`.

## Slots and overlays

- **`open`:** a column with the `Trigger` slot, then, when `open` is true, the `Content` panel `space.2` (8 px, Ark's gutter) below it, centered (cross offset 0). That is the code's default placement. Positioner and Portal are not drawn. The panel is `size.container.xs` wide and its height fits the content.
- **The corner close button:** absolute, `space.2` from the top and end of the padding box, 32 px, with the 16 px `close-line` icon in `fg.muted`. The code's `Icon` draws Remix's filled path.
- **Cells:** every story's content goes through props and slots:
  - `Default`: `open` only.
  - `WithForm`: `title`, `description=""`, `closeTrigger={false}`, the `Rename` trigger, the body (below) and footer `[ghost sm "Cancel", sm "Save"]`.
  - `BodyOnly`: no title or description, `closeTrigger={false}`, the `About quotas` trigger, a body text and `footer={[]}`.
  - Dark cells pass `mode="dark"` to the Popover and to every `Button` they supply.
- **Body content:**
  - Paper text does not inherit, so the `BodyOnly` body is a `span` styled as `Popover.Body`: `text-sm leading-normal text-fg-default`, light or `-dark` per artboard.
  - `WithForm`'s body is a stand-in for `Field.Root` with `Field.Label` and `Field.Input`, named `Field (stand-in)`. Field and Input are not registry components yet (Field is wave 2). The stand-in is bound to the Field and Input tokens (`gap-2`, label `text-sm font-medium`, input `h-10 px-3 rounded-control border-border-strong bg-bg-surface text-sm`). Parity measured it against the story's Field.
- **`Top`:** not drawn (see _Findings_). The `Placements` section shows `Default` and a note in the place of `Top`.

## Findings

1. **`Top` cannot be drawn.** Spec 0013 _Overlays_ makes positioning behavior and draws the content at the default placement. With no placement prop, an instance cannot show the panel above the trigger without an override. The `Top` story's panel and parts were measured against the `Default` instance (all `ok`). Its placement side is recorded as `not drawn` in both modes. See _Rule proposals_.
2. **A wave 1 slot needs a wave 2 component.** `WithForm`'s body is a Field, and no Field or Input is in the registry at the pin. Spec 0013 _Slots_ says DS components go into slots only as registry instances, never as drawings. The run drew a named, token-bound stand-in rather than leave the story's main content out. **Follow up:** replace `Field (stand-in)` on both artboards with a `Field` instance once the Field row is on `main` (a later Popover sync or run, never the Field run, which stays in its own column).
3. **Slot defaults cannot follow `mode`.** `mode` comes last in the props, as spec 0012 orders them, and a JavaScript default can only read parameters declared before it. So the `trigger` and `footer` defaults (Button instances) always draw light. Dark cells supply their own `Button mode="dark"` instances; that is slot content, not an override.
4. **Paper geometry:**
   - `get_node_info` gives `x`/`y` from the parent's padding box (inside the border), so parity uses world coordinates for offsets.
   - Paper turns the `oklch()` shadow literal into 8-bit hex.
   - `create_artboard` placed both artboards at (6080, 3000), ignoring the light one's `left`/`top`. Each was moved once with `update_styles` to its place in column 12; no other node was there.
5. **`footer={[]}` hides a slot that has a default.** An empty array is how an instance leaves out a part whose slot has default content.
6. **`DocPropsRow` wraps long names:** its name column is 150 px, so `closeOnInteractOutside` takes two lines (the drawn artboard used 190 px).
7. **Drift in the drawn artboard:** `462-0` (read only) draws a stroked "×" (`M6 6l12 12M18 6L6 18`, 2 px stroke), while the code draws Remix's filled `close-line` through `Icon`. The component follows the code; the drawn artboard stays as it is.
8. **Code follow ups:** none. No code bug was seen.

## Rule proposals

For a later docs PR. This run edits no spec text.

1. **Overlay placement:** let an overlay component take a design-only `placement` limited to the sides its visual stories use (Popover: `bottom | top`, mirroring `positioning.placement`, JSDoc "Design only"). The alternative is to state that non-default placements are not drawn and the story's parity runs against the default cell, as this run did. Tooltip and Menu have the same question.
2. **Part presence:** a part with no text and no props that a story may leave out (Popover's corner `CloseTrigger`) becomes a boolean named after the part, defaulting to the default story. This adds no code prop: it mirrors rendering the part or not, as `''` does for text parts.
3. **Wave gaps:** when a slot needs a component that a later wave creates, the run draws a token-bound stand-in named `<Component> (stand-in)` and records a follow up. A later sync swaps it for an instance.
4. **Mode-aware slot defaults:** allow a component to pass `mode` into its default slot instances, for example by deriving them from `mode` in the body when the slot is untouched. Otherwise, write down that dark cells supply their own instances, as here.
5. **`DocPropsRow`:** widen the name column to 190 px (spec 0008's value), or accept wrapping. Only a docs run may change `Ca3`.

## Ledger summary

- **Components created:** `CaE` `Popover`, linked: `exportName` `Popover`, `filePath` `packages/react/src/components/popover/popover.tsx`, `importSource` `@renonreis/triquetra`, `repoUrl` `git@github.com:renonreis/triquetra-design-system.git`, `commit` `5f848de5`, `version` `0.9.0`. The link was read back with `export_jsx_component` and equals the registry row.
- **Artboards created on `Library` (`Pa9`):**
  - `a6RH` `Popover` at (18240, 0), 1440 × 1619 (fit-content). It holds a `DocHeader`, three `DocSection` instances (Placements, Content, Props) and their cells.
  - `a70N` `Popover · Dark` at (18240, 3000), 1440 × 1619 (the light one is under 2920 px).
- **Write calls:** 1 `write_jsx_component`, 1 `set_component_link`, 2 `create_artboard`, 3 `update_styles` (2 moves into column 12 and one `height: fit-content` on the light artboard; the dark one's move and height went in one call) and 8 `write_jsx` (header and 3 sections per artboard), all into the run's two artboards. No write failed or timed out. One read (`export` of a `Components` artboard at the baseline) timed out and succeeded on retry.
- **Scope audit (close):**
  - `Components` (`p-4-0`): the same 27 artboards and positions. The 1x PNG SHA-256 of all 27 equals the baseline.
  - `Overview`, `Brand` and `Foundations`: inventories unchanged.
  - `contentHash.tokens`: still `894f8e09`.
  - `get_jsx_component` of `Ca1`, `Ca2` and `Ca3`, and `Ca5`'s exported code: unchanged.
  - On `Library`, the run's only nodes are `a6RH` and `a70N`. The other new artboards there belong to other rollout runs in their own columns, and `Badge`/`Badge · Dark` gained cells from the Badge run. None of it is drift.
- **Close:** `finish_working_on_nodes` with `a6RH` and `a70N` only.
