/* Draws every picture of the guidebook into guidebook/pictures/, for reading the chapters as files.
   First: node guidebook/build.mjs
   All:   node guidebook/pictures.mjs
   Some:  node guidebook/pictures.mjs row-anatomy bar
   Needs Playwright (npm install -g playwright) and Chrome or Chromium.
   Set CHROME to the browser's path if it isn't found. */
import { execSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const load = createRequire(import.meta.url);
let playwright;
try { playwright = load("playwright"); }
catch { playwright = load(`${execSync("npm root -g").toString().trim()}/playwright`); }

const chrome = process.env.CHROME
  ?? ["/usr/bin/google-chrome-stable", "/usr/bin/google-chrome", "/usr/bin/chromium"].find((path) => existsSync(path));
const folder = fileURLToPath(new URL("pictures/", import.meta.url));
const wanted = process.argv.slice(2);
mkdirSync(folder, { recursive: true });

const browser = await playwright.chromium.launch({ executablePath: chrome });
const context = await browser.newContext({
  viewport: { width: 1000, height: 900 }, deviceScaleFactor: 2, colorScheme: "light", reducedMotion: "reduce",
});

async function openPage() {
  const page = await context.newPage();
  await page.goto(new URL("index.html", import.meta.url).href);
  const names = await page.evaluate(() => {
    document.documentElement.classList.add("still");
    document.querySelector(".app-frame").style.display = "none";
    const stage = document.createElement("div");
    stage.id = "stage";
    stage.style.cssText = "position: absolute; left: 0; top: 0; width: 760px";
    document.body.append(stage);
    return Object.keys(PICS);
  });
  return { page, names };
}

const first = await openPage();
const unknown = wanted.filter((name) => !first.names.includes(name));
if (unknown.length) {
  console.error(`No picture called ${unknown.join(", ")}`);
  await browser.close();
  process.exit(1);
}

const queue = wanted.length ? [...wanted] : [...first.names];
const count = queue.length;

/* Four pages draw side by side */
async function draw({ page }) {
  for (let name = queue.shift(); name; name = queue.shift()) {
    await page.evaluate(async (name) => {
      const { height, bg, style = "", html } = PICS[name];
      document.getElementById("stage").innerHTML =
        `<div class="st" style="height:${height}px;${bg ? `background:${bg};` : ""}${style}">${html()}</div>`;
      await document.fonts.ready;
    }, name);
    await page.locator("#stage > .st").screenshot({ path: `${folder}${name}.png` });
  }
}
const others = await Promise.all(Array.from({ length: Math.min(4, count) - 1 }, openPage));
await Promise.all([first, ...others].map(draw));
await browser.close();

/* Pictures that no longer exist */
if (!wanted.length)
  for (const file of readdirSync(folder))
    if (file.endsWith(".png") && !first.names.includes(file.slice(0, -4))) rmSync(folder + file);

console.log(`${count} pictures`);
