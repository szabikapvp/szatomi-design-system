# Changing the design system

Change the rule first, then whatever follows it.

| You want to change | Edit | Then run |
| --- | --- | --- |
| A rule | The chapter in `guidebook/` | `node guidebook/build.mjs` |
| A color, size, time or text style | `tokens.json` | `node build-tokens.mjs`, then `node guidebook/build.mjs` |
| A picture in the guidebook | `guidebook/page/rules.js`, `beyond.js` or `shell.js` | `node guidebook/build.mjs`, then `node guidebook/pictures.mjs <name>` |
| A web component | `components/` and `vue/`, both | Nothing. Refresh `playground.html` |
| A sound | The file in `sounds/`, its README and `guidebook/13-sound.md`. Its drawing is in `guidebook/page/rules.js` | `node guidebook/build.mjs`, then `node guidebook/pictures.mjs sounds` |
| Which icon means what | `guidebook/17-icon-list.md` | `node guidebook/build.mjs` |
| The icons, when Fluent has new ones | Nothing | `icons/build.py`. How is written at its top |

These are written by the scripts, so never edit them by hand: `tokens.css`, `vue/src/styles/tokens.css`, `guidebook/index.html`, `guidebook/pictures/`, `vue/src/styles/icons/`, everything in `icons/` except `build.py` and the licence, and everything in `values/` except its README.

## The guidebook

- The chapters are plain Markdown and the source of everything. Their names start with a number that sets the order. The start page is `guidebook/README.md`, and its list of chapters makes the navigation.
- A new chapter needs its own file and a line in that list.
- `node guidebook/build.mjs` writes `guidebook/index.html`. `node guidebook/build.mjs <folder>` writes a copy that works on its own, for putting online.
- A picture is written in a chapter as `![what it shows](pictures/name.png)`. The page draws it live from `page/`, so it follows light and dark mode. The PNG is for reading the chapters as files.
- `guidebook/pictures.mjs` needs Playwright and Chrome. Everything else only needs Node.
- What each file in `guidebook/page/` does:
  - `kit.js` and `kit.css`: the parts pictures are drawn with, such as a tile, a bar or a dial.
  - `rules.js`, `beyond.js` and `shell.js`: the pictures themselves. `beyond.js` has phones, posters, slides and paper.
  - `glyphs.js`: the dotted icons, and the marks of the four apps that appear in pictures.
  - `page.js` and `page.css`: the page around them.

## The web components

- `components/bundle.js`: the components themselves (React 18, written with `React.createElement`, no build step). Everything is assigned to `window.Szatomi`.
- `components/bundle.css`: all component styles. Use the values from `tokens.css` (`var(--control)`, `var(--pad-x-md)`) and not raw numbers. The large block at the bottom, starting with `/* Fluent System Icons`, is written by `icons/build.py`. Leave it alone.
- `components/<Name>/README.md`: the rules for one component.
- `components/<Name>/preview.html`: its preview. Line 1 (`<!-- @dsCard ... -->`) must stay.
- `components/index.d.ts`: prop types, used as documentation.
- `vue/`: the same components for Vue.

To add one, add it to `bundle.js` (and to the `@ds-bundle` list on line 1 and the `window.Szatomi` export at the bottom), its styles to `bundle.css`, and a `components/<Name>/` folder with `README.md` and `preview.html`. Then do the same in `vue/`.

`playground.html` shows all of them, with a theme switch in the top right. React loads from unpkg, so it needs an internet connection.

**They were made before the guidebook** and don't follow all of it yet. For example, the selected row of a list is gray and should be black. Where they differ, the guidebook is right.
