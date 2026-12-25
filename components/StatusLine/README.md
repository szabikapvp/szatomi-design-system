StatusLine reports the result of an action in one line: "Saved 3 files."

- It uses the same flat `float` fill as menus.
- **Tones:** `ok`, `info` and `warn` look the same, because the words carry the meaning ("Saved", "3 days old"). Only `error` changes, to red text. There is no icon or indicator. Wrap hostnames and file names in `Name`.
- Padding is 14/20px, but when the line ends in a button the right side drops to `pad-y-md`.
- **Consumer provides:** `children` (one sentence, in the past tense for results: "Saved 3 files."), plus optional `action` (an `sm` button such as Retry) and `onDismiss`, which shows a `close` icon button.
- Use it inline under the thing it reports on, or pinned at the bottom of the viewport as a toast. Dismiss `ok` lines after about 4 seconds; keep errors until the user dismisses them.
