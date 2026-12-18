# 0012. Component registry

The Paper components that mirror DS components, with their links. The _Paper component sync_ in `AGENTS.md` reads this table; a run under spec 0012 writes it. A row is added when a run creates and links a component, and its commit and version change only when a sync updates the component. Each component's export is saved in [components/](components/).

File `01M7R4TP595GEKCEE8SHQCTJMX`. Every link has `importSource` `@renonreis/triquetra` and `repoUrl` `git@github.com:renonreis/triquetra-design-system.git`.

| Component | Paper ID | `exportName` | `filePath`                                        | `commit`   | `version` | Synced on  | Status |
| --------- | -------- | ------------ | ------------------------------------------------- | ---------- | --------- | ---------- | ------ |
| Badge     | `Ca4`    | `Badge`      | `packages/react/src/components/badge/badge.tsx`   | `8a041d9b` | none      | 2026-12-18 | linked |
| Button    | `Ca5`    | `Button`     | `packages/react/src/components/button/button.tsx` | `8a041d9b` | none      | 2026-12-18 | linked |

`version` is `none` while the link carries none: the pilot linked unreleased `main` (`8a041d9b`, after `0.8.0`), before the release cadence decision. The first release sync sets it. Neither folder changed since `0.8.0`.

Unlinked documentation components (chrome of the `Library` artboards, never linked):

| Component   | Paper ID | Props                                                       |
| ----------- | -------- | ----------------------------------------------------------- |
| DocHeader   | `Ca1`    | `eyebrow`, `title`, `description`, `snippet`, `mode`        |
| DocSection  | `Ca2`    | `title`, `note`, `children` (slot, `JSX.Element[]`), `mode` |
| DocPropsRow | `Ca3`    | `name`, `type`, `defaultValue`, `mode`                      |
