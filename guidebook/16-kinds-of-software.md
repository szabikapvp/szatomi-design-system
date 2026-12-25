# Kinds of software

The same rules, applied to five kinds. For each: what is special, and the one thing worth looking at.

## File manager

- The side list on the cream: Home, Downloads, your own folders, drives. The files are in the white box.
- Rows of 36: icon, name, size, when it changed. Names are cut in the middle.
- Pictures can be shown as boxes that they fill to the edge.
- Selected files are black. Actions are in the right-click menu and on the row, not in a toolbar.
- Deleting moves a file to the trash and offers Undo. Emptying the trash has to be held.
- Typing searches in the folder.
- **Worth looking at:** the free space as a row of squares at the bottom of the side list. An empty folder has a small ASCII field.

![A file manager: a list of folders on cream at the left, a white box with file rows at the right, one row selected in black.](pictures/files.png)

## Dashboards and server tools

- A board of boxes, 12 px apart. The most important one is black and first.
- Every box has its value at the top left and its name at the bottom.
- Healthy things are quiet. Only what needs you stands out: a red square and red words, sorted to the top.
- Values change without moving anything.
- Old values say how old they are: "5 min ago", with a hatched square.
- **Worth looking at:** columns of square dots.

![A server dashboard: a black box with 13 of 14 running, white boxes for processor, memory and disk with squares, and a list of services.](pictures/dashboard.png)

## Terminal programs

- The background is the terminal's own. Text is Geist Mono.
- There is no box drawing around everything. An empty line and two spaces of indent separate things.
- Bold is for what matters, dim for what supports it. Red is for errors, and the other colors only for output that is colored anyway, like changed lines of code.
- Selected: black and white are swapped for the whole line.
- States are words: `running`, `failed`, `waiting`.
- A wait is a row of squares: `■■■■■■□□□□ 62%`.
- Errors have the same words as in a window: what happened, then the command that fixes it.
- `--json` gives the plain data, and without a real terminal there are no colors and no movement.
- **Worth looking at:** the start screen, with the logo's name in an ASCII field.

![A terminal program: a title, a list of services with one line swapped to white on black, and a row of squares.](pictures/terminal-app.png)

## Music and video

- The cover is the largest thing, with the same space on every side. A video fills its window.
- The rest stays black and white. The cover's colors never spread.
- Play is the one round red button.
- The position is the shape of the song in square dots, with a red pointer.
- Controls over a video sit in a solid box at the bottom and disappear after 2 seconds. They are never see-through.
- **Worth looking at:** dots that follow the music.

The player itself is in [Music, autoclicker, timer and notes](26-small-apps.md).

## Websites

- Cream ground, white boxes, 960 px wide at most. Text is 16 px and lines are at most 65 characters long.
- The navigation is a white box at the top with 20 px corners. The page you're on is black.
- One black box in the first view, with the main message.
- Below 720 px everything is one column and the padding is 16.
- On a phone, everything you tap is at least 44 high.
- Shows what's there without scripts. Movement and ASCII come on top.
- **Worth looking at:** one large ASCII field or one large dotted picture, next to the main message and not behind it.

![A website: a white navigation box, a large title on cream, a black box with a dotted picture and two white boxes below.](pictures/website.png)

## Another kind

Start with [Principles](01-principles.md), find the closest of the five, and write down what is different. If that needs a new rule, ask, then add the kind here.

## Set while writing

- Website width, line length and phone sizes, from the current web components.
- Video controls disappear after 2 seconds.
