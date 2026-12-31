# Settings

A normal app window that tiles with the others. It is also the pattern for any app with many pages and rows.

![The settings window: a list of pages on cream at the left, Bar selected in black, and white boxes with rows at the right. One row has a small black square at its left.](pictures/settings.png)

## The window

- On the left is the list of pages on the cream, 240 wide, with icons. The current one is black. Typing searches all settings, not only the pages.
- On the right are white boxes, one for each group of related settings, 12 px apart. Rows in a box have a faint line between them.
- The title of a group is inside its box, 16 px.
- **The page's title is above the boxes,** 27 px, in line with the text in them.
- **Below 680 px** the list shows only its icons, and a control without room beside its name goes below it.
- **Searching** shows the pages by their name, then every setting that fits, with its control, so you can change it right there.

## A row

- The name is on the left and the control on the right. 44 high with an explanation, 30 without.
- An explanation only where the name isn't enough, in gray under it.
- **A changed setting has a small black square** in front of its name. A click on it sets it back, and the tooltip says what the normal value is.
- Everything applies right away.
- A setting that changes how something looks shows small drawings to choose from, 156 wide. The chosen one has a black name bar under it.

![Three rows: one with a switch, one that was changed and has a black square, and one with small drawings to choose from.](pictures/setting-rows.png)

## The pages

Theme, Wallpaper, Fonts, Displays, Bar, Control center, Launcher, Animations, Notifications, Lock and login, Wi-Fi, Bluetooth, Audio, Input, Shortcuts, Battery and power, Storage, Default apps, Apps that start by themselves, Date and time, Updates, About.

They stand in this order, with some space between what's about looks, what's about connections and hardware, and what's about the system. There are no titles for those groups.

- **Theme** has everything about looks: light and dark, the accent, the size, the text size and the corners.
- **Default apps, apps that start by themselves and storage** are the usual rows. Emptying the trash has to be held.
- **Your servers** are edited on the control center's page. The list is empty at first.
- **A shortcut** can be keys or a side button of the mouse. When you point at it, the box behind it has the same space on every side.
- **A shortcut that is taken** says under its name who has it, and keeps listening.

## Wi-Fi

- Rows: signal, name, and what's special at the right (Connected, Saved, Open). The connected one is black and first.
- **The signal** is four steps made of squares of 3 px, 1 px apart, without borders. Steps you don't have are at 14%.
- **A new network's row opens up** for the password: a field, a button to show it, and Connect.
- A wrong password is said in the same row, in red.

![A Wi-Fi list. The first row is black and connected. The third is opened up with a password field and a Connect button. Beside it, the signal at eight times its size.](pictures/wifi.png)

## Bluetooth

- A connected device is a large box with a dotted picture of what it is, its name, and its battery as squares.
- Below it are rows of known devices, then new ones while it searches.

## Audio

- Where the sound goes and comes from: rows, the current one black.
- **Mixer:** rows with an icon, a name, a ruler and the value. The music player and the system sounds are the first two and always there. Below them is every app that plays something, with its own icon.
- **The microphone** shows that it hears you with a row of square dots that move.

## Displays

- **A plan with sizes:** every display is a white box in its real proportions, with its name in it and dimension lines beside it. You drag them next to each other and they snap.
- After a change, a question in the middle: "Keep these display settings?" with a black line that gets shorter for 15 seconds. If nobody answers, everything goes back.
- Only what could leave a display dark asks: resolution, refresh rate, size, rotation and turning off. Moving one doesn't.
- A display that is off, or shows the picture of another one, is a row below the plan with a button to turn it on.
- While the page is open, every display has its name at its lower left.
- "Forget these changes" goes back to the displays in the Hyprland config.

![A plan of two displays, 1920 × 1080 and 2560 × 1440, with dimension lines. Below, the question with a line that gets shorter.](pictures/displays.png)

## Wallpaper

The real wallpaper changes while you choose. Small pictures are in one row at the bottom of the screen, 156 × 88, and the current one has the black name bar.

## Fonts

- Every font is a row with its name written in itself, and how many styles it has.
- **Installing a downloaded one:** the page finds font files in Downloads by itself and shows them first: "3 new fonts in Downloads", with a button Install. Dropping files on the window does the same.
- Before installing you see the font in a large line of text that you can change.
- With more than three new ones, three are shown in their own letters and the rest by name.
- Removing one only moves it aside, and offers Undo.

![The fonts page: at the top a black box that says 3 new fonts in Downloads with an Install button, below rows with font names written in their own font.](pictures/fonts.png)

## Updates

- The bar has a small black square when there are updates. This page has the list: name, old and new version.
- **The order:** the shell, then the system, then the AUR, which is marked. The first 12 are shown, the rest is behind "Show all".
- A new version of the shell has a box of its own that says what is new.
- **Only the shell sends a notification,** one for each version. For packages, which are new every day, the black square is enough.
- One black button: Update. It says how large the download is and whether you have to restart.
- While it runs: a row of 16 squares and what it is doing, in words. Details has the full output.
- **If the shell's update fails,** the version before comes back, and the page says so. Packages can't be taken back, so there it says that it didn't finish, and Details has the reason.
- If the password prompt is closed, nothing more is installed, and nothing is said about it.
- Files of the shell that were changed by hand are never overwritten. The update stops and says why.
- **The installer** is plain text in the terminal, red only for what failed.

## About

The szatomi logo in an ASCII field that reacts to the pointer, and the facts under it: computer, display, versions, memory. A button copies them all.

![The About page: the logo in a field of ASCII characters, and rows of facts under it.](pictures/about.png)

## Set while writing

- The size of the page's title.
- The order of the pages and the space between their three groups.
- 15 seconds to keep display settings.
- How installing fonts works. You asked for an easy way, these are the details.
- The black name bar under a chosen picture, because a picture can't turn black itself.
