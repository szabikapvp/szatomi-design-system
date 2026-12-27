# Making a new component

Follow the steps in order. Each one ends in an answer you can write down. If a step has no answer, ask Tomi before you go on.

## 1. Say what it does

Write one sentence with one verb: "Shows how full the disk is." If it needs two verbs, it is two components or a page.

## 2. Look for one that exists

| You need to | Use | Chapter |
| --- | --- | --- |
| Start something | Button. Black if it is the main action of the view | [Controls](09-controls.md) |
| Turn something on or off | Switch in a row, or a whole box that turns black | [Controls](09-controls.md) |
| Pick one of 2 to 4 | Black box on a gray track | [Controls](09-controls.md) |
| Switch between views of the same thing | Tabs | [Smaller parts](18-smaller-parts.md) |
| Pick one of many | Dropdown you can type in | [Controls](09-controls.md) |
| Set an amount roughly | Ruler, or a filled block where it has to fill its place | [Controls](09-controls.md) |
| Set an amount exactly | Number field: type it or drag it sideways | [Controls](09-controls.md) |
| Show one value | Large number, with a row of squares if it is part of a whole | [Charts and values](11-charts-and-values.md) |
| Show a value over time | Columns of square dots | [Charts and values](11-charts-and-values.md) |
| Show a time that runs | Dial | [Charts and values](11-charts-and-values.md) |
| List things | Rows, 30 high, with a faint line between them | [Space and layout](05-space-and-layout.md) |
| Offer actions on a thing | Right-click menu, and the main one right next to the thing | [Controls](09-controls.md) |
| Say that something worked | The button itself says it | [States](10-states.md) |
| Label something with one word | Tag | [Smaller parts](18-smaller-parts.md) |
| Hide what is rarely needed | Rows that open in place | [Smaller parts](18-smaller-parts.md) |
| Ask for several things at once | Form | [Smaller parts](18-smaller-parts.md) |
| Ask before going on | Question in the middle, the rest gets darker | [Boxes and layers](04-boxes-and-layers.md) |

If one of them does the job, stop here.

## 3. Pick the surface

Ask from the top and stop at the first yes.

1. Does it hold other boxes? It is **cream**.
2. Is it gone after a moment or a choice (menu, dropdown, tooltip, short message)? It is **light gray**.
3. Is it selected, switched on, the most important box of the view, or something happening right now? It is **black**.
4. Do you press it or type in it? It is **control gray**.
5. Is it the thing its view is about, or a list you mostly read? It needs no box: it is [open](05-space-and-layout.md), right on the cream.
6. Anything else is **white**.

## 4. Pick the size

- A row is 30 high, on a phone 44.
- A button is 30 high, and so is everything beside it.
- A box on a board takes whole cells of 72 px, 12 px apart: 72, 156, 240, 324.
- A panel is as wide as its content needs, in whole cells where it holds boxes.

## 5. Place the content

- In a box, the value is at the top left and the name is at the bottom left.
- In a row, the name is on the left and the value on the right.
- Padding is 16 on every side of a panel, 12 in a box on the board, 12 beside the text of a control and 8 beside its icon.

## 6. Draw its ten states

A component isn't finished until each of these is drawn. If one can't happen, write down why.

| State | What it looks like |
| --- | --- |
| Normal | The surface from step 3. |
| Pointer over it | The fill goes one step further (`-hover`). The label of a single button scrambles once, a row in a list keeps still. |
| Pressed | It gets slightly smaller: the longer side loses 4 px, the other side shrinks with it. The fill stays at `-hover`. |
| Selected or on | The whole thing turns black, its text turns white. |
| Reached with the keyboard | A 2 px ring in ink, 2 px away from the shape. In a black box the ring is white. Its corners are 4 px rounder than the shape's. |
| Not available | Same fill, text in `faint`, and the reason in small gray text next to it. It doesn't react to the pointer, but the keyboard can reach it so the reason can be read. |
| Loading | After 300 ms, eight small squares with a light running around them take the place of the value. |
| Empty | A small one shows ASCII characters with a sentence under them. |
| Something went wrong | Red words that say what happened, and a button that fixes it. |
| Text that's too long | It is cut with three dots. The full text is in the tooltip. |

![One disk box in all ten states, each 156 by 156 px. Normal is white with 412 GB at the top and Disk at the bottom. Pointer over is a little darker. Pressed is 4 px smaller. Selected is black. Keyboard has a 2 px ring, 2 px away. Not available has pale text and the reason. Loading shows eight squares. Empty shows ASCII characters. Wrong shows red words and a button. Too long ends in three dots.](pictures/states.png)

## 7. Decide how it moves

- Is it a small thing, a panel, or can a hand throw it? Each has its own spring: 120, 180 and 300 ms. Closing is a third faster.
- What does it come out of? The button turns into the panel, and closing is the same backwards.
- Do you see it fifty times an hour? Then it doesn't move at all.
- Only what a hand threw or dropped and an arriving notification may bounce, and only a little. A panel never does.
- More in [Motion](12-motion.md).

## 8. Decide how the keyboard uses it

- What does Tab stop at? What do Enter, Space, the arrows and Esc do?
- If it has a list, typing filters it.
- More in [Keyboard, mouse and touch](14-keyboard-mouse-touch.md).

## 9. Write its words

- Name it with a noun, name its actions with a verb.
- Write the error and the empty sentence now, not at the end. More in [Words](15-words.md).

## 10. Find the one thing worth looking at

Is there one place that could be special? If the view already has a decoration, or this is something you only pass through, leave it plain.

## 11. Go through the checklist

[It is the same for everything](90-checklist.md).

## An example, from nothing to finished

The sentence: "Shows how full the disk is."

1. Nothing on the list does it alone. It shows one value, part of a whole, so it uses a large number and a row of squares.
2. It holds no boxes, doesn't float, isn't on. It is white.
3. It sits on a board, so it is 156 × 156: two cells and the gap between them.
4. The value, 412 GB, is at the top left. The name, Disk, is at the bottom left. The squares go right above the name.
5. Clicking it opens the storage page, so it reacts to the pointer, the press and the keyboard. It is never "on", so there is no black state, except while the board is being arranged and it is the one you hold.
6. When less than 1% is free you are about to lose something, so the number turns red and says "Almost full".
7. In a single cell of 72 px there is only room for its icon, and the tooltip says "Disk, 412 GB free". A click opens the storage page, because there is nothing to switch.

![The disk box built up in four steps: a white 156 px square with 12 px of padding, then 412 GB with GB in gray at the top left, then the name Disk at the bottom left with a row of ten squares above it, then the same box beside its 72 px version with only an icon.](pictures/example.png)

## Set while writing

- The press shrinks by 4 px on the longer side, so a wide button and a large box feel the same.
- Less than 1% free counts as "about to lose something" for a disk.
