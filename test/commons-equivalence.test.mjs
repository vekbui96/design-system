// The commons theme must be a drop-in for Commons' own src/styles/tokens.css:
// every custom property, fully resolved, equal in every context (light, forced dark,
// system dark, forced light under a dark system, and the wide-screen step), plus
// the same color-scheme. Compared against a snapshot of the Commons file
// (test/fixtures/commons-tokens.css) and, when a Commons checkout is next to this
// repo, against the live file too (a warning only: Commons may move first).
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { ROLES_SINCE_1_0, ROOT } from "../scripts/lib.mjs";
import { computed, read } from "./helpers.mjs";

const ours = read("dist/tokens.css") + "\n" + read("dist/themes/commons.css");
const MODES = ["light", "dark-forced", "dark-system", "light-forced"];
// Roles added after 1.0.0 are additive: Commons' original file never had them, so they may be extra.
const ADDED = new Set(ROLES_SINCE_1_0.map((r) => `--${r}`));

// A font stack's quotes are syntax, not value: "Newsreader" and Newsreader are the same family.
const same = (name, a, b) =>
  name.startsWith("--font-")
    ? a.split(",").map((f) => f.trim().replace(/^"|"$/g, "")).join() ===
      b.split(",").map((f) => f.trim().replace(/^"|"$/g, "")).join()
    : a === b;

function diff(theirs) {
  const problems = [];
  for (const mode of MODES) {
    for (const wide of [false, true]) {
      const a = computed(theirs, mode, { wide });
      const b = computed(ours, mode, { wide });
      const where = `${mode}${wide ? " wide" : ""}`;
      if (a.scheme !== b.scheme) problems.push(`${where}: color-scheme ${a.scheme} vs ${b.scheme}`);
      for (const [n, v] of a.vars) {
        if (!b.vars.has(n)) problems.push(`${where}: ${n} missing`);
        else if (!same(n, b.vars.get(n), v)) problems.push(`${where}: ${n} is ${b.vars.get(n)}, Commons has ${v}`);
      }
      for (const n of b.vars.keys()) if (!a.vars.has(n) && !ADDED.has(n)) problems.push(`${where}: ${n} is extra`);
    }
  }
  return problems;
}

test("commons theme computes the same values as the Commons tokens.css snapshot", () => {
  const snapshot = read("test/fixtures/commons-tokens.css");
  assert.ok(computed(snapshot, "light").vars.size > 100, "the snapshot parsed");
  assert.deepEqual(diff(snapshot), []);
});

test("commons theme vs the live Commons checkout (warns when Commons has moved on)", (t) => {
  const live = process.env.COMMONS_TOKENS || join(ROOT, "..", "commons", "src", "styles", "tokens.css");
  if (!existsSync(live)) return t.skip("no Commons checkout next to this repo");
  const problems = diff(readFileSync(live, "utf8"));
  if (problems.length) {
    t.diagnostic(`Commons tokens.css differs from the commons theme:\n  ${problems.join("\n  ")}`);
    console.warn("WARNING: Commons' live tokens.css differs from the commons theme (see diagnostics)");
  }
});

test("roles added since 1.0.0 are the only extras allowed", () => {
  assert.ok(ADDED.size > 0);
  for (const n of ADDED) assert.ok(computed(ours, "light").vars.has(n), n);
  const theirs = read("test/fixtures/commons-tokens.css");
  for (const n of ADDED) assert.ok(!computed(theirs, "light").vars.has(n), `${n} is not new`);
});

test("the checker notices a changed value", () => {
  const changed = read("test/fixtures/commons-tokens.css").replace("--cobalt-700: #1f4fbf;", "--cobalt-700: #1f4fbe;");
  assert.ok(diff(changed).some((p) => p.includes("--accent")));
});
