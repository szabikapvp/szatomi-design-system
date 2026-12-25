# Editing szatomi components

This folder is a copy of the szatomi design system's component files.

## What to edit

- `components/bundle.js`: the components themselves (React 18, written with `React.createElement`, no build step). Everything is assigned to `window.Szatomi`.
- `components/bundle.css`: all component styles. Use the tokens from `tokens.css` (`var(--control)`, `var(--pad-x-md)`, ...) rather than raw values.
  - The large block at the bottom, starting with `/* Remix Icon v4.9.1`, is the bundled icon font. Leave it alone.
- `components/<Name>/README.md`: usage guidelines for each component.
- `components/<Name>/preview.html`: the live preview shown on the design system page. Line 1 (`<!-- @dsCard ... -->`) must stay.
- `components/index.d.ts`: prop types, used as documentation.

`tokens.json` / `tokens.css` are here for reference. Colours, spacing, radii and type are easiest to change directly on the design system page. If you do change tokens here, edit `tokens.json`, not `tokens.css`.

## Trying changes

Open `playground.html` in a browser. It loads your local `bundle.js` and `bundle.css` and shows every component, with a theme switch in the top right. Refresh after each edit. React loads from unpkg, so it needs an internet connection.

To add a new component, add it to `bundle.js` (and to the `@ds-bundle` list on line 1 and the `window.Szatomi` export at the bottom), its styles to `bundle.css`, and a `components/<Name>/` folder with `README.md` and `preview.html`.

## Saving back

Tell Claude you're done. Claude will check the changed files and save them into the design system.
