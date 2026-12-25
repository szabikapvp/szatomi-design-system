Icon renders a Remix Icon glyph (Remix Icon 4.9.1, loaded by `bundle.css`). It inherits `currentColor` and sits on the text baseline.

- **Consumer provides:** `name`, the Remix name without its style suffix (`folder`, `terminal-box`, `delete-bin`); browse them at remixicon.com. Add `fill` for the filled style, and `label` when the icon stands alone and carries meaning.
- Use the **line** style by default and **fill** only for a current or selected state, such as a pinned star or the active nav item.
- Sizes: 16px in rows and tags, 18px in buttons, 20px in `lg` buttons and the nav bar. Never scale icons up as decoration.
- Colour comes from the text around it: `text`, `muted`, or `accent-text` for destructive actions. Never give an icon its own colour.
- Icons go with words. An icon-only `Button` must have an `aria-label` and should also have a `title`. Status messages use coloured words instead of icons.
- Most icons come in `-line` and `-fill`; `Icon` adds the suffix for you. A few Remix icons (the editor set, such as `list-unordered`) have no pair: pass the full class, `ri-list-unordered`, and it is used as is.
