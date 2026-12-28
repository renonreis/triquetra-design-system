# @renonreis/triquetra

Accessible React components and design tokens of the [Triquetra Design System](https://triquetra.renon.dev), built on [Ark UI](https://ark-ui.com) and Tailwind CSS v4.

An engine for new products: the components, their accessibility and the advice on when to use each one are already here, so you start with what only your product has.

## Install

The package is published to GitHub Packages, which requires a token with `read:packages` even for public packages:

```ini
# .npmrc
@renonreis:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

```bash
pnpm add @renonreis/triquetra
```

## Use

```tsx
import '@renonreis/triquetra/styles.css';
import { Button } from '@renonreis/triquetra';

export function App() {
  return <Button>Hello</Button>;
}
```

Not sure which component or variant to use? The comment on each one says what it is for, when to use it, when not to and what to use instead. Your editor shows it on hover, and [the documentation](https://triquetra.renon.dev) opens each page with it.

Set `data-mode="light|dark"` (and optionally `data-brand` and `data-theme`) on `<html>`. Without `data-mode`, the mode follows the system preference.

The package has two brands. `triquetra` is the default, with the `default` theme. `aesquina` goes with the theme of the same name:

```html
<html data-brand="aesquina" data-theme="aesquina" data-mode="dark"></html>
```

Its font, Archivo, is not in the package, so the app loads it. It was designed for dark mode: the light one passes the contrast checks, but nobody designed it.

`data-mode` alone also switches the mode of a part of the page; to switch its brand or theme, set the three attributes on the same element, and on every element inside it that sets any of them. Dialog, Menu, Popover, Select, Toast and Tooltip open in `body`, so they follow `<html>`, not the part that opens them.

When the system asks for reduced motion, the duration tokens are zero in every theme, so no transition takes time. The spinner of a loading `Button` still turns.

In high contrast (forced colors, such as the contrast themes of Windows), the browser replaces the colors and drops the shadows. The components keep their edges and their states with borders, and a disabled text takes the gray of the system.

| Entry point                        | Contents                                                                     |
| ---------------------------------- | ---------------------------------------------------------------------------- |
| `@renonreis/triquetra`             | Components and their prop types                                              |
| `@renonreis/triquetra/styles.css`  | Everything compiled (Geist font + tokens + component styles)                 |
| `@renonreis/triquetra/fonts.css`   | `@font-face` for Geist Sans (variable, SIL OFL 1.1), files in `dist/fonts/`  |
| `@renonreis/triquetra/tokens.css`  | CSS custom properties only                                                   |
| `@renonreis/triquetra/theme.css`   | Tailwind v4 `@theme` mapping the semantic tokens, for apps that use Tailwind |
| `@renonreis/triquetra/tokens.json` | Resolved token values per brand, theme and mode                              |

### Layout

`Flex`, `Grid`, `Container` and `Box` put the other components in place, with the spaces of the design system. Their classes come in `styles.css`, so your app needs no Tailwind:

```tsx
import { Box, Button, Container, Flex, Grid, Input } from '@renonreis/triquetra';

export function Page() {
  return (
    <Container as="main" py="8">
      <Flex direction="column" gap="8">
        <Flex gap="2">
          <Box grow>
            <Input type="search" aria-label="Search" />
          </Box>
          <Button>Search</Button>
        </Flex>
        <Grid columns={{ initial: '1', lg: '2fr 1fr' }} gap="6">
          <article>…</article>
          <aside>…</aside>
        </Grid>
      </Flex>
    </Container>
  );
}
```

A value may change with the width of the screen. Each one holds from its width up: `sm` is 640 px, `md` 768, `lg` 1024 and `xl` 1280.

They only write classes, never a `style`, so they work in the HTML of the server under a strict Content Security Policy. In a template that passes the children as HTML, such as `.astro`, pick the element with `as` (`as="ul"`). There, `asChild` loses its classes.

### Text

`Heading` and `Text` write the titles and the texts of a page. The font, the weight of a title, the height of the lines and the space between the letters come from the theme:

```tsx
import { Flex, Heading, Text } from '@renonreis/triquetra';

export function Intro() {
  return (
    <Flex as="header" direction="column" gap="2">
      <Heading as="h1" size={{ initial: '2xl', lg: '4xl' }}>
        Handbook <Text tone="muted">2027</Text>
      </Heading>
      <Text as="p" size="lg">
        How we work, from the first day.
      </Text>
    </Flex>
  );
}
```

`as` is the level of the title in the page, and `size` is only its look. A `Text` keeps the size, the weight and the color of what is around it, and changes only what you ask for.

A text with no component keeps the font, the color and the lines that `styles.css` gives to `body`.

### Links

`Link` goes in a text, with the size and the weight of what is around it, or on its own:

```tsx
import { Link, Text } from '@renonreis/triquetra';

export function Help() {
  return (
    <>
      <Text as="p">
        Read <Link href="/guide">the guide</Link> first.
      </Text>
      <Link href="/privacy" tone="muted" underline="hover">
        Privacy
      </Link>
    </>
  );
}
```

The line under the words is always there, because a color alone does not tell a link from a text. Only a link on its own, such as in a footer, can show it just under the pointer, with `underline="hover"`.

With no `href`, such as when the data is missing, it is only text.

### Next.js (App Router) and React Server Components

Each component is a client module (`'use client'`), so you can import it from a Server Component. Simple components such as `Button` render there directly. Compound components (`Card.Root`, `Dialog.Content`…) can't be accessed with a dot from a Server Component, so use them inside your own `'use client'` component:

```tsx
'use client';
import { Card } from '@renonreis/triquetra';

export function ProfileCard() {
  return (
    <Card.Root>
      <Card.Header>
        <Card.Title asChild>
          <h2>Profile</h2>
        </Card.Title>
      </Card.Header>
    </Card.Root>
  );
}
```

`Card.Title` renders an `h3` by default. Use `asChild` to pick the heading level that fits your page outline.

For the link of Next.js, put our `Link` around it, with `asChild`. This works in a Server Component too:

```tsx
import { Link } from '@renonreis/triquetra';
import NextLink from 'next/link';

export function BackLink() {
  return (
    <Link asChild>
      <NextLink href="/projects">All projects</NextLink>
    </Link>
  );
}
```

`createToaster` runs in the browser, so call it in a `'use client'` file. Render its `Toast` once, in the root layout, and import `toaster` in any client code that has something to say:

```tsx
'use client';
import { createToaster, Toast } from '@renonreis/triquetra';

export const toaster = createToaster();

export function Toasts() {
  return <Toast toaster={toaster} />;
}
```

### Apps that use Tailwind CSS v4

Instead of `styles.css`, import the font, the tokens and the theme into your own Tailwind entry and scan the package, so component classes are generated with yours (one preflight, one utility layer):

```css
@import 'tailwindcss';
@import '@renonreis/triquetra/fonts.css';
@import '@renonreis/triquetra/tokens.css';
@import '@renonreis/triquetra/theme.css';
@source '../node_modules/@renonreis/triquetra/dist/*.js';

@layer base {
  body {
    background-color: var(--tq-color-bg-canvas);
    color: var(--tq-color-fg-default);
    font-family: var(--tq-font-family-body);
    line-height: var(--tq-font-line-height-normal);
    -webkit-font-smoothing: antialiased;
  }
}
```

The `body` rule is up to you here: `styles.css` has it, but `tokens.css` and `theme.css` only define variables. Without it, the page keeps the browser's white background and black text, also in dark mode. The same in classes: `<body class="bg-bg-canvas font-body leading-normal text-fg-default antialiased">`.

`theme.css` replaces Tailwind's default theme: only Triquetra's semantic utilities exist (`bg-bg-surface`, `text-fg-muted`, `p-4`…). Import it without `layer()`: it defines a utility, `focus-ring`, and Tailwind stops the build when one is inside a layer. See [`apps/sample`](https://github.com/renonreis/triquetra-design-system/tree/main/apps/sample) for a complete Next.js example.

Documentation and live examples: [triquetra.renon.dev](https://triquetra.renon.dev).

## License

MIT
