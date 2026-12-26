ListRow is one line of a `List`: a lead column, a title, muted metadata and trailing content. It is the basic unit of every szatomi listing.

- File and host names in titles need no `Name` wrapper. Numbers in the lead column are plain, never in a circle.
- **Consumer provides:** `title`, plus optional `meta`, `index` (a number or shortcut key in the lead column), `trailing` (a size, a `Tag`, a key hint), `selected`, and `onClick` or `href`.
- Use `icon` (a name from the icon list) instead of `index` for rows that are actions or kinds of item. Set `danger` for a destructive row: red text with the same fills as other rows.
- The selected row is black: `inverse` with `on-inverse` text. It keeps its number or icon, and the icon fills in. A faint 1px line separates the other rows.
- Wrap rows in `List` (the `ul`). Inside a `Panel`, set the panel to `flush`.
- Rows use `pad-y-md`/`pad-x-md`, which grows to `pad-y-lg`/`pad-x-lg` below 600px for touch.
