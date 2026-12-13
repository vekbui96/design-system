// @ts-check
/**
 * The token model shared by the build, the tests and Storybook.
 *
 * Source: DTCG JSON in tokens/ (https://tr.designtokens.org/format/).
 *   tokens/base.tokens.json          the shared scale (type, space, radii, motion, tap, columns)
 *   tokens/themes/<name>.tokens.json a theme: _palette, font, shadow, scrim, and modes.light / modes.dark
 *
 * Naming: a token's CSS name is its path joined with "-". Path segments that start
 * with "_" (grouping only) and "DEFAULT" are left out, so `space.4` is --space-4,
 * `radius.DEFAULT` is --radius, `_shape.tap` is --tap and `_palette.paper.100` is
 * --paper-100. A role in `modes.light.bg` is --bg.
 *
 * Values are DTCG-shaped. Dimensions and the few CSS-only values (clamp(), shadows,
 * rgb() with alpha) are kept as CSS strings so the output is exactly what a browser reads.
 * Aliases use DTCG braces: "{_palette.paper.100}" becomes var(--paper-100).
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = fileURLToPath(new URL("..", import.meta.url));

/** Every semantic role a theme must define, in light and dark. Components use only these. */
export const TINTS = /** @type {const} */ (["cobalt", "indigo", "steel", "slate", "stone"]);
/** DS-2 (1.1.0): one colour family per Riftbound domain, named as in the app's card data. */
export const DOMAINS = /** @type {const} */ (["fury", "calm", "mind", "body", "chaos", "order"]);
/** DS-3 (1.1.0): threat levels, separate from the ok / warn / danger status roles. */
export const THREATS = /** @type {const} */ (["critical", "high", "medium", "low"]);
/**
 * Roles added after 1.0.0, all additive. Every theme defines them; the commons theme's
 * equivalence with Commons' original tokens.css allows exactly these as extras.
 */
export const ROLES_SINCE_1_0 = [
  ...DOMAINS.flatMap((d) => [`domain-${d}`, `domain-${d}-soft`, `domain-${d}-fg`]),
  ...THREATS.flatMap((t) => [`threat-${t}`, `threat-${t}-bg`, `threat-${t}-fg`]),
];
export const ROLES = [
  "bg",
  "surface",
  "surface-2",
  "text",
  "text-muted",
  "line",
  "line-strong",
  "accent",
  "accent-hover",
  "accent-soft",
  "on-accent",
  "focus",
  "ok",
  "ok-bg",
  "warn",
  "warn-bg",
  "danger",
  "danger-hover",
  "danger-bg",
  "on-danger",
  "scrollbar-thumb",
  "shadow-raised",
  "scrim",
  ...TINTS.flatMap((t) => [`tint-${t}-bg`, `tint-${t}-fg`]),
  ...ROLES_SINCE_1_0,
];
/** Theme-level tokens that are not colour roles but are still per theme. */
export const THEME_FONTS = ["font-sans", "font-display", "font-mono"];

/** @param {string} file */
const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));

export function loadSource(root = ROOT) {
  const base = readJson(join(root, "tokens", "base.tokens.json"));
  const dir = join(root, "tokens", "themes");
  /** @type {Record<string, any>} */
  const themes = {};
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".tokens.json")).sort()) {
    themes[f.replace(".tokens.json", "")] = readJson(join(dir, f));
  }
  return { base, themes };
}

/** @param {string[]} path */
export const cssName = (path) => "--" + path.filter((p) => !p.startsWith("_") && p !== "DEFAULT").join("-");

/**
 * Flattens a DTCG group into [path, token] pairs (a token is an object with $value).
 * @param {any} group @param {string[]} [prefix]
 * @returns {[string[], any][]}
 */
export function flatten(group, prefix = []) {
  /** @type {[string[], any][]} */
  const out = [];
  for (const [key, value] of Object.entries(group)) {
    if (key.startsWith("$")) continue;
    if (value && typeof value === "object" && "$value" in value) out.push([[...prefix, key], value]);
    else if (value && typeof value === "object") out.push(...flatten(value, [...prefix, key]));
  }
  return out;
}

/** @param {string} name */
const quoteFamily = (name) => (/^[a-z-]+$/i.test(name) && !/\s/.test(name) ? name : `"${name}"`);

/**
 * A token's $value as CSS. Aliases become var() of the aliased token's CSS name.
 * @param {any} token
 */
export function cssValue(token) {
  const v = token.$value;
  if (typeof v === "string") {
    const alias = v.match(/^\{([^}]+)\}$/);
    return alias ? `var(${cssName(alias[1].split("."))})` : v;
  }
  if (token.$type === "fontFamily" && Array.isArray(v)) return v.map(quoteFamily).join(", ");
  if (token.$type === "cubicBezier" && Array.isArray(v)) return `cubic-bezier(${v.join(", ")})`;
  if (typeof v === "number") return String(v);
  throw new Error(`unsupported $value ${JSON.stringify(v)}`);
}

/**
 * A theme, flattened: primitives (palette, fonts, shadows, scrims) and the roles per mode.
 * @param {any} theme
 */
export function themeModel(theme) {
  const { modes, ...rest } = theme;
  const primitives = flatten(rest).map(([path, token]) => /** @type {[string, string]} */ ([cssName(path), cssValue(token)]));
  const mirrorsDark = Boolean(theme.$extensions?.["ds.theme"]?.lightMirrorsDark);
  /** @param {any} group */
  const roles = (group) =>
    flatten(group).map(([path, token]) => /** @type {[string, string]} */ ([cssName(path), cssValue(token)]));
  const dark = roles(modes.dark);
  const light = mirrorsDark ? dark : roles(modes.light);
  return { primitives, light, dark, mirrorsDark, description: theme.$description ?? "" };
}

/** @param {any} base */
export function baseModel(base) {
  const decls = flatten(base).map(([path, token]) => ({
    name: cssName(path),
    value: cssValue(token),
    media: /** @type {Record<string, string>} */ (token.$extensions?.["ds.media"] ?? {}),
  }));
  return decls;
}

/**
 * Resolves var() references against a map of custom properties (fallbacks honoured).
 * @param {string} value @param {Map<string, string>} vars
 */
export function resolveVars(value, vars, depth = 0) {
  if (depth > 20) throw new Error(`var() loop in ${value}`);
  return value.replace(/var\((--[\w-]+)(?:\s*,\s*([^()]*))?\)/g, (_, name, fallback) => {
    const v = vars.get(name) ?? fallback;
    if (v === undefined) throw new Error(`undefined custom property ${name}`);
    return resolveVars(v, vars, depth + 1);
  });
}
