# Wallpaper, terminal and other apps

Posters are in [Beyond software](19-beyond-software.md).

## Wallpapers

Four kinds, each as a pair for light and dark mode. None of them moves.

![Four wallpapers: a picture made of large square dots, the logo very large and cut by the edge, a field of ASCII characters, and a plain color.](pictures/wallpapers.png)

1. **A picture in square dots.** One icon or one photo, in cells of 16 px or more.
2. **The logo, very large.** At least twice as wide as the screen, cut off by its edges, only two tones apart from the ground.
3. **An ASCII field.** Over the whole screen, with one denser area away from the middle.
4. **One plain color:** cream or black.

- A new one appears [square by square](12-motion.md), from where you clicked. So does the whole screen when it changes between light and dark.
- The ground is cream or black. The drawing on it is `border-strong`, and the logo `border`, because it is so large. A wallpaper is always quieter than a window.
- The bottom left corner stays calm, because the lock screen's clock is there.
- No red.
- **While you choose one** it is in front of the windows, and Esc brings the last one back. The names are Characters, Square dots, Logo and Plain, then your own pictures by their file names.
- The icon in square dots is one of sixteen.
- **A photo in square dots** is a switch above the pictures. All squares have the same size and the same gray, and are closer together where the photo is light on black, or dark on cream. A photo with one clear shape works best.
- Your own pictures stay as they are. Nothing in the shell takes colors from them.

## Widgets on the wallpaper

- None from the start. You add them yourself, from the same boxes as in the control center and on the same cells of 72 px. They are on a grid over the whole wallpaper of the main display.
- **The grid is equally far from every edge** of what the bar leaves free. What whole cells leave over goes into the gaps, never to one side.
- They are solid, white or black, 20 px corners, without a ring.
- Windows cover them, and then they rest. An empty workspace shows them.
- One of them may have a dotted picture. That is the one decoration of the view.

## Terminal

- The usual bright colors, so that the output of other programs is as it was meant.
- The ground is white or the dark panel color, the text is ink. Nothing is see-through.
- Geist Mono, 13 px, with 12 px around.
- **The prompt** is the folder and a sign: `~/Dev/shell ›`. The folder is gray and the sign is red if the last command failed.
- The start screen is an ASCII field with the computer's name and three facts: the system, the free space and how long the computer has been on. A small window doesn't show it.
- Both come after your own shell settings and change nothing in them. `SZATOMI_PROMPT=off` and `SZATOMI_WELCOME=off` keep your own.

![Two terminals, light and dark, with the 16 colors, a prompt and some output.](pictures/terminal.png)

The colors are in [values](../values). In light mode they are darker, so they are readable on white.

## Other apps

- Only colors and font follow the shell: cream and white grounds, ink, the red, Geist.
- Their shapes, icons and layouts stay as their makers wanted. Half a redesign looks worse than none.
- Apps made with GTK take them from `gtk.css`. They follow the light and dark setting.
- KDE's programs, like Dolphin, take them from two files made out of the values. They change between light and dark when they are opened again.
- What the apps looked like before is kept, and comes back when "Other apps follow" is switched off.

## The pointer

[apple_cursor](https://github.com/ful1e5/apple_cursor), the macOS pointer: black in light mode ("macOS"), white in dark mode ("macOS White"), size 24.

- It has a soft shadow drawn into it by its makers. It is the only one in the system.
- It is free under the GPL 3.0 license. If the shell is given to others, its license file has to come with it.

## Set while writing

- Cell sizes and tones of the wallpapers, and that the bottom left stays calm.
- The terminal follows light and dark mode, like everything else.
- Its exact colors. You chose "the usual bright colors", the values are the closest ones that stay readable.
- The pointer's size, and which one belongs to which mode.
