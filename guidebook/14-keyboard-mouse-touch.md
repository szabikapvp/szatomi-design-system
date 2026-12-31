# Keyboard, mouse and touch

Tomi uses the keyboard most. Design that first, then the mouse, and leave room for touch.

## Keys that always do the same

| Key | Does |
| --- | --- |
| Esc | Closes the top thing, or clears a search first |
| Enter | Does the main action |
| Space | Switches or ticks what you are on |
| Tab, Shift Tab | Next and previous part |
| Arrow keys | Move inside a part: a list, a menu, a board, a slider |
| Home, End | First and last |
| Delete | Removes what is selected |
| Ctrl Z | Undoes the last thing |
| Any letter | Starts a search if there is a list |

- Tab stops once at a list, and the arrows move in it.
- When a panel opens, the keyboard is already in it. When it closes, it goes back to where it was.
- The ring is 2 px in ink, 2 px away, and only there while you use the keyboard.

## Searching

- Typing filters any list, without clicking into a field first.
- The search field is at the right of the list's title, 240 wide.
- If the view has a place to write, like a conversation, letters go there, and searching starts with Ctrl F.
- The search field is visible only in lists of more than 20. In shorter ones it appears with the first letter.
- What matches is shown by order, not by a color. The best match is first and already selected.

## Showing shortcuts

- In tooltips and in menus. Nowhere else, and there is no page of shortcuts.
- Keys are written on small gray boxes, one for each key: `Super` `V`. The tooltip shows the name and then the keys.
- **The key's box has the space beside its word,** 8 px. So the tooltip ends 4 px after the last box, as far as above and below it. A key with one letter is a square.
- **A button of the mouse is written like a key,** counted as games do: `Mouse 4` and `Mouse 5` are the two at the side. They can be a shortcut alone or with Super, Ctrl, Alt or Shift.
- A tooltip isn't there while the menu of the same icon is open, because it would lie on the menu.
- A tooltip appears after 500 ms, and at once if another one was just open.
- It stands over the middle of what it names and stays there. Pressing the button, or new words in it, doesn't move it.

![A tooltip that says Clipboard, followed by the keys Super and V.](pictures/tooltip.png)

## The mouse

| Do this | And it |
| --- | --- |
| Click | does the main thing, when you let go. Move away first, and nothing happens |
| Right click | opens more options, on everything |
| Middle click | closes it, or turns it off |
| Double click | sets a value back to normal |
| Scroll over a value | changes it |
| Drag | moves it, if it can be moved. It starts after 4 px |
| Throw | puts it somewhere else, or gets rid of it. [Motion](12-motion.md) says what can be thrown |

- Nothing depends on pointing alone. What shows up when you point at something is also there with the keyboard and in the right-click menu.
- Everything you can click is at least 24 × 24, normally 30 × 30, and 44 × 44 for a finger. The space around a small icon belongs to it.
- **The pointer says what a press does.** Everything else keeps the arrow.

| Pointer | Over |
| --- | --- |
| Pointing hand | Everything you can click, also if it can be dragged too |
| Open hand | What is only there to be dragged |
| Closed hand | Whatever you are dragging, until you let go, also when the pointer is ahead of it |
| Text | Text you can select or type in |
| Two arrows | Numbers you can drag, and edges and corners that change a size |

## The touchpad

- Three fingers sideways change the workspace. It follows your fingers, and you can change your mind halfway.
- Three fingers up make a window fullscreen, three fingers down bring it back.
- Two fingers sideways scroll every row that goes sideways. Elsewhere they go back in a panel, and throw a notification away when the pointer is on it.

## Touch, later

Don't make it impossible: nothing should need a right click, a hover or a double click as its only way. The spacing for bigger fingers comes when there is a touchscreen to design for.

## For everyone

1. Everything works with only a keyboard.
2. With less movement switched on, things fade in where they belong, and nothing travels.
3. Text can be 1.5 times as large without breaking anything. Boxes grow in height, and rows too. Test with `13 → 20`.
4. Text has a contrast of at least 4.5 to 1. `faint` has less, so it never carries anything you need.
5. Every icon without a word has a name for screen readers.

## Set while writing

- 20 entries before a search field is visible, 500 ms before a tooltip.
- Three fingers down for going back.
- The names Mouse 4 and Mouse 5.
