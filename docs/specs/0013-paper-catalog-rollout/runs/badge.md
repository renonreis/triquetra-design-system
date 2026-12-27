# Rollout run: Badge (wave 2)

Spec 0013, column 0. The run added the documentation cells for what 0.9.0 brought to Badge to the two existing `Library` artboards, `Badge` (`a5QM`) and `Badge · Dark` (`a5V3`). It created no component and changed no component. `Ca4` already mirrored 0.9.0 after the release sync of #109.

## Pin and sources

- **Pin:** `main` at `5f848de5` (2026-12-19). `git diff 5f848de5 origin/main -- packages/react/src/components/badge/ packages/react/tokens/` was empty again before the first write.
- **Tokens:** a fresh `get_tokens` export, `contentHash.tokens` `894f8e09`. `tokens:paper:diff` on it exited 0.
- **Storybook:** the published one, [triquetra.renon.dev](https://triquetra.renon.dev). The newest successful `CI` run on `main` has head `5f848de5`, the pin itself. Its index lists `components-badge--strong`, `--dot` and `--with-icon`.

## API table

`Ca4` was not changed by this run. Its API table is spec 0012's (rationale, _API table_, with `emphasis` and `dot` added by the 0.9.0 sync). The `Library` Props table now matches the code props that change the drawing, in the same order as `BadgeProps`:

| Code prop  | Code type and default                                                              | Props row added                                      |
| ---------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `tone`     | `'neutral' \| 'positive' \| 'warning' \| 'negative' \| 'informative'`; `'neutral'` | already there                                        |
| `size`     | `'sm' \| 'md'`; `'md'`                                                             | already there                                        |
| `emphasis` | `'soft' \| 'strong'`; `'soft'`                                                     | yes, `'soft' \| 'strong'` · `'soft'`, light and dark |
| `dot`      | `boolean`; `false`                                                                 | yes, `boolean` · `false`, light and dark             |
| `children` | `ReactNode`                                                                        | already there                                        |

## Part components

None. Badge is not compound.

## Binding audit

- **`Ca4`:** unchanged, so the 0.9.0 sync's audit holds. This run read its code with `export_jsx_component` at the start and at the close, and both reads equal [components/badge.tsx](../../0012-paper-components/components/badge.tsx).
- **New layers:**
  - Cell layout is bound to tokens: `gap` `--tq-space-1`, `-2`, `-3` and `-8`, and `paddingBlock` `--tq-space-4`.
  - Caption color is `--tq-color-fg-muted`, or `--tq-color-fg-muted-dark` on the dark artboard. Caption font is `--tq-font-family-mono`.
  - The only literals are the ones the pilot's cells already use: the 640 px cell width and the caption's 11 px font size and 14 px line height.
- **Instances:** every new `Badge`, `DocSection` and `DocPropsRow` is set by props and slots only. `get_tree_summary` (depth 8) of the new sections and of both Props tables shows no `[override]`.

## Slots and overlays

No overlay. The cells fill `DocSection`'s `children` slot with layout frames that hold `Badge` instances, as in the pilot's `Tones` and `Sizes and count` sections. The two new Props rows were placed in the existing `Table` frame of each Props section, between `size` and `children`.

What was drawn, on both artboards, between `Sizes and count` and `Props`:

- **`Strong`:** `emphasis="strong"`, five tones, an `sm` row then an `md` row, as in the `Strong` story.
- **`Dot`:** `dot`, five tones, in four rows: md soft, md strong, sm soft, sm strong. This is the `Dot` story's order.

## Findings

- **`WithIcon` cannot be drawn.** `Ca4`'s `children` is a `string`, and it has no slot for the `svg` child that code sizes to 12 px (`sm`) or 16 px (`md`). A cell made only of props and slots can't show it, so the cell was not drawn and has no parity rows. The code values are recorded in [the parity table](https://github.com/renonreis/triquetra-design-system/blob/e78982efe89f8b3a12ec41f6ac519b77f4b1cf74/docs/specs/0012-paper-components/parity/badge.md).
  - Follow up: a Badge component sync that gives `Ca4` a place for an icon. See the rule proposal below.
- **The Badge `DocHeader` description is stale.** Both artboards still say "the tone only reinforces it", but the 0.9.0 JSDoc says the tone, `emphasis`, dot and icon reinforce the text. That header existed before this run, so it is outside its ledger.
  - Follow up: update the description in a later run or sync.
- **Paper's `export` writes to `~/Downloads`** and numbers the files (`Badge (3).png`). With several runs exporting at once, a run must move its files right away, using the paths in the tool's own result. This run did that for both the baseline and the close.
- **Export timeouts.** Two exports timed out (`startDownload() timed out`): one artboard at the baseline and one at the close. Both succeeded when retried alone.

## Rule proposals

- **Icons as children.** A Badge or Menu item icon is an `svg` child, not a named part, so spec 0012's "no prop the code lacks" rule leaves no way to draw it. Proposal: when code sizes or styles an element passed as a direct child (`[&>svg]:`), the Paper component may expose a named slot for it, `icon`, placed where code renders the child and empty by default. This would be a third design only exception, next to `state` and `mode`, and its JSDoc would start with "Design only". The maintainer decides. Until then, `WithIcon` stays undrawn.

## Ledger summary

Run on 2026-12-19. No write failed. 11 write calls, each one either on a node this run created or adding children to `a5QM`, `a5V3` or their two Props `Table` frames (`a5SG`, `a5WA`):

| Call                      | Count | What                                                                                                                       |
| ------------------------- | ----- | -------------------------------------------------------------------------------------------------------------------------- |
| `write_jsx`               | 6     | Per artboard: a `Strong` `DocSection`, a `Dot` `DocSection`, and two `DocPropsRow`s (`emphasis`, `dot`) in the Props table |
| `move_nodes`              | 4     | Only nodes this run created: the sections before `Props`, the rows after `size`                                            |
| `finish_working_on_nodes` | 1     | `a5QM` and `a5V3` only                                                                                                     |

**Created on `Badge` (`a5QM`):**

- `DocSection` `a6J1` (Strong): 10 `Badge` instances, `a6J6` to `a6JG`.
- `DocSection` `a6KI` (Dot): 20 `Badge` instances, `a6KN` to `a6L9`.
- `DocPropsRow` `a6LD` (`emphasis`) and `a6LE` (`dot`).

**Created on `Badge · Dark` (`a5V3`):**

- `DocSection` `a6MX` (Strong): `a6N2` to `a6NC`.
- `DocSection` `a6OD` (Dot): `a6OI` to `a6P4`.
- `DocPropsRow` `a6P6` and `a6P7`.

Both artboards are 1482 px high now, up from 922. The dark one stays at y 3000.

**Scope audit at the close:**

- **`Components` (`p-4-0`):** all 27 artboards exported again at 1x, and every sha256 equals the baseline.
- **Other pages:** `Overview`, `Brand` and `Foundations` have the same artboards at the same positions.
- **Tokens:** `contentHash.tokens` is still `894f8e09`.
- **Components:** the code of `Ca1`, `Ca2` and `Ca3` (`get_jsx_component`) equals the baseline. `Ca4` and `Ca5` and their links equal the registry rows.
- **The Badge artboards:**
  - Every node that existed before the run is unchanged in `get_jsx`, light and dark.
  - The only additions are the nodes listed above.
- **Other runs' work (not drift):** `Library` now also holds artboards from other rollout runs (Input, Textarea, Checkbox, Switch, RadioGroup, Card, Alert, Tabs, Tooltip, Popover, Dialog), and the file has component `Ca6` Textarea.
