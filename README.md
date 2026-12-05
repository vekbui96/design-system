# Design system

One design system for Ve's sites, with a theme per site. Spacing, the type scale, radii, motion and the
component styles are the same everywhere; each site's theme sets its palette, accent and fonts.

| Theme | Used by | Modes | Fonts |
| --- | --- | --- | --- |
| `commons` | Commons, the Ops dashboard, NFC controls | light + dark | Source Sans 3, Newsreader, JetBrains Mono (self-hosted) |
| `portfolio` | the portfolio site | light + dark | Space Grotesk, Space Mono (self-hosted) |
| `cardlens` | CardLens | dark only (light mirrors dark, unused) | system fonts |

Everything a site needs is built into `dist/` and committed, so a site installs a tag and imports CSS.
No build step, no runtime dependency.

## Use it on a site

```sh
npm install github:vekbui96/design-system#v1.0.0
```

That pins the tag in `package.json` (`"@vekbui96/design-system": "github:vekbui96/design-system#v1.0.0"`).
Import, in this order:

```js
import "@vekbui96/design-system/fonts/commons.css"; // if the theme has fonts (commons, portfolio)
import "@vekbui96/design-system/tokens.css"; // the shared scale
import "@vekbui96/design-system/themes/commons.css"; // the site's theme: palette, fonts, light + dark roles
import "@vekbui96/design-system/base.css"; // optional: body, links, focus ring, .num, reduced motion
import "@vekbui96/design-system/components.css"; // every ui-* component
```

A page that needs only a few components (a micro-frontend with a size budget, a shadow root) can
import single files instead: `@vekbui96/design-system/components/button.css`, `.../input.css`, and so on.

Then use the classes. The framework wrappers stay thin: they only put the right classes on the markup.

```html
<button class="ui-button ui-button--primary">Save</button>
<div class="ui-field">
  <label class="ui-field__label" for="name">Name</label>
  <input class="ui-input" id="name" />
  <p class="ui-field__hint">Shown on the tag's page.</p>
</div>
```

Light and dark: the theme follows `prefers-color-scheme`; `<html data-theme="light|dark">` forces one.
Both dark selectors are generated from one definition.

Code that cannot read CSS (canvas, charts, emails) can import resolved values:

```js
import { themes, scale, cssVar } from "@vekbui96/design-system";
themes.commons.dark.accent; // "#7ea3ff"
cssVar("accent"); // "var(--accent)": prefer this in the DOM, it follows the theme and mode
```

### What is in dist/

| File | What |
| --- | --- |
| `tokens.css` | the shared scale: `--text-*`, `--weight-*`, `--leading-*`, `--space-*`, `--radius*`, `--hairline`, `--tap`, `--gutter`, `--column*`, `--ease`, `--duration` |
| `themes/<name>.css` | one theme: its primitives (palette, `--font-*`, shadows, scrims) and the semantic roles in light and dark |
| `components.css`, `components/<name>.css` | the component CSS, all in one file or one file per component |
| `base.css` | global element styles (from Commons' base.css) |
| `fonts/<theme>.css`, `fonts/<theme>/` | self-hosted font faces and files (OFL), with metric-matched fallbacks for commons |
| `tokens.js`, `tokens.d.ts`, `tokens.json` | resolved values per theme and mode, the role list, the scale |

### Roles

Components and sites use only these (never a theme's primitives such as `--paper-100`):

`--bg`, `--surface`, `--surface-2`, `--text`, `--text-muted`, `--line`, `--line-strong`, `--accent`,
`--accent-hover`, `--accent-soft`, `--on-accent`, `--focus`, `--ok`, `--ok-bg`, `--warn`, `--warn-bg`,
`--danger`, `--danger-hover`, `--danger-bg`, `--on-danger`, `--scrollbar-thumb`, `--shadow-raised`,
`--scrim`, and the five icon tints `--tint-{cobalt,indigo,steel,slate,stone}-{bg,fg}`; plus the theme fonts
`--font-sans`, `--font-display`, `--font-mono`.

### Components

| Component | Classes |
| --- | --- |
| Button | `ui-button` + `--primary` / `--secondary` / `--danger` / `--danger-outline` / `--ghost`, `--lg`, `--block` |
| Input, select, textarea | `ui-input` (+ `.num`, `--area`), `ui-select` > `ui-select__control` |
| Field | `ui-field`, `__label`, `__hint`, `__error` |
| Card | `ui-card` |
| List row | `ui-list` (`--ruled`), `ui-listrow`, `__link` (`<a>` or `<button>`, `--no-mark`), `__text`, `__title`, `__desc`, `__end`, `__arrow` |
| App mark | `ui-mark` + `--cobalt` / `--indigo` / `--steel` / `--slate` / `--stone` |
| Badge | `ui-badge` (+ `--sm`, `--ok`, `--warn`, `--danger`) |
| Chip, count | `ui-chip` (selected: `.is-selected`, `aria-pressed`, `aria-selected`), `ui-count` |
| Tabs | `ui-tabs` (a row of `ui-chip role="tab"`) |
| Segmented control | `ui-segmented`, `__option[aria-pressed]` |
| Switch | `ui-switch`, `__input` (a checkbox with `role="switch"`), `__label` |
| Dialog, sheet | `ui-dialog` (+ `--sheet`), `__body`, `__title`, `__text`, `__actions` |
| Toast | `ui-toast-region`, `ui-toast` (+ `--ok` / `--warn` / `--danger`), `__message`, `__close` |
| Notice | `ui-notice` (+ `--ok` / `--warn` / `--danger` / `--info`), `__icon`, `__title`, `__text` |
| Skeleton, spinner | `ui-skeleton`, `ui-spinner` |
| App shell | `ui-shell`, `ui-column` (`.is-wide`), `ui-header` (`__inner`, `__bar`, `__end`, `__pill`, `__title`), `ui-topbar__back`, `ui-needs-api`, `ui-shell__lede` |

Every component has 44px targets, hover only under `@media (hover: hover)`, a visible focus ring (base.css)
and a forced-colors (Windows High Contrast) treatment. The Storybook shows each one in every theme and mode.

## Change a token

1. Edit the DTCG JSON in `tokens/`: `base.tokens.json` for the shared scale, `themes/<name>.tokens.json`
   for a theme. A theme has `_palette` (its primitives), `font`, `shadow`, `scrim` and `modes.light` /
   `modes.dark` (the roles, as aliases such as `"{_palette.paper.100}"`). Names: the path joined with `-`;
   segments starting with `_` and `DEFAULT` are dropped (`_palette.paper.100` is `--paper-100`).
2. `npm run build` (PowerShell), then `npm run verify`. The tests fail if a role is missing in a mode,
   a pair drops below WCAG AA, the commons theme stops matching Commons' tokens.css, or `dist/` is stale.
3. Look at it: `npm run storybook` (port 6008), the "All themes" story of the components you touched.

A new role is added to `ROLES` in `scripts/lib.mjs` and to every theme, in both modes.
Component CSS lives in `src/components/<name>.css`: roles and scale tokens only, no colours, fonts or px
(except 0/1/2px); `test/guard.test.mjs` enforces it. An exception needs a `ds-allow: <reason>` comment.

## Release

1. Bump `version` in `package.json` (semver: a renamed class or role is major, a new component or role is
   minor, a value fix is patch).
2. `npm run build` and `npm run verify`, commit (dist/ included).
3. `git tag vX.Y.Z` and `git push origin main --tags`. CI checks the tag matches package.json.
4. Sites move by changing their pin. Each site has a drift check that warns locally and fails in CI when
   its pin is behind the latest tag.

Published tags are never moved or deleted.

## Who changes it

Changes to the design system are Ve's. **The innovation loops never edit this repo**, and never open
PRs against it: a loop that needs a new token or component writes that into its proposal for Ve. Sites
never restyle a component locally; a documented exception lives in that site's guard test.

## Storybook

`npm run build-storybook` writes `storybook-static/` (gitignored) with relative asset paths, so it works
from any folder, such as `/components/design-system/` in the private component library. Pinned:
Storybook 10.6.10 with the HTML renderer (`@storybook/html-vite`), plain HTML stories in `stories/`.
Toolbar: Theme (commons, portfolio, cardlens) and Mode (light, dark, system); each component's
"All themes" story shows every theme and mode side by side.

## Development

Node 22+. `npm ci`, then `npm run build`, `npm run verify` (build check + `node --test`),
`npm run storybook`. The build and the tests have no dependencies beyond Node; only Storybook is installed.
