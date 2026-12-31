# Kinds of software

The same rules, applied to the most common kinds. For each: what is special, and the one thing worth looking at.

## File manager

- The side list on the cream: Home, Downloads, your own folders, drives. The files are in the white box.
- Rows of 30: icon, name, size, when it changed. Names are cut in the middle.
- Pictures can be shown as boxes that they fill to the edge.
- Selected files are black. Actions are in the right-click menu and on the row, not in a toolbar.
- Deleting moves a file to the trash and offers Undo. Emptying the trash has to be held.
- Typing searches in the folder.
- **Worth looking at:** the free space as a row of squares at the bottom of the side list. An empty folder has a small ASCII field.

![A file manager: a list of folders on cream at the left, a white box with file rows at the right, one row selected in black.](pictures/files.png)

## Dashboards and server tools

- Many things of the same rank: a board of boxes, 12 px apart. The most important one is black and first.
- One subject, like a month of money or a single server: an [open view](05-space-and-layout.md).
- Every box has its value at the top left and its name at the bottom.
- Healthy things are quiet. Only what needs you stands out: a red square and red words, sorted to the top.
- Values change without moving anything.
- Old values say how old they are: "5 min ago", with a hatched square.
- **Worth looking at:** columns of square dots, with today or the newest one in red.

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

szatomi.hu and games.szatomi.hu have [their own chapter](28-szatomi-websites.md), because they are freer than this.

- Cream ground, white boxes, 960 px wide at most. Text you read is 16 px and lines are at most 65 characters long. Rows, buttons and small boxes keep their 13.
- The navigation is a white box at the top with 16 px corners, 8 px around the links and 8 px corners on them. The page you're on is black. If there is only one page, none is.
- It scrolls away with the page. On a phone the logo is above the links, which stay in one row.
- The main message is on the cream at the left, in `display`, with one black button under it. Beside it is one black box with the picture.
- Below 720 px everything is one column and the padding is 16.
- Buttons and fields are 30 high, and 44 on a phone, like everything else you tap. The one main button at the top is 44 everywhere.
- The page ends with one white box: the logo, a few links in gray, and the address if there is one.
- **A long text needs no box.** It is right on the cream, 65 characters wide. Links in it are underlined.
- Shows what's there without scripts. Movement and ASCII come on top.
- **Worth looking at:** one large ASCII field or one large dotted picture, next to the main message and not behind it.

![A website: a white navigation box, a large title on cream, a black box with a dotted picture and two white boxes below.](pictures/website.png)

## Phone apps

- **A bar at the bottom** with 3 to 5 places, cream like the ground. Each is an icon of 20 with its word under it in 12, 48 high, 12 px corners. The current one is black.
- The bar has 8 px above it, 12 beside it, and 24 or the phone's own free space under it.
- **The first screen is usually open:** a number in 92 on the cream, a wide chart with its red part, and rows with thin lines from edge to edge, 24 from the sides. Other screens can have boxes.
- The title of the screen is at the top left in `h1`, and the black main button at its right, if the screen has one that isn't part of a form or a box. A gray line under the title is allowed, without a gap.
- 12 px beside the boxes. Rows, buttons and fields are 44 high with text in 16. Nothing you tap is smaller.
- Tick boxes and switches keep their size, and the whole row is what you tap. Boxes have 16 of padding, two beside each other 12.
- A page opens over the whole screen, also a form for adding something, and covers the bar. `arrow-left` is at its top left. A swipe from the left edge goes back and follows your finger.
- What is a right click on a computer is holding a finger on it for 500 ms. What is in a tooltip there is written out here.
- A menu or a short question comes up from the bottom edge, 12 px from the sides, so your thumb reaches it.
- No scramble on buttons, because nothing points at them.
- The phone's own keyboard pushes the page up, so the field you write in and its button stay visible. The bar goes away.
- **Worth looking at:** one thing on the main screen, the same kinds as on a computer. A form needs none.

![Two screens of a phone app for habits. The first is open: 1.5 L in large numbers, water made of square dots with a red surface, rows with thin lines and the bar at the bottom. The second is a form in one white box, with a back arrow.](pictures/phone.png)

## Calendars

- Days are columns, hours are faint lines. Today's number is red, and a red line of 2 px shows the current time, only in today's column and behind the words.
- An event is control gray with 8 px corners, 8 px beside its text: the name in Medium and the time under it. The selected or new one is black.
- Events at the same time stand beside each other, 4 px apart. What doesn't fit is cut with three dots.
- Drag over free time to make a new one. A dimension line shows how long it is.
- **Worth looking at:** how full the week is, in columns of square dots.

## Conversations

How messages look is in [Smaller parts](18-smaller-parts.md).

- The list of chats on the side, the messages in the middle right on the cream, at most 65 characters wide.
- The field to write in is at the bottom and grows up to six lines. Attach is at its left, a black Send at its right. Enter sends, Shift Enter makes a new line.
- A picture is under the words, at most 356 wide with 8 px corners. A file is a gray row with its icon, name and size.

## Another kind

Start with [Principles](01-principles.md), find the closest one, and write down what is different. If that needs a new rule, ask, then add the kind here.

## Set while writing

- Everything about phones except the bar at the bottom, which Tomi chose.
- Calendars and conversations.
- Website width, line length and phone sizes, from the current web components.
- The end of a website, and how a long text sits on it.
- Video controls disappear after 2 seconds.
