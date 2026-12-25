EmptyState fills a list, table or panel that has nothing in it yet, and says what to do next. It is centred: a 32px muted icon, a short `h3` title, a muted line of explanation and usually one action.

- Write it as the tool: "No notes yet." then "Type `new` or press the button." No illustrations, no jokes.
- **Consumer provides:** `title`, `children` (the explanation), optional `icon` (default `inbox`) and `action` (one primary `Button`).
- For a search with no results, say what was searched for and offer to clear the filter.
