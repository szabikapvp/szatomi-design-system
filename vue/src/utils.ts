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

/** The current theme, read from <html>. Dark is the default. */
export function getTheme(): "dark" | "light" {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}
