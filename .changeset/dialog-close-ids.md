---
'@renonreis/triquetra': patch
---

Each `Dialog.CloseTrigger` has its own `id`. Before, a "Cancel" button and the corner "×" in the same dialog shared one. An `id` you pass still wins, and a dialog with `role="alertdialog"` still focuses its first close button when it opens.
