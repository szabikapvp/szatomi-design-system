# Boxes and layers

## How to separate two things

Try these in order and stop at the first that works.

1. Space.
2. A different fill.
3. A faint 1 px line, only between rows of the same list or table.

There are no shadows, no gradients, no borders around panels, and no line thicker than 1 px. The keyboard ring is the only exception, at 2 px. A field with a wrong value gets a 1 px red line.

This is about lines that separate or outline. A pointer on a ruler, the hands of a clock and a line that counts down show a value, so they can be thicker.

## Corners

| Shape | Corner |
| --- | --- |
| Panel that holds a grid of boxes | 32 |
| Box on a board | 20 |
| Panel, white box on a page | 16 |
| Menu, dropdown, short message | 12 |
| Highlighted row, in a panel, a side list or a menu. Button, field, tooltip, chart tile, picture, a line or block in the bar | 8 |
| Tag, key, tick box | 5 |
| Window | 4 |
| Mark smaller than 10 px | 2 |
| Square dot | 0 |

**A shape inside another shape:** inner corner = outer corner − gap, and never below 4. Once the gap is as large as the outer corner, or larger, the inner shape uses its own corner from the table.

| Outer | Gap 4 | Gap 8 | Gap 12 | Gap 16 | Gap 24 |
| --- | --- | --- | --- | --- | --- |
| 32 | 28 | 24 | 20 | 16 | 8 |
| 20 | 16 | 12 | 8 | 4 | its own |
| 16 | 12 | 8 | 4 | its own | its own |
| 12 | 8 | 4 | its own | its own | its own |
| 8 | 4 | its own | its own | its own | its own |

**A highlighted row always has 8,** also 4 px from the edge of a panel, where the table would give 12. A row is only 30 high, and 12 would make its ends look round.

**What stands in the corner of a panel keeps away from the curve.** A back arrow of 30 with 8 px corners is 24 px from both edges of a panel of 32, because 32 − 24 = 8. At 12 px it would almost touch the curve.

![The upper corner of a page with a back arrow and the title Wi-Fi. Right: the arrow is 24 px from both edges. Wrong: it is 8 px from them, and its corner almost touches the curve of the panel.](pictures/page-corner.png)

**When a panel holds boxes, count from the inside out.** The box has 20, and the panel gets 20 + 12 = 32. The other way around, a panel of 16 would leave only 4 for its boxes, and they would look sharp. This goes for the control center, the launcher and the window switcher.

**The larger a shape, the larger its corner.** A quarter of its height is about right: 8 for a control of 30, 20 for a box of 72. A box that covers more cells keeps the 20.

![A cream panel, 32 px corners, with 12 px of padding and white boxes 12 px apart with 20 px corners. Each size is written on a thin line beside it.](pictures/nesting.png)

**Corners can be small, normal or large.** Small is half and large is 1.3 times the table. A panel that holds boxes is still counted from the inside out.

**Circles** are for four things, and for nothing else:

1. A centrepiece, like a dial or a clock face.
2. The one round main button.
3. A box on a board, when a circle fits what's in it better: a clock, a timer.
4. The color picker's enlarged pixels around the pointer.

A round box is as wide as it is high, with 12 px between its edge and what's in it. A few circles are an accent between the square boxes, so most boxes on a board stay square. A box with words, a list or a switch is never round. No pills, no round tags, no circled numbers.

![Right: a board with a round clock and a round timer between square boxes. Wrong: the same board with round switches, a pill for the Wi-Fi and a round box with words in it.](pictures/round-boxes.png)

## What a panel is made of

- **It holds boxes:** the panel is cream and the boxes are white. The control center is one.
- **It holds content directly:** the panel is white. The battery menu is one.
- **It is gone after a moment:** it is a float and light gray. These are right-click and button menus, open dropdown lists, tooltips and short messages. Nothing else is.

## Two levels

A box can sit in a box. A third box can't sit in that one.

- Buttons, fields, marks and highlights don't count as boxes.
- If you need a third level, use space, a faint line, or a page of its own.

![Right: a white box with a gray area inside it. Wrong: a gray box in a white box in a gray box.](pictures/depth.png)

**A panel you fill something in,** like a new event in a calendar: white, with its buttons at the bottom left, the main one first. Only a question that blocks everything has them at the bottom right, with the main one last.

## What keeps a panel visible

White on white has no edge, so a white panel over a window gets a solid ring in cream: 6 px, all around. Its outer corner is 22, which is the panel's 16 plus the ring.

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
- The question is a white panel in the middle, 360 wide. The main button is last. If you have to fill something in it is 480 wide, and with a list or a picture in it 720.
- Esc and a click outside mean no. If the answer can lose something, only the buttons close it.
- Use it rarely. If the action can be undone, just do it and offer Undo.

## Nothing is see-through

No glass, no blur, no half transparent panels. Two things are allowed, because nothing is read through them: the dark layer behind a question, and the slightly darker windows that aren't active. The blurred wallpaper of the lock screen is a picture, not a see-through panel, and it is made darker or lighter as a whole.

## Set while writing

- The ring is 6 px, like in the drawing you picked.
- Which boxes can be round. You named the clock and the timer, and said "some".
- The dark layer is black at 45%.
- The order of the layers.
- The two wider questions, from the web components.
