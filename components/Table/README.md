Table shows records with several comparable fields. It is the one component with row dividers: each body row has a 1px `border` line on top, because fill steps can't separate dense rows. There are no column lines and no header fill.

- Headers are the `caption` style (Space Mono Bold 12px, `muted`, sentence case). Sortable headers are buttons with an `expand-up-down` icon that turns into an up or down arrow.
- Cells are 14px Space Grotesk; set `mono` on a column for data (IPs, sizes, times), and `align: "right"` for numbers. Numbers use tabular figures.
- Clickable rows (`onRowClick`) get `surface-hover`, `surface-active` when pressed or selected (`selectedKey`), Enter/Space to activate, and their `primary` column (the first one by default) in Bold.
- **Consumer provides:** `columns` (`{ key, label, mono, align, sortable, sortValue, width, primary, render }`), `rows`, and optionally `rowKey` (default `id`), `defaultSort` or `sort`/`onSort`, `onRowClick`, `selectedKey`, `empty`, `dense`, `caption`.
- Inside a `Panel`, make the panel `flush`. On narrow screens the table scrolls sideways; for phone-first lists prefer `ListRow`.
