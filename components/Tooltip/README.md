Tooltip names an icon-only control or shows its shortcut. It is a small `inverse` label (`on-inverse` text, `radius-sm`, `pad-y-xs`/`pad-x-xs`) that appears instantly above (or `side="bottom"`) the control on hover and keyboard focus, and hides on Esc.

- Keep it to a few words and an optional `Kbd`. Never put anything only in a tooltip that a touch user needs; phones don't hover.
- **Consumer provides:** `content` and a single focusable child (usually an icon `Button`). The child gets `aria-describedby` pointing at the tooltip.
