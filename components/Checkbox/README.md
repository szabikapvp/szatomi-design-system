Checkbox turns one independent option on or off. The box is a filled 16px square with `radius-sm` and no outline: `control-active` when off, `inverse` with an `on-inverse` check when on, and a dash when `indeterminate`.

- Clicking the label toggles the box. An optional `hint` sits under it in `muted`.
- **Consumer provides:** `label`, optional `hint`, `checked`/`onChange` or `defaultChecked`, `indeterminate`, `disabled`.
- For a setting that takes effect immediately, prefer `Switch`. For one choice out of several, use `RadioGroup` or `Toggle`.
