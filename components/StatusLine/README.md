StatusLine reports the result of an action in one terminal-style line: `Saved 3 files.`

- **Tones:** the message text takes the tone's colour and the line's fill follows: `ok` → `ok` green on `ok-subtle`; `info` → `text` on `surface`; `warn` → `warn` amber on `warn-subtle`; `error` → `accent-text` on `accent-subtle`. There is no indicator, icon or separator. The words carry the meaning ("Saved", "Could not reach"), so colour is only reinforcement. Wrap hostnames and file names in `Name`.
- Padding is `pad-y-md`/`pad-x-md`, but when the line ends in a button the right side drops to `pad-y-md`.
- **Consumer provides:** `children` (one sentence, in the past tense for results: "Saved 3 files."), plus optional `action` (an `sm` button such as Retry) and `onDismiss`, which shows a `close` icon button.
- Use it inline under the thing it reports on, or pinned at the bottom of the viewport as a toast. Dismiss `ok` lines after about 4 seconds; keep errors until the user dismisses them.
