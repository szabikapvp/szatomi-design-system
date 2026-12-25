Pagination moves through pages of a long list or table. Page numbers are Bold mono buttons; the current page uses the inverse fill, like a chosen `Toggle` segment. Gaps show as a muted `…`, and previous/next are ghost icon buttons.

- Below 600px the numbers collapse into a muted `3 / 12` between the arrows.
- **Consumer provides:** `pageCount`, and `page`/`onChange` or `defaultPage`. `siblings` (default 1) sets how many pages show on each side of the current one.
- Prefer a longer list or search over pagination when the total is under about 100 items.
