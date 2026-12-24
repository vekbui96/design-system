// Component and base CSS use roles and scale tokens only.
//
// Fails, in src/components/*.css, src/optin/*.css and src/base.css, on:
//   - colour literals: hex, rgb()/hsl()/oklch()/lab()/color-mix(), named colours
//   - system colours (CanvasText, Highlight, ...) outside @media (forced-colors: active)
//   - font-family / font: other than var(--font-*) or inherit; font-weight other than var(--weight-*)
//   - px lengths other than 0px, 1px, 2px (hairlines, focus rings, chevrons)
//   - var() of anything but a role, a scale token or a theme font (never a theme primitive)
//   - defining custom properties (tokens live in tokens/ only)
//   - :hover outside @media (hover: hover)
//   - class names that are not ui-* (plus the documented state classes)
// Exception: a `ds-allow: <reason>` comment on the same line or the line above.
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { ROLES, ROOT, THEME_FONTS } from "../scripts/lib.mjs";
import { scale } from "../dist/tokens.js";
import { read } from "./helpers.mjs";

const ALLOWED_VARS = new Set([...ROLES, ...Object.keys(scale), ...THEME_FONTS].map((n) => `--${n}`));
// State classes, and the base.css utilities Commons already uses (.num, .visually-hidden, .loading).
const STATE_CLASSES = new Set(["num", "is-wide", "is-selected", "visually-hidden", "loading"]);
const NAMED = /:\s*[^;{]*\b(white|black|red|green|blue|gray|grey|silver|orange|yellow|purple|pink|navy|teal|aqua|cyan|magenta|maroon|olive|lime|fuchsia)\b/i;
const SYSTEM = /\b(Canvas|CanvasText|ButtonText|ButtonFace|ButtonBorder|Highlight|HighlightText|GrayText|LinkText|Field|FieldText|Mark|MarkText|AccentColor|AccentColorText)\b/;

export const RULES = [
  { name: "hex colour", test: (l) => /#[0-9a-fA-F]{3,8}\b/.test(l) && !/\[\w|href/.test(l) },
  { name: "colour function", test: (l) => /\b(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color-mix|color)\(/.test(l) },
  { name: "named colour", test: (l) => /^\s*[\w-]+\s*:/.test(l) && NAMED.test(l) && !/content\s*:/.test(l) },
  { name: "font-family", test: (l) => /font-family\s*:(?!\s*(var\(--font-[\w-]+\)|inherit)\s*;)/.test(l) },
  { name: "font shorthand", test: (l) => /(^|[\s;{])font\s*:(?!\s*inherit\s*;)/.test(l) },
  { name: "raw font-weight", test: (l) => /font-weight\s*:(?!\s*var\(--weight-[\w-]+\)\s*;)/.test(l) },
  { name: "px length", test: (l) => [...l.matchAll(/(?<![\w.-])(\d*\.?\d+)px\b/g)].some((m) => !["0", "1", "2"].includes(m[1])) },
  { name: "custom property definition", test: (l) => /^\s*--[\w-]+\s*:/.test(l) },
  {
    name: "var() outside the roles and scale",
    test: (l) => [...l.matchAll(/var\((--[\w-]+)/g)].some((m) => !ALLOWED_VARS.has(m[1])),
  },
  {
    name: "class not ui-*",
    test: (l) =>
      !/^\s*(\/?\*|[\w-]+\s*:)/.test(l) &&
      [...l.replace(/"[^"]*"/g, "").matchAll(/\.(-?[_a-zA-Z][\w-]*)/g)].some(
        (m) => !m[1].startsWith("ui-") && !STATE_CLASSES.has(m[1]) && !/^\d/.test(m[1]),
      ),
  },
];

/** Violations in one stylesheet's text. */
export function violations(file, text) {
  const found = [];
  const lines = text.split(/\r?\n/);
  let inComment = false;
  const stack = []; // open blocks: the prelude of each
  lines.forEach((raw, i) => {
    // Comments: skip their text, but keep `ds-allow` visible.
    let line = raw;
    if (inComment) {
      const end = line.indexOf("*/");
      if (end < 0) return;
      line = line.slice(end + 2);
      inComment = false;
    }
    line = line.replace(/\/\*.*?\*\//g, "");
    if (line.includes("/*")) {
      line = line.slice(0, line.indexOf("/*"));
      inComment = true;
    }
    const allowed = raw.includes("ds-allow") || (i > 0 && lines[i - 1].includes("ds-allow"));
    const inForced = stack.some((p) => p.includes("forced-colors: active"));
    const inHover = stack.some((p) => p.includes("(hover: hover)"));
    if (!allowed && line.trim()) {
      for (const r of RULES) if (r.test(line)) found.push(`${file}:${i + 1} ${r.name}: ${raw.trim()}`);
      if (!inForced && /^\s*[\w-]+\s*:/.test(line) && SYSTEM.test(line.replace(/^\s*[\w-]+\s*:/, "")))
        found.push(`${file}:${i + 1} system colour outside forced-colors: ${raw.trim()}`);
      if (!inHover && /:hover\b/.test(line)) found.push(`${file}:${i + 1} :hover outside (hover: hover): ${raw.trim()}`);
    }
    for (const ch of line) {
      if (ch === "{") stack.push(line.slice(0, line.indexOf("{")));
      else if (ch === "}") stack.pop();
    }
  });
  return found;
}

const files = [
  ...readdirSync(join(ROOT, "src", "components")).map((f) => `src/components/${f}`),
  ...readdirSync(join(ROOT, "src", "optin")).map((f) => `src/optin/${f}`),
  "src/base.css",
];

test("component and base CSS use roles and scale tokens only", () => {
  assert.deepEqual(
    files.flatMap((f) => violations(f, read(f))),
    [],
  );
});

test("the guard catches what it is meant to catch", () => {
  const hit = (css) => violations("x.css", css).length > 0;
  assert.ok(hit(".ui-a {\n  color: #1f4fbf;\n}"));
  assert.ok(hit(".ui-a {\n  background: rgb(0 0 0 / 0.5);\n}"));
  assert.ok(hit(".ui-a {\n  color: white;\n}"));
  assert.ok(hit(".ui-a {\n  color: CanvasText;\n}"));
  assert.ok(hit('.ui-a {\n  font-family: "Comic Sans MS";\n}'));
  assert.ok(hit(".ui-a {\n  font: 16px Arial;\n}"));
  assert.ok(hit(".ui-a {\n  font-weight: 600;\n}"));
  assert.ok(hit(".ui-a {\n  padding: 12px;\n}"));
  assert.ok(hit(".ui-a {\n  color: var(--paper-100);\n}"));
  assert.ok(hit(".ui-a {\n  --x: 1;\n}"));
  assert.ok(hit(".ui-a:hover {\n  color: var(--accent);\n}"));
  assert.ok(hit(".card {\n  color: var(--text);\n}"));

  assert.ok(!hit(".ui-a {\n  color: var(--accent);\n  border: 1px solid var(--line);\n}"));
  assert.ok(!hit("@media (forced-colors: active) {\n  .ui-a {\n    border-color: CanvasText;\n  }\n}"));
  assert.ok(!hit("@media (hover: hover) {\n  .ui-a:hover {\n    color: var(--text);\n  }\n}"));
  assert.ok(!hit(".ui-a {\n  /* ds-allow: a reason */\n  border: 3px solid var(--bg);\n}"));
  assert.ok(!hit(".ui-a.is-selected {\n  font: inherit;\n  font-weight: var(--weight-semibold);\n}"));
});
