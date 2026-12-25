Scramble passes a word or number through ASCII symbols and settles on the real text in under half a second.

- `Button`, `NavBar`, `Tabs`, `Toggle`, `Menu` and `Breadcrumbs` already use it for their labels, and `Tabs` counts and `Progress` values use it when they change. Reach for it directly only for a number or label you build yourself.
- **Consumer provides:** `text`, and `on`: `"hover"` (default) plays when the button or link around it is hovered, `"change"` plays when the text changes, and only on the characters that are different.
- The text keeps its width, so nothing around it moves. Screen readers always get the real text, and it stays still with reduced motion.
- Don't use it on sentences, headings or anything people are in the middle of reading.
