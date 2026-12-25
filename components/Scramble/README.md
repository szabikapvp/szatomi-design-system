Scramble passes a word or number through ASCII symbols and settles on the real text in under half a second.

- `Button` already uses it for its label. Reach for it directly only for a number or label you build yourself.
- **Consumer provides:** `text`, and `on`: `"hover"` (default) plays when the button or link around it is hovered, `"change"` plays when the text changes, and only on the characters that are different.
- The text keeps its width, so nothing around it moves. Screen readers always get the real text, and it stays still with reduced motion.
- Never use it in a list: rows, menu items, tabs, options or links next to each other. Several of them moving at once is too much, and it makes the scramble less special.
- Don't use it on numbers that change often, like a percentage. Only one large number that rarely changes may scramble.
- Don't use it on sentences, headings or anything people are in the middle of reading.
