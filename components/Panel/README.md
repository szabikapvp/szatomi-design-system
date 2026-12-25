Panel groups related content on a `surface` fill with `radius-lg`. It has no border, no header rule and no shadow: the fill step from `bg` is the only separation.

- **Consumer provides:** `children`, an optional `title` (shown as a sentence-case mono caption in `muted`, e.g. "Server", never "SERVER") and optional `actions` (`sm` ghost buttons).
- Wrap hostnames, file names and IDs in the body in `Name`.
- Set `flush` when the body is a `List`, so rows run almost to the edges.
- Don't nest panels. Inside a panel, separate groups with `space-4`, not rules.
