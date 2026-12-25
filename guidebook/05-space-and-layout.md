# Space and layout

Everything sits on a grid of 4 px.

## The distances

| Where | Distance |
| --- | --- |
| Between boxes | 12 |
| Around the content of a panel or page box | 24, the same on every side |
| Around the content of a box on a board | 12 |
| Around a picture, and around an icon's gray square | 12, the same above, below and beside it |
| Between the edge of a panel and a highlighted row | 8 at the sides and at the bottom |
| Between a highlight's edge and its text | 16 |
| Inside a button | 8 above and below, 16 beside text, 10 beside an icon |
| Between an icon and its word | 8 |
| Between a name and what explains it | 0, they are lines of one text |
| Between groups in a panel | 24 |
| Between windows | 2 |

**Padding is even.** The space under the last thing is the same as the space beside it. If a line of text makes the bottom look larger, take the difference away.

**What stands at the end of a box is as far from the side as from the top and the bottom.** This goes for an icon's gray square, a picture, and the icon in a block that fills up.

- The smallest of the three distances is the right one. Don't make it larger. Make the thing itself larger until the other two are the same, and keep a square a square.
- In a box of 72 px with 12 around, an icon's square is 48. In a box of 156, a picture is 132.
- An icon without a square stays where it would be with one, in the middle of the 72 × 72 at that end.
- Only a button and a row have their own distances beside the icon, 10 and 16, because a word follows it.

![Right: a Wi-Fi box with a gray square 12 px from the left, the top and the bottom, and a block whose icon is 24 px from three sides. Wrong: the square has 12 px beside it and 18 above and below, and the icon sits closer to the bottom than to the sides.](pictures/even.png)

![A white panel with 24 px of padding on all four sides, and next to it a panel with a highlighted row that stops 8 px from the sides and the bottom, with 16 px beside its text.](pictures/padding.png)

## Normal and tight

Normal is for everything. Tight is only for bars, menus and big tables.

| | Normal | Tight |
| --- | --- | --- |
| Row | 36 | 32 |
| Panel padding | 24 | 16 |
| Beside text in a row | 16 | 12 |
| Text | 14 | 14 |

Text never gets smaller to save space.

![The same list twice: rows of 36 with 24 px around them, and rows of 32 with 16 px around them.](pictures/density.png)

## Inside a box

- The value is at the top left. The name is at the bottom left, in gray.
- The value is 27 px in boxes up to 156 wide, and 44 in larger ones.
- An icon takes the place of the value if there is no value, or sits at the top right if there is.
- A chart or a row of squares goes between them, closer to the name.
- Only a dial, a clock face or a single icon is centered.

![Three boxes: 84% at the top left and Battery at the bottom left, the same with a chart between them, and a clock face in the middle.](pictures/skeleton.png)

## Boxes on a board

- The board has square cells of 72 px, 12 px apart. A box covers one or more: 72, 156, 240, 324.
- Larger boxes come first, at the top left. Holes in the board are allowed only at the end.
- While you arrange things, the board shows its grid: thin faint lines along the cells. They are gone as soon as you're done.

![A board of 72 px cells while a box is being moved. Faint lines show the cells, and a dashed outline shows where the box came from.](pictures/board.png)

## A window

- The ground is cream, with 12 px around the content.
- **With a list on the side:** the list sits right on the cream, 240 wide. The content is one white box. The current entry is black.
- **When it gets wide:** content breaks into more columns, 320 to 480 wide each. It never stretches one text over the whole width.
- **When it gets narrow:** below 720 px the side list shrinks to its icons, 60 wide, with the names in tooltips.
- Only floating windows have a title bar. It is 36 high, cream, with the name on the left and a close button on the right.

![A window three times: narrow with a column of icons, normal with a list of names, and wide with the content in two columns.](pictures/window.png)

## Where actions go

Right next to what they act on. A song's actions are in the song's row, a section's actions are in the section's title. There is no toolbar along the top that collects them.

- One black main button in a view. Everything else is gray, or has no fill until you point at it.
- In a question, the buttons are at the bottom right and the main one is last.

## Scrolling

- Scroll bars are thin and only there while you scroll: 4 px wide, 4 px from the edge, gone after 800 ms. Pointing at one makes it 8 px wide.
- **The last row is always cut in half,** so you can see there is more. Make a list as high as its padding, whole rows and half a row. If all rows fit, none is cut.
- Nothing fades out at the edge. That would be a gradient.

![A list that shows three rows and the upper half of a fourth.](pictures/cut.png)

## Set while writing

- Tight rows are 32, the same as small buttons, with 16 px of panel padding.
- Side list widths of 240 and 60, columns of 320 to 480, and the title bar's contents.
- Scroll bar sizes and its 800 ms.
