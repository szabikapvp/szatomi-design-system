AsciiField fills a large empty area with a quiet pattern of ASCII characters (`.`, `:` and `+`), so it looks intended rather than unfinished.

- Put it inside a box with `position: relative`. It covers the box, redraws when the size changes and is hidden from screen readers.
- **Consumer provides:** optional `clear` (0 to 1), which leaves an empty oval in the middle for content. `EmptyState` uses 0.8.
- Never put text on top of the characters. Use it in one place per view, and not in small boxes.
