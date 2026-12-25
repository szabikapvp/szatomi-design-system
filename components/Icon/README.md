Icon renders a Remix icon, always in its filled style (Remix Icon 4.9.1, loaded by `bundle.css`). It inherits `currentColor` and sits on the text baseline.

- **Consumer provides:** `name`, the Remix name without its style suffix (`folder`, `terminal-box`, `delete-bin`); browse them at remixicon.com. Add `label` when the icon stands alone and carries meaning.
- There is no outline style. Show a current or selected item with its fill, not with a different icon.
- Sizes: 18px beside normal text, 20px in `lg` buttons and the nav bar. For a large centrepiece icon use `Glyph`, never a scaled-up `Icon`.
- Colour comes from the text around it: `text`, `muted`, or `accent-text` for destructive actions. Never give an icon its own colour.
- Icons go with words. An icon-only `Button` must have an `aria-label` and should also have a `title`. Status messages use plain words instead of icons, and only errors turn red.
- `Icon` adds the `-fill` suffix for you. A few Remix icons (the editor set, such as `list-unordered`) have no filled version: pass the full class, `ri-list-unordered`, and it is used as is.
