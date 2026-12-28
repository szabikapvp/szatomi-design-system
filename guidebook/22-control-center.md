# Control center and launcher

## The panel

A cream panel full of white boxes that you arrange yourself.

- Cells of 72 px, 12 px apart, 12 px of padding, 20 px corners on the boxes and 32 on the panel.
- Four cells wide: 348 px. It can also have three or five columns, with a first layout of their own that leaves nothing empty. As high as what's in it, and at most as high as the screen without the bar and 6 px around.
- With larger text the cells grow half as much as the text.
- It opens where you last put it. The first time, at the bottom left above its button.
- At the top is the launcher's field. Typing goes into it right away.

![The control center: a search field at the top, a large round clock, Wi-Fi and Bluetooth boxes with black for on, tall blocks for volume and brightness, a black music box, and boxes for the processor, memory and graphics.](pictures/control-center.png)

## Its six places

It can be in every corner, and in the middle at the top and at the bottom, always 6 px away from the bar and the edges. That is as close as the menus of the bar with their ring. You put it there by hand.

- Hold it on the cream around the boxes and drag it, or throw it. A box never moves the panel, also not on a page. It lands in the nearest place, and stays there from then on.
- While you hold it, it is a little smaller. Past the edge of the screen it follows less and less.
- It can't be thrown off the screen. Esc, its button and a click outside close it.
- **It never moves on its own.** If you open the time panel or another menu of the bar, it closes, because two large panels at once take too much room. Next time it is where you left it.
- With the keyboard, `Super` `Shift` and an arrow move it to the next place, without a bounce.
- Next to the red square, it grows out of the button. In every other place it grows out of its own corner, or out of the middle of its edge. The boxes don't move on their own.
- How a throw works is in [Motion](12-motion.md).

## Boxes and their sizes

| Size | Pixels | Has room for |
| --- | --- | --- |
| 1 × 1 | 72 × 72 | An icon of 24 |
| 2 × 1 | 156 × 72 | An icon and a word, or a value and a name |
| 2 × 2 | 156 × 156 | A value, a name and squares, or a clock face |
| 1 × 2 | 72 × 156 | A block that fills up |
| 3 × 1 and wider | 240 × 72 | The value and its name at the left, and more about it at the right |
| 1 × 3 and higher | 72 × 240 | The same block, with a longer way |
| 4 × 1 | 324 × 72 | A row: music with its title |
| 4 × 2 | 324 × 156 | Music with its cover, three values in one box |

- Every box says in its description which sizes it has. It has at least two.
- **A box that can be 2 × 1 can be as wide as the board, and one that can be 1 × 2 as high,** so a row or a column can always be filled.
- In one cell, a number leaves out its % sign with text at 125% or more.
- **A clock and a timer are round,** because a circle fits them better. They cover 2 × 2 cells. The other boxes are square, see [Boxes and layers](04-boxes-and-layers.md).
- The same box at two sizes shows more or less of the same thing. It never becomes something else.

![The Wi-Fi box in three sizes and the processor box in three sizes.](pictures/box-sizes.png)

## What a click does

- **A box with a switch and a page** (Wi-Fi, Bluetooth, sound): the icon switches it, the rest opens the page. The icon sits in its own gray square of 48 px, 12 px from the left, the top and the bottom, so you can see that it is a button.
- **In 72 × 72 there is no rest:** a click switches it, a right click opens the page.
- **A box that only shows something** (processor, disk): a click opens its page.
- When it is on, the whole box is black.

## The boxes

| Box | Look |
| --- | --- |
| Wi-Fi, Bluetooth, do not disturb, light and dark, screen recording, autoclicker | Icon and word, black with a filled icon when on. Recording and the autoclicker also show their red square |
| Volume, brightness | A tall block that fills up from the bottom. The icon is at the bottom, 24 px from three sides, and the percentage is at the top |
| Processor, memory, graphics | Number at the top, columns of square dots, name at the bottom |
| Everything in one | Those three next to each other in one 4 × 2 box |
| Disk, battery | Number, a row of squares, name |
| Temperatures | Rows: name and degrees |
| Clock | Round: a face with a red second hand |
| Calendar | The month, today in red |
| Timer | Round: a dial with the time left |
| Music | Always black: title, moving dots, buttons. From 4 × 2 on with the cover, 12 px from the edges. In three columns there is no room for it. Play is white with a filled black icon |
| Visualizer | Only the moving dots |
| Notes | The first lines of the newest one |
| Your servers | "14 of 14" and the name. Red words if one is down. There is no page behind it |
| Search, settings, power | Only an icon |

**What the computer doesn't have isn't there,** also not in the list of boxes: Wi-Fi, Bluetooth, brightness, battery, graphics. Something of the same size takes its place, like the microphone for the brightness, so the board has no hole.

## Pages

A page takes the place of the board in the same panel: a back arrow and the title at the top, a white box with rows under it. The arrow is 24 px from both edges, so it keeps clear of the round corner. The page is there at once, and the panel changes to its size without a bounce. Two fingers sideways, Esc or the arrow go back.

**Processor and memory** share a page: the three charts, and the six busiest programs.

Wi-Fi, Bluetooth and sound have such pages. They are the same as in [Settings](23-settings.md), only narrower.

## Rearranging

- Hold a box for 500 ms. The grid appears as thin lines, and the box lifts out and leaves a dashed line in its place.
- A box you let go falls into its place with a little bounce.
- Drag it by its lower right corner to change its size. Dimension lines count in cells: 2 × 1. For a round box it is the corner of its cells.
- **A place that is taken:** the two boxes swap if both have room, otherwise the others move down. Empty rows close up.
- Below the board is a list of the boxes that aren't on it. Drag one in, or drag one back to remove it. It takes the first of its sizes that fits where you drop it.
- The list and one free row come when you let go of the first box, so the panel doesn't move away under your hand.
- **With the keyboard:** "> rearrange boxes" starts it. Tab chooses, the arrows move, + and - change the size, Delete takes it off.
- Esc or a click outside ends it. Everything is saved right away.

## The launcher

It lives inside the control center. A shortcut opens the panel with the keyboard in the field. As soon as you type, results take the place of the board.

**Before you type** the board is there, and above it up to three rows of what fits right now: connect the headphones you use at this time, open the link you just copied, go back to the project from yesterday. If nothing fits, there are no rows.

**What it finds:** apps, files and folders, calculations, timers ("timer 10"), shell commands ("> lock"), and questions for the assistant.

- One list. What kind of thing it is, is written on the right in gray.
- **The order:** names that start with the words, then a word in the name or a keyword of a page, then the rest. Files come after programs, settings and commands.
- The first result is selected, so it's black. Enter does the main thing.
- **More than one thing:** the bottom line shows the other actions with their keys: Enter Open, Ctrl Enter Open here, Ctrl C Copy path. It changes with the selected row.
- **The rows sit right on the cream,** without a white box around them. They are as wide as the field and 30 high, with 8 px corners. Seven fit and the eighth is cut in half.
- **While something is typed, the panel is always as high as a full list,** also with one result or none. The rows are at the top and the keys at the bottom, so the field stays where it is from letter to letter. On a low screen it is as high as fits.
- Their icons are under the icon of the field, and their words under what you type.
- **What was found stays until something new is found.** The list never goes empty between two letters, and "Nothing found" only comes when that is certain.
- The answer to a calculation is a large number, and Enter copies it.

![The launcher with disp typed in. The results sit right on the cream. The first of three is black, the space for more stays free, its kind is written on the right, and the bottom line shows Enter Open and two more keys.](pictures/launcher.png)

## The assistant

- It runs on your own computer. Nothing you ask leaves it.
- You just type a question in the launcher. If nothing else matches, or if it ends with a question mark, "Ask" is the first result.
- The answer is in the same panel as plain text right on the cream, 13 px, with the question in gray above it. While it is thinking, there are the eight squares.
- It never does anything on its own. If it suggests an action, that is a row you press Enter on.
- It only suggests what this computer can do and what would change something: no quiet mode without a battery, no dark mode when it is dark.
- If the model isn't there yet, the row says so and how large it is: "Get the assistant, 4.1 GB".

![The assistant's answer in the launcher: the question in gray, the answer in black, and one suggested action as a row.](pictures/assistant.png)

## Set while writing

- Four cells wide, and the list of sizes.
- The control center is held on the cream between the boxes, and `Super` `Shift` with an arrow moves it.
- The gray square behind an icon that is a button of its own.
- Three rows of suggestions, seven and a half results.
- How a question gets to the assistant, and that it never acts on its own.
