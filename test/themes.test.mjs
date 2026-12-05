// Theme structure: every role in every mode, dark generated once for both selectors.
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { ROLES, ROOT } from "../scripts/lib.mjs";
import { themeNames, themes } from "../dist/tokens.js";
import { computed, parseRules, read } from "./helpers.mjs";

test("there is one dist theme per source theme, and the three planned themes exist", () => {
  const dist = readdirSync(join(ROOT, "dist", "themes")).map((f) => f.replace(".css", ""));
  assert.deepEqual(dist.sort(), [...themeNames].sort());
  for (const t of ["commons", "portfolio", "cardlens"]) assert.ok(themeNames.includes(t), t);
});

for (const name of themeNames) {
  const css = read(`dist/themes/${name}.css`);
  const rules = parseRules(css);

  test(`${name}: every role resolves in every mode`, () => {
    for (const mode of ["light", "dark-forced", "dark-system", "light-forced"]) {
      const { vars, scheme } = computed(read("dist/tokens.css") + css, mode);
      for (const r of ROLES) assert.ok(vars.has(`--${r}`), `${mode}: --${r}`);
      assert.ok(scheme === "light" || scheme === "dark", `${mode}: color-scheme`);
    }
  });

  test(`${name}: the two dark blocks are identical and redefine roles only`, () => {
    if (themes[name].mirrorsDark) {
      assert.equal(rules.filter((r) => r.selector !== ":root").length, 0, "a dark-only theme has no mode blocks");
      return;
    }
    const forced = rules.find((r) => r.selector === ':root[data-theme="dark"]');
    const system = rules.find(
      (r) => r.media === "(prefers-color-scheme: dark)" && r.selector === ':root:not([data-theme="light"])',
    );
    assert.ok(forced && system);
    assert.deepEqual(system.decls, forced.decls);
    assert.equal(system.scheme, "dark");
    assert.deepEqual(forced.decls.map(([n]) => n).sort(), ROLES.map((r) => `--${r}`).sort());
  });

  test(`${name}: computed light and dark match the JS export`, () => {
    const all = read("dist/tokens.css") + css;
    for (const [mode, ctx] of [
      ["light", "light"],
      ["dark", "dark-forced"],
    ]) {
      const { vars } = computed(all, ctx);
      for (const r of ROLES) assert.equal(themes[name][mode][r], vars.get(`--${r}`), `${mode} ${r}`);
    }
  });
}
