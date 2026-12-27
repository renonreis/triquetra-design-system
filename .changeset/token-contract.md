---
'@renonreis/triquetra': minor
---

Duration utilities, a description on every color and shadow, and deprecation notices. No token changes its value and no component changes its look.

- Apps that use Tailwind with `theme.css` get `duration-fast` (100 ms), `duration-normal` (200 ms) and `duration-slow` (300 ms), from the `motion.duration` tokens. Before, only `normal` reached Tailwind, as the default of `transition`.
- Every semantic color and shadow says when to use it, in `tokens.json` (`description`) and in the comments of `tokens.css`. `bg.muted` is for `fg.default` only: `fg.muted` and `border.focus` lack contrast on it.
- A token in `tokens.json` may have `deprecated`: `true`, or what to use instead. No token has it yet.
