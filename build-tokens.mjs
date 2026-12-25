// Writes tokens.css and vue/src/styles/tokens.css from tokens.json.
// Run it after every change to tokens.json: node build-tokens.mjs
import { readFileSync, writeFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const tokens = JSON.parse(read("tokens.json"));

const cssValue = (value) => value.replace(/^\{(.+)\}$/, "var(--$1)");
const line = (name, value, usage) => `  --${name}: ${value};${usage ? ` /* ${usage} */` : ""}`;

const colors = (theme, withUsage) =>
  tokens.color.tokens.map((t) => line(t.name, cssValue(t.value[theme]), withUsage && t.usage));

const indent = (lines) => lines.map((l) => `  ${l}`).join("\n");

const sizes = ["spacing", "radius", "size", "borderWidth", "motion"].flatMap((group) =>
  tokens[group].tokens.map((t) => line(t.name, t.value, t.usage)),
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
