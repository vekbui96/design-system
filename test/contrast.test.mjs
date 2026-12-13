// WCAG AA for every theme x mode, on the resolved role values in dist/tokens.js.
import assert from "node:assert/strict";
import { test } from "node:test";
import { domains, themes, threats, tints } from "../dist/tokens.js";
import { contrast, deltaE } from "./helpers.mjs";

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
  // DS-2 domains: the solid colour is for edges and dots (UI), -fg is text on -soft and on surfaces.
  ...domains.flatMap((d) => [
    [`domain-${d}-fg`, `domain-${d}-soft`, TEXT],
    ...["bg", "surface", "surface-2"].flatMap((bg) => [
      [`domain-${d}`, bg, UI],
      [`domain-${d}-fg`, bg, TEXT],
    ]),
  ]),
  // DS-3 threat levels: -fg on -bg (the badge), and the ink as text or edge on surfaces (outlined badge, row edge).
  ...threats.flatMap((t) => [
    [`threat-${t}-fg`, `threat-${t}-bg`, TEXT],
    ...["bg", "surface", "surface-2"].map((bg) => [`threat-${t}`, bg, TEXT]),
  ]),
];

// How far apart colours of one family must be (CIE76 delta E; about 2 is "just noticeable").
const DISTINCT = { domain: 20, threatBg: 12, threatInk: 20 };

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

/** The closest pair in a list of colours, as [deltaE, "a/b"]. */
function closest(names, roles) {
  let best = [Infinity, ""];
  for (let i = 0; i < names.length; i++)
    for (let j = i + 1; j < names.length; j++) {
      const e = deltaE(roles[names[i]], roles[names[j]]);
      if (e < best[0]) best = [e, `${names[i]}/${names[j]}`];
    }
  return best;
}

for (const [name, theme] of Object.entries(themes)) {
  for (const mode of ["light", "dark"]) {
    test(`${name} ${mode}: domain colours and threat levels are clearly different from each other`, () => {
      const roles = theme[mode];
      const checks = [
        ["domain", domains.map((d) => `domain-${d}`), DISTINCT.domain],
        ["threat badge fill", threats.map((t) => `threat-${t}-bg`), DISTINCT.threatBg],
        ["threat ink", threats.map((t) => `threat-${t}`), DISTINCT.threatInk],
      ];
      for (const [what, names, min] of checks) {
        const [e, pair] = closest(names, roles);
        assert.ok(e >= min, `${what}: ${pair} delta E ${e.toFixed(1)} < ${min}`);
      }
      // Critical is filled: its fill is darker (light) or brighter (dark) than every soft fill.
      const crit = contrast(roles["threat-critical-bg"], roles.surface);
      for (const t of threats.filter((t) => t !== "critical"))
        assert.ok(crit > contrast(roles[`threat-${t}-bg`], roles.surface) + 2, `critical vs ${t} fill weight`);
    });
  }
}
