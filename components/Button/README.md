Buttons trigger actions; use one `primary` or one `main` per screen for the thing the user most likely wants next.

- Labels are set in Medium (500).
- **Variants** (none has a border):
  - `primary` uses the `inverse` fill (black in light, near white in dark) with `on-inverse` text, for the main action.
  - `main` is the round red button: 76px, `accent` fill, one icon and no label. It is the only round button. Use it where one action rules the screen, such as start, record or back up, and give it an `aria-label`.
  - `secondary` (the default) uses a `control` fill, for everything else.
  - `ghost` has no fill until hovered, for low-weight toolbar actions.
  - `danger` is a `control` fill with red text (`accent-text-strong`). Use it for destructive actions only, always next to a `ghost` Cancel.
- **Icons:** use one only where it helps people find the action faster. `icon` puts an icon before the label, and `iconEnd` puts one after it. An `icon` with no children makes a square icon-only button, which needs an `aria-label`.
- **Padding beside an icon** is smaller than beside text, so both sides look equal: 6, 8 and 12px (`pad-icon-sm/md/lg`) against 8, 12 and 16px on the text side.
- **Hover:** the label scrambles into ASCII symbols and settles back. It keeps its width, and it stays still with reduced motion.
- **Pressed:** it keeps its hover fill and gets smaller, by 4px on its longer side.
- **Sizes:** `sm` is `pad-y-sm`/`pad-x-sm` (3/8, 24px tall) for inside a row. `md` is `pad-y-md`/`pad-x-md` (6/12, 30px), the default. `lg` is `pad-y-lg`/`pad-x-lg` (10/16, 44px) for touch screens and the main button of a website. On a touch screen every size but `sm` is at least 44px. Icon-only buttons are squares of the same height.
- **Consumer provides:** `children` (a short verb in sentence case: "Run", "Open note", never "Click here"), plus `onClick` or `href`. Use `kbd` to show the shortcut when one exists.
- Only `main` is solid red, and it is never destructive. Don't put two danger buttons side by side. Don't use `danger` for anything that can be undone.
