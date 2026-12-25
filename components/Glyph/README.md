Glyph draws a Remix icon in square dots on an 18 × 18 grid, for the large icon at the centre of a view: an empty screen, the current track, a welcome page.

- **Consumer provides:** `name` (the Remix name, like `Icon`), optional `size` (default 112px) and `label` when no text beside it says the same.
- Never smaller than 72px. For anything smaller use `Icon`.
- The dots are always square, with a quarter of each cell left empty. Never use them for text or the logo.
- Use one per view, in `text` colour. Multiples of 18 (72, 108, 144) keep the dots sharpest.
