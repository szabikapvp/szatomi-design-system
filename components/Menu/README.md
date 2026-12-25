Menu is a button that opens a short list of actions. It is the one place a line is drawn on purpose: the list floats over other content, so it gets a 1px `border-strong` edge around its `control` fill (no shadow).

- Items are Bold, with an optional muted icon on the left and a `kbd` hint on the right. Hover and keyboard focus fill an item with `control-hover`. `danger` items are `accent-text` on `accent-subtle`. Separate groups with `{ separator: true }`.
- Keyboard: Enter, Space or ArrowDown opens and focuses the first item; arrows, Home and End move; Esc closes and returns focus to the button. A click outside closes it.
- **Consumer provides:** `items` (`{ label, icon, kbd, onSelect, danger, disabled }`), and a `label` for a text button or nothing for a ghost `more-2` icon button (`aria-label` names it). `align="end"` opens it from the right edge.
