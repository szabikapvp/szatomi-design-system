# Lock, login and power

These fill the whole screen. They are the largest and calmest things in the shell.

## Lock screen

![The lock screen: a blurred wallpaper, a very large clock at the bottom left with the date above it, music at the bottom right.](pictures/lock.png)

- Behind it is your wallpaper, blurred.
- **The clock is at the bottom left,** 48 px from both edges, 168 px high, in Geist Medium. The date is above it, in 27 px.
- At the bottom right are the battery and what's playing, with its controls, in one white box.
- Text on the wallpaper is black or white, whichever is easier to read, and never has a shadow.
- It doesn't show notifications, not even how many there are.
- **The computer only sleeps once the lock screen can be seen** on every display, also when the lid closes. So the desktop is never there for a moment when it wakes up.

**Unlocking:** the password field isn't there until you type. Then it takes the clock's place, and every letter becomes an ASCII character that keeps changing.

- Enter unlocks. The desktop appears [square by square](12-motion.md) from the password field, and you can use it right away, before the last square is gone. Locking is the same: from where you clicked, or from the middle.
- Wrong: "That's not it. Try again." in red, and the field is empty again.
- Caps lock is said in words: "Caps lock is on."
- Esc clears the field, and the clock comes back.

![The same corner while typing a password: seven large ASCII characters in place of the clock. Below, the red words after a wrong one.](pictures/password.png)

## Login screen

The lock screen, plus two things at the top right: which session to start, and buttons for sleep, restart and shut down. If more than one person uses the computer, their names are a list above the field.

## Startup

The logo in the middle on plain cream or black, and a row of 16 squares under it that fills up. If something takes long, a gray line says what. At the end the desktop appears square by square from the middle, with the startup [chime](13-sound.md).

![The logo with a row of 16 squares under it, ten of them filled.](pictures/startup.png)

## Screensaver

When nobody is there, a full screen of ASCII characters that drifts slowly by itself. Any key or movement ends it. The start is after 5 minutes, locking after 10, and the display goes off after 15. In power saver mode the screen just goes dark.

## Power menu

The whole screen in large words.

![The power menu: five large words under each other at the left, Lock, Sleep, Restart, Shut down, Restart into BIOS. Shut down is half filled.](pictures/power.png)

- **Lock, Sleep, Restart, Shut down, Restart into BIOS.** 66 px, under each other, at the left, on plain cream or black.
- The one you're on is black, the others are gray. Arrow keys move, and so does the first letter of the word.
- Lock and Sleep happen right away. **The other three have to be held** until the word has filled, 800 ms. Then the word fills in red, because you could lose something.
- If something is unsaved or still running, it is said in gray next to the word: "2 files aren't saved."
- Esc or a click next to the words closes it.

## Set while writing

- Sizes and distances of the clock and the words.
- 5, 10 and 15 minutes.
- The order of the bottom right of the lock screen. You picked what it shows, not where.
- Lock and Sleep don't have to be held, because nothing is lost.
