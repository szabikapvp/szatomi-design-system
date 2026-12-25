Buttons trigger actions; use one `primary` per screen for the thing the user most likely wants next.

- Every variant is Bold (700), like everything clickable in szatomi.
- **Variants** (none has a border):
  - `primary` uses the inverted surface: an `inverse` fill (white in dark, black in light) with `on-inverse` text, for the main action. Hover is `inverse-hover` and pressed is `inverse-active`.
  - `secondary` (the default) uses a `control` fill, for everything else.
  - `ghost` has no fill until hovered, for low-weight toolbar actions.
  - `danger` uses an `accent-subtle` fill with `accent-text` text, stepping to `accent-subtle-hover` and `accent-subtle-active`. Use it for destructive actions only, always next to a `ghost` Cancel.
- **Icons:** `icon` puts a Remix icon before the label, and `iconEnd` puts one after it. An `icon` with no children makes a square icon-only button, which needs an `aria-label`.
- **Sizes:** padding is always twice as wide as it is tall. `sm` is `pad-y-sm`/`pad-x-sm` (6/12, 32px tall) for dense desktop toolbars. `md` is `pad-y-md`/`pad-x-md` (8/16, 36px), the default. `lg` is `pad-y-lg`/`pad-x-lg` (12/24, 48px) for primary actions on mobile. Icon-only buttons are squares of the same height.
- **Consumer provides:** `children` (a short verb in sentence case: "Run", "Open note", never "Click here"), plus `onClick` or `href`. Use `kbd` to show the shortcut when one exists.
- No button is ever solid red. Don't put two danger buttons side by side. Don't use `danger` for anything that can be undone.
