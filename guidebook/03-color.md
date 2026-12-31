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

- Text is `text`. Everything that supports it is `muted`, also a gray column in a chart. `faint` is only for things that aren't available.
- Pointing at something has its own step (`control-hover`, `float-hover` and so on). Never make a color paler with opacity.
- A pressed thing keeps that step and gets smaller instead. The `-active` values aren't for pressing. `control-active` is the fill of an empty tick box and of a switch that is off.

## When a whole box is black

Only for one of these:

1. It is selected or switched on.
2. It is the most important box of the view.
3. It shows something happening right now, like music.

Never to balance a layout. If nothing in the view fits the list, no box is black.

## Inside a black box

Everything swaps. What is black on white elsewhere is white here.

| Part | Color |
| --- | --- |
| Text, and quiet text | `on-inverse`, `inverse-muted` |
| The main button, and anything selected | White (`on-inverse`) with black text (`inverse`) |
| Other buttons, fields and tracks | `inverse-control`, with the pointer over them `inverse-control-hover` |
| Red words | `inverse-accent-text` |
| The keyboard ring | `on-inverse` |

## When something is red

`#d71921`, the same in light and dark. These are all its uses:

1. The one round main button, when it starts something that keeps running, like play or record.
2. Errors, and deleting.
3. Something live: recording, a shared screen, a microphone in use, a running autoclicker. A timer isn't red, so nobody takes it for a recording.
4. The pointer on a dial, a ruler or a chart, the second hand of a clock, and the line for the current time in a calendar.
5. You are about to lose something: the battery at 5%, a full disk.
6. Today's number in a calendar.
7. The square on the bar that opens the control center.
8. **What matters now:** today in a chart, the newest square, the surface of what fills up, the place you are at.

- Red text has its own shades, so it stays readable: `accent-text` on cream and white, `accent-text-strong` on control gray and light gray, `accent-text-hover` while the pointer is over it, `inverse-accent-text` on black. On a wallpaper it is `#ff8a8e` where the text is white and `#98090f` where it is black.
- **The main view of a program shows one red.** If nothing on the list is there by itself, number 8 is: find what matters now and make it red, in square dots where you can. Its name beside it can be red too. Where nothing is happening, like in a list of files, a question, a form or a page of settings, there is none.
- It is one part of a chart, never the whole chart. Red is never the fill of a box or a panel, and never there without a meaning.
- What matters now is only a mark. An error always has words and a way out, so nobody mixes them up.
- Two reds in one view is the most there can be. The pointer of a ruler or a chart doesn't count, a mark and its name are one, and neither does the bar's square, because it is always there. Several wrong fields in one form count as one.
- These are the rules for software. [Posters and games](19-beyond-software.md) are freer.

![Right: a delete button that fills with red while held, a red pointer on a ruler, a red 25 in a calendar, one red column for today. Wrong: a red panel, a red title, a red bar chart.](pictures/red.png)

## Everything that isn't red

There is no green, amber or blue for states. A word says it, with a small square mark if it needs one:

- Solid black square: done, healthy, connected.
- Hatched black square: old, waiting, needs attention.
- Red square: failed or live.

Outside content keeps its own colors. App icons, album covers and photos are never tinted, and they never change the colors around them.

## Another accent

Whoever doesn't want red can choose another accent. Live things, today, pointers and the square on the bar take it. **Errors and deleting stay red.**

Accent text is made lighter or darker until it has a contrast of 4.5 to 1 with what is under it.

## Light and dark

- Both are equal. Every component has to work in both, and software follows the computer's setting.
- Nothing changes except the colors: same sizes, same fills, same words.
- In dark mode a panel is lighter than what is under it. In light mode a float is darker than the panel under it.

## Set while writing

- The limit of two reds in one view.
- A running autoclicker counts as live, from your answer about it.
