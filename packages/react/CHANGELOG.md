# @renonreis/triquetra

## 0.20.0

### Minor Changes

- daade4e: `Link`: a link in a text, with the size and the weight of what is around it, or on its own. The line under the words is always there and gets thicker under the pointer, and the ring of the keyboard does not cover the words next to it. `tone="muted"` is for a link that supports the main text. `underline="hover"` is for one on its own, such as in a footer: it shows the line only under the pointer, and it is at least 24 px tall, to be easy to touch. With no `href` it is only text. For the link of Next.js or of another router, use `asChild`.
  
  In the `aesquina` theme, the color of a link (`color.fg.link`) is no longer the lime of the brand: it is the color of the text. So the line is what tells a link there. If your app writes `text-fg-link` by hand, use `Link`, or add an `underline` where there is none. In the `default` theme, nothing changes.
  
  The CSS grows by 0.4 kB (0.1 with gzip). An app that uses `Link` gets 0.6 kB of JavaScript (gzip) for it.

## 0.19.0

### Minor Changes

- c5c3b0a: In the `aesquina` theme, the focus ring around the panel of `Tabs` no longer cuts the first letters of its text. Its corners are now 6 px, not 14. The `default` theme does not change.
  
  A theme can now change these corners alone, with the new token `component.tabs.radius`. It comes with its CSS variable (`--tq-component-tabs-radius`) and Tailwind utility (`rounded-tabs`), and points at `radius.control`. A theme with large corners there has to change this one too.
  
  If your own CSS sets `--tq-radius-control` on a part of the page (any element other than `<html>`, `body` too), add `--tq-component-tabs-radius: var(--tq-radius-control)` next to it. Without it, the ring of the panels inside keeps the corners of the page.

### Patch Changes

- 88f9245: An app gets only the code of the components it uses, because each one now has its own file in the package. Before, any of them brought all the others. With Vite, the JavaScript of a page with only a `Button` goes from 162 to 84 kB (gzip), 68 of them from React. With the App Router of Next.js, a small page goes from 276 to 197 kB. Imports do not change.

## 0.18.0

### Minor Changes

- 773f3d1: In the `aesquina` theme, errors and destructive actions are red. Before, they had the grays of the brand, and a `negative` `Button` looked like a `secondary` one. The red is the one of the `triquetra` brand. It is not a color of `aesquina`: it only marks what goes wrong or cannot be undone.
  
  It reaches everything that uses the `negative` tokens, in light and in dark:
  
  - `Button` with `variant="negative"`, with a color of its own on hover again.
  - The `negative` items of a `Menu`.
  - `Alert` and `Badge` with `tone="negative"`, and the error of a `Toast`.
  - The border and the message of a field with an error, and the mark of a required one.
  
  No name changes, and the `triquetra` brand does not change. If your app has a color of its own in place of these grays, check whether it still needs it.
- 90a6f8c: New component: `Toast`, a short message on top of the page about something that just happened. Create a toaster with `createToaster()`, render `<Toast toaster={toaster} />` once near the root of the app, and call `toaster.success()`, `toaster.error()` or `toaster.info()` from any place in the code, such as after a request finishes. A toast can have one action, such as "Undo".
  
  - An error, or any toast with an action, stays until the person closes it or uses the action. The others leave after 8 seconds, and the time stops while the pointer or the focus is on a toast or the page is in a hidden tab.
  - Alt+T moves the focus to the toasts and Escape closes one. While a `Dialog` is open, the keyboard stays in it.
  - For a message that belongs to the page, keep using `Alert`.

### Patch Changes

- 50f9306: An empty `as` on `Box`, `Flex`, `Grid` or `Container` gives a `div`, as without it. Before, `as=""` stopped the page with an error, and `null` or `false` wrote `<null>` or `<false>` in the HTML. A template with no type checking passes one of them for data that is missing.

## 0.17.0

### Minor Changes

- ebff00e: `Heading` and `Text` write the titles and the texts of a page. Your app needs no Tailwind for them:
  
  - `Heading`: the title of the page or of one of its parts. `as` is its level, from `h1` to `h6`, and you always pick it. `size` is only its look.
  - `Text`: any other text. `size`, `weight` and `tone` change only what you ask for. The rest stays as in the text around it, so it works inside a title, a button or a background with a color.
  
  The size of both may change with the width of the screen, such as `size={{ initial: '2xl', lg: '4xl' }}`. `truncate` keeps the text on one line.
  
  A size now brings the space between its letters too, from eight new tokens, `font.letter-spacing.xs` to `font.letter-spacing.4xl`, with their CSS variables (such as `--tq-font-letter-spacing-2xl`). The Tailwind utilities are the ones of the sizes, such as `text-2xl`, and a `tracking-*` still wins over them. In the `default` theme the space is zero, so no component changes its look.
  
  In the `aesquina` theme, the other components change too:
  
  - Titles are bolder: `font.weight.semibold` is 700, not 600.
  - Lines are closer: `font.line-height.normal` is 1.375, not 1.5. A line of small text is about 2 px shorter, and so is what holds it, such as a `Card`, a `Dialog`, a `Menu` or a `Field`. `Button`, `Input`, `Alert`, `Badge` and `Tooltip` keep their height.
  - Letters are closer in the sizes `2xl`, `3xl` and `4xl`.
  
  Check two things in your app:
  
  - A `letter-spacing` on the page, or around a component, no longer reaches a text with one of our sizes. Set it on the text.
  - `styles.css` gives `body` the lines of the theme, `font.line-height.normal`. In the `default` theme it is the 1.5 that the page already had. If your CSS sets another one on `html`, move it to `body`. If your app has its own Tailwind, add `line-height: var(--tq-font-line-height-normal)` to your `body` rule, or `leading-normal` to its classes.
  
  `styles.css` grows by 5.5 kB (0.4 kB in gzip) and the JavaScript by 2 kB (0.5 kB in gzip).

### Patch Changes

- 742c595: The title of a `Card` in `sm` or `lg` has its lines as close as in `md`: 1.25 times the size of the text, not 1.5. One line takes 20 px instead of 24 in `sm`, and 25 instead of 30 in `lg`, so the card gets that much shorter.
  
  The cause was in how we merge classes: a font size took the line height of the component away. Two other things change with it:
  
  - A size you pass to a component, such as `className="text-2xl"` on a `Card.Title`, keeps the line height of the component. For another one, pass both (`text-2xl leading-normal`, or `text-2xl/normal`).
  - `Textarea` keeps its own line height, `font.line-height.normal`. Before, it took the one of your page, so it changes only in a page with another one.

## 0.16.0

### Minor Changes

- cc7f152: A theme can change the height of `Button` alone, one size at a time. The new tokens `component.button.height.sm`, `component.button.height.md` and `component.button.height.lg` come with their CSS variables (such as `--tq-component-button-height-lg`) and Tailwind utilities (such as `h-button-lg`). They point at `space.8`, `space.10` and `space.12`, the heights `Button` already had, so nothing changes in the `default` theme.
  
  In the `aesquina` theme, the `lg` button is 56 px tall instead of 48. Its other sizes and the other components do not change. An `lg` `Input` or `Select` keeps its 48 px, so on the same row give the button that height with `className="h-12"`.
  
  If you merge the classes of `buttonVariants` on your own, with `extend: buttonVariants` or `twMerge`, a height you pass no longer replaces ours. Add `!` to it, such as `h-16!`.
  
  If your own CSS sets one of those three spaces on a part of the page (any element other than `<html>`, `body` too), set the height next to it, such as `--tq-component-button-height-lg: var(--tq-space-12)`. Without it, the buttons inside keep the height of the page.
- b9868c3: Four components put the others in place, with the spaces of the design system. Your app needs no Tailwind for them:
  
  - `Flex`: a row or a column, with `direction`, `align`, `justify`, `wrap` and `gap`.
  - `Grid`: up to four equal columns, or two in a proportion, `2fr 1fr` or `5fr 4fr`.
  - `Container`: the width of a page and the space at its sides. `size="sm"` is for a text or a form alone in the page.
  - `Box`: one block inside the others. `grow` takes the space left, `span` takes more than one column, and `hideBelow` and `hideFrom` show it only on some screens. `Flex` and `Grid` take these props too.
  
  Almost every value may change with the width of the screen, such as `columns={{ initial: '1', lg: '2' }}`. `Responsive` is the type of such a value.
  
  They only write classes, never a `style`, so they work in the HTML of the server under a strict Content Security Policy. In a template that passes the children as HTML, such as `.astro`, use `as` and not `asChild`.
  
  The width of a page is a new token, `size.container.page` (1440 px), with its CSS variable (`--tq-size-container-page`) and Tailwind utility (`max-w-page`). `theme.css` also has the utilities `grid-cols-2-1` and `grid-cols-5-4`.
  
  `styles.css` grows by 13 kB (1.7 kB in gzip) and the JavaScript by 8 kB (1.9 kB in gzip). The other components do not change.

## 0.15.0

### Minor Changes

- 36ad75a: A second brand, `aesquina`, with a theme of the same name: lime and charcoal, pill buttons, larger corners and text from 14 px up. To use it, set both on `<html>`: `data-brand="aesquina" data-theme="aesquina"`. The `triquetra` brand does not change.
  
  - Its font, Archivo, is not in the package. Load it in your app; without it, the text takes the font of the system.
  - It was designed for dark mode. The light one passes the contrast checks, but nobody designed it.
  - It has no red, amber or blue. Only the `positive` and `highlight` tones have a color: the others are grays, and a `negative` `Button` looks like a `secondary` one. The text has to say what it means.
  - In an `Alert` with one of those grays, use `variant="secondary"` for the main action, as in a `neutral` one. In dark mode, a `neutral` button there looks like plain text under the pointer.
  - The CSS holds both brands, so it grows by about 0.8 kB (gzip).
- 36ad75a: A theme can change the corners of `Checkbox` alone, such as to keep it square while the other controls get rounder. The new token `component.checkbox.radius` comes with its CSS variable (`--tq-component-checkbox-radius`) and Tailwind utility (`rounded-checkbox`). It points at `radius.control`, so no component changes its look, and a theme that changes only `radius.control` still changes `Checkbox`.
  
  If your own CSS sets `--tq-radius-control` on a part of the page (any element other than `<html>`, `body` too), add `--tq-component-checkbox-radius: var(--tq-radius-control)` next to it. Without it, the checkboxes inside keep the corners of the page.

## 0.14.1

### Patch Changes

- 9a88193: In high contrast (forced colors, such as the contrast themes of Windows), the components keep their edges and their states. The browser replaces the colors and drops the shadows there, and nothing else drew some of the parts: `Switch` disappeared, the checked item of `RadioGroup` looked like the others, and so did the selected tab of `Tabs` when `enclosed` or vertical and the highlighted item of `Menu` and `Select`. `Button`, `Tooltip`, `Dialog` and the elevated `Card` had no edge, and the dot of `Badge` was gone. Now a border or a ring draws each of them, and a disabled text takes the gray of the system (`color.fg.disabled` is `GrayText`). Outside high contrast, nothing changes.

## 0.14.0

### Minor Changes

- 1b1575a: `Popover.Anchor` positions the panel from another element instead of the trigger, such as the whole field around a small button. Wrap that element in it, with the trigger inside or outside. Focus still returns to the trigger when the panel closes, and a press on the anchor outside the trigger closes the panel. Popovers without `Popover.Anchor` do not change.

## 0.13.0

### Minor Changes

- 945263c: `Alert.Actions` holds one or two buttons under the description, inside `Alert.Content`. It sets their spacing, and they wrap on a narrow screen instead of overflowing. In an alert with `emphasis="strong"`, the focus ring of those buttons takes the color of the alert's text, because the usual blue almost disappears on the fill. The buttons look the same as anywhere else, and alerts without `Alert.Actions` do not change.
  
  If you wrapped a button in a `div` inside the alert, as the comment on `Alert` said, replace that `div` with `Alert.Actions`. The types say which `variant` to use and which button goes first. The contrast of `color.border.focus` and `color.fg.default` on the soft status backgrounds is now tested in light and dark; no token changes its value.
- 38ab673: A theme can change the corners of `Button` alone, such as for pill buttons, and leave every other component as it is. The new token `component.button.radius` comes with its CSS variable (`--tq-component-button-radius`) and Tailwind utility (`rounded-button`). It points at `radius.control`, so no component changes its look, and a theme that changes only `radius.control` still changes `Button`.
  
  If your own CSS sets `--tq-radius-control` on a part of the page (any element other than `<html>`, `body` too), add `--tq-component-button-radius: var(--tq-radius-control)` next to it. Without it, the buttons inside keep the corners of the page.

## 0.12.0

### Minor Changes

- 8d6d6ba: `Menu.Item` takes `tone="negative"`, for an action that destroys something, such as Delete. The label and the icon use `color.status.negative.fg`, and a disabled item keeps the disabled color. The default, `neutral`, looks the same as before. Color alone is not enough: the label must name the action. The contrast of that color on `bg.subtle`, the highlight, is now tested in light and dark. No token changes its value.
- fe6d01e: The time of the transitions, the layer of the overlays and the focus ring come from tokens, so a theme can change them. In the components, only the time of the transitions changes:
  
  - A change of color takes 100 ms (`duration-fast`) instead of 150 ms: `Button`, `Checkbox`, `Input`, `RadioGroup`, `Tabs`, `Textarea`, the trigger and the clear button of `Select`, and the close button of `Dialog` and `Popover`. What turns or slides takes 200 ms (`duration-normal`): the arrow of `Menu` and `Select`, and the `Switch`.
  - When the system asks for reduced motion, the `motion.duration` tokens are zero in every theme, so no transition takes time, also in your own classes that use them. Before, only the thumb of `Switch` stopped. The spinner of a loading `Button` still turns.
  - New tokens `border-width.focus` (2 px, the focus ring) and `z-index.overlay` (50, everything that opens over the page), with their CSS variables (`--tq-border-width-focus`, `--tq-z-index-overlay`) and Tailwind utilities (`border-focus`, `z-overlay`).
  - `theme.css` has the focus ring of the components as a utility: `focus-visible:focus-ring`. If you import `theme.css` with `layer()`, take the `layer()` away: Tailwind stops the build when a utility is inside a layer.
  - If you extend our variants with a `tv` of your own (`extend: buttonVariants`), a number you pass no longer replaces our duration or layer. Add `!` to it: `duration-300!`, `z-10!`.

### Patch Changes

- fe6d01e: A class you pass to a component replaces the one of the component for every token. Before, the merge did not know the names of our tokens: a `Card` with `className="rounded-none"` stayed rounded, and `font-regular` took the brand font away. The text of a `Tooltip` had this problem on its own: it used the font of the page, and now it uses the brand font.

## 0.11.3

### Patch Changes

- c9637d2: A `Tooltip` with a long text wraps to fit a narrow screen, with 8 px free on each side. Before, at 320 px wide, it went past the edge and the page scrolled sideways. Tooltips that fit look the same as before. To turn it off, pass `positioning={{ fitViewport: false }}`.

## 0.11.2

### Patch Changes

- 710feb1: The types say which size to use in every component that has `size`. The comment on `Button` also says what to do when no action is the main one, in which order to put the buttons and when an action is `negative`. The comment on `Alert` says how to add an action to it. No component changes.

## 0.11.1

### Patch Changes

- ed12920: A `Button` rendered as a link (`asChild` around an `a`) changes color on hover and while pressed, like any other button. Before, only a real `button` did. A disabled or loading button behaves as before.
- 760c12d: Each `Dialog.CloseTrigger` has its own `id`. Before, a "Cancel" button and the corner "×" in the same dialog shared one. An `id` you pass still wins, and a dialog with `role="alertdialog"` still focuses its first close button when it opens.
- ba35156: A horizontal `Tabs.List` that does not fit scrolls sideways instead of overflowing the page, and keeps the selected tab in view, whether it was selected by click, keyboard, `value` or `defaultValue`, and when the space or the tabs change size. The focus ring of a `line` tab is now drawn inside the tab, so the scroll area does not cut it. Tabs that fit look the same as before.
- b39d425: The types say when to use each component. The comment on every component, which your editor shows on hover, now has what it is for, when to use it, when not to and what to use instead, plus how to choose a variant, a tone or a role. Every part of a compound component (`Dialog.Footer`, `Select.Item`…) has its own comment too: before, most of them were lost in the build. The README says how to paint the `body` in an app that uses Tailwind with `theme.css`. No component changes.

## 0.11.0

### Minor Changes

- 7e0a382: Duration utilities, a description on every color and shadow, and deprecation notices. No token changes its value and no component changes its look.
  
  - Apps that use Tailwind with `theme.css` get `duration-fast` (100 ms), `duration-normal` (200 ms) and `duration-slow` (300 ms), from the `motion.duration` tokens. Before, only `normal` reached Tailwind, as the default of `transition`.
  - Every semantic color and shadow says when to use it, in `tokens.json` (`description`) and in the comments of `tokens.css`. `bg.muted` is for `fg.default` only: `fg.muted` and `border.focus` lack contrast on it.
  - A token in `tokens.json` may have `deprecated`: `true`, or what to use instead. No token has it yet.

## 0.10.0

### Minor Changes

- cd61885: Add the `notice` and `highlight` status roles:
  
  - `Badge` and `Alert.Root` take `tone="notice"`, for announcements and maintenance advisories, and `tone="highlight"`, for featured content and upsells, both with the soft and the strong look. `Alert.Indicator` draws a megaphone for `notice` and a star for `highlight`, so the tones don't depend on color alone.
  - New tokens `color.status.notice.*` and `color.status.highlight.*` (`bg`, `fg`, `border`, `bg-strong`, `fg-on-strong`), in light and dark, with their CSS variables (`--tq-color-status-notice-bg`) and Tailwind utilities (`bg-status-notice-bg`). They come from two new brand roles, `--tq-brand-color-notice-*` (orange) and `--tq-brand-color-highlight-*` (purple). Every pair passes WCAG AA (4.5:1). No existing token changes.

## 0.9.0

### Minor Changes

- a9c254e: Add the strong look for status and the icon slots of spec 0011:
  
  - `Badge` and `Alert.Root` take `emphasis?: 'soft' | 'strong'` (default `soft`, the current look). `strong` fills the component with the new `status.<tone>.bg-strong` and `fg-on-strong` tokens (`bg.inverse` and `fg.inverse` for `neutral`).
  - `Badge` takes `dot?: boolean`: a decorative dot in the text color before the children. An `svg` passed as a direct child is sized 12 px (`sm`) or 16 px (`md`).
  - New `Menu.Indicator` part (`MenuIndicatorProps`): the trigger's chevron, decorative, turned 180° while the menu is open. An `svg` passed as a direct child of `Menu.Item` is 16 px.
- 53d6477: Add the strong status tokens (spec 0011): `color.status.<tone>.bg-strong` and `color.status.<tone>.fg-on-strong` for `positive`, `warning`, `negative` and `informative`, in light and dark, with their CSS variables (`--tq-color-status-<tone>-bg-strong`, `--tq-color-status-<tone>-fg-on-strong`) and Tailwind utilities (`bg-status-<tone>-bg-strong`, `text-status-<tone>-fg-on-strong`). Light uses step 600 of each status hue with white text, dark uses step 400 with `neutral.900` text; every pair passes WCAG AA (4.5:1). No existing token changes.

### Patch Changes

- 8a041d9: Draw the component icons from Remix Icon (spec 0011): the Select chevron, check and clear icons, the Checkbox check and dash, the Dialog and Popover close icons and the Alert tone icons now use Remix Icon line icons, in boxes of the same size as before. Only the look changes: parts, props, `aria` and `data-*` attributes stay the same (Alert keeps its `data-icon` values). The package gains no runtime dependency. Icons by Remix Icon (https://remixicon.com), licensed under the Remix Icon License v1.0.

## 0.8.0

### Minor Changes

- 0217599: Add `Menu`, a list of actions opened from a button, built on Ark UI with its part names (`Menu.Root`, `Trigger`, `Content`, `Item`, `ItemGroup`, `ItemGroupLabel`, `Separator`). Ark gives the keyboard (arrows, Home, End, typeahead, Enter, Escape), the focus and the ARIA roles. It opens below the trigger, aligned to its start, hugs its items between 96 and 320 px, wraps long labels, shrinks and scrolls to stay inside the viewport, renders in a portal, and leaves nothing in the DOM while closed. Items are never a Tab stop, and a disabled link item never navigates. Every default can be overridden.

## 0.7.0

### Minor Changes

- 0e37ef1: Brand palette (spec 0010): the color primitives now follow the Triquetra brand (Estudo C), and `primary` is blue and `secondary` orange. Visual change: the primary action, links and the focus ring are blue in light and dark (the primary action was graphite in light and white in dark), and the secondary action is orange. The dark `fg.muted` is one step lighter (`neutral.200`) to keep 4.5:1 on the new greys. Grey middle steps are slightly lighter. A `purple` primitive is added (no role yet). Every WCAG AA pair still passes.

## 0.6.0

### Minor Changes

- fded868: Add `Popover`, a panel opened by a click that holds text, links or a small form, built on Ark UI with Dialog's part names (`Popover.Root`, `Trigger`, `Content`, `Header`, `Title`, `Description`, `Body`, `Footer`, `CloseTrigger`). It is not modal: focus moves in and returns to the trigger, and Escape, the close button or an outside press close it. It opens below the trigger, is 320 px wide, shrinks and scrolls to stay inside the viewport, renders in a portal, and leaves nothing in the DOM while closed. Every default can be overridden.

### Patch Changes

- d45d0c2: Correct the `radius.overlay` description: Popover uses `radius.surface`. No value changes.

## 0.5.0

### Minor Changes

- 4d93c4d: Add `Alert`, an inline status message with `Alert.Root`, `Alert.Indicator`, `Alert.Content`, `Alert.Title` and `Alert.Description`. It takes the same five tones as `Badge` (`informative` by default), shows a built in icon per tone, and sets no live region role unless you pass `role="status"` or `role="alert"`.
- e847bc5: Add `Badge`: a small static label for status and counts. Five tones (`neutral`, `positive`, `warning`, `negative`, `informative`) on the status color roles, a soft look with a 1 px border, a pill shape and two sizes (`sm`, `md`). Exports `Badge`, `BadgeProps`, `badgeVariants` and `BadgeVariants`.
- 57c2ce2: Add `RadioGroup`: a single choice group on Ark UI's Radio Group, styled like Checkbox with a round control. Parts `Root`, `Label`, `Item`, `ItemControl` and `ItemText`; `size` (`sm`, `md`, `lg`) on `Root`; vertical by default, or `orientation="horizontal"`. Exports `RadioGroup`, `RadioGroupRootProps`, `RadioGroupLabelProps`, `RadioGroupItemProps`, `RadioGroupItemControlProps`, `RadioGroupItemTextProps`, `radioGroupVariants` and `RadioGroupVariants`.
- 91ae44c: Add `Textarea` and `Field.Textarea`: a multi line text field that matches Input, with `size`, `rows` (3 by default), vertical resize and opt in `autoresize`. Exports `Textarea`, `TextareaProps`, `textareaVariants`, `TextareaVariants` and `FieldTextareaProps`.
- eae6f18: Add `Tooltip`, a short hint on pointer hover and keyboard focus, built on Ark UI with `Tooltip.Root`, `Tooltip.Trigger` and `Tooltip.Content`. It opens on top by default, keeps the content hoverable (WCAG 1.4.13), renders the content in a portal, and leaves nothing in the DOM while closed. Every default can be overridden through Ark's props.

## 0.4.0

### Minor Changes

- d568198: Add the `Tabs` compound component (`Tabs.Root`, `Tabs.List`, `Tabs.Trigger`, `Tabs.Content`) on top of Ark UI, with `line` and `enclosed` variants, `sm`/`md`/`lg` sizes and horizontal or vertical orientation.
- e56058c: Add the `Checkbox` compound component (`Checkbox.Root`, `Control`, `Indicator`, `Label`, `Group`) on Ark UI: checked, unchecked and indeterminate states, three sizes, `Field.Root` integration (invalid, required, disabled, helper and error text) and groups with several values.
- f62757e: Add the `Select` compound component (single and `multiple`) on Ark UI Select: `Select.Root` (sizes `sm`, `md`, `lg`), `Label`, `Control`, `Trigger`, `ValueText`, `Indicator`, `ClearTrigger`, `Content`, `ItemGroup`, `ItemGroupLabel`, `Item`, `ItemText` and `ItemIndicator`, plus `selectVariants` and a re-exported `createListCollection` to build its items. Inside `Field.Root`, it takes the field's label, states, and helper/error text.
- 73d0ef0: Add the `Switch` compound component (`Switch.Root`, `Control`, `Thumb`, `Label`) on Ark UI: an on/off toggle exposed as `role="switch"`, three sizes, form submission (`name`, `value`) and `Field.Root` integration (invalid, required, disabled, read-only, helper and error text).

## 0.3.0

### Minor Changes

- 7bf4d14: The brand sans font is now **Geist Sans**, shipped with the package (variable, weights 100–900, normal and italic, SIL OFL 1.1). `styles.css` includes its `@font-face` rules. Apps that use Tailwind import the new `@renonreis/triquetra/fonts.css` entry point next to `tokens.css` and `theme.css`.

### Patch Changes

- 9e30e14: Type declarations now use explicit `.js` extensions in relative imports, so projects with `moduleResolution: "node16"` or `"nodenext"` resolve the component types instead of getting `any`.

## 0.2.2

### Patch Changes

- 1c36c3d: The bundle now starts with a `'use client'` directive, so components can be imported from React Server Components (Next.js App Router) without a wrapper.

## 0.2.1

### Patch Changes

- 963f185: The package now lives in `packages/react` of the Triquetra monorepo and ships a README. No API or styling changes.

## 0.2.0

### Minor Changes

- cdf1e8c: Add `Button`, built on Ark UI's `ark.button`: variants `primary`, `secondary`, `neutral`, `negative` and `ghost`; sizes `sm`, `md` and `lg`; `fullWidth`; `loading`, which stays focusable and sets `aria-busy`; and `asChild`. Also declares `react` and `react-dom` (`^18.3 || ^19`) as peer dependencies.
- 00560f5: Add `Card`, a compound component (`Card.Root`, `Header`, `Title`, `Description`, `Body`, `Footer`) with `outline` and `elevated` variants and `sm`, `md` and `lg` sizes. Every part supports `asChild`; `Card.Title` renders an `h3` by default.
- de883e9: Add `Dialog`, built on Ark UI's `Dialog`: `Dialog.Root` (sizes `sm`, `md` and `lg`; lazily mounted), `Trigger`, `Content` (portal, backdrop and positioner), `Header`, `Title`, `Description`, `Body`, `Footer` and `CloseTrigger` (a labelled "×" icon button, or `asChild` around your own button). Also adds `size.container.*` tokens, exposed as the Tailwind `max-w-{xs,sm,md,lg,xl}` utilities.
- f6c49b8: Add `Field`, built on Ark UI's `Field`: `Field.Root`, `Label`, `RequiredIndicator`, `Input`, `HelperText` and `ErrorText`. Labels, descriptions and the `invalid`, `required`, `disabled` and `readOnly` states are wired to the input automatically; the error text renders only while the field is invalid and is announced politely.
- 581ebdf: Add `Input`, built on Ark UI's `Field.Input`: sizes `sm`, `md` and `lg`, plus invalid, disabled and read-only states. It works standalone or inside `Field.Root`, which wires the label, descriptions and states.

## 0.1.0

### Minor Changes

- 05ca343: Add Triquetra design tokens (DTCG 2025.10): six OKLCH palettes (grey, blue, green, red, yellow, orange, steps 0–900), the `triquetra` brand (roles: primary on grey, secondary on blue, neutral, positive, warning, negative, informative), and the `default` theme in light and dark. Ships `styles.css` with the tokens and a Tailwind v4 theme that exposes only semantic utilities, plus `tokens.css`, `theme.css` and `tokens.json`.
