EmptyState fills a list, table or panel that has nothing in it yet, and says what to do next. It is centred: a 96px dot-matrix icon (`Glyph`), a short `h3` title, a muted line of explanation and usually one action. ASCII characters (`AsciiField`) fill the space around it.

- Keep it friendly and useful: "No notes yet" then "Write your first one and it will show up here."
- **Consumer provides:** `title`, `children` (the explanation), optional `icon` (default `mail-inbox`) and `action` (one primary `Button`).
- For a search with no results, say what was searched for and offer to clear the filter.
