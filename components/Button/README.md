Buttons trigger actions; use one `primary` or one `main` per screen for the thing the user most likely wants next.

- Labels are set in Medium (500).
- **Variants** (none has a border):
  - `primary` uses the `inverse` fill (black in light, near white in dark) with `on-inverse` text, for the main action.
  - `main` is the round red button: 76px, `accent` fill, one icon and no label. It is the only round button. Use it where one action rules the screen, such as start, record or back up, and give it an `aria-label`.
  - `secondary` (the default) uses a `control` fill, for everything else.
  - `ghost` has no fill until hovered, for low-weight toolbar actions.
  - `danger` is a `control` fill with red text (`accent-text-strong`). Use it for destructive actions only, always next to a `ghost` Cancel.
- **Icons:** use one only where it helps people find the action faster. `icon` puts a Remix icon before the label, and `iconEnd` puts one after it. An `icon` with no children makes a square icon-only button, which needs an `aria-label`.
- **Padding beside an icon** is smaller than beside text, so both sides look equal: 8, 10 and 14px (`pad-icon-sm/md/lg`) against 12, 16 and 24px on the text side.
- **Hover:** the label scrambles into ASCII symbols and settles back. It keeps its width, and it stays still with reduced motion.
- **Sizes:** padding is twice as wide as it is tall. `sm` is `pad-y-sm`/`pad-x-sm` (6/12, 32px tall) for dense desktop toolbars. `md` is `pad-y-md`/`pad-x-md` (8/16, 36px), the default. `lg` is `pad-y-lg`/`pad-x-lg` (12/24, 48px) for primary actions on mobile. Icon-only buttons are squares of the same height.
- **Consumer provides:** `children` (a short verb in sentence case: "Run", "Open note", never "Click here"), plus `onClick` or `href`. Use `kbd` to show the shortcut when one exists.
- Only `main` is solid red, and it is never destructive. Don't put two danger buttons side by side. Don't use `danger` for anything that can be undone.
