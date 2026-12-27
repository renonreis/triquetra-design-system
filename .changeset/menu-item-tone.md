---
'@renonreis/triquetra': minor
---

`Menu.Item` accepts `tone="negative"` for a destructive action, such as Delete: its text and icon use `status.negative.fg`, also while highlighted. A disabled item keeps the disabled color. Items without `tone` look the same as before. Color alone is not enough, so the label must name the action. No token changes its value; the description of `status.negative.fg` now mentions this use.
