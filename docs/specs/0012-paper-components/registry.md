# 0012. Component registry

**Frozen on 2026-12-26.** Paper no longer mirrors components (_Retirement_ in [index.md](index.md)). No sync reads this table, and it stays at 0.9.0.

The Paper components that mirror DS components, with their links. The _Paper component sync_ in `AGENTS.md` reads this table; a run under spec 0012 writes it. A row is added when a run creates and links a component, and its commit and version change only when a sync updates the component. Each component's export is saved in [components/](components/).

File `01M7R4TP595GEKCEE8SHQCTJMX`. Every link has `importSource` `@renonreis/triquetra` and `repoUrl` `git@github.com:renonreis/triquetra-design-system.git`.

| Component  | Paper ID | `exportName` | `filePath`                                                  | `commit`   | `version` | Synced on  | Status |
| ---------- | -------- | ------------ | ----------------------------------------------------------- | ---------- | --------- | ---------- | ------ |
| Alert      | `CaD`    | `Alert`      | `packages/react/src/components/alert/alert.tsx`             | `5f848de5` | `0.9.0`   | 2026-12-19 | linked |
| Badge      | `Ca4`    | `Badge`      | `packages/react/src/components/badge/badge.tsx`             | `6fa64bd0` | `0.9.0`   | 2026-12-19 | linked |
| Button     | `Ca5`    | `Button`     | `packages/react/src/components/button/button.tsx`           | `6fa64bd0` | `0.9.0`   | 2026-12-19 | linked |
| Card       | `Ca9`    | `Card`       | `packages/react/src/components/card/card.tsx`               | `5f848de5` | `0.9.0`   | 2026-12-19 | linked |
| Checkbox   | `CaI`    | `Checkbox`   | `packages/react/src/components/checkbox/checkbox.tsx`       | `5f848de5` | `0.9.0`   | 2026-12-19 | linked |
| Dialog     | `CaF`    | `Dialog`     | `packages/react/src/components/dialog/dialog.tsx`           | `5f848de5` | `0.9.0`   | 2026-12-19 | linked |
| Field      | `CaS`    | `Field`      | `packages/react/src/components/field/field.tsx`             | `a9df669d` | `0.9.0`   | 2026-12-19 | linked |
| Input      | `Ca8`    | `Input`      | `packages/react/src/components/input/input.tsx`             | `5f848de5` | `0.9.0`   | 2026-12-19 | linked |
| Menu       | `CaQ`    | `Menu`       | `packages/react/src/components/menu/menu.tsx`               | `5f848de5` | `0.9.0`   | 2026-12-19 | linked |
| Popover    | `CaE`    | `Popover`    | `packages/react/src/components/popover/popover.tsx`         | `5f848de5` | `0.9.0`   | 2026-12-19 | linked |
| RadioGroup | `CaH`    | `RadioGroup` | `packages/react/src/components/radio-group/radio-group.tsx` | `5f848de5` | `0.9.0`   | 2026-12-19 | linked |
| Select     | `CaR`    | `Select`     | `packages/react/src/components/select/select.tsx`           | `5f848de5` | `0.9.0`   | 2026-12-19 | linked |
| Switch     | `CaA`    | `Switch`     | `packages/react/src/components/switch/switch.tsx`           | `5f848de5` | `0.9.0`   | 2026-12-19 | linked |
| Tabs       | `CaC`    | `Tabs`       | `packages/react/src/components/tabs/tabs.tsx`               | `5f848de5` | `0.9.0`   | 2026-12-19 | linked |
| Textarea   | `Ca6`    | `Textarea`   | `packages/react/src/components/textarea/textarea.tsx`       | `5f848de5` | `0.9.0`   | 2026-12-19 | linked |
| Tooltip    | `Ca7`    | `Tooltip`    | `packages/react/src/components/tooltip/tooltip.tsx`         | `5f848de5` | `0.9.0`   | 2026-12-19 | linked |

The `0.9.0` release sync (2026-12-19, release commit `6fa64bd0`) set `version` on both links. Badge gained `emphasis` and `dot` (spec 0011); Button's folder did not change since the pilot's `8a041d9b`, so only its link moved.

Unlinked part components (spec 0013: a part callers repeat or compose, named `<Namespace><Part>`, never linked; the root's link covers them):

| Component            | Paper ID | Part of      | Props                                                                                                                                         |
| -------------------- | -------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| MenuIndicator        | `CaP`    | `Menu`       | `open` (design only), `mode`                                                                                                                  |
| MenuItem             | `CaL`    | `Menu`       | `disabled`, `children`, `state`, `mode`, `icon` (slot)                                                                                        |
| MenuItemGroupLabel   | `CaN`    | `Menu`       | `children`, `mode`                                                                                                                            |
| MenuSeparator        | `CaO`    | `Menu`       | `mode`                                                                                                                                        |
| RadioGroupItem       | `CaG`    | `RadioGroup` | `disabled`, `invalid`, `text`, `checked`, `size`, `readOnly`, `state`, `mode` (`checked`, `size`, `readOnly`, `state` and `mode` design only) |
| SelectClearTrigger   | `CaM`    | `Select`     | `state`, `mode`                                                                                                                               |
| SelectItem           | `CaJ`    | `Select`     | `disabled`, `children`, `selected` (design only), `state`, `mode`                                                                             |
| SelectItemGroupLabel | `CaK`    | `Select`     | `children`, `mode`                                                                                                                            |
| TabsTrigger          | `CaB`    | `Tabs`       | `disabled`, `children`, `variant` (design only), `size` (design only), `orientation` (design only), `selected` (design only), `state`, `mode` |

Unlinked documentation components (chrome of the `Library` artboards, never linked):

| Component   | Paper ID | Props                                                       |
| ----------- | -------- | ----------------------------------------------------------- |
| DocHeader   | `Ca1`    | `eyebrow`, `title`, `description`, `snippet`, `mode`        |
| DocSection  | `Ca2`    | `title`, `note`, `children` (slot, `JSX.Element[]`), `mode` |
| DocPropsRow | `Ca3`    | `name`, `type`, `defaultValue`, `mode`                      |
