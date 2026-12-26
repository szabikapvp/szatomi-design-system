# szatomi for Vue

The szatomi design system as Vue 3 single-file components, written in TypeScript with
`<script setup>`. Every component is one `.vue` file in `src/components/`, with its own styles
at the bottom. The shared pieces live in `src/styles/`.

## Setup

Needs Vue 3.5 or later and a bundler that understands `.vue` files (Vite with `@vitejs/plugin-vue`).

```ts
import { createApp } from "vue";
import Szatomi from "szatomi-vue"; // or a relative path to src/index.ts
import App from "./App.vue";

createApp(App).use(Szatomi).mount("#app");
```

`use(Szatomi)` loads the styles and registers every component globally. To import only what
you need instead, import the styles once and then the components:

```ts
import "szatomi-vue"; // styles: the icon fonts, tokens.css with the fonts, base.css
import { SzButton, SzTable } from "szatomi-vue";
```

The theme follows the device. To fix it, set `data-theme="dark"` or `"light"` on `<html>`, or call
`setTheme("light")`.

## Try it

```sh
npm install
npm run dev        # a one-page tour of every component (demo/App.vue)
npm run typecheck  # vue-tsc
npm run format     # Prettier, with the settings in .prettierrc.json
```

## Files

| Path                     | What it holds                                                                     |
| ------------------------ | --------------------------------------------------------------------------------- |
| `src/index.ts`           | Imports the styles, exports every component, the types and `setTheme`             |
| `src/types.ts`           | Shared prop types: options, table columns, menu items, tabs…                      |
| `src/utils.ts`           | `normaliseOptions`, `setTheme`, `getTheme`, `trackPress`, the dot and ASCII drawing, the focusable-element selector        |
| `src/styles/tokens.css`  | Every design token as a CSS variable, plus the Geist and Geist Mono fonts |
| `src/styles/icons/`      | The Fluent icons as two fonts, written by `icons/build.py` in the folder above    |
| `src/styles/base.css`    | Page basics, layout helpers, and the styles shared by fields and by choices       |
| `src/components/Sz*.vue` | One component per file                                                            |

## How the React bundle maps to Vue

The components look and behave like the `window.Szatomi` React bundle, with Vue idioms:

- **v-model** instead of `value` + `onChange`: `SzInput`, `SzTextarea`, `SzSelect`, `SzCheckbox`,
  `SzSwitch`, `SzRadioGroup`, `SzToggle`, `SzTabs`, `SzAccordion` (open sections), `SzPrompt`.
  Named models: `v-model:page` on `SzPagination`, `v-model:sort` on `SzTable`, `v-model:open` on `SzModal`.
- **Slots** instead of node props: `#actions` on `SzPanel`, `SzNavBar` and `SzModal`; `#action` on
  `SzStatusLine` and `SzEmptyState`; `#trailing` on `SzListRow`; `#content` on `SzTooltip`;
  one slot per tab value on `SzTabs` and per item value on `SzAccordion`; `#cell-<key>` on `SzTable`;
  `#value-<index>` on `SzKeyValue`.
- **Events** instead of callbacks: `submit` (Prompt), `select` (Menu, Breadcrumbs), `row-click`
  (Table, with the `clickable` prop), `dismiss` (StatusLine, with the `dismissible` prop).
- **Names are prefixed** with `Sz` (`SzButton`, `SzTable`) so they never clash with HTML elements.

## Components

| Group                | Components                                                                                |
| -------------------- | ----------------------------------------------------------------------------------------- |
| Actions and terminal | `SzButton`, `SzPrompt`, `SzKbd`, `SzCodeBlock`                                            |
| Forms                | `SzInput`, `SzTextarea`, `SzSelect`, `SzCheckbox`, `SzRadioGroup`, `SzSwitch`, `SzToggle` |
| Navigation           | `SzNavBar`, `SzTabs`, `SzBreadcrumbs`, `SzPagination`, `SzMenu`                           |
| Data                 | `SzList`, `SzListRow`, `SzTable`, `SzKeyValue`, `SzAccordion`, `SzTag`, `SzName`          |
| Layout and overlays  | `SzPanel`, `SzModal`, `SzTooltip`                                                         |
| Status and feedback  | `SzStatusLine`, `SzToastRegion`, `SzProgress`, `SzSpinner`, `SzEmptyState`                |
| Foundations          | `SzIcon`, `SzGlyph`, `SzAsciiField`, `SzScramble`, `SzThemeToggle`                                                                 |

The rules behind them (fills before borders, 2:1 padding, nested corners, thin icons that fill in when on, circles only as
centrepieces, the main button and clocks or timers on a board, no shadows or gradients) are in the design system's [README](../README.md).

## Keeping it in step

`src/styles/tokens.css` is written by `build-tokens.mjs` in the folder above. The components are hand-written to match
`bundle.js`. When a component changes in the design system, change it here too.
