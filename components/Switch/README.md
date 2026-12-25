Switch turns a setting on or off immediately, with no save button. The track is a 36 × 20px filled rectangle (`radius-sm`, not a pill): `control-active` with a `muted` knob when off, `inverse` with an `on-inverse` knob on the right when on. The knob jumps; it never slides.

- The label is Bold and clickable. Write it as the thing that is on ("Sync over mobile data"), not a question.
- **Consumer provides:** `label`, optional `hint`, `checked`/`onChange` or `defaultChecked`, `disabled`.
- If the change only applies after pressing Save, use `Checkbox` instead.
