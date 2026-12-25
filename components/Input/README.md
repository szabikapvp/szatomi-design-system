Input is a single-line field with a small, muted label above it.

- **Consumer provides:** `label` (a noun, sentence case), `value` with `onChange` or `defaultValue`, and an optional `hint`, `error` or `prefix`.
- `error` replaces the hint, draws a 1px red line around the field and sets the message in `accent-text`. Write it as a fix ("Must be between 1 and 65535."), not a blame.
- The field has no border: it is a `control` fill (`control-hover` on hover) with `pad-y-md`/`pad-x-md` padding, and reads on both `bg` and `surface`. Focus shows the 2px ink `focus` ring, which is never red, so it can't be mistaken for an error.
- Placeholders show an example value, never the label.
