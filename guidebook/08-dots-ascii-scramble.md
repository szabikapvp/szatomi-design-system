# Dots, ASCII and scramble

These make software recognizable as szatomi. They only work when they are rare.

## One at a time

**One decoration in a view.** An ASCII field, a large dotted picture or a scrambling text, not two of them.

Only decoration counts. Squares that say something are free: a chart, the battery, a wait, dots that follow music. So is the scramble of a button, because it only happens when you point at it.

In a tool, a chart or a dial can be the one thing worth looking at. Then it needs no decoration.

## Square dots

- Always square, always on a grid, with a fifth to a quarter of each cell left empty. Never round. Posters may use other sizes.
- Squares have to land on whole pixels. Use these cells:

| Cell | Square and gap | For |
| --- | --- | --- |
| 4 | 3 + 1 | Wi-Fi signal, tiny charts |
| 5 | 4 + 1 | Someone's pattern |
| 8 | 6 + 2 | Charts, dotted pictures up to 144 px |
| 10 | 8 + 2 | Single rows: battery, waiting, time left |
| 12 | 9 + 3 | Dotted pictures of 216 px |
| 16 | 12 + 4 | Rows in a large box, wallpapers |

- A square that is off is the same color at 14%. It has no outline.
- **Dotted pictures** are filled Fluent icons on a grid of 18 × 18. The smallest is 72 px (cells of 4). They need that much room, so they are never in a volume pop-up or a button.
- **How to make one:** draw the filled icon over a grid of 18 × 18. A square is on if the icon covers more than half of it. If a thin part gets lost, take less than half. If a hole closes, take more.
- They are for: empty screens, music without a cover, the lock screen, startup, weather, notifications without a picture, and widgets.
- Never for text, numbers or the logo.

![Four sizes of cells side by side, and a dotted bell at 144 px. Below: a dotted bell at 24 px that can't be recognized, marked wrong.](pictures/cells.png)

## ASCII

A quiet field of characters that fills a large empty area: `.` `:` `+` `#` in Geist Mono 13 / 19, spaced out, in `border-strong`.

- For: large empty screens, small empty lists, the About page, the start screen of a terminal, the screensaver and wallpapers.
- Never behind text. The sentence sits under it or in a clear area.
- **It reacts to the pointer:** the characters near it get denser, about six cells around. It follows every frame of the display, so it never looks like it stutters.
- Wallpapers stand still. The screensaver drifts slowly by itself.

![An empty panel with ASCII characters in its upper part and No notifications under them.](pictures/ascii.png)

## Scramble

Letters pass through `# / + = : * < > % &` and settle from left to right in under 450 ms. The text keeps its width, so nothing around it moves.

It plays:

1. on a button when you point at it or reach it with the keyboard
2. on the title when a page changes
3. on a workspace's name when it changes
4. in the password field, where every letter you type becomes a character that keeps changing
5. on one large number that changes rarely, like the free space on a disk or the result of a test

**Never in a list.** Rows, menus, side lists, tabs, options next to each other and links in a row keep still. The pointer runs over several of them in one move, and then everything moves at once. That is too much, and it makes the scramble less special.

**The test:** is it one of several of the same kind that someone picks from? Then it keeps still, and the darker fill is enough.

It also doesn't play on anything someone is reading, or on numbers that change often: the clock, the volume, a timer and the processor just change.

## When they stop

All of it stands still with reduced motion and in power saver mode. Nothing is hidden, it just doesn't move.

## Set while writing

- The cell sizes. They are the ones where squares stay sharp.
- Six cells around the pointer.
- "Rarely" means less than once a minute.
