# Space and layout

Everything sits on a grid of 4 px.

## The distances

| Where | Distance |
| --- | --- |
| Between boxes | 12 |
| Around the content of a panel or page box | 16, the same on every side |
| Around the content of a box on a board | 12 |
| Around a picture, and around an icon's gray square | 12, the same above, below and beside it |
| Between the edge of a panel and a highlighted row | 4 at the sides and at the bottom |
| Between a highlight's edge and its text | 12 |
| Inside a button | 6 above and below, 12 beside text, 8 beside an icon |
| Between an icon and its word | 8 |
| Between a name and what explains it | 0, they are lines of one text |
| Between groups in a panel | 16 |
| Between parts of a page that have nothing to do with each other | 24, and 32 above a new title |
| Above the first title of a website | 64 |
| Between windows | 2 |

**Padding is even.** The space under the last thing is the same as the space beside it. If a line of text makes the bottom look larger, take the difference away.

**What stands at the end of a box is as far from the side as from the top and the bottom.** This goes for an icon's gray square, a picture, and the icon in a block that fills up.

- The smallest of the three distances is the right one. Don't make it larger. Make the thing itself larger until the other two are the same, and keep a square a square.
- In a box of 72 px with 12 around, an icon's square is 48. In a box of 156, a picture is 132.
- An icon without a square stays where it would be with one, in the middle of the 72 × 72 at that end.
- Only a button and a row have their own distances beside the icon, 8 and 12, because a word follows it.

![Right: a Wi-Fi box with a gray square 12 px from the left, the top and the bottom, and a block whose icon is 24 px from three sides. Wrong: the square has 12 px beside it and 18 above and below, and the icon sits closer to the bottom than to the sides.](pictures/even.png)

![A white panel with 16 px of padding on all four sides, and next to it a panel with a highlighted row that stops 4 px from the sides and the bottom, with 12 px beside its text.](pictures/padding.png)

## One tight spacing

Everything is tight, in every program and every place. Large paddings make a tool look childish. The empty space goes between the parts of a view, not into the controls.

| | With a mouse | With a finger |
| --- | --- | --- |
| Row | 30 | 44 |
| Button, field | 30 | 44 |
| Padding of a panel | 16 | 16 |
| Beside text in a row | 12 | 12 |
| Text | 13 | 16 |

Nothing gets smaller than this to save space.

![The same list twice. Right: rows of 30 with 16 px around them. Wrong: rows of 36 with 24 px around them.](pictures/density.png)

## Boxes or open

There are two ways to build a view. Most views use boxes. A main view that is about one thing is open.

| | Boxes | Open |
| --- | --- | --- |
| For | Several things of the same rank, settings, panels, forms, anything you move around | One subject: this month's money, today's water, one song, one server |
| What holds it together | The fill of the boxes | Large type, one left edge, thin lines |
| Largest number | 44 | 88 on a computer, 92 on a phone |
| The chart | Inside a box | As wide as the window |

How an open view is built:

- Everything stands right on the cream, 24 from the edges of the window. The number, the chart, the titles and the text of the rows share one left edge.
- **The number comes first,** in `num-xl`, at the top left. What explains it is at the top right or right under it.
- **The chart is large.** Square dots in cells of 18, across the whole width, with what matters now in red.
- **Lists have thin lines** in `border-strong`, because `border` is too pale on cream. Columns are 48 apart, without a line between them.
- A highlighted row is black, has 8 px corners and reaches 12 px past the text on both sides.
- **What you fill in keeps its box.** A form is one white box, the only one in the view. Buttons and fields look as always.
- Nothing else gets a box. If you want a second one, the view is about more than one thing: use boxes.

A program can have both. The money app opens with an open view, and its settings are boxes.

![An open view with 1 284.60 € in large numbers, a wide chart of square dots with today in red, two lists with thin lines and one white box with a form.](pictures/open.png)

## Inside a box

- The value is at the top left. The name is at the bottom left, in gray.
- The value is 27 px in boxes up to 156 wide, and 44 in larger ones.
- An icon takes the place of the value if there is no value, or sits at the top right if there is.
- A chart or a row of squares goes between them, closer to the name.
- Only a dial, a clock face or a single icon is centered.
- **A box with more than one value in it,** such as a list, a form or a large chart, has its name at the top instead, as a title in 16.

![Three boxes: 84% at the top left and Battery at the bottom left, the same with a chart between them, and a clock face in the middle.](pictures/skeleton.png)

## Boxes on a board

- The board has square cells of 72 px, 12 px apart. A box covers one or more: 72, 156, 240, 324.
- **Cells are for boards you arrange yourself.** A dashboard that fills a window has free widths, still 12 px apart, and 16 around the content of each box.
- Larger boxes come first, at the top left. Holes in the board are allowed only at the end.
- While you arrange things, the board shows its grid: thin faint lines along the cells. They are gone as soon as you're done.

![A board of 72 px cells while a box is being moved. Faint lines show the cells, and a dashed outline shows where the box came from.](pictures/board.png)

## A window

- The ground is cream, with 12 px around the boxes, or 24 around open content.
- **With a list on the side:** the list sits right on the cream, 240 wide. The content is one white box. The current entry is black.
- **Without a list on the side,** when the program has only one screen: white boxes right on the cream. The largest is the one you work in.
- **More than one main screen:** they are the first rows of the side list. If the list also holds things, like chats or folders, leave 16 px between the two.
- **When it gets wide:** content breaks into more columns, 320 to 480 wide each. It never stretches one text over the whole width.
- **When it gets narrow:** below 720 px the side list shrinks to its icons, 60 wide, with the names in tooltips.
- Only floating windows have a title bar. It is 30 high, cream, with the name on the left and a close button on the right.

**The title bar**

- The name is in 13 px, gray while the window isn't in use, and cut with dots.
- The close button is a square as high as the bar. Pointing at it shows a smaller square in it.
- Dragging the bar moves the window. The ring of 6 px goes around the bar and the window together.
- It grows with the scale and the text size, and it can be switched off.
- A program that draws its own title bar keeps it and doesn't get a second one.

![A window three times: narrow with a column of icons, normal with a list of names, and wide with the content in two columns.](pictures/window.png)

## Where actions go

Right next to what they act on. A song's actions are in the song's row, a section's actions are in the section's title. There is no toolbar along the top that collects them.

- One black main button in a view. Everything else is gray, or has no fill until you point at it. A long page may have it again where the first one is out of sight.
- **In a row,** at most two actions show up at its end when you point at it or select it: quiet buttons, 24 high, icons with tooltips. The rest is in the right-click menu. Delete is red there too.
- **Adding something** is a black button in the title of the list, and it opens a panel. If you add things all day, the form is always in view beside the list.
- In a question, the buttons are at the bottom right and the main one is last.

## Section titles

On a page that scrolls, a title on the cream is in `h2`, 16 px further in than the edge of the boxes, 32 below the last box and 12 above the next.

## Scrolling

- Scroll bars are thin and only there while you scroll: 4 px wide, 4 px from the edge, gone after 800 ms. Pointing at one makes it 8 px wide.
- **The last row is always cut in half,** so you can see there is more. Make a list as high as its padding, whole rows and half a row. If all rows fit, none is cut. The box ends right at the cut, without padding under it. A conversation starts at its end, so there the top row is cut.
- Nothing fades out at the edge. That would be a gradient.

![A list that shows three rows and the upper half of a fourth.](pictures/cut.png)

## Set while writing

- The sizes of an open view: 24 at the edges, 48 between columns, cells of 18, and that a form is its only box. Tomi chose the look from drawings.
- The sizes for fingers, and what follows from rows of 30: buttons, menus and the distances between groups.
- Side list widths of 240 and 60, columns of 320 to 480, and the title bar's contents.
- Scroll bar sizes and its 800 ms.
