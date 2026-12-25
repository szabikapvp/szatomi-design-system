ListRow is one line of a `List`: a lead column, a mono title, muted mono metadata and trailing content. It is the basic unit of every szatomi listing.

- The title is Bold (700) because the whole row is clickable, so file and host names in titles need no `Name` wrapper.
- **Consumer provides:** `title`, plus optional `meta`, `index` (a number or shortcut key in the lead column), `trailing` (a size, a `Tag`, a key hint), `selected`, and `onClick` or `href`.
- Use `icon` (a Remix name) instead of `index` for rows that are actions or kinds of item. Set `danger` for a destructive row: `accent-text` text, an `accent-subtle` hover, and `accent-subtle-active` when pressed or selected.
- The selected row fills with `surface-active` and swaps its index for a red `›`, like a terminal cursor, with no coloured border.
- Wrap rows in `List` (the `ul`). Inside a `Panel`, set the panel to `flush`.
- Rows use `pad-y-md`/`pad-x-md`, which grows to `pad-y-lg`/`pad-x-lg` below 600px for touch.
