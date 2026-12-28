<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/brand/logo-color-dark.svg">
    <img src="assets/brand/logo-color.svg" width="300" alt="Triquetra Design System">
  </picture>
</h1>

**An engine for new products.** Design tokens and accessible React components, built on [Ark UI](https://ark-ui.com) and Tailwind CSS v4.

The triquetra is three interlaced arcs: **design**, **technology** and **product**, in one continuous loop.

📖 **Documentation (Storybook):** [triquetra.renon.dev](https://triquetra.renon.dev)

## Why Triquetra

Every new product repeats the same work before it gets to its own: buttons, forms, colors that people can read, a keyboard that works. Triquetra does that part once.

- **For a new product**, the components, their accessibility and the advice on when to use each one are already here. You start with what only your product has.
- **For a new brand**, the tokens change: colors, type, corners and button height. The components need zero or very few adjustments.
- **For a product or a team that needs its own path**, it is the starting point of another design system, as complete or as small as they need. The code is open, under the MIT license.

**Why not just a component library?** Triquetra uses one: the interactive components get their behavior from Ark UI. It adds what every product would otherwise redo: tokens for each brand, contrast checked by tests, and advice on when to use each component.

## Install

The package is published to GitHub Packages. Add this to your project's `.npmrc` (GitHub Packages requires a token with `read:packages`, even for public packages):

```ini
@renonreis:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

```bash
pnpm add @renonreis/triquetra
```

```tsx
import '@renonreis/triquetra/styles.css';
```

## Development

```bash
corepack enable
pnpm install
pnpm dev          # Storybook on http://localhost:6006
pnpm dev:sample   # Next.js sample app on http://localhost:3000
```

This is a pnpm + Turborepo monorepo:

| Workspace                            |                                                                  |
| ------------------------------------ | ---------------------------------------------------------------- |
| [`packages/react`](./packages/react) | `@renonreis/triquetra`: components and design tokens (published) |
| [`apps/storybook`](./apps/storybook) | Documentation, story tests and visual regression                 |
| [`apps/sample`](./apps/sample)       | Next.js App Router app consuming the package, with smoke tests   |

See [AGENTS.md](./AGENTS.md) for conventions, commands and contribution rules.

## License

[MIT](./LICENSE)

Icons by [Remix Icon](https://remixicon.com), licensed under the [Remix Icon License v1.0](https://github.com/Remix-Design/remixicon/blob/master/License).
