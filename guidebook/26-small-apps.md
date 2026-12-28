# Music, autoclicker, timer and notes

Four small tools that show how the rules work in a real app.

## Music player

![The player: the cover on the left with the same space around it, the title, the shape of the song in dots with a red pointer, and a round red button at the right, a list of songs below.](pictures/player.png)

- It plays your own songs. The bar and the lock screen can control anything that plays.
- **The cover is on the left,** 12 px from the edges of its box. Everything else is on the right: title, artist, position, buttons.
- **The position is the shape of the song,** as columns of square dots. What has been played is black, the rest is gray, and the pointer is red. Clicking anywhere jumps there.
- Play is the round red button, 48 px because it stands beside others. It is the only one in the view.
- Without a cover there is a dotted music note.
- **The library is lists:** songs, albums, artists, playlists. The song that plays is black, with moving dots in place of its number.
- The heart in a row makes a song a favorite. It is filled and black when it is one. Otherwise it is only there while you point at the row, as a gray line.
- **Playlists** are edited where they are: drag songs to move them, Delete takes one out and offers Undo. A playlist is only a list, so the file is never touched. The first one is Favorites, filled with the heart, and can't be renamed or deleted.
- A song's row has the artist too, where there is room.
- **In a narrow window** the title takes two lines, the cover gets smaller and then goes, and the buttons stay whole.
- Moving dots follow the music in the player, on the bar and in the box in the control center. They follow how loud it was in the last moments, so quiet songs move as well.

## Autoclicker

![The autoclicker: a picture of the screen with two lines across it that show 812 and 440, a ruler for the speed with a red pointer, and a red Running.](pictures/autoclicker.png)

- **Where it aims:** a small picture of the screen with two lines across it. Each one has its distance from the edge, like on a plan.
- **How fast:** a ruler, with the value next to it: 12 clicks per second. For more than 50 there is a number field beside it, up to 1000.
- The round red button starts it, and then it is live: a red square that blinks, and "Running" in words. The box in the control center shows it too, and the bar has its icon `cursor-click`.
- **What stops it:** its shortcut, or moving the mouse quickly, about 600 px in a tenth of a second. The window says both, always.

## Timer, alarm and stopwatch

- One window with a dial, or a round box on the board. The timer's ticks go from black to gray.
- You type the time: "10" is ten minutes, "1:30" is an hour and a half, as in the launcher. Seconds are "45 s". Below are three gray buttons with your latest ones.
- While it runs, it is on the bar with an `hourglass`. The stopwatch is there with its own icon, `timer`, also next to it. Neither is red.
- At the end: four clicks, a notification that stays, with Stop in the line and 5 more minutes in the time panel.
- An alarm rings once and then switches itself off. It only rings while the computer is on.
- The stopwatch counts in tenths. Rounds are rows, the newest one first.

![A timer: a dial with 18:40 in it, three gray buttons with other times below.](pictures/timer.png)

## Quick notes

- One shortcut opens a small panel at the pointer with an empty note. Closing it keeps what you wrote. An empty one isn't kept.
- Plain text in 13 px. The first line is the title.
- All notes are a list in the same panel, the newest first, with 5 min ago or the date on the right.
- Deleting one offers Undo.

## Set while writing

- The timer's way of reading "10" and "1:30", and "5 more minutes".
- Everything about notes except that you want them.
