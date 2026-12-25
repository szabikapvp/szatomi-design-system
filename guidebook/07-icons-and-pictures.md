# Icons and pictures

## Icons

- Remix Icon only, always the filled version. Nothing is drawn by hand and nothing is mixed in.
- 18 px beside text, 20 beside a title, 24 when it is alone in a box.
- An icon has the color of the text beside it.
- The space beside an icon is smaller than beside text, because an icon carries its own empty space: 10 instead of 16 in a normal button.

**In a button** only where it helps to find the action faster. **In a right-click menu** every row has one.

**Without a word** an icon can stand in two cases:

1. Everybody knows it: close, play, pause, search, add.
2. It is in a bar or a toolbar, or alone in a small box, and has a tooltip with its name.

![Right: a toolbar of icons with a tooltip that says Screenshot and its shortcut. Wrong: three icons without names in the middle of a page.](pictures/icons.png)

## Large icons

From 72 px up, an icon is drawn in square dots. See [Dots, ASCII and scramble](08-dots-ascii-scramble.md). Never scale up a normal icon.

## Pictures

- Album covers and photos keep their colors.
- **A picture goes all the way to the edge of its box** and takes the box's corner. There is no frame of padding around it.
- If text sits beside a picture in the same box, the picture touches the box's edges on its own sides.
- Text never sits on a picture. If it has to, it gets a box of its own.
- A picture never changes the colors around it.

![Right: a cover that fills the left side of a player up to its edges. Wrong: a cover with a white frame around it, and a player tinted in the colors of the cover.](pictures/pictures.png)

## App icons

App icons stay as they are, 36 px in a list and 24 px in a row. They don't get a box behind them.

## People

Someone without a photo gets a pattern of square dots made from their name.

- 5 × 5 squares, the right half mirrors the left. The same name always makes the same pattern.
- Black on control gray, 36 px, 10 px corners.
- With a photo, the photo fills the same shape.

![Four different patterns of 5 by 5 squares, with the names Anna, Bence, Dóri and Máté under them.](pictures/people.png)

## No cover, no picture

Something that should have a picture and doesn't, gets a dotted icon of what it is: a music note, a file, a person's pattern. Never an empty gray box.

## The logo

- The file is `assets/Logos/szatomi-logo.svg`, in black or white. Never in red, in dots, tilted or on a pattern.
- The uprights of its t, m and i are 62 units wide on a logo of 1358. Keep twice that free on every side.
- In an ASCII field the characters stay out of that space.
- An app shows it only at startup and on its About page.

![The logo in black on cream and in white on black, with thin lines that show the free space of two strokes around it.](pictures/logo.png)

## Set while writing

- 24 px for an icon alone in a box: it is the size Remix icons are drawn at, so they are sharpest.
- The people pattern's 5 × 5 squares.
