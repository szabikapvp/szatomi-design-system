Textarea is the multi-line version of `Input`: a filled field for notes, configs and anything longer than a line.

- Same anatomy and states as `Input`: `control` fill, `control-hover` on hover, the focus ring on focus, the 1px red line and an `accent-text` message on `error`, `faint` when disabled. No border.
- **Consumer provides:** `label`, optional `hint` or `error`, `rows` (default 4) and the usual textarea props (`value`/`onChange`, `defaultValue`, `placeholder`).
- It resizes vertically only. Keep it under 12 rows; longer text belongs in an editor view.
