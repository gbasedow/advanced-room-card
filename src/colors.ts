import type { ColorValue } from "./types";

/**
 * Theme colour names offered by Home Assistant's `ui_color` selector. They
 * map to `--<name>-color` theme variables, so custom colours chosen in the
 * editor still follow the active theme.
 */
const THEME_COLORS = new Set([
  "primary",
  "accent",
  "disabled",
  "red",
  "pink",
  "purple",
  "deep-purple",
  "indigo",
  "blue",
  "light-blue",
  "cyan",
  "teal",
  "green",
  "light-green",
  "lime",
  "yellow",
  "amber",
  "orange",
  "deep-orange",
  "brown",
  "light-grey",
  "grey",
  "dark-grey",
  "blue-grey",
  "black",
  "white",
]);

/** Values of the colour picker that mean "no colour chosen". */
const UNSET_VALUES = new Set(["", "none", "default", "state"]);

export const isColorSet = (value: unknown): boolean => computeCssColor(value) !== undefined;

/**
 * Converts a configured colour into a CSS colour expression, or `undefined`
 * if no colour is set. Accepts theme colour names ("red", "primary"), any
 * CSS colour string ("#ff8800", "rgb(…)", "var(--x)") and RGB arrays.
 */
export function computeCssColor(value: ColorValue | unknown): string | undefined {
  if (Array.isArray(value)) {
    if (value.length === 3 && value.every((n) => typeof n === "number" && Number.isFinite(n))) {
      return `rgb(${value.join(", ")})`;
    }
    return undefined;
  }
  if (typeof value !== "string") return undefined;
  const color = value.trim();
  if (UNSET_VALUES.has(color.toLowerCase())) return undefined;
  if (THEME_COLORS.has(color)) return `var(--${color}-color)`;
  // Strip characters that could break out of the inline style declaration.
  const safe = color.replace(/[;{}<>]/g, "");
  return safe || undefined;
}
