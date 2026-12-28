---
'@renonreis/triquetra': minor
---

A theme can change the height of `Button` alone, one size at a time. The new tokens `component.button.height.sm`, `component.button.height.md` and `component.button.height.lg` come with their CSS variables (such as `--tq-component-button-height-lg`) and Tailwind utilities (such as `h-button-lg`). They point at `space.8`, `space.10` and `space.12`, the heights `Button` already had, so nothing changes in the `default` theme.

In the `aesquina` theme, the `lg` button is 56 px tall instead of 48. Its other sizes and the other components do not change. An `lg` `Input` or `Select` keeps its 48 px, so on the same row give the button that height with `className="h-12"`.

If you merge the classes of `buttonVariants` on your own, with `extend: buttonVariants` or `twMerge`, a height you pass no longer replaces ours. Add `!` to it, such as `h-16!`.

If your own CSS sets one of those three spaces on a part of the page (any element other than `<html>`, `body` too), set the height next to it, such as `--tq-component-button-height-lg: var(--tq-space-12)`. Without it, the buttons inside keep the height of the page.
