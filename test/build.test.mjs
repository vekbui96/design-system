// The committed dist/ (and the Storybook theme matrix) must be what the source builds.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { buildAll } from "../scripts/build.mjs";
import { ROOT } from "../scripts/lib.mjs";

test("build output is up to date with tokens/ and src/ (run npm run build)", () => {
  const stale = [];
  for (const [rel, content] of buildAll()) {
    const file = join(ROOT, rel);
    const want = typeof content === "string" ? Buffer.from(content) : content;
    if (!existsSync(file) || !readFileSync(file).equals(want)) stale.push(rel);
  }
  assert.deepEqual(stale, []);
});

test("package version matches the JS export", async () => {
  const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
  const { version } = await import("../dist/tokens.js");
  assert.equal(version, pkg.version);
});
