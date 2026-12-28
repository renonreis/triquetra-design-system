---
'@renonreis/triquetra': patch
---

In high contrast (forced colors, such as the contrast themes of Windows), the components keep their edges and their states. The browser replaces the colors and drops the shadows there, and nothing else drew some of the parts: `Switch` disappeared, the checked item of `RadioGroup` looked like the others, and so did the selected tab of `Tabs` when `enclosed` or vertical and the highlighted item of `Menu` and `Select`. `Button`, `Tooltip`, `Dialog` and the elevated `Card` had no edge, and the dot of `Badge` was gone. Now a border or a ring draws each of them, and a disabled text takes the gray of the system (`color.fg.disabled` is `GrayText`). Outside high contrast, nothing changes.
