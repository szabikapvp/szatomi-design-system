Menu is a button that opens a short list of actions. The list floats over other content, so it uses the flat `float` fill: light grey in light, and slightly lighter than a panel in dark. It has no border and no shadow. It covers its button, so its first row is where the pointer already is.

- Items have an optional icon on the left and a `kbd` hint on the right. Hover and keyboard focus fill an item with `float-hover`, and its label keeps still. `danger` items are red. Separate groups with `{ separator: true }`.
- Keyboard: Enter, Space or ArrowDown opens and focuses the first item; arrows, Home and End move; Esc closes and returns focus to the button. A click outside closes it.
- **Consumer provides:** `items` (`{ label, icon, kbd, onSelect, danger, disabled }`), and a `label` for a text button or nothing for a ghost `more-vertical` icon button (`aria-label` names it). `align="end"` opens it from the right edge.
