Switch turns a setting on or off immediately, with no save button. The track is a 34 × 20px filled rectangle with 7px corners, not a pill: `control-active` with a `surface` knob when off, `inverse` with an `on-inverse` knob on the right when on. The knob slides over quickly.

- The label is clickable. Write it as the thing that is on ("Sync over mobile data"), not a question.
- **Consumer provides:** `label`, optional `hint`, `checked`/`onChange` or `defaultChecked`, `disabled`.
- If the change only applies after pressing Save, use `Checkbox` instead.
