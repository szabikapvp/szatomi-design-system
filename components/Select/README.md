Select picks one value from a list too long for a `Toggle` (five or more options). It is the native `<select>`, styled as a filled field, so it works with the keyboard, screen readers and the phone's own picker.

- A muted `chevron-down` sits on the right. Fill, hover, focus, error and disabled states match `Input`. In browsers that allow it (Chrome) the open list is a float that covers the field, with the chosen option in black. Elsewhere it is the device's own list.
- **Consumer provides:** `options` (strings or `{ value, label, disabled }`), `label`, and `value`/`onChange` or `defaultValue`. Add a `placeholder` ("Pick a host") to start with no value.
- For 2 to 4 short options, use `Toggle` instead.
