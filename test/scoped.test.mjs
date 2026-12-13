// Scoped themes (dist/scoped/<name>.css): a theme on one subtree, <div data-theme="riftbound">.
// For every theme and every page context, the scope root ends up with exactly the theme's
// roles for the right mode, resolved to the same values as the theme itself (so the AA
// results in contrast.test.mjs hold inside the scope too).
import assert from "node:assert/strict";
import { test } from "node:test";
import { ROLES, resolveVars } from "../scripts/lib.mjs";
import { scale, themeNames, themes } from "../dist/tokens.js";
import { parseRules, read } from "./helpers.mjs";

/**
 * Does one selector (from the generated file) match the scope root?
 * page: the <html> data-theme ("light" | "dark" | null). words: the scope's data-theme words.
 */
function matches(selector, { page, words }) {
  const has = (w) => words.includes(w);
  const scope = (s) =>
    [...s.replace(/:not\([^)]*\)/g, "").matchAll(/\[data-theme~="([\w-]+)"\]/g)].every((m) => has(m[1])) &&
    [...s.matchAll(/:not\(\[data-theme~="([\w-]+)"\]\)/g)].every((m) => !has(m[1]));
  const parts = selector.split(" ");
  if (parts.length === 1) return scope(parts[0]);
  const [root, el] = parts;
  const rootOk =
    root === ':root[data-theme="dark"]' ? page === "dark" : root === ':root:not([data-theme="light"])' ? page !== "light" : false;
  return rootOk && scope(el);
}

/** The custom properties and paint on the scope root in one context. */
function scopeVars(css, ctx) {
  const vars = new Map();
  let scheme;
  for (const r of parseRules(css)) {
    if (r.media && !(r.media === "(prefers-color-scheme: dark)" && ctx.systemDark)) continue;
    if (!r.selector.split(",").some((s) => matches(s.trim(), ctx))) continue;
    for (const [n, v] of r.decls) vars.set(n, v);
    if (r.scheme) scheme = r.scheme;
  }
  return { vars, scheme };
}

const CONTEXTS = [
  // [label, page attr, system dark, scope words suffix, expected mode for a two-mode theme]
  ["page light", null, false, [], "light"],
  ["page forced dark", "dark", false, [], "dark"],
  ["system dark", null, true, [], "dark"],
  ["page forced light under a dark system", "light", true, [], "light"],
  ["scope named dark on a light page", null, false, ["dark"], "dark"],
  ["scope named dark under a forced-light page", "light", true, ["dark"], "dark"],
  ["scope named light on a forced-dark page", "dark", false, ["light"], "light"],
  ["scope named light under a dark system", null, true, ["light"], "light"],
];

for (const name of themeNames) {
  const css = read(`dist/scoped/${name}.css`);

  test(`${name} scoped: the scope root gets the right mode's roles in every page context`, () => {
    for (const [label, page, systemDark, extra, want] of CONTEXTS) {
      const mode = themes[name].mirrorsDark ? "dark" : want;
      const { vars, scheme } = scopeVars(css, { page, systemDark, words: [name, ...extra] });
      assert.equal(scheme, mode, `${label}: color-scheme`);
      const all = new Map([...Object.entries(scale).map(([k, v]) => [`--${k}`, v]), ...vars]);
      for (const r of ROLES) {
        assert.ok(vars.has(`--${r}`), `${label}: --${r}`);
        assert.equal(resolveVars(vars.get(`--${r}`), all), themes[name][mode][r], `${label}: --${r}`);
      }
    }
  });

  test(`${name} scoped: nothing applies without the theme's name, and the root is painted`, () => {
    assert.equal(scopeVars(css, { page: "dark", systemDark: true, words: ["dark"] }).vars.size, 0);
    assert.equal(scopeVars(css, { page: null, systemDark: false, words: ["other"] }).vars.size, 0);
    const base = parseRules(css).find((r) => r.selector === `[data-theme~="${name}"]`);
    assert.ok(base, "base rule");
    const text = read(`dist/scoped/${name}.css`);
    for (const p of ["color: var(--text)", "background-color: var(--bg)", "font-family: var(--font-sans)"])
      assert.ok(text.includes(p), p);
  });
}
