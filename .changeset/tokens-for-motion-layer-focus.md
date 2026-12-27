---
'@renonreis/triquetra': minor
---

The time of the transitions, the layer of the overlays and the focus ring come from tokens, so a theme can change them. In the components, only the time of the transitions changes:

- A change of color takes 100 ms (`duration-fast`) instead of 150 ms: `Button`, `Checkbox`, `Input`, `RadioGroup`, `Tabs`, `Textarea`, the trigger and the clear button of `Select`, and the close button of `Dialog` and `Popover`. What turns or slides takes 200 ms (`duration-normal`): the arrow of `Menu` and `Select`, and the `Switch`.
- When the system asks for reduced motion, the `motion.duration` tokens are zero in every theme, so no transition takes time, also in your own classes that use them. Before, only the thumb of `Switch` stopped. The spinner of a loading `Button` still turns.
- New tokens `border-width.focus` (2 px, the focus ring) and `z-index.overlay` (50, everything that opens over the page), with their CSS variables (`--tq-border-width-focus`, `--tq-z-index-overlay`) and Tailwind utilities (`border-focus`, `z-overlay`).
- `theme.css` has the focus ring of the components as a utility: `focus-visible:focus-ring`. If you import `theme.css` with `layer()`, take the `layer()` away: Tailwind stops the build when a utility is inside a layer.
- If you extend our variants with a `tv` of your own (`extend: buttonVariants`), a number you pass no longer replaces our duration or layer. Add `!` to it: `duration-300!`, `z-10!`.
