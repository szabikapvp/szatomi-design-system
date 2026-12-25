# szatomi

The design system for everything szatomi: screens, documents, print, signs and objects. It looks like an architect's drawing crossed with a precise instrument: a calm off-white ground, black and white boxes, faint lines, small touches of dots and ASCII, and one red.

`tokens.json` holds the exact values, and each `components/<Name>/README.md` holds the rules for one component. If a component and this page disagree, this page wins. If a rule is missing or unclear, ask. Never guess.

## Principles

1. **Boxes, not outlines.** White and black boxes sit straight on the ground. Their fill is what separates them.
2. **Everything has a job.** A line, a circle, a pattern or red must tell you something. If it only decorates, remove it.
3. **One centrepiece.** Each view has at most one loud thing: a dial, a big number or a main button. The rest stays quiet.
4. **Say it in words.** State is written ("Offline", "3 days old") before it is coloured.

## Colour

Black, white, warm off-white, greys with a little of that warmth, and one red.

| Role | Light | Dark |
| --- | --- | --- |
| Ground (`bg`) | `#efeeea` | `#000000` |
| Panel (`surface`) | `#ffffff` | `#151514` |
| Opposite box (`inverse`) | `#0a0a0a` | `#f3f2ee` |
| Controls (`control`) | `#e4e3dd` | `#262625` |
| Floating (`float`) | `#dfded8` | `#232322` |
| Text (`text`) | `#0a0a0a` | `#f3f2ee` |
| Quiet text (`muted`) | `#5f5e5a` | `#a19f9a` |
| Red (`accent`) | `#d71921` | `#d71921` |

- **Red** has four uses: the one round main button, errors and deleting, recording or live right now, and the pointer on a dial or chart. Nothing else, and never as the background of a whole panel.
- Red text uses `accent-text`, a slightly shifted red that stays readable. The brand red itself never changes.
- There is no green, amber or blue. Success and warnings are said in words, with a solid or hatched black mark (white in dark) if a mark is needed.
- Light and dark are equals. Every design has to work in both, and screens follow the device's setting. Print, documents and signs start from light.

## Separation

Try these in order, and stop at the first one that works:

1. Space.
2. A different fill: a darker grey area (`surface-side`, `control`) or the opposite box (`inverse`).
3. A faint 1px line (`border`), only between rows of the same list or table.

- Panels never have a border.
- No border or divider is ever thicker than 1px. The keyboard focus ring (2px) is the only exception.
- A field with an error gets a 1px red line.
- Things that float, such as menus, messages and tooltips, use the flat `float` fill: light grey in light mode, slightly lighter than a panel in dark mode.
- No shadows and no gradients, anywhere.

## Shape

- Everything is rounded. Panels are 20px and buttons and fields 10px. Things that float are 16px (tooltips 10px), and tags, key boxes and tick boxes 6px.
- **Nested corners:** inner radius = outer radius − gap, and never below 4px. A 20px box with a 12px gap holds 8px corners.
- **Where that stops:** once the gap is as big as the outer radius, or bigger, the inner shape uses its own standard radius. A button 24px inside a 20px panel stays at 10px.
- Solid marks under 10px, such as a status mark or a progress bar, use 2px. At 4px they would turn into circles.
- **Circles** are only for a centrepiece, such as a timer or a watch face, and for the one main icon-only button. No circled numbers, round tags or pills.
- Physical screens follow the device's own corner.

## Grid touches

Dots, ASCII and grids hold everything together. Use them lightly: one or two per view.

- **Dot-matrix** uses square dots, never round, on an 18 × 18 grid with a quarter of each cell left empty. It is for large centrepiece icons, sound and activity, charts, loading and empty screens. Never for text, numbers or the logo.
- **ASCII characters** fill large empty areas. Never put text on them.
- **Scramble:** letters pass through ASCII symbols and settle in under half a second. It plays when a button, menu item or navigation link is hovered, and when a number changes. The text keeps its width.
- **Bento grid:** boxes of different sizes on one grid, 12px apart.
- **In charts**, hatching (1px lines at 45°, 7px apart) and dots do the work other systems give to extra colours.

## Type

| Font | Used for |
| --- | --- |
| Geist | Everything |
| Geist Mono | Code only: commands, scripts, terminal output |

- Addresses, times, sizes and file names are Geist too, with figures of equal width in tables.
- Two weights: Regular (400) to read, Medium (500) to press or to name a thing. Titles and large numbers are Regular.
- Size and space make the hierarchy. Large titles have tight letter spacing.
- Sentence case everywhere. No capitals for labels.
- One large number per view.
- For print and signs, keep the ratios of the scale and set the sizes in points or millimetres.

## Space

- Layout uses a 4px grid. Panels sit 12px apart and have 24px of padding, the same on every side. Where rows can be highlighted, the highlight keeps the same 8px gap to the sides and the bottom.
- Inside a control, side padding is twice the top padding: 6/12, 8/16, 12/24.
- Beside an icon the side padding is smaller, because an icon carries its own empty space: 8, 10 and 14px against 12, 16 and 24px beside text.
- Control heights: 32px in dense toolbars, 36px on desktop, 44 to 48px for touch, 76px for the round main button.

## Logo

- Use `assets/Logos/szatomi-logo.svg` for new work. It was traced from the PNG, which stays for older uses.
- Set it in black or white. Never in red, in dots, tilted or on a pattern.
- The uprights of the t, m and i are 62 units wide on a 1358-unit logo. That stroke is the logo's own unit. Keep two strokes of clear space on every side.

## Icons

- Remix Icon only, always the filled style.
- 18px beside normal text, 20px beside larger text. Large centrepiece icons are drawn in dots (`Glyph`), from 72px up.
- Put an icon in a button only where it helps people find the action faster.
- An icon on its own needs a name for screen readers.

## Motion

Quick and smooth. Changes of fill, position and size take 160ms and slow down at the end, with no bounce. Scrambling text is the one playful movement. With reduced motion everything changes at once.

## Voice

Short, plain and a little friendly, always in English. "Saved 3 files." "Couldn’t back up. Your NAS seems to be offline." Say what happened, then what to do. No jokes, no exclamation marks, no blame.

## Accessibility

- Text has at least 4.5:1 contrast on the fill it is meant for. The token notes name that fill.
- Colour is never the only sign of a state.
- Everything works with a keyboard, and the focus ring is ink, so it can't be confused with an error.

## Still to write

In this order:

1. A complete desktop shell for Linux
2. Desktop apps
3. Terminal output
4. Sound
5. Websites
6. Posters and wallpapers

After those: phone and watch, TV, car, voice, hardware, documents, stationery, signs, photography and illustration. The rules above apply to all of them until they have their own page.
