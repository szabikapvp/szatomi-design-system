// Turns the chapters into one page you can read in a browser.
//   node guidebook/build.mjs             writes guidebook/index.html
//   node guidebook/build.mjs <folder>    writes a copy that works on its own
import { readFileSync, writeFileSync, readdirSync, mkdirSync, copyFileSync, cpSync } from "node:fs";

const here = new URL("./", import.meta.url), root = new URL("../", import.meta.url);
const read = (path, base = here) => readFileSync(new URL(path, base), "utf8");
const alone = process.argv[2];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* ---- Markdown, only as much as the chapters use ---- */

const inline = (text) => {
  const code = [];
  return esc(text)
    .replace(/`([^`]+)`/g, (_, c) => `\u0000${code.push(c) - 1}\u0000`)
    .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, url) => {
      if (/^https?:/.test(url)) return `<a href="${url}" target="_blank" rel="noopener">${t}</a>`;
      if (url.startsWith("../values")) return `<a href="#values">${t}</a>`;
      return `<a href="#${url === "README.md" ? "start" : url.replace("../guidebook/", "").replace(/\.md$/, "")}">${t}</a>`;
    })
    .replace(/'/g, "’").replace(/(^|[\s(])"([^"]*)"/g, "$1“$2”")
    .replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${/^#[0-9a-f]{6}$/i.test(code[i]) ? `<i class="swatch" style="background:${code[i]}"></i>` : ""}${code[i]}</code>`);
};

const iconNames = JSON.parse(read("icons/names.json", root));

const list = (lines) => {
  /* "- Folder: `folder`" in every line: draw the icons */
  const icons = lines.map((l) => l.match(/^- (.+): `([a-z0-9-]+)`$/));
  if (icons.every((m) => m && iconNames[m[2]])) return `<ul class="icons">${icons.map((m) => `<li><i class="fi-${m[2]}"></i><i class="fi-${m[2]} fi-on"></i><span>${inline(m[1])}<br><code>${m[2]}</code></span></li>`).join("")}</ul>`;
  let out = "", item = [];
  const close = () => { if (item.length) out += `<li${item.box ? ' class="todo"' : ""}>${item.box ? `<label><input type="checkbox"><span>${inline(item[0])}</span></label>` : inline(item[0])}</li>`; item = []; };
  const ordered = /^\d+\./.test(lines[0]);
  for (const l of lines) {
    close();
    const text = l.replace(/^(-|\d+\.)\s+/, "");
    item = [text.replace(/^\[ \] /, "")];
    item.box = text.startsWith("[ ] ");
  }
  close();
  return ordered ? `<ol start="${parseInt(lines[0])}">${out}</ol>` : `<ul>${out}</ul>`;
};

const markdown = (source, { skipTitle = true } = {}) => {
  const heads = [];
  const html = source.trim().split(/\n{2,}/).flatMap((block) => {
    const lines = block.split("\n");
    /* a list can follow a line of text without an empty line between them */
    const first = lines.findIndex((l) => /^(-|\d+\.)\s/.test(l));
    return first > 0 && !/^[|>#]/.test(lines[0]) ? [lines.slice(0, first).join("\n"), lines.slice(first).join("\n")] : [block];
  }).map((block) => {
    const lines = block.split("\n");
    if (/^# /.test(block)) return skipTitle ? "" : `<h1>${inline(block.slice(2))}</h1>`;
    const h = block.match(/^(#{2,3}) (.+)$/);
    if (h) { if (h[1].length === 2) heads.push(h[2]); return `<h${h[1].length} id="s-${slug(h[2])}">${inline(h[2])}</h${h[1].length}>`; }
    const pic = block.match(/^!\[([^\]]*)\]\(pictures\/([a-z-]+)\.png\)$/);
    if (pic) return `<figure data-pic="${pic[2]}" role="img" aria-label="${esc(pic[1]).replace(/"/g, "&quot;")}"></figure>`;
    if (block.startsWith("|")) {
      const rows = lines.map((l) => l.replace(/^\||\|$/g, "").split("|").map((c) => inline(c.trim())));
      const head = rows[0].some(Boolean) ? `<thead><tr>${rows[0].map((c) => `<th>${c}</th>`).join("")}</tr></thead>` : "";
      return `<div class="table"><table>${head}<tbody>${rows.slice(2).map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    }
    if (block.startsWith(">")) return `<div class="note">${inline(lines.map((l) => l.replace(/^> ?/, "")).join(" "))}</div>`;
    if (/^(-|\d+\.)\s/.test(block)) return list(lines);
    return `<p>${inline(lines.join(" "))}</p>`;
  });
  return { html: html.join("\n"), heads };
};

/* ---- the chapters ---- */

const files = readdirSync(here).filter((f) => /^\d\d-.*\.md$/.test(f)).sort();
const groups = [["The rules", (n) => n < 20], ["The shell", (n) => n < 90], ["At the end", () => true]];
const chapters = [{ id: "start", source: read("README.md") }, ...files.map((f) => ({ id: f.slice(0, -3), n: parseInt(f), source: read(f) }))];
for (const c of chapters) {
  c.title = c.source.match(/^# (.+)$/m)[1];
  Object.assign(c, markdown(c.source));
}
const valueFiles = ["values/Szatomi.qml", "tokens.css", "values/gtk.css", "values/kitty/light-theme.auto.conf", "values/kitty/dark-theme.auto.conf", "values/hyprland.lua", "values/szatomi.json"];
const short = (f) => f.split("/").pop();
const values = markdown(read("values/README.md", root));
chapters.push({
  id: "values", n: 92, title: "Value files", heads: [...values.heads, ...valueFiles.map(short)],
  html: values.html + valueFiles.map((f) => `<h2 id="s-${slug(short(f))}">${short(f)}</h2><div class="code"><button type="button" class="btn g" data-copy>Copy</button><pre><code>${esc(read(f, root))}</code></pre></div>`).join(""),
});

const nav = groups.map(([name, test]) => {
  const own = chapters.filter((c) => c.n && !c.used && test(c.n));
  own.forEach((c) => { c.used = true; });
  return `<div class="group"><span class="m">${name}</span>${own.map((c) => `<a href="#${c.id}">${inline(c.title)}</a>`).join("")}</div>`;
}).join("");

const logo = read("assets/Logos/szatomi-logo.svg", root).match(/ d="([^"]+)"/)[1];
const base = alone ? "" : "../", page = "page/";
const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>The szatomi guidebook</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="${base}tokens.css">
<link rel="stylesheet" href="${base}icons/fluent.css">
<link rel="stylesheet" href="${page}kit.css">
<link rel="stylesheet" href="${page}page.css">
</head>
<body>
<div class="app-frame">
  <div class="side">
    <div class="brand"><a href="#start" aria-label="szatomi guidebook, start"><svg viewBox="0 0 1360 288" width="104" height="22" aria-hidden="true"><path fill="currentColor" d="${logo}"/></svg></a><button type="button" class="btn q io" id="theme" aria-label="Light or dark"><i class="fi-circle-half-fill"></i></button></div>
    <label class="fld" id="find"><i class="fi-search"></i><input type="text" placeholder="Find a rule" aria-label="Find a rule" autocomplete="off"></label>
    <nav id="nav">${nav}</nav>
    <div id="found" hidden></div>
  </div>
  <main id="main" tabindex="-1">
${chapters.map((c) => `<article id="c-${c.id}" data-title="${esc(c.title)}" hidden>${c.id === "start" ? `<div class="hero"><div class="asc" data-ascii="fill"></div><h1>${c.title}</h1></div>` : `<h1>${inline(c.title)}</h1>`}
<div class="cols"><div class="text">${c.html}</div>${c.heads.length > 2 ? `<nav class="toc" aria-label="On this page"><span class="m">On this page</span>${c.heads.map((h) => `<a href="#${c.id}/${slug(h)}">${inline(h)}</a>`).join("")}</nav>` : ""}</div></article>`).join("\n")}
  </main>
</div>
<script>const LOGO = "${logo}";</script>
${["glyphs", "kit", "rules", "beyond", "shell", "page"].map((f) => `<script src="${page}${f}.js"></script>`).join("\n")}
</body>
</html>
`;

if (alone) {
  for (const f of ["fonts", "icons", "sounds"]) mkdirSync(`${alone}/${f}`, { recursive: true });
  cpSync(new URL("page/", here), `${alone}/page`, { recursive: true });
  copyFileSync(new URL("tokens.css", root), `${alone}/tokens.css`);
  for (const f of ["Geist-Variable.woff2", "GeistMono-Variable.woff2", "LICENSE-Geist.txt"]) copyFileSync(new URL(`fonts/${f}`, root), `${alone}/fonts/${f}`);
  for (const f of ["fluent.css", "FluentLine.woff2", "FluentFilled.woff2", "LICENSE-Fluent.txt"]) copyFileSync(new URL(`icons/${f}`, root), `${alone}/icons/${f}`);
  for (const f of readdirSync(new URL("sounds/", root)).filter((f) => f.endsWith(".wav"))) copyFileSync(new URL(`sounds/${f}`, root), `${alone}/sounds/${f}`);
  writeFileSync(`${alone}/index.html`, html);
} else writeFileSync(new URL("index.html", here), html);
console.log(`${chapters.length} chapters, ${(html.match(/data-pic/g) || []).length} pictures`);
