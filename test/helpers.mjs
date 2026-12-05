// Shared test helpers: a small CSS reader for custom properties, the cascade for
// the token contexts we care about, and WCAG contrast.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT, resolveVars } from "../scripts/lib.mjs";

export const read = (rel) => readFileSync(join(ROOT, rel), "utf8");
export const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "");

/**
 * Top-level rules (and rules one level inside @media) with their custom properties,
 * in source order: [{ media: string | null, selector, decls: [name, value][] }].
 */
export function parseRules(css) {
  css = stripComments(css);
  const rules = [];
  const walk = (text, media) => {
    let i = 0;
    while (i < text.length) {
      const open = text.indexOf("{", i);
      if (open < 0) break;
      const prelude = text.slice(i, open).trim();
      let depth = 0;
      let close = open;
      for (; close < text.length; close++) {
        if (text[close] === "{") depth++;
        else if (text[close] === "}" && --depth === 0) break;
      }
      const inner = text.slice(open + 1, close);
      if (prelude.startsWith("@media")) walk(inner, prelude.replace(/^@media\s*/, "").trim());
      else if (!prelude.startsWith("@")) {
        const decls = [...inner.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((m) => [
          m[1],
          m[2].replace(/\s+/g, " ").trim(),
        ]);
        const scheme = inner.match(/(?:^|[;{\s])color-scheme\s*:\s*([^;]+);/);
        rules.push({ media, selector: prelude.replace(/\s+/g, " "), decls, scheme: scheme?.[1].trim() });
      }
      i = close + 1;
    }
  };
  walk(css, null);
  return rules;
}

/**
 * The custom properties in effect on <html>, fully resolved, for one context:
 *   mode "light"        no data-theme, system light
 *   mode "dark-forced"  <html data-theme="dark"> (any system setting)
 *   mode "dark-system"  no data-theme, system dark
 *   mode "light-forced" <html data-theme="light">, system dark
 * `wide` applies (min-width: 100rem).
 */
export function computed(css, mode, { wide = false } = {}) {
  const systemDark = mode === "dark-system" || mode === "light-forced";
  const attr = mode === "dark-forced" ? "dark" : mode === "light-forced" ? "light" : null;
  const mediaOk = (m) => {
    if (m === null) return true;
    if (m === "(prefers-color-scheme: dark)") return systemDark;
    if (m === "(min-width: 100rem)") return wide;
    return false;
  };
  const selectorOk = (s) => {
    if (s === ":root") return true;
    if (s === ':root[data-theme="dark"]') return attr === "dark";
    if (s === ':root:not([data-theme="light"])') return attr !== "light";
    return false;
  };
  const vars = new Map();
  let scheme;
  for (const r of parseRules(css)) {
    if (!mediaOk(r.media) || !selectorOk(r.selector)) continue;
    for (const [n, v] of r.decls) vars.set(n, v);
    if (r.scheme) scheme = r.scheme;
  }
  const out = new Map();
  for (const [n, v] of vars) out.set(n, resolveVars(v, vars));
  return { vars: out, scheme };
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
  for (const c of [a, b]) if (!/^#[0-9a-f]{6}$/i.test(c)) throw new Error(`not a 6-digit hex colour: ${c}`);
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
