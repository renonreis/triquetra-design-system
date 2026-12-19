---
'@renonreis/triquetra': minor
---

Add the strong look for status and the icon slots of spec 0011:

- `Badge` and `Alert.Root` take `emphasis?: 'soft' | 'strong'` (default `soft`, the current look). `strong` fills the component with the new `status.<tone>.bg-strong` and `fg-on-strong` tokens (`bg.inverse` and `fg.inverse` for `neutral`).
- `Badge` takes `dot?: boolean`: a decorative dot in the text color before the children. An `svg` passed as a direct child is sized 12 px (`sm`) or 16 px (`md`).
- New `Menu.Indicator` part (`MenuIndicatorProps`): the trigger's chevron, decorative, turned 180° while the menu is open. An `svg` passed as a direct child of `Menu.Item` is 16 px.
