Toggle picks one option out of two or more, like a group of radio buttons drawn as connected segments: `easy | medium | hard`.

- **Consumer provides:** `options` (strings, or `{ value, label, icon, disabled }`), plus `value` and `onChange` (or `defaultValue` to let it manage itself) and a `label` naming the group for screen readers.
- The track is a `control` fill. The chosen segment is the inverse fill (`inverse` with `on-inverse` text, like the primary button); the others are `text` on the track and step to `control-hover`. The black box slides to the next option where the browser can do it. No dividers, no borders, no shadows.
- Keyboard: Tab enters the group once, the arrow keys move the choice (and select it), like radios. It is a `radiogroup` with `radio` buttons, so one option is always selected.
- Use it for 2 to 4 short options that change a view or a setting immediately (difficulty, sort order, list or grid). For more options or longer labels use a select; for an on/off switch use a single `Button`.
- `size="sm"` (6/12 padding) for dense toolbars, `block` to fill a phone-width row. Optional `icon` per option. Labels are sentence case.
