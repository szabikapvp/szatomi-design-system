Progress shows how far a task has got: a flat 6px bar (`control` track, `text` fill, `radius-mark`) under a label and a muted percentage. The bar moves quickly and smoothly, and the number scrambles as it changes. No stripes.

- `tone="ok"` sets the value in `text` when done; `tone="error"` turns the bar and value red when the task failed. Pair it with a `StatusLine` that says what happened.
- **Consumer provides:** `value`, optional `max` (default 100), `label`, `valueText` ("12 of 40 files") and `showValue`.
- When the total is unknown, use `Spinner` instead.
