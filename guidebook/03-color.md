# Color

Black, white, a warm off-white, grays with a little of that warmth, and one red. The exact values are in the [value files](../values).

## The surfaces

| Name | Light | Dark | For |
| --- | --- | --- | --- |
| Cream (`bg`) | `#efeeea` | `#000000` | Whatever holds boxes: a page, a window, the bar, a panel with boxes in it |
| White (`surface`) | `#ffffff` | `#151514` | Boxes and panels with content |
| Side gray (`surface-side`) | `#e2e1db` | `#1f1f1e` | An area inside a box that is set apart |
| Control gray (`control`) | `#e4e3dd` | `#262625` | Buttons, fields, tags, tracks |
| Light gray (`float`) | `#dfded8` | `#232322` | Menus, dropdowns, tooltips, short messages |
| Black (`inverse`) | `#0a0a0a` | `#f3f2ee` | Selected, on, most important, happening now |

![The six surfaces next to each other with their names and values, first in light and then in dark.](pictures/surfaces.png)

- Text is `text`. Everything that supports it is `muted`. `faint` is only for things that aren't available.
- On black, text is `on-inverse` and quiet text is `inverse-muted`.
- Hover and press have their own steps (`control-hover`, `float-hover` and so on). Never make a color paler with opacity.

## When a whole box is black

Only for one of these:

1. It is selected or switched on.
2. It is the most important box of the view.
3. It shows something happening right now, like music.

Never to balance a layout. If nothing in the view fits the list, no box is black.

## When something is red

`#d71921`, the same in light and dark. These are all its uses:

1. The one round main button, when it starts something that keeps running, like play or record.
2. Errors, and deleting.
3. Something live: recording, a microphone in use, a running timer, a running autoclicker.
4. The pointer on a dial, a ruler or a chart, and the second hand of a clock.
5. You are about to lose something: the battery at 5%, a full disk.
6. Today's number in a calendar.
7. The square on the bar that opens the control center.

- Red text is `accent-text`, a slightly shifted red that stays readable.
- Red is never the fill of a box or a panel, never a decoration and never a chart color.
- Two reds in one view is the most there can be. The pointer of a ruler or a chart doesn't count, and neither does the bar's square, because it is always there.

![Right: a delete button that fills with red while held, a red pointer on a ruler, a red 25 in a calendar. Wrong: a red panel, a red title, a red bar chart.](pictures/red.png)

## Everything that isn't red

There is no green, amber or blue for states. A word says it, with a small square mark if it needs one:

- Solid black square: done, healthy, connected.
- Hatched black square: old, waiting, needs attention.
- Red square: failed or live.

Outside content keeps its own colors. App icons, album covers and photos are never tinted, and they never change the colors around them.

## Light and dark

- Both are equal. Every component has to work in both, and software follows the computer's setting.
- Nothing changes except the colors: same sizes, same fills, same words.
- In dark mode a panel is lighter than what is under it. In light mode a float is darker than the panel under it.

## Set while writing

- The limit of two reds in one view.
- A running timer and a running autoclicker count as live, from your answers about live things and the autoclicker.
