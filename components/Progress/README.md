Progress shows how far a task has got: a flat 8px bar (`control` track, `text` fill, 2px corners) under a label and a muted mono percentage. No stripes, no animation; it changes in steps as the value updates.

- `tone="ok"` turns the bar and value green when done; `tone="error"` turns them red when the task failed. Pair it with a `StatusLine` that says what happened.
- **Consumer provides:** `value`, optional `max` (default 100), `label`, `valueText` ("12 of 40 files") and `showValue`.
- When the total is unknown, use `Spinner` instead.
