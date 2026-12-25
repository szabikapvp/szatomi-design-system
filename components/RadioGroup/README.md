RadioGroup picks exactly one option from a short list, shown as a stacked list of labelled choices. It uses native radios, so the arrow keys move the choice.

- Each radio is a filled 20px square (`radius-sm`, like `Checkbox`) that turns `inverse` with a round `on-inverse` dot when chosen. The dot, not the box shape, tells it apart from a checkbox.
- Labels are Bold; an option can carry a muted mono `hint`. Set `inline` for a single row of short options.
- **Consumer provides:** `options` (strings or `{ value, label, hint, disabled }`), a group `label`, and `value`/`onChange` or `defaultValue`.
- When the options are 2 to 4 single words and space is tight, `Toggle` is the compact alternative.
