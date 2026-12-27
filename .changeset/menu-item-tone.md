---
'@renonreis/triquetra': minor
---

`Menu.Item` takes `tone="negative"`, for an action that destroys something, such as Delete. The label and the icon use `color.status.negative.fg`, and a disabled item keeps the disabled color. The default, `neutral`, looks the same as before. Color alone is not enough: the label must name the action. The contrast of that color on `bg.subtle`, the highlight, is now tested in light and dark. No token changes its value.
