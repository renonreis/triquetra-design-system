# Run: Alert

Spec 0013 rollout run for `Alert` (column 9, x 13680 on `Library`), 2026-12-19.

## Pin and sources

- **Pin:** `main` at `5f848de5`. Before the first write, `git diff 5f848de5 origin/main` was empty for `packages/react/src/components/alert/`, `packages/react/src/icons/` and `packages/react/tokens/`.
- **Gate:** `tokens:paper:diff` on a fresh `get_tokens` export exited 0 (`contentHash.tokens` `894f8e09`).
- **Link `version`:** `0.9.0`. `git diff 6fa64bd0 5f848de5 -- packages/react/src/components/alert/ packages/react/src/icons/` is empty.
- **Storybook:** published ([triquetra.renon.dev](https://triquetra.renon.dev)). The newest successful `CI` run on `main` is the pin itself.
- **Copy and eyebrow:** from the stories and the drawn `Alert` artboard on `Components` (read only):
  - eyebrow `Components / 13`;
  - the description;
  - the Tones and Variations notes;
  - the Props rows and note.
- **Run-written copy:** the drawn artboard has no Strong cells, so the run wrote the `Strong` section note and caption, and added the `emphasis` Props row.

## API table

Code read at the pin from `alert.variants.ts`, `alert.tsx` and the stories' meta `args`. Paper read from `get_jsx_component` of `CaD`.

| Code prop                      | Code values and default                                                    | Source                                        | Paper prop    | Paper values and default                                                                   | Equal                               |
| ------------------------------ | -------------------------------------------------------------------------- | --------------------------------------------- | ------------- | ------------------------------------------------------------------------------------------ | ----------------------------------- |
| `tone` (Root)                  | `neutral`, `positive`, `warning`, `negative`, `informative`; `informative` | `tv()` variants, `Root` default               | `tone`        | same order; `informative`                                                                  | yes                                 |
| `emphasis` (Root)              | `soft`, `strong`; `soft`                                                   | `tv()` variants, `defaultVariants`            | `emphasis`    | same order; `soft`                                                                         | yes                                 |
| `Alert.Title` children         | `ReactNode`                                                                | `AlertTitleProps`                             | `title`       | `string`; "New version available" (Default story); empty hides the part                    | yes, as text (spec 0013 text parts) |
| `Alert.Description` children   | `ReactNode`                                                                | `AlertDescriptionProps`                       | `description` | `string`; the Default story's description; empty hides the part                            | yes, as text (spec 0013 text parts) |
| `Alert.Indicator` and children | optional part; children `ReactNode`, default the tone's icon               | `AlertIndicatorProps`, `ICONS` in `alert.tsx` | `indicator`   | named slot (`JSX.Element`); default the tone's Remix icon; `null` leaves the Indicator out | yes                                 |
| none                           |                                                                            |                                               | `mode`        | `light`, `dark`; `light`                                                                   | design only                         |

No `state`: Alert is static (no role by default, not focusable).

Left out, because they don't change the drawing:

- `role` (`status` or `alert`, only announces);
- `asChild` on `Alert.Title` (a heading level, same look);
- `className` and the native `div`, `span` and `p` props, which only pass through;
- `alertVariants`, which is an export, not a prop.

`Alert.Content` is structural, with no props of its own, so the component always draws it. Block content in the description (a list, paragraphs) is not drawn: `description` stays text, as spec 0013 says for text parts. All of these are listed in the artboard's Props table, which documents the code API.

## Part components

None. Alert has no part that callers repeat with their own props:

- `Indicator`, `Content`, `Title` and `Description` each appear once;
- the root draws them;
- `title` and `description` are text props;
- `indicator` is a named slot.

## Binding audit

The audit read `CaD`'s code, the text from `get_jsx_component`, the same as the saved [export](../../0012-paper-components/components/alert.tsx):

- Every `var()` is a token in the run's export: 59 distinct names, with no `--tq-brand-*` role and no built name (`${}` inside `var()`).
- There are no color literals (hex, `rgb`, `oklch`, `hsl`).
- Each of the 25 light color tokens has its `-dark` twin, and every `-dark` token has its light name.
- Radius, padding, gap and type use `--tq-radius-surface`, `--tq-space-*` and `--tq-font-*`.
- The literals left are allowed:
  - `borderWidth: 1`;
  - the `leading-5` line height as `20px`, as Badge does;
  - `flexShrink: 0`, `flexGrow: 1`, `flexBasis: 0`, `minWidth: 0` and `width: '100%'` (layout);
  - the icon geometry: the 20 px box (code: `size-5` box with the svg at `100%`), `viewBox="0 0 24 24"`, and the four Remix paths, which equal `ICON_PATHS` at the pin.
- The artboards bind the cell frame width to `--tq-size-container-md`, the stories' `max-w-md` decorator.
- Their layout literals follow the pilot:
  - artboard gap 56 px;
  - cell width 608 px;
  - caption 11/14 px;
  - note line height 18 px.
- `get_tree_summary` (depth 10) of both artboards shows no `[override]`. Every cell is an `Alert` instance set only by props (`tone`, `emphasis`, `title`, `description`, `mode`) and the `indicator` slot (`null` in `WithoutIndicator`).
- The light artboard has no `-dark` token, and the dark one has no light color token.

## Slots and overlays

- **`indicator` slot:** its default is computed from `tone`, `emphasis` and `mode`, so it follows the alert like code's `currentColor` icon. A designer can place their own icon in it. It is declared after `mode` because a default can only read props destructured before it; slots have no Props panel control, so the panel order is unchanged.
- **Hiding the Indicator:** writing `indicator={null}` with `write_jsx` keeps `null` (a JS default applies only to `undefined`), so the Indicator box is not drawn. That is how `WithoutIndicator` is drawn, with the same layout as code: the content is 414 px wide.
- **Overlays:** none; Alert is inline.

## Findings

- **Parity:** [the table](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/alert.md) has 1008 rows (504 light, 504 dark), all `ok` on the first measurement, so no component rewrite was needed. The negative control (Default border swapped to the tone's bg) reported DIFF on the four border sides in both modes.
- **Placement:** `create_artboard` ignores `left` and `top` and puts a new artboard in the "best empty spot". Both artboards landed at (6080, 3000), which is column 4's dark slot. Each was moved to column 9 right away with `update_styles` (`left`, `top`, `height: fit-content`). For a moment it sat in another run's column; no node of another run was touched.
- **SVG fill:** Paper drops `fill` on the `<svg>` element but keeps it on the `<path>`. The component sets it on both, and the token reaches the path.
- **Exports:** a 1x PNG export of `p-4-0` artboards writes to `~/Downloads` with a `(n)` suffix, which parallel runs share. The run hashed each file right after its own export call returned its path. Two baseline exports (`2XD-0`, `TK-0`) timed out on the first try and succeeded on retry. No write failed.
- **Drawn artboard:** the `Alert` artboard on `Components` (`3UA-0`) still has the hand-drawn icons from before spec 0011 (the retrofit is deferred) and no Strong cells. `Library` follows the code: Remix icons and the strong look.
- **Code follow ups:** none.

## Rule proposals

- **Optional parts:** an optional part that draws its own box, such as an indicator, is a named slot rendered as `{slot && <Box>{slot}</Box>}`. A cell leaves it out with `slot={null}`. This is the slot counterpart of "an empty string hides an optional part" for text parts. Add it to spec 0013 _Compound parts_.
- **Derived slot defaults:** a slot whose default derives from other props (here `indicator` from `tone`, `emphasis` and `mode`) goes after them in the destructuring, even after `mode`. "`state`, then `mode`" is the order of the Props panel controls, and slots are not in that panel.
- **Placement:** after `create_artboard`, set `left` and `top` with `update_styles` in the very next call, since Paper chooses the spot and it can fall in another run's column. Add it to spec 0013 _Placement_.

## Ledger summary

Everything below was created by this run; nothing else was written.

- **Components:** `CaD` `Alert`, written once with `write_jsx_component` and linked with `set_component_link` (`exportName` `Alert`, `filePath` `packages/react/src/components/alert/alert.tsx`, `importSource` `@renonreis/triquetra`, `repoUrl` `git@github.com:renonreis/triquetra-design-system.git`, `commit` `5f848de5`, `version` `0.9.0`). The link read back with `get_jsx_component` equals the registry row.
- **Artboards:**
  - `a6NE` `Alert` at (13680, 0), 1440 × 2050;
  - `a6X3` `Alert · Dark` at (13680, 3000), 1440 × 2050.
- **Content:** each artboard has a `DocHeader`, four `DocSection`s (Tones, Strong, Variations, Props), 12 `Alert` instances and 4 `DocPropsRow`s.
- **Temporary:** a `Test` frame (`a6OC`, with two instances) inside `a6NE` checked the default and `indicator={null}`, then was deleted with `delete_nodes`.
- **Write calls:**
  - `write_jsx_component` 1;
  - `set_component_link` 1;
  - `create_artboard` 2;
  - `update_styles` 2 (artboard position and fit content);
  - `write_jsx` 7;
  - `delete_nodes` 1;
  - `finish_working_on_nodes` 1, with `a6NE` and `a6X3`.
- **Scope audit at the close:**
  - **Components page:** the 27 `p-4-0` artboards, re-exported at 1x PNG, all have the baseline sha256, and the inventory and positions are unchanged.
  - **Other pages:** Overview, Brand and Foundations inventories are unchanged.
  - **Tokens:** `contentHash.tokens` is still `894f8e09`.
  - **Doc and registry code:** `DocHeader`, `DocSection` and `DocPropsRow` code equals the baseline. The `Badge` and `Button` exports equal `components/badge.tsx` and `components/button.tsx`.
  - **This run's additions:** `CaD` and the two artboards.
  - **Other runs:** they created components `Ca6`–`CaC` and `CaE`–`CaR` and their own `Library` artboards in their columns, and the Badge wave 2 run added cells to `a5QM` and `a5V3`. None of these is drift.
