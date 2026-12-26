Progress shows how far a task has got: a row of 16 squares of 8px under a label, with a muted percentage beside it. The squares fill up from the left, and the number just changes.

- `tone="ok"` sets the value in `text` when done; `tone="error"` turns the value red when the task failed. Pair it with a `StatusLine` that says what happened.
- **Consumer provides:** `value`, optional `max` (default 100), `label`, `valueText` ("12 of 40 files") and `showValue`.
- When the total is unknown, use `Spinner` instead.
