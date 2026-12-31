# Tools and prompts

Small things that appear for a moment. They used to be borrowed from other programs. Here they are part of the shell and look like it.

## Screenshot

![Selecting an area: the rest of the screen is darker, dimension lines show 960 and 540, and a small bar of icons sits under the area.](pictures/screenshot.png)

- The screen stands still and gets darker, black at 45%. What you select stays bright, with a white line of 2 px around it, so its edge can be seen on black too. The line is outside the area and not in the picture.
- **Dimension lines** show the size while you drag, above the area and at its left. Where there is no room, that line goes to the opposite side. It is only inside the area if there is no room on either side.
- A small white toolbar sits 12 px below the area, and further away if a dimension line is there. Without room below it goes above, and then beside it: area, window, display, copy text, read a QR code. Icons with tooltips. The current one is black and its icon is filled.
- Enter or letting go takes it. Arrow keys move the area by 1 px, with Shift by 10, and with Ctrl they change its size. 1 to 5 or Tab choose what to take.
- Copying text and reading QR codes are only there when the computer has the programs for it.
- **It takes the pointer at once,** also when a panel was open. The panel closes, but it is in the picture.
- It is copied right away, with a shutter sound. **A small picture waits in the bottom right corner** for 6 seconds: click it to draw on it or to save it, drag it into another window, or throw it to the right to get rid of it. In any other direction it is dragged.
- **Drawing** is red or black, and the red square changes between them. Hide is a solid box, because blurred text can be read again.
- Text and QR codes: what was found is in a small panel at the same place, already copied.

![An area in the upper left corner of the screen. Its width of 872 is written below it and its height of 392 at its right, and the bar of icons sits under both.](pictures/screenshot-edge.png)

## Recording the screen

- The same selection. The button is the round red one, because it starts something that keeps running.
- While it runs, the bar shows a red square and the time at the right. A click on it stops.
- Do not disturb is on by itself, also while the screen is shared. A shared screen can only be stopped in the program that shows it.
- **The files are in `Recordings`** inside the computer's folder for videos.
- It has every sound of the computer except the shell's own: not the one at its start, not a notification, not a timer.
- It never goes on without the shell. If the shell starts again, the red square is back. If it doesn't, the recording ends after 20 seconds, with everything up to then in the file.

## Color picker

A separate tool. The pointer becomes a circle of 144 px with enlarged pixels in it, 9 from side to side. The middle one is marked, and the color's code is 16 px under the circle. A click copies it. The code is in the clipboard with its color.

![The color picker: a circle of enlarged pixels, the middle one marked, and #d71921 under it.](pictures/color-picker.png)

## Overview of all windows

![The overview: a strip of small workspaces along the top, the windows of the current one below in rows, each with its name under it.](pictures/overview.png)

- The workspaces are a strip along the top. The current one has its number in black. The windows of the current one are below, as large as they fit.
- Each window has its icon and name under it. Windows can be dragged to another workspace.
- Typing filters the windows by name.
- One empty workspace is at the end, so you can drag a window to a new one.
- A window whose picture can't be shown has its icon in the middle.
- The ground is plain cream or black, not the wallpaper.

## Alt Tab

It goes between **workspaces,** not windows. The live pictures are large, and nothing else takes up room.

- One live picture for each workspace that has windows, in one row, in a cream panel in the middle of the screen. The one you used last is next to the current one, so a short press goes back and forth between two.
- Each picture is 320 wide in the shape of the screen, with 8 px corners. Under it are only the icons of the apps that are open there, 16 px each and 6 px apart. No names and no titles.
- The selected one is on black, 4 px around the picture, with 12 px corners. The others have nothing around them. The panel has 4 px of padding and 16 px corners.
- It is there at once, without movement. Letting go of Alt goes there.
- More than five become a second row.

![Alt Tab: a cream panel with three large live pictures of workspaces, the second one on black. Under each are the small icons of its apps.](pictures/alt-tab.png)

## Clipboard

- It opens at the pointer, 360 wide. On Wayland no program is told where another one's text cursor is.
- The newest is first. Text is on one line, pictures are 72 px high, colors are a small square and their code, files have their icon and name.
- Pinned things stay at the top and never leave.
- **It remembers 100 things,** also after a restart. The oldest one goes when a new one comes.
- What a password manager marks as secret is never remembered.
- Enter pastes, Ctrl P pins, Delete removes. Typing filters. Pasting presses Ctrl V for you, in a terminal Ctrl Shift V.
- A copied thing stays when the program it came from is closed.

The **emoji and symbol picker** is the same panel with a second tab. Emoji are in a grid of 30 px cells, and the name is in the bottom line. The ones you used last are first, and the symbols come after the emoji. There are no skin colors, only the yellow ones.

- A click puts one in and the panel stays open for more. Enter puts one in and closes it.
- What was copied before is back right after, and emoji are never in the clipboard's list.

![The clipboard panel next to a text field, with a line of text, a color, a picture and a pinned row.](pictures/clipboard.png)

## Password prompts

- A white panel in the middle, 360 wide, the rest of the screen is darker.
- It says who asks and what for: "Firefox wants to install updates." The name of the program is in Details. If nobody says who asks, it is "A program wants to …".
- The letters become changing ASCII characters, like on the lock screen.
- Wrong: "That's not it. Try again." The panel doesn't shake.

![A password prompt in the middle of a darker screen: who asks, what for, a field with ASCII characters, and Cancel and Allow.](pictures/prompt.png)

## Sharing the screen

The same place and look. It says that a program wants to see it, because the shell isn't told which one, and shows a small live picture of every display and window. The chosen one is black. Below them is one switch, "Only this once", which is on. More than three choices are in rows of three.

## First start

Four questions, one on each screen: light or dark, wallpaper, Wi-Fi, and the five most important shortcuts to try out. Each can be skipped, and a row of four squares shows how far you are. Without Wi-Fi there are three. Six wallpapers are shown, the rest is in the selector. What you pick changes the real screen behind the panel right away.

## Set while writing

- Moving the area with the keyboard.
- The number of windows in a row, and the plain ground of the overview.
- The sizes in Alt Tab, that empty workspaces are left out, and the size of the color picker's circle.
- "Only this once" is on at first.
- Emoji and clipboard share a panel. You wanted both, not necessarily together.
