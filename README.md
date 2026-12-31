# szatomi

The design system for everything szatomi. It looks like an architect's drawing crossed with a precise instrument: a calm cream ground, a lot of black and white, faint lines, square dots and ASCII, and one red.

**The rules are in the [guidebook](guidebook/README.md).** Start there for anything you design or build. This page is only the short version and the map.

## Where things are

| Place | What it is |
| --- | --- |
| [`guidebook/`](guidebook/README.md) | Every rule in 18 chapters for software, one for everything else and 8 about the Linux shell, with pictures and a [checklist](guidebook/90-checklist.md). Open `guidebook/index.html` to read it in a browser |
| [`guidebook/02-new-component.md`](guidebook/02-new-component.md) | The steps for making something that doesn't exist yet |
| `tokens.json` | The exact colors, sizes, times and text styles |
| [`values/`](values/README.md) | The same values for Quickshell, GTK, the terminal, Hyprland and scripts. `tokens.css` is the one for websites |
| [`icons/`](guidebook/17-icon-list.md) | Every Fluent icon as two fonts, lines and filled, with the names in `names.json` |
| [`sounds/`](sounds/README.md) | The 13 sounds, and where each recording comes from |
| `components/`, `vue/` | Ready-made web components for React and Vue, each with its own page of rules |
| `playground.html` | All of the web components on one page |
| `assets/Logos/` | The logo, `szatomi-logo.svg`, and the small mark for where it doesn't fit, `szatomi-mark.svg` |
| `EDITING.md` | How to change any of this |

If two places disagree, the guidebook wins, then `tokens.json`, then a component's own page. If a rule is missing or unclear, ask. Never guess.

## The rules that never bend

1. **Boxes only for what you use,** never for what you only look at: slides, paper, posters and long texts have none. A view about one thing is open: right on the cream, with large type, a wide dotted chart and thin lines. Boxes, not outlines: their fill separates them. No border around a panel, and no line thicker than 1 px except the keyboard ring and the one around a screenshot.
2. **No shadows, no gradients, nothing see-through.**
3. **Everything is rounded, and corners follow each other.** Inner corner = outer corner − gap, never below 4. Panels and boxes 16, boxes on a board 20 and their panel 32, menus 12, buttons 8, tags 5, marks 2.
4. **Everything is tight, and padding is the same on every side.** 16 in a panel, 12 in a box on a board. Rows and buttons are 30 high, 44 on a phone. Where rows can be highlighted, the highlight sits 4 from the sides and the bottom.
5. **Red only from the list** in [Color](guidebook/03-color.md): the round main button, errors and deleting, live things, pointers, and what matters now. A main view shows one.
6. **States are words first.** There is no green, amber or blue.
7. **Black means selected, on, most important or happening now.** Never decoration.
8. **Geist for everything,** Geist Mono only for code. Titles and large numbers are Medium, one step bolder than the text, in sentence case.
9. **Fluent icons, as thin lines.** They fill in when something is on. Only where they help, and [one meaning has one icon](guidebook/17-icon-list.md).
10. **Dots are square** and never text. Dots, ASCII and scrambling letters are used lightly: one decoration in a view, and never a scramble in a list. On posters they are used as loudly as you like.
11. **Circles only** as a centrepiece, the round main button, a clock or timer between the square boxes of a board, or the color picker's enlarged pixels.
12. **Everything that moves is a spring.** 120 ms for small things, 180 for panels, 300 for what you throw. Only big things bounce, and only a little.
13. **Light and dark are equal,** and everything works with only the keyboard.

## Not written yet

What is wanted but not designed is in [Open and later](guidebook/91-open-and-later.md). Phones, posters, slides, paper, icons, photos and games are in [Beyond software](guidebook/19-beyond-software.md) and [Kinds of software](guidebook/16-kinds-of-software.md). A dock, videos and things like shirts and signs have no rules yet: ask Tomi before making one.
