// Writes tokens.css, vue/src/styles/tokens.css and everything in values/ from tokens.json.
// Run it after every change to tokens.json: node build-tokens.mjs
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const tokens = JSON.parse(read("tokens.json"));

const cssValue = (value) => value.replace(/^\{(.+)\}$/, "var(--$1)");
const line = (name, value, usage) => `  --${name}: ${value};${usage ? ` /* ${usage} */` : ""}`;

const colors = (theme, withUsage) =>
  tokens.color.tokens.map((t) => line(t.name, cssValue(t.value[theme]), withUsage && t.usage));

const indent = (lines) => lines.map((l) => `  ${l}`).join("\n");

/* Springs. A token with a damping is one: how far it is after t seconds, between 0 and 1 */
const CURVE = [0, 0, 0.58, 1];
const spring = ({ value, damping }) => {
  const ms = parseFloat(value), response = ms / 1273, w = (2 * Math.PI) / response, round = (x, n) => +x.toFixed(n);
  const at = (t) => {
    if (damping >= 1) return 1 - (1 + w * t) * Math.exp(-w * t);
    const q = w * Math.sqrt(1 - damping * damping);
    return 1 - Math.exp(-damping * w * t) * (Math.cos(q * t) + ((damping * w) / q) * Math.sin(q * t));
  };
  return { ms, response: round(response, 4), damping, stiffness: round(w * w, 1), friction: round(2 * damping * w, 2), at };
};
const EASE = `cubic-bezier(${CURVE.join(", ")})`;
const motionValue = (t) => {
  if (t.name.startsWith("time-")) return t.value;
  if (!t.damping) return `${t.value} ${EASE}`;
  const s = spring(t), n = 20;
  return `${t.value} linear(${Array.from({ length: n + 1 }, (_, i) => (i === n ? 1 : +s.at((i / n) * (s.ms / 1000)).toFixed(3))).join(", ")})`;
};

const sizes = ["spacing", "radius", "size", "borderWidth", "motion", "dots", "shell"].flatMap((group) =>
  tokens[group].tokens.map((t) => line(t.name, group === "motion" ? motionValue(t) : t.value, t.usage)),
);

const families = Object.entries(tokens.type.families).map(([name, stack]) =>
  line(`font-${name}`, stack),
);

const styles = tokens.type.groups.flatMap((group) =>
  group.styles.map((style) => ({ ...style, family: style.family || group.family })),
);

const shorthands = styles.map((s) =>
  line(
    `text-${s.name}`,
    `${s.fontWeight} ${s.fontSize}/${s.lineHeight} var(--font-${s.family})`,
    s.usage,
  ),
);

const classes = styles.map((s) =>
  [
    `.${s.name} {`,
    `  font-family: var(--font-${s.family});`,
    `  font-size: ${s.fontSize};`,
    `  line-height: ${s.lineHeight};`,
    `  font-weight: ${s.fontWeight};`,
    `  letter-spacing: ${s.letterSpacing};`,
    `}`,
  ].join("\n"),
);

const fonts = tokens.type.fonts.map((f) =>
  [
    `@font-face {`,
    `  font-family: "${f.family}";`,
    `  src: url("${f.file}") format("${f.file.endsWith(".ttf") ? "truetype" : "woff2"}");`,
    `  font-weight: ${f.weight};`,
    `  font-style: ${f.style};`,
    `  font-display: swap;`,
    `}`,
  ].join("\n"),
);

const css = [
  "/* szatomi design tokens, generated from tokens.json by build-tokens.mjs. Do not edit by hand. */",
  `:root,\n[data-theme="light"] {\n  color-scheme: light;\n${colors("light", true).join("\n")}\n}`,
  // The device decides, unless data-theme says otherwise.
  `@media (prefers-color-scheme: dark) {\n  :root:not([data-theme="light"]) {\n    color-scheme: dark;\n${indent(colors("dark", false))}\n  }\n}`,
  `[data-theme="dark"] {\n  color-scheme: dark;\n${colors("dark", false).join("\n")}\n}`,
  `:root {\n${[...sizes, ...families, ...shorthands].join("\n")}\n}`,
  ...classes,
  ...fonts,
  "",
].join("\n");

for (const path of ["tokens.css", "vue/src/styles/tokens.css"]) {
  writeFileSync(new URL(path, import.meta.url), css);
}

/* ---- values/: the same values for everything that isn't a website ---- */

const NOTE = "szatomi values, generated from tokens.json by build-tokens.mjs. Do not edit by hand.";
const byName = Object.fromEntries(tokens.color.tokens.map((t) => [t.name, t]));
const color = (name, theme) => {
  const value = byName[name].value[theme], link = value.match(/^\{(.+)\}$/);
  return link ? color(link[1], theme) : value;
};
/* QML reads names like onInverse as "when the signal inverse happens", so those start with text */
const camel = (name) => name.replace(/^on-/, "text-on-").replace(/-(\w)/g, (_, c) => c.toUpperCase());
const numberOf = (value) => parseFloat(value);
const plain = (group) => Object.fromEntries(tokens[group].tokens.map((t) => [t.name, numberOf(t.value)]));
const springs = Object.fromEntries(tokens.motion.tokens.filter((t) => t.damping).map((t) => [t.name, spring(t)]));
const write = (path, text) => writeFileSync(new URL(`values/${path}`, import.meta.url), text);
mkdirSync(new URL("values/kitty/", import.meta.url), { recursive: true });

/* JSON: everything resolved, sizes in px, times in ms */
write("szatomi.json", JSON.stringify({
  note: NOTE,
  light: Object.fromEntries(tokens.color.tokens.map((t) => [t.name, color(t.name, "light")])),
  dark: Object.fromEntries(tokens.color.tokens.map((t) => [t.name, color(t.name, "dark")])),
  fonts: { sans: "Geist", mono: "Geist Mono" },
  text: Object.fromEntries(styles.map((s) => [s.name, { font: s.family === "mono" ? "Geist Mono" : "Geist", size: numberOf(s.fontSize), line: numberOf(s.lineHeight), weight: Number(s.fontWeight), spacingEm: numberOf(s.letterSpacing) }])),
  spacing: plain("spacing"), radius: plain("radius"), size: plain("size"), dots: plain("dots"), shell: plain("shell"),
  time: plain("motion"), curve: CURVE,
  springs: Object.fromEntries(Object.entries(springs).map(([name, { at, ...s }]) => [name, s])),
  terminal: { light: tokens.terminal.light, dark: tokens.terminal.dark },
}, null, 2) + "\n");

/* QML: a singleton that follows light and dark mode by itself */
const qmlColor = (value) => { const m = value.match(/^rgb\(0 0 0 \/ (.+)\)$/); return m ? `Qt.rgba(0, 0, 0, ${m[1]})` : `"${value}"`; };
const qmlLine = (type, name, value, usage) => `    readonly property ${type} ${camel(name)}: ${value}${usage ? ` // ${usage.replace(/`/g, "")}` : ""}`;
const qmlNumbers = (group, type = "int") => tokens[group].tokens.map((t) => qmlLine(type, t.name, numberOf(t.value), t.usage)).join("\n");
write("Szatomi.qml", `// ${NOTE}
pragma Singleton

import QtQuick

QtObject {
    // Follows the computer. Set it to choose yourself.
    property bool dark: Qt.styleHints.colorScheme === Qt.ColorScheme.Dark

    // Colors
${tokens.color.tokens.map((t) => { const l = color(t.name, "light"), d = color(t.name, "dark"); return qmlLine("color", t.name, l === d ? qmlColor(l) : `dark ? ${qmlColor(d)} : ${qmlColor(l)}`, t.usage); }).join("\n")}

    // Space
${qmlNumbers("spacing")}

    // Corners. Inside another shape: Szatomi.inner(outer corner, gap, its own corner)
${qmlNumbers("radius")}
    function inner(outer: int, gap: int, own: int): int { return gap >= outer ? own : Math.max(4, outer - gap) }

    // Sizes
${qmlNumbers("size")}

    // Times in ms
${qmlNumbers("motion")}

    // Springs, for everything that moves. The response is in seconds, a damping of 1 never goes too far
${Object.entries(springs).map(([name, s]) => qmlLine("var", name.replace(/^motion/, "spring"), `({ response: ${s.response}, damping: ${s.damping} })`)).join("\n")}

    // Colors only: easing.type: Easing.BezierSpline; easing.bezierCurve: Szatomi.colorCurve
    readonly property var colorCurve: [${[...CURVE, 1, 1].join(", ")}]

    // Square dots
${tokens.dots.tokens.map((t) => qmlLine(t.name === "dot-off" ? "real" : "int", t.name, numberOf(t.value), t.usage)).join("\n")}

    // Text
    readonly property string sans: "Geist"
    readonly property string mono: "Geist Mono"
${styles.map((s) => qmlLine("font", `text-${s.name}`, `Qt.font({ family: "${s.family === "mono" ? "Geist Mono" : "Geist"}", pixelSize: ${numberOf(s.fontSize)}, weight: ${s.fontWeight}, letterSpacing: ${+(numberOf(s.letterSpacing) * numberOf(s.fontSize)).toFixed(2)} })`, `Lines are ${numberOf(s.lineHeight)} high. ${s.usage}`)).join("\n")}

    // The 16 colors of a terminal
    readonly property list<color> terminal: dark
        ? [${tokens.terminal.dark.map((c) => `"${c}"`).join(", ")}]
        : [${tokens.terminal.light.map((c) => `"${c}"`).join(", ")}]
}
`);
write("qmldir", "singleton Szatomi 1.0 Szatomi.qml\n");

/* GTK 4 and libadwaita: only colors and font, their shapes stay their own */
const gtk = (theme) => {
  const c = (name) => color(name, theme), pairs = {
    "window": ["bg", "text"], "view": ["surface", "text"], "headerbar": ["bg", "text"], "sidebar": ["bg", "text"], "secondary-sidebar": ["bg", "text"],
    "card": ["surface", "text"], "dialog": ["surface", "text"], "popover": ["float", "text"], "thumbnail": ["surface", "text"],
    "accent": ["inverse", "on-inverse"], "destructive": ["accent", "on-accent"], "error": ["accent", "on-accent"], "success": ["inverse", "on-inverse"], "warning": ["inverse", "on-inverse"],
  };
  const lines = Object.entries(pairs).flatMap(([name, [bg, fg]]) => [`--${name}-bg-color: ${c(bg)};`, `--${name}-fg-color: ${c(fg)};`]);
  lines.push(`--headerbar-backdrop-color: ${c("bg")};`, `--sidebar-backdrop-color: ${c("bg")};`, `--secondary-sidebar-backdrop-color: ${c("bg")};`,
    `--accent-color: ${c("text")};`, `--destructive-color: ${c("accent-text")};`, `--error-color: ${c("accent-text")};`, `--success-color: ${c("text")};`, `--warning-color: ${c("text")};`);
  return lines;
};
write("gtk.css", `/* ${NOTE}
   Copy to ~/.config/gtk-4.0/gtk.css. Needs GTK 4.20 or newer for dark mode. */
:root {
  --document-font-family: "Geist";
  --monospace-font-family: "Geist Mono";
  ${gtk("light").join("\n  ")}
}
@media (prefers-color-scheme: dark) {
  :root {
    ${gtk("dark").join("\n    ")}
  }
}
window { font-family: "Geist"; }
`);

/* kitty: it switches between these two by itself */
for (const theme of ["light", "dark"]) {
  const c = (name) => color(name, theme);
  write(`kitty/${theme}-theme.auto.conf`, `# ${NOTE}
# Copy to ~/.config/kitty/
foreground ${c("text")}
background ${c("surface")}
cursor ${c("text")}
cursor_text_color ${c("surface")}
selection_foreground ${c("on-inverse")}
selection_background ${c("inverse")}
url_color ${c("text")}
active_border_color ${c("border-strong")}
inactive_border_color ${c("border")}
bell_border_color ${c("accent")}
active_tab_foreground ${c("on-inverse")}
active_tab_background ${c("inverse")}
inactive_tab_foreground ${c("muted")}
inactive_tab_background ${c("bg")}
tab_bar_background ${c("bg")}
${tokens.terminal[theme].map((v, i) => `color${i} ${v}`).join("\n")}
`);
}

/* Hyprland 0.55 and newer, which is configured in Lua */
const t = plain("motion"), size = plain("size"), shell = plain("shell"), speed = (ms) => ms / 100;
write("hyprland.lua", `-- ${NOTE}
-- Load it from hyprland.lua, after your own settings: dofile(os.getenv("HOME") .. "/.config/hypr/szatomi.lua")

hl.config({
    general = {
        gaps_in = ${size["window-gap"] / 2},
        gaps_out = ${size["window-gap"]},
        border_size = 0,
    },
    decoration = {
        rounding = ${plain("radius")["radius-window"]},
        rounding_power = 2,
        active_opacity = 1.0,
        inactive_opacity = 1.0,
        dim_inactive = true,
        dim_strength = ${shell["dim-window-light"]}, -- ${shell["dim-window-dark"]} in dark mode
        shadow = { enabled = false },
        blur = { enabled = false },
    },
    animations = { enabled = true },
})

-- Windows move with a spring that never goes too far. A spring has its own time, so Hyprland ignores the speed.
-- Hyprland 0.57 calls the last number damping, but it still understands dampening, and older versions only know that.
hl.curve("szatomi", { type = "spring", mass = 1, stiffness = ${springs["motion-panel"].stiffness}, dampening = ${springs["motion-panel"].friction} })
hl.curve("szatomi_close", { type = "spring", mass = 1, stiffness = ${springs["motion-panel-close"].stiffness}, dampening = ${springs["motion-panel-close"].friction} })
hl.curve("szatomi_color", { type = "bezier", points = { { ${CURVE[0]}, ${CURVE[1]} }, { ${CURVE[2]}, ${CURVE[3]} } } })
hl.animation({ leaf = "windows", enabled = true, speed = 1, spring = "szatomi" })
hl.animation({ leaf = "windowsIn", enabled = true, speed = 1, spring = "szatomi", style = "popin 86%" })
hl.animation({ leaf = "windowsOut", enabled = true, speed = 1, spring = "szatomi_close", style = "popin 86%" })
-- Speeds of a curve are in units of 100 ms.
hl.animation({ leaf = "fade", enabled = true, speed = ${speed(t["motion-color"])}, bezier = "szatomi_color" })
-- The shell moves its own panels, and workspaces change at once.
hl.animation({ leaf = "layers", enabled = false, speed = 1, bezier = "szatomi_color" })
hl.animation({ leaf = "workspaces", enabled = false, speed = 1, bezier = "szatomi_color" })

-- The pointer: "macOS" in light mode, "macOS-White" in dark mode
hl.env("XCURSOR_THEME", "macOS")
hl.env("XCURSOR_SIZE", "24")
`);
