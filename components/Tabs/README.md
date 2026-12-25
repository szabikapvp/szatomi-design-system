Tabs switch between views of the same thing (a host's overview, logs and settings) without leaving the page. They look like `NavBar` links: muted labels, `control` on hover, and the current tab on the `inverse` fill. Labels scramble on hover. No underline, no border.

- Keyboard: Tab focuses the current tab, the arrow keys (and Home/End) move and select, then Tab moves into the panel.
- **Consumer provides:** `tabs` (`{ value, label, icon, count, content, disabled }`), a `label` for screen readers, and `value`/`onChange` or `defaultValue`. Leave out `content` to drive your own panels.
- An optional `count` shows muted after the label and scrambles when it changes. Keep to 2–6 tabs with one-word labels; on phones the row scrolls sideways.
