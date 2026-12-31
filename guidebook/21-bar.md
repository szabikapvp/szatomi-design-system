# The bar and its menus

## The bar

Cream, 38 high, along the whole bottom edge. Its buttons are 30 high, 4 px from the edges. A button with only an icon is a square of 30 × 30. Text has 12 px beside it, like in every other button, and an icon in front of it 8. The time ends 18 px from the edge of the screen.

![The bar at double size with thin lines: 38 high, 30 for each button, the red square of 20, workspace squares of 8 with 6 between them. On the right a timer, the icons with 12 between them, the battery squares, the date and, at the very end, the time. Below, the whole bar with music in the middle.](pictures/bar.png)

**Left**

1. **The control center button:** a solid red square of 20 px with 4 px corners and nothing in it. It reacts in an area of 30 × 30. This red is always there and doesn't count as a red of the view.
2. **Workspaces:** squares of 8 px, 6 px apart, 2 px corners. The current one is 22 × 8. When it changes, what one square gives the other gets at the same moment, so the 6 px between them never change.

**Middle**

- **Music:** moving dots and the title, exactly in the middle of the screen. The title is cut at 200 px. The dots are as far from the side of their button as from the top and the bottom. It shows anything that plays, also from the browser.
- If nothing plays, the middle is empty. Whatever comes and goes appears there and takes the place of the music for a moment: notifications, and the quick pop-ups for volume and the like.

**Right,** from the edge inward

- **The clock:** the time in Bold at the very end, and the date in gray to its left: Dec 25, Fri 21:45. The time has narrow figures at the right end of the room that four zeros need, so nothing beside it moves when it changes.
- Battery, volume and Wi-Fi. Icons only, no numbers. Tooltips have the numbers. The battery is five squares.
- `more-horizontal`, left of the Wi-Fi, opens the background apps, see below. It is only there while there is one, and has a small square in its corner when one of them wants something.
- A small black square means there are updates.
- **Anything live** comes in at the left of all that, for as long as it lasts:

| | |
| --- | --- |
| Recording, sharing the screen | A red square that blinks, and the time of a recording |
| Timer | `hourglass` and the time left |
| Stopwatch | `timer` and its time |
| Autoclicker | `cursor-click` |

Only a recording and a shared screen are red. The other icons are lines in the color of the text.

**The most important thing is at the edge of the screen,** and the bar gets lighter from there toward the middle: the red square, then the workspaces at the left. The time, then the date, then the icons at the right.

Nothing else is on the bar all the time.

**Two more can be switched on** in the settings, and are off at first: Bluetooth, and the keyboard's language as two letters, like HU. A click on the letters changes to the next one.

### At the top, or floating

- **A bar at the top** mirrors everything: menus open below it, and the small piece in fullscreen hangs from the upper edge.
- **A floating bar** is like a window: 2 px from the edges and from the windows, with 4 px corners.

### Which workspaces are shown

All of them from 1 up to the last one that has windows or is active, including empty ones in between. So you always know which number you're on.

| Windows on | You are on | Shown |
| --- | --- | --- |
| 1, 2 | 1 | 1 2 |
| 3 | 5 | 1 2 3 4 5 |
| 1, 4 | 1 | 1 2 3 4 |

- With windows: black. Empty: gray. Current: the long one, always black.
- A tooltip has the workspace's name and scrambles when it changes.
- Scrolling over them changes the workspace.

![Three examples of the workspace squares, matching the table.](pictures/workspaces.png)

## Mouse on the bar

- A click opens the menu of what you clicked.
- A right click opens a short list of choices, for example the networks or the sound outputs.
- A middle click switches it off: Wi-Fi, sound, music, the timer.
- Scrolling over the volume icon changes the volume.

## Menus from the bar

These are panels, not floats. They hold content and stay open.

- They float 12 px above the bar, centered on what opened them, and at least 12 px from the edge of the screen.
- White, 16 px corners, 16 px of padding, with the cream ring. Usually 320 wide. Between the ring and the bar, 6 px stay free. The control center keeps the same distance.
- A click opens them. A click outside, Esc or the same icon closes them.
- With larger text they get wider, half as much as the text.
- One that is taller than the screen scrolls as a whole. In the time panel the notifications scroll first, so the month stays in view.
- The icon itself turns into the panel, without a bounce. From one to the next, the same panel slides over and changes its size. More in [Motion](12-motion.md).

**Only one large panel is open at a time.** A menu of the bar closes the control center, and the control center closes a menu. Nothing ever moves over to make room, so the control center is always where you left it.

![The volume, battery and time panels, drawn side by side above the right end of the bar. Only one of them can be open.](pictures/bar-menus.png)

**The time panel** opens above the clock, in the lower right corner. From the top: the time in large numbers, notifications sorted by app, the month with today in red, a timer and a stopwatch, and how long the computer has been on.

**The battery's menu:** the level in large numbers with ten squares, the time left, and a choice of quiet, balanced and performance.

**The volume's menu:** the ruler with mute at its left, where the sound goes, and two buttons: Mixer, and one to the full sound page.

**The mixer** takes the place of the volume's menu in the same panel, with `arrow-left` and its name at the top. It has the music player, the system sounds and every app that plays something.

- Each is a standing block of 48 × 156 with 8 px corners, 12 px apart, with the icon at the bottom and the value at the top. Apps have their own icon in its colors. There are no names, a tooltip has them.
- At most five are in a row, and the rows are about as long as each other. **The panel is only as wide as its blocks,** so nothing is empty at the right.
- A middle click mutes, a double click goes back to 100%.

![The mixer: an arrow and the word Mixer, below it four standing blocks with icons, filled to different heights.](pictures/mixer.png)

**The Wi-Fi menu:** the networks around you with their signal, a switch, and a button to the full page.

**The music's menu:** cover, title and artist, a row of squares for the position, and back, play and next.

**The background apps** are those that go on without a window and say so. The panel shows one at a time and is 248 wide.

- **At the top** are their icons, in their own colors, on gray blocks 48 high and 8 px apart, at most four in a row. They share the width. The chosen one is black, and one that wants something has a small square in its corner. With only one app there is no row, and its icon is in front of its name.
- **Below** are the name of the chosen app and its own menu as rows. A check mark is at the end of what is on. A menu inside it takes the rows' place, with `arrow-left` and its name.
- **At the bottom** are two buttons. Open is the main one. Quit is the app's own, so it isn't in the rows again.
- After eight rows and half of one more the menu scrolls. The icons and the buttons stay.
- The panel goes straight to its new height when another app is chosen. It is never empty for a moment in between.

![The background apps: four icons on blocks, the second one black, the name Discord, three rows and the buttons Open and Quit. Beside it an app with a long menu, whose last row is cut in half.](pictures/tray.png)

## Notifications

A notification is one line in the middle of the bar. **It never leaves the bar,** so it never covers a window or the control center.

![Five moments of a notification in the bar. It arrives as a black line. You point at it and it gets wider for a Reply button. The line is a text field. It says Sent. And one from Files says Opening Photos.](pictures/notification.png)

1. It is **in the opposite color**: icon, who, and what. 30 high, 8 px corners, at most 480 wide. It arrives with a little bounce.
2. It stays for 6 seconds. An urgent one looks the same and stays for 20. Nothing shows how much time is left, and the time stands still while you point at it.
3. **When you point at it,** the line gets wider to both sides and its most important button appears at the end.
4. **A click on the line** opens the time panel. There it is at the top, with the whole text and all its buttons.
5. **Throw it left or right** and it's gone, also from the time panel. A middle click does the same.
6. Otherwise it waits in the time panel, sorted by app, until you clear it.

- Several from the same app become one: "3 messages from Anna" from one person, otherwise "3 messages from Mail".
- "Clear all" is in the time panel from the first notification on.
- Someone without a picture is shown as their dot pattern, an app as its icon.
- With the keyboard, one shortcut goes to the line and shows its button. Enter presses the button, the up arrow opens the time panel, Delete throws the line away, and Esc goes back.

### The button in the line

There is one button or none. It is the thing you most likely want to do now. Everything else is in the time panel.

| What it's about | Button | What the line says then |
| --- | --- | --- |
| A message | Reply | The line turns into a text field. After that: Sent |
| A file, a picture, a link, an email | Open | Opening Photos |
| A call | Answer | Connecting |
| Something that didn't work | Try again | Trying again |
| Updates | Install | Installing 12 updates |
| Something was moved or deleted | Undo | Undone |
| A device is near | Connect | Connected |
| The battery is low | Save power | Saving power |
| A timer has ended | Stop | Nothing. The sound stops and the line leaves |
| You only need to know it | None | |

**For another kind,** ask what someone does right after reading it, and use that verb. If the answer is "nothing", there is no button.

- The button is 24 high, 3 px from the edges of the line, with 5 px corners.
- What has to be held, like deleting for good, is never in the line. The button is then Open, and it leads to the place where you can do it.

### What the line says afterwards

Every button answers in the line itself, so you know that it worked without looking anywhere else.

- **Done:** a check mark in place of the icon, and one word: Sent, Connected, Undone. After 1.5 seconds the line leaves.
- **It takes longer** than 300 ms: the eight squares in place of the icon, and what's happening: "Opening Photos". The line leaves when the window is there. What takes minutes, like updates, goes on without the line, and a new one says when it's done.
- **It didn't work:** red words and the button again: "Couldn't send. Try again." This one stays until you do something, and what you wrote is still there.

### Writing a reply

- The line turns into a text field, at most 480 wide, with the name in front of it. Enter sends, Esc brings the message back.
- Nothing interrupts you while you write. New notifications wait until you're done, and the quick pop-ups don't show.
- For anything longer, a click on the name opens the time panel, with what you've written so far.

## Quick pop-ups

One look, then gone. They have the same place as notifications: the middle of the bar.

- A **filled block** of 240 × 30 with 8 px corners. The icon is at the left in the block, the value at the right.
- It is there for 1.5 seconds after the last change. A second change updates it, there are never two.
- For volume, brightness, the microphone, caps lock, the charger, a connected Bluetooth device and something copied.
- Things without an amount fill the whole block when they are on and none of it when they are off, with words: "Microphone off", "Copied".
- It grows from the middle, without a bounce.
- If a notification is there, the block takes its place for a moment. Then the notification is back with the time it had left.
- On the display where the pointer is.
- **In fullscreen there is no bar.** Then a small piece of it is there for the block: cream, 248 × 38, on the lower edge, with 12 px upper corners.

![Four pop-ups in the bar: the volume at 64%, the brightness at 45%, Microphone off with an empty block, and Copied with a full one. Below, the same block in fullscreen on a small piece of the bar.](pictures/popups.png)

## Low battery

- At 15%, a normal notification: "About 25 minutes left." Its button is Save power.
- At 5%, a red one: the line is black with red words and stays until the charger is in. The bar's squares are red too.
- This one goes ahead of a notification that is there, which comes back after it.

## Set while writing

- The order of the icons on the right.
- The list of buttons and what the line says after each of them.
- A line you throw away is gone from the time panel too.
- The keys for a notification.
- What happens if a notification, a reply and a pop-up want the same place.
- The small piece of bar in fullscreen.
- Widths of the menus, the line and the block, and 20 seconds for an urgent one.
- Low battery is 15%, very low is 5%.
- The sizes of the mixer and of the background apps' panel, and that their button is only there while it's needed.
- A right click lists choices, so switching off moved to the middle click.
