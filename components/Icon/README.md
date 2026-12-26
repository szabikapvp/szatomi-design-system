Icon draws a Fluent icon as a thin line, and filled when it is on. The fonts are at the end of `bundle.css`. It inherits `currentColor` and sits on the text baseline.

- **Consumer provides:** `name`, Fluent's own name with dashes (`folder`, `window-console`, `delete`). Look in the [icon list](../../guidebook/17-icon-list.md) first, because one meaning has one icon everywhere. Add `label` when the icon stands alone and carries meaning.
- Add `on` when the icon itself shows that something is on, such as the heart of a song you like. A selected tab or option, a checked box and the round main button fill their icons by themselves.
- Never use `on` to make an icon stand out more. Filled means on, selected or happening now.
- Sizes: 16px beside normal text, 20px in `lg` buttons and the nav bar. For a large centrepiece icon use `Glyph`, never a scaled-up `Icon`.
- Colour comes from the text around it: `text`, `muted`, or `accent-text` for destructive actions. Never give an icon its own colour.
- Icons go with words. An icon-only `Button` must have an `aria-label` and should also have a `title`. Status messages use plain words instead of icons, and only errors turn red.
