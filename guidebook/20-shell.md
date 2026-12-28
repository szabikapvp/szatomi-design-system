# The screen and its windows

The shell is made for Tomi first and for others later. It runs on Hyprland only, and is designed on a 1920 × 1080 monitor. Everything has to work on a laptop too.

What somebody should see in one screenshot, in Tomi's words: "a professional, and polished shell for power-users that also have aesthetic standards."

![The whole screen: a cream bar along the bottom edge, 38 high, two windows 2 px apart with 4 px corners, the right one darker, and the control center open at the bottom right.](pictures/screen.png)

## The screen

- The bar is on the bottom edge and as wide as the screen. The windows get everything above it.
- The screen has no rounded corners.
- An empty workspace shows the wallpaper and nothing else.
- **A second display** has only wallpaper and windows. No bar.
- The launcher, menus and pop-ups open on the display where the pointer is.
- **A laptop's own display starts at 100%.** From 180 pixels per inch on, it starts at the scale that comes closest to 150 per inch without half pixels. The settings can change it.

## Windows

| | |
| --- | --- |
| Corners | 4 |
| Between two windows | 2 |
| Between a window and the screen or the bar | 2 |
| Border | None |
| Active window | As it is |
| Other windows | Darker: 22% in light mode, 40% in dark mode |
| Title bar | Only for floating windows |

- A single window keeps the same space and corners.
- A floating window gets a cream ring of 6 px, like a panel, so it doesn't melt into the ones under it.
- While you resize a window, dimension lines show its size.
- Windows glide when they make room for another one, and a new one grows from 86% of its size.

![Two windows with thin lines that show the 2 px between them, the 2 px to the edge and the 4 px corners. The right one is darker.](pictures/windows.png)

## Workspaces

- They are numbered, starting at 1. With the keyboard they change at once, without movement. With three fingers on the touchpad they follow your hand.
- How they look on the bar is in [The bar](21-bar.md).

## Fullscreen

- The bar hides only in fullscreen.
- Do not disturb switches on by itself, and also while you share or record the screen.
- Only two things can still appear over it, on a small piece of the bar: the volume and brightness pop-up, and the low battery warning.

## One place for everything

| You want to | It's here |
| --- | --- |
| See something all the time | The bar |
| Switch something, or see how the computer is doing | Control center |
| Start, find or ask something | Launcher, inside the control center |
| Read what you missed | Time panel, above the clock |
| Change how something works | Settings |
| Go away or stop working | Power menu |

A new part of the shell belongs to one of these. If it fits none of them, ask before adding a seventh place.

## Still to come

A tray for background apps (behind one button on the bar) and a dock are planned for later. Don't design around them, but leave the right side of the bar room for one more button.

## Set while writing

- Other windows are 40% darker in dark mode, because 22% can't be seen on a dark window.
- The ring around floating windows.
