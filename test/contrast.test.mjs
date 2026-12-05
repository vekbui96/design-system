// WCAG AA for every theme x mode, on the resolved role values in dist/tokens.js.
import assert from "node:assert/strict";
import { test } from "node:test";
import { themes, tints } from "../dist/tokens.js";
import { contrast } from "./helpers.mjs";

const TEXT = 4.5; // body text
const UI = 3; // control borders, focus rings, large text

export const PAIRS = [
  ...["bg", "surface", "surface-2"].flatMap((bg) => [
    ["text", bg, TEXT],
    ["text-muted", bg, TEXT],
    ["accent", bg, TEXT],
    ["accent-hover", bg, TEXT],
    ["ok", bg, TEXT],
    ["warn", bg, TEXT],
    ["danger", bg, TEXT],
    ["line-strong", bg, UI],
    ["focus", bg, UI],
  ]),
  ["accent", "accent-soft", TEXT],
  ["text", "accent-soft", TEXT],
  ["on-accent", "accent", TEXT],
  ["on-accent", "accent-hover", TEXT],
  ["on-danger", "danger", TEXT],
  ["on-danger", "danger-hover", TEXT],
  ["ok", "ok-bg", TEXT],
  ["warn", "warn-bg", TEXT],
  ["danger", "danger-bg", TEXT],
  ["text", "ok-bg", TEXT],
  ["text", "warn-bg", TEXT],
  ["text", "danger-bg", TEXT],
  ...tints.map((t) => [`tint-${t}-fg`, `tint-${t}-bg`, TEXT]),
];

for (const [name, theme] of Object.entries(themes)) {
  for (const mode of ["light", "dark"]) {
    test(`${name} ${mode}: AA contrast for every role pair`, () => {
      const roles = theme[mode];
      const failures = PAIRS.filter(([fg, bg, min]) => contrast(roles[fg], roles[bg]) < min).map(
        ([fg, bg, min]) => `${fg} on ${bg}: ${contrast(roles[fg], roles[bg]).toFixed(2)} < ${min}`,
      );
      assert.deepEqual(failures, []);
    });
  }
}
