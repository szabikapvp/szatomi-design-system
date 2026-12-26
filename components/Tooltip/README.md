Tooltip names an icon-only control or shows its shortcut. It is a small label on the flat `float` fill ( `radius-md`, `pad-y-sm`/`pad-x-sm`) that appears above (or `side="bottom"`) the control after half a second on hover and at once on keyboard focus, and hides on Esc.

- Keep it to a few words and an optional `Kbd`. Never put anything only in a tooltip that a touch user needs; phones don't hover.
- **Consumer provides:** `content` and a single focusable child (usually an icon `Button`). The child gets `aria-describedby` pointing at the tooltip.
