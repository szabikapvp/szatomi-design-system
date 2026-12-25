Panel groups related content on a `surface` fill with `radius-lg`. It has no border, no header rule and no shadow: a white box on the off-white ground (or dark grey on black) is separation enough.

- **Consumer provides:** `children`, an optional `title` (sentence case, e.g. "Server", never "SERVER") and optional `actions` (`sm` ghost buttons).
- Wrap hostnames, file names and IDs in the body in `Name`.
- Set `flush` when the body is a `List`, `Table` or `Accordion`. The row highlight then stops 8px from the sides and the bottom, with 16px between its edge and the text, so the text still lines up with the title.
- Don't nest panels. Inside a panel, separate groups with `space-4`, not rules.
