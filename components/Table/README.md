Table shows records with several comparable fields. Each body row after the first has a faint 1px `border` line on top. There are no column lines and no header fill.

- Headers are the `label` style in `muted`, sentence case. Sortable headers are buttons with an `expand-up-down` icon that turns into an up or down arrow.
- Cells are 14px. Set `align: "right"` for numbers. Numbers use tabular figures.
- Clickable rows (`onRowClick`) get `surface-hover`, `surface-active` when pressed or selected (`selectedKey`), Enter/Space to activate. The selected row is a rounded fill with no lines around it.
- **Consumer provides:** `columns` (`{ key, label, align, sortable, sortValue, width, primary, render }`), `rows`, and optionally `rowKey` (default `id`), `defaultSort` or `sort`/`onSort`, `onRowClick`, `selectedKey`, `empty`, `dense`, `caption`.
- Inside a `Panel`, make the panel `flush`. On narrow screens the table scrolls sideways; for phone-first lists prefer `ListRow`.
