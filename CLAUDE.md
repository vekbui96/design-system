# CLAUDE.md

Ve's shared design system: DTCG tokens, per-site themes and framework-neutral `ui-*` component CSS,
consumed by Commons, Ops, NFC controls, the portfolio and CardLens. Plan and Ve's decisions:
`D:\projects\plans\2026-12-05-design-system\README.md`. README.md is the manual.

## Rules

- **Changes are Ve's.** Innovation loops never edit this repo (not even a PR). An agent edits it only on
  Ve's direct request, through the commons-frontend agent.
- Source is `tokens/` (DTCG JSON) and `src/` (component CSS, base.css, fonts). `dist/` is generated:
  never hand-edit it; run `npm run build` and commit both.
- Components use semantic roles and scale tokens only (`test/guard.test.mjs`). A new role must be
  defined by every theme in light and dark and pass AA (`test/contrast.test.mjs`).
- The commons theme must stay a drop-in for Commons' tokens.css (`test/commons-equivalence.test.mjs`).
- Keep the `ui-*` class names stable: renaming one is a major version.
- Release: bump `version` in package.json, `npm run build`, `npm run verify`, commit, tag `vX.Y.Z`, push
  with the tag. Never move or delete a published tag.
- PowerShell for builds (never Git Bash). Pinned deps only (`--save-exact`).
