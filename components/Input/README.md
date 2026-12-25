Input is a single-line field set in mono, because what the user types is data. The label above it is set in sans.

- **Consumer provides:** `label` (a noun, sentence case), `value` with `onChange` or `defaultValue`, and an optional `hint`, `error` or `prefix`.
- `error` replaces the hint, turns the field's fill `accent-subtle`, sets the message in `accent-text`. Write it as a fix ("Must be between 1 and 65535."), not a blame.
- The field has no border: it is a `control` fill (`control-hover` on hover) with `pad-y-md`/`pad-x-md` padding, and reads on both `bg` and `surface`. Focus shows the 2px `focus` ring. The value is set in Space Mono Bold.
- Placeholders show an example value, never the label.
