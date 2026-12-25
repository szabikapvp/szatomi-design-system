# szatomi

The design system for everything szatomi. It looks like an architect's drawing crossed with a precise instrument: a calm cream ground, black and white boxes, faint lines, small touches of square dots and ASCII, and one red.

**The rules are in the [guidebook](guidebook/README.md).** Start there for anything you design or build. This page is only the short version and the map.

## Where things are

| Place | What it is |
| --- | --- |
| [`guidebook/`](guidebook/README.md) | Every rule in 17 chapters for any software and 8 about the Linux shell, with pictures and a [checklist](guidebook/90-checklist.md). Open `guidebook/index.html` to read it in a browser |
| [`guidebook/02-new-component.md`](guidebook/02-new-component.md) | The steps for making something that doesn't exist yet |
| `tokens.json` | The exact colors, sizes, times and text styles |
| [`values/`](values/README.md) | The same values for Quickshell, GTK, the terminal, Hyprland and scripts. `tokens.css` is the one for websites |
| [`icons/`](guidebook/17-icon-list.md) | Every Fluent icon as two fonts, lines and filled, with the names in `names.json` |
| `components/`, `vue/` | Ready-made web components for React and Vue, each with its own page of rules |
| `playground.html` | All of the web components on one page |
| `assets/Logos/` | The logo. Use `szatomi-logo.svg` for new work |
| `EDITING.md` | How to change any of this |

If two places disagree, the guidebook wins, then `tokens.json`, then a component's own page. If a rule is missing or unclear, ask. Never guess.

## The rules that never bend

1. **Boxes, not outlines.** Their fill separates them. No border around a panel, and no line thicker than 1 px except the keyboard ring.
2. **No shadows, no gradients, nothing see-through.**
3. **Everything is rounded, and corners follow each other.** Inner corner = outer corner − gap, never below 4. Panels and boxes 20, a panel full of boxes 32, floats 16, buttons 10, tags 6, marks 2.
4. **Padding is the same on every side.** 24 in a panel, 12 around a picture or an icon's square. Where rows can be highlighted, the highlight sits 8 from the sides and the bottom.
5. **Red only from the list** in [Color](guidebook/03-color.md): the round main button, errors and deleting, live things, pointers, and a few named places.
6. **States are words first.** There is no green, amber or blue.
7. **Black means selected, on, most important or happening now.** Never decoration.
8. **Geist for everything,** Geist Mono only for code. Titles and large numbers are Regular, in sentence case.
9. **Fluent icons, as thin lines.** They fill in when something is on. Only where they help, and [one meaning has one icon](guidebook/17-icon-list.md).
10. **Dots are square** and never text. Dots, ASCII and scrambling letters are used lightly: one decoration in a view, and never a scramble in a list.
11. **Circles only** as a centrepiece, the round main button, or a clock or timer between the square boxes of a board.
12. **Everything that moves is a spring.** 120 ms for small things, 180 for panels, 300 for what you throw. Only big things bounce, and only a little.
13. **Light and dark are equal,** and everything works with only the keyboard.

## Not written yet

What is wanted but not designed is in [Open and later](guidebook/91-open-and-later.md). Beyond software, only [posters](guidebook/27-surroundings.md) have rules so far. Until documents, stationery, signs and objects have a chapter, the rules on this page apply to them, and anything else is a question for Tomi.
