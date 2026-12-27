---
'@renonreis/triquetra': minor
---

Add the `notice` and `highlight` status roles:

- `Badge` and `Alert.Root` take `tone="notice"`, for announcements and maintenance advisories, and `tone="highlight"`, for featured content and upsells, both with the soft and the strong look. `Alert.Indicator` draws a megaphone for `notice` and a star for `highlight`, so the tones don't depend on color alone.
- New tokens `color.status.notice.*` and `color.status.highlight.*` (`bg`, `fg`, `border`, `bg-strong`, `fg-on-strong`), in light and dark, with their CSS variables (`--tq-color-status-notice-bg`) and Tailwind utilities (`bg-status-notice-bg`). They come from two new brand roles, `--tq-brand-color-notice-*` (orange) and `--tq-brand-color-highlight-*` (purple). Every pair passes WCAG AA (4.5:1). No existing token changes.
