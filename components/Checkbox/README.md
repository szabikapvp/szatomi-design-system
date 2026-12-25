Checkbox turns one independent option on or off. The box is a filled 20px square with `radius-sm` and no outline: `control` when off, `inverse` with an `on-inverse` check when on, and a dash when `indeterminate`.

- The label is Bold because it is clickable (it toggles the box). An optional `hint` sits under it in muted mono.
- **Consumer provides:** `label`, optional `hint`, `checked`/`onChange` or `defaultChecked`, `indeterminate`, `disabled`.
- For a setting that takes effect immediately, prefer `Switch`. For one choice out of several, use `RadioGroup` or `Toggle`.
