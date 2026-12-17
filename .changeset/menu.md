---
'@renonreis/triquetra': minor
---

Add `Menu`, a list of actions opened from a button, built on Ark UI with its part names (`Menu.Root`, `Trigger`, `Content`, `Item`, `ItemGroup`, `ItemGroupLabel`, `Separator`). Ark gives the keyboard (arrows, Home, End, typeahead, Enter, Escape), the focus and the ARIA roles. It opens below the trigger, aligned to its start, hugs its items between 96 and 320 px, wraps long labels, shrinks and scrolls to stay inside the viewport, renders in a portal, and leaves nothing in the DOM while closed. Items are never a Tab stop, and a disabled link item never navigates. Every default can be overridden.
