# Icons and pictures

## Icons

- Fluent System Icons only, the ones Microsoft makes. Nothing is drawn by hand and no other pack is mixed in.
- One meaning has one icon everywhere. The [icon list](17-icon-list.md) says which.
- **An icon is a thin line. It fills in when something is on.**
- 16 px beside text, 18 beside a title, 24 when it is alone in a box. At 16 px the line is 1 px, about as thick as the letters beside it. On a phone it is 20 beside text.
- An icon has the color of the text beside it.
- The space beside an icon is smaller than beside text, because an icon carries its own empty space: 8 instead of 12 in a button.

**Filled** in these cases, and in no other:

1. In a black box, because black means on, selected or happening now: Wi-Fi that is on, the current page in a list, the chosen tool, a notification in the bar.
2. When the icon itself is the switch: the heart of a song you like, the pin of something you pinned.
3. In the round main button, and for play and pause in every main button.
4. When it is a large one in square dots, on or off, because squares need a solid shape to be recognized.

Any other black main button isn't on, so its icon stays a line. So do the icons in the bar, which only tell you something. In a block that fills up, the icon fills exactly where the black passes under it. Batteries and the record sign always stay lines, because Fluent draws their filled ones reversed: a full battery would look empty.

![Three pairs, first off and then on. The Wi-Fi box is white with a thin icon, then black with a filled one. The heart is a thin line, then filled. A row with a folder is white with a thin icon, then black with a filled one.](pictures/icon-on.png)

**In a button** only where it helps to find the action faster. **In a right-click menu** every row has one.

**Without a word** an icon can stand in two cases:

1. Everybody knows it: close, play, pause, search, add.
2. It is in a bar, a toolbar or at the end of a row, or alone in a small box, and has a tooltip with its name.

![Right: a toolbar of icons with a tooltip that says Screenshot and its shortcut. Wrong: three icons without names in the middle of a page.](pictures/icons.png)

## Large icons

From 72 px up, an icon is drawn in square dots. See [Dots, ASCII and scramble](08-dots-ascii-scramble.md). Never scale up a normal icon.

## Pictures

- Album covers and photos keep their colors.
- **A picture never touches the edge of its box.** It has the same space above, below and beside it: 12 in a panel and in a box on a board, in a row as much as the text has beside it, 4 in a small card you choose from.
- Its corners follow the box: 8 in a box on a board, which has 20, and 4 in a panel or in a small card.
- Text beside it starts 12 px away.
- A picture with nothing beside it, as in a gallery, is its own box. A video that plays fills its window.
- Text never sits on a picture. If it has to, it gets a box of its own.
- A picture never changes the colors around it.

![Right: a cover with the same white space above, below and beside it. Wrong: a cover that touches the edges of its box, and a player tinted in the colors of the cover.](pictures/pictures.png)

## App icons

App icons of other people's programs stay as they are: 24 px in a row, 36 where they stand alone. They don't get a box behind them.

## People

Someone without a photo gets a pattern of square dots made from their name.

- 5 × 5 squares of 4 px, 1 px apart, the right half mirrors the left. The same name always makes the same pattern.
- Black on control gray, 32 px, 8 px corners.
- With a photo, the photo fills the same shape.
- A row with a person in it is 44 high. A group has the `people` icon in the same gray shape.

![Four different patterns of 5 by 5 squares, with the names Anna, Bence, Dóri and Máté under them.](pictures/people.png)

## No cover, no picture

Something that should have a picture and doesn't, gets a dotted icon of what it is: a music note, a file, a person's pattern. Never an empty gray box.

## The logo

- The file is `assets/Logos/szatomi-logo.svg`, in black or white. Never in red, in dots, tilted or on a pattern.
- The uprights of its t, m and i are 62 units wide on a logo of 1358. Keep twice that free on every side.
- In an ASCII field the characters stay out of that space.
- The smallest it can be is 80 px wide. Below that, use the [small mark](19-beyond-software.md).
- An app shows it only at startup and on its About page. A website shows it in its navigation, and paper shows it once.

![The logo in black on cream and in white on black, with thin lines that show the free space of two strokes around it.](pictures/logo.png)

## Set while writing

- 24 px for an icon alone in a box: it is the size these drawings are made for, so they are sharpest.
- Fluent draws many icons again for 16, 20 and 28 px. We always use the one for 24, so every line has the same thickness.
- Everything about filled icons beyond "when something is on": the round main button, the black main button, the bar, and blocks that fill up.
- An icon with a small sign in the corner, such as a folder with an arrow, is hard to read at 16 px. Take a plain one where there is one.
- The people pattern's 5 × 5 squares.
- How much space a picture has in a row and in a small card, and that a picture alone has none.
