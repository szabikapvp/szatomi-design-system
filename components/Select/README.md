Select picks one value from a list too long for a `Toggle` (five or more options). It is the native `<select>`, styled as a filled field, so it works with the keyboard, screen readers and the phone's own picker.

- The value is set in Space Mono Bold, like everything clickable, with a muted `arrow-down-s` chevron on the right. Fill, hover, focus, error and disabled states match `Input`.
- **Consumer provides:** `options` (strings or `{ value, label, disabled }`), `label`, and `value`/`onChange` or `defaultValue`. Add a `placeholder` ("Pick a host") to start with no value.
- For 2 to 4 short options, use `Toggle` instead.
