# Controls

A control is 30 high with 8 px corners.

## Buttons

| Kind | Fill | For |
| --- | --- | --- |
| Main | Black | The one main action of a view. There is never a second one |
| Normal | Control gray | Everything else |
| Quiet | None until you point at it | Many small actions next to each other, like in a row or a toolbar |
| Danger | Control gray with red words, in a row red words or a red icon without a fill | Deleting. Never the main button |
| Round main button | Red circle, 48 beside other controls, 76 when it stands alone | Starts something that keeps running: play, record |

- 12 px beside text, 8 beside an icon. A button with only an icon is 30 × 30.
- **Two other sizes:** 24 high inside a row or a line, with 8 beside text, 6 beside an icon and 5 px corners. 44 high where it is tapped with a finger, and for the main button of a website, with 16 beside text, 12 beside an icon, 10 px corners and text of 16.
- In a black box the main button is white. See [Color](03-color.md).
- An icon only where it helps to find the action faster.
- The label is a verb: Copy, Restart, Forget network.
- When an action worked, the button says it for 1.5 seconds: Copy turns into Copied. The button keeps its width.

![A button at four times its size with thin lines that show 30 height, 8 beside the icon, 8 between icon and word, 12 beside the text and 8 px corners. Below, the five kinds at their real size.](pictures/button.png)

## Switches

- In a row, a switch is a track of 34 × 20 with 7 px corners and a square knob of 14 with 4 px corners. On: the track is black and the knob white.
- On a board, the whole box is the switch and turns black.
- What it switches happens right away.

## One of a few

A black box on a gray track. For 2 to 4 short options, all visible.

- The track is control gray, 30 high, with 3 px of padding. The black box in it has 5 px corners.
- The black box slides to the next option, as a small thing: 120 ms.
- With too little room the options scroll sideways, and the chosen one stays in view.

## One of many

A field that opens a list. Typing filters it. Closed, it shows the current option and `chevron-down` on the right, 8 px from the edge. A field for a day is the same with `calendar`.

- The list is a float, 12 px corners, and covers the field it came from. The current option is where the field was, so the pointer is already on it.
- From 8 options up, it shows what you type at the top.

![An open dropdown with "ber" typed into it. The list covers the field it came from and shows two matches.](pictures/choice.png)

## Sliders

**A ruler** is the normal one.

- Thin ticks, 1 px wide and 6 px apart. Every fifth one is longer and every tenth one the longest: 8, 12 and 18 px high.
- A red pointer, 2 px wide and as high as the control.
- The value is always written next to it.

**A filled block** where the slider is covered from all sides or has to fill its place: a box on the board, or a volume pop-up.

- 30 high when it lies down, 72 wide when it stands.
- It fills in black from the left or from the bottom. The rest is control gray. On a board the block is itself a box, so the rest is white.
- The icon is at the end where it starts, as far from the side as from the edges beside it: 24 px on three sides when the block stands, 7 when it lies down. **The percentage is always in the block,** at the other end, as far from there as from the edges beside it. In a single cell with text at 125% or more it leaves out the % sign.
- Words and icons change color exactly where the fill passes under them.
- It moves with your hand from where the value was. Touching it doesn't make the value jump to the pointer.

Both: scrolling over it changes it by 5%, the arrow keys by 1, Page Up and Page Down by 10, a double click sets it back.

![A ruler with a red pointer and 64% next to it. Below, a filled block lying down with a speaker icon at the left and 64% at the right, and one standing in a 72 px wide box.](pictures/sliders.png)

## An exact number

A field with the number and its unit. Click it and type, or drag it sideways: 4 px is one step, with Shift ten steps, with Ctrl a tenth of a step.

- The pointer turns into two arrows over it.
- It takes simple calculations: `1920/2`.
- The unit is gray and stays while you type.

![A number field in three moments: normal, being typed into, and being dragged with two arrows.](pictures/number.png)

## Fields for text

- Control gray, 30 high, 12 px of padding. The label is above it, 6 px away.
- The gray hint in it shows an example, never the label.
- With the keyboard in it, it has the 2 px ring.
- An error is under it in red words, and the field gets a 1 px red line. That is the only border a control can have.

## Menus

- A float, 12 px corners, 4 px around the rows. Rows are 30 high with 8 px corners, 12 px beside the text.
- Every row has an icon on the left, a word, and its shortcut on the right in gray.
- **A menu that opens from a button covers that button.** Its first row, or its current one, sits where the button was. A right-click menu starts at the pointer.
- At most 8 rows. The most used one is first. Deleting is last, in red words, below a faint line.
- An action that can't be used stays where it is, paler, with the reason in place of the shortcut.

![A menu that covers the button it came from. Each row has an icon, a word and a shortcut. Delete is last, in red.](pictures/menu.png)

## Things that can't be undone

The button has to be **held until it fills**, for 800 ms. It fills in red from the left, and the word turns white where the fill passes. Letting go early empties it.

- The label says so: Hold to delete.
- With the keyboard, holding Enter does the same.
- If something can be undone, don't do this. Just do it and show a short message with Undo for 6 seconds. Ctrl+Z works too, even after the message is gone.
- This is the only way to confirm something serious. The power menu uses it too: there the word itself fills.

![Hold to delete in three moments: empty, half filled with red, and done.](pictures/hold.png)

## Dragging

- The thing lifts out: it follows the pointer at its full size, unchanged, above everything else.
- Its original place stays empty with a dashed line around it, 1 px, with the same corners.
- The place where it would land is filled with control gray.
- Esc puts it back.

![A list with its second row lifted out and moved down. A dashed outline shows where it was.](pictures/drag.png)

## Changes apply right away

Settings and forms have no Save button. Two things have a button: what goes to other people or other places, like a message or a shared event, and what doesn't exist yet, like a new payment. It says what happens: Send, Invite, Add.

## Tick boxes and single choices

- Tick boxes are 16 × 16 with 5 px corners. Ticked: black with a white tick.
- One of several long options: rows, and the chosen one is black.

## Dials

For timers and countdowns, and to show one important value. See [Charts and values](11-charts-and-values.md). A dial shows, it isn't something you turn.

## Set while writing

- 800 ms for holding, 1.5 seconds for "Copied", 6 seconds for Undo.
- Ruler ticks, and the steps for scrolling, arrow keys and dragging.
- A menu has at most 8 rows.
- What "covers the button" means exactly: the first or current row lies on the button.
- A dial can't be turned, because you chose the ruler over a dial for the autoclicker's speed.
