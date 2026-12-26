import type { NormalisedOption, Option } from "./types";

/** Turns string options into { value, label } objects. */
export function normaliseOptions(options: Option[] = []): NormalisedOption[] {
  return options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option,
  );
}

/** Everything a keyboard user can tab to. Used by Modal's focus trap. */
export const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Sets data-theme on <html> and remembers the choice. */
export function setTheme(theme: "dark" | "light"): void {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem("szatomi-theme", theme);
  } catch {
    /* storage can be unavailable (private mode); the theme still applies */
  }
}

/** The current theme: data-theme on <html>, or else the device's own setting. */
export function getTheme(): "dark" | "light" {
  const set = document.documentElement.getAttribute("data-theme");
  if (set === "dark" || set === "light") return set;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** Draws a filled icon on a canvas and returns an SVG path of square dots. Used by SzGlyph. */
export async function dotPath(name: string, grid: number, gap: number): Promise<string> {
  const probe = document.createElement("i");
  probe.className = `fi-${name}`;
  document.body.append(probe);
  const char = getComputedStyle(probe, "::before").content.replace(/["']/g, "");
  probe.remove();
  if (!char || char === "none") return "";
  await document.fonts.load("24px 'Fluent Filled'", char);

  const cell = 8;
  const size = grid * cell;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return "";
  context.font = `${size}px "Fluent Filled"`;
  const box = context.measureText(char);
  const baseline = (size + box.fontBoundingBoxAscent - box.fontBoundingBoxDescent) / 2;
  context.fillText(char, (size - box.width) / 2, baseline);

  const { data } = context.getImageData(0, 0, size, size);
  const dot = 1 - gap;
  let path = "";
  for (let y = 0; y < grid; y++) {
    for (let x = 0; x < grid; x++) {
      let ink = 0;
      for (let j = 0; j < cell; j++) {
        for (let i = 0; i < cell; i++) ink += data[((y * cell + j) * size + x * cell + i) * 4 + 3];
      }
      if (ink > cell * cell * 127) {
        path += `M${x + gap / 2} ${y + gap / 2}h${dot}v${dot}h-${dot}z`;
      }
    }
  }
  return path;
}

/** A quiet landscape of characters. `clear` leaves an empty ellipse in the middle. */
export function asciiField(columns: number, rows: number, clear = 0): string {
  let text = "";
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const dx = ((x + 0.5) / columns) * 2 - 1;
      const dy = ((y + 0.5) / rows) * 2 - 1;
      const v = Math.sin(x * 0.21 + y * 0.35) + Math.cos(y * 0.62 - x * 0.13);
      if (dx * dx + dy * dy < clear * clear) text += " ";
      else text += v > 1.1 ? "+" : v > 0.5 ? ":" : v > -0.1 ? "." : " ";
    }
    text += "\n";
  }
  return text;
}

/** A pressed thing loses 4px on its longer side, whatever its size. The styles read --press. */
export function trackPress(): void {
  if (typeof document === "undefined") return;
  document.addEventListener(
    "pointerdown",
    (event) => {
      const el = (event.target as Element).closest<HTMLElement>("button, a, .sz-check-input");
      if (!el) return;
      const side = Math.max(el.offsetWidth, el.offsetHeight, 40);
      el.style.setProperty("--press", (1 - 4 / side).toFixed(4));
    },
    true,
  );
}
