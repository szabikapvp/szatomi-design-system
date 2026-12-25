# Boxes and layers

## How to separate two things

Try these in order and stop at the first that works.

1. Space.
2. A different fill.
3. A faint 1 px line, only between rows of the same list or table.

There are no shadows, no gradients, no borders around panels, and no line thicker than 1 px. The keyboard ring is the only exception, at 2 px. A field with a wrong value gets a 1 px red line.

## Corners

| Shape | Corner |
| --- | --- |
| Panel, white box on a page | 20 |
| Menu, dropdown, short message | 16 |
| Button, field, tooltip, chart tile, a line or block in the bar | 10 |
| Tag, key, tick box | 6 |
| Window | 4 |
| Mark smaller than 10 px | 2 |
| Square dot | 0 |

**A shape inside another shape:** inner corner = outer corner − gap, and never below 4. Once the gap is as large as the outer corner, or larger, the inner shape uses its own corner from the table.

| Outer | Gap 4 | Gap 8 | Gap 12 | Gap 16 | Gap 24 |
| --- | --- | --- | --- | --- | --- |
| 20 | 16 | 12 | 8 | 4 | its own |
| 16 | 12 | 8 | 4 | its own | its own |
| 10 | 6 | 4 | its own | its own | its own |

So a panel that holds boxes 12 px from its edge is 20, and the boxes in it are 8.

![A cream panel, 20 px corners, with 12 px of padding and white boxes 12 px apart with 8 px corners. Each size is written on a thin line beside it.](pictures/nesting.png)

**Circles** are for two things: a centrepiece, like a dial or a clock face, and the one round main button. No pills, no round tags, no circled numbers.

## What a panel is made of

- **It holds boxes:** the panel is cream and the boxes are white. The control center is one.
- **It holds content directly:** the panel is white. The battery menu is one.
- **It is gone after a moment:** it is a float and light gray. These are right-click and button menus, open dropdown lists, tooltips and short messages. Nothing else is.

## Two levels

A box can sit in a box. A third box can't sit in that one.

- Buttons, fields, marks and highlights don't count as boxes.
- If you need a third level, use space, a faint line, or a page of its own.

![Right: a white box with a gray area inside it. Wrong: a gray box in a white box in a gray box.](pictures/depth.png)

## What keeps a panel visible

White on white has no edge, so a white panel over a window gets a solid ring in cream: 6 px, all around. Its outer corner is 26, which is the panel's 20 plus the ring.

- A cream panel needs no ring, because its own padding already is one.
- Floats need no ring, because their gray is different from both white and cream.
- On an empty wallpaper the ring stays. Things shouldn't change shape because of what is under them.

![A white panel over a white window. A 6 px cream ring separates it from the text of the window.](pictures/ring.png)

## What is on top of what

From the bottom:

1. Wallpaper, with widgets on it
2. Windows
3. The bar, with notifications and quick pop-ups in it
4. Panels: menus from the bar, control center, launcher
5. Floats: menus, dropdowns, tooltips, short messages
6. In fullscreen, the piece of the bar with the volume or brightness
7. The dark layer and a question that blocks everything
8. Screenshot and power menu
9. Lock screen

Opening something on one level closes everything above it, and everything else on the same level.

## A question that blocks everything

- The same screen stays visible and gets darker: black at 45%.
- The question is a white panel in the middle, 360 wide. The main button is last.
- Esc and a click outside mean no. If the answer can lose something, only the buttons close it.
- Use it rarely. If the action can be undone, just do it and offer Undo.

## Nothing is see-through

No glass, no blur, no half transparent panels. Two things are allowed, because nothing is read through them: the dark layer behind a question, and the slightly darker windows that aren't active. The blurred wallpaper of the lock screen is a picture, not a see-through panel.

## Set while writing

- The ring is 6 px, like in the drawing you picked.
- The dark layer is black at 45%.
- The order of the layers.
