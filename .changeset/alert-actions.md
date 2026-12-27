---
'@renonreis/triquetra': minor
---

`Alert.Actions` holds one or two buttons under the description, inside `Alert.Content`. It sets their spacing, and they wrap on a narrow screen instead of overflowing. In an alert with `emphasis="strong"`, the focus ring of those buttons takes the color of the alert's text, because the usual blue almost disappears on the fill. The buttons look the same as anywhere else, and alerts without `Alert.Actions` do not change.

If you wrapped a button in a `div` inside the alert, as the comment on `Alert` said, replace that `div` with `Alert.Actions`. The types say which `variant` to use and which button goes first. The contrast of `color.border.focus` and `color.fg.default` on the soft status backgrounds is now tested in light and dark; no token changes its value.
