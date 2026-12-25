Tag is a short mono label for a state or category: one or two lowercase words.

- **Tones:** `neutral` (a `control` fill) for categories; `ok` (green, `ok` on `ok-subtle`) for done or healthy states; `warn` (amber) for stale or attention-needed states; `accent` (red) for failures. Non-neutral tags carry a dot, and the word itself always names the state, so colour is never the only signal.
- No borders. Padding is `pad-y-xs`/`pad-x-xs` (4/8), so tags are 24px tall.
- **Consumer provides:** `children` (the word) and `tone`.
