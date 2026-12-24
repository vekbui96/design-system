// Story helpers. Stories are plain HTML strings using only the ui-* classes.
import { themeNames, themes } from "../dist/tokens.js";

export const MODES = ["light", "dark"];
// Commons first (most sites use it), then the rest in name order.
// Scope-only themes (tokens' ds.theme.scopeOnly) have their own story (playcard.stories.js).
const SCOPE_ONLY = ["table", "playing-card"];
const ORDER = themeNames.filter((t) => !SCOPE_ONLY.includes(t)).sort((a, b) => (a === "commons" ? -1 : b === "commons" ? 1 : a < b ? -1 : 1));

/**
 * Every theme x mode side by side. Each panel carries its theme's primitives and roles
 * (stories/generated/scoped-themes.css), so the matrix ignores the toolbar.
 * @param {() => string} render
 */
export function matrix(render) {
  const panels = ORDER.flatMap((theme) =>
    MODES.filter((mode) => !(themes[theme].mirrorsDark && mode === "light")).map(
      (mode) => `<section class="sb-panel sb-inplace" data-ds-theme="${theme}" data-ds-mode="${mode}"
        aria-label="${theme} ${mode}"><p class="sb-panel__label">${theme} · ${
          themes[theme].mirrorsDark ? "dark only" : mode
        }</p>${render()}</section>`,
    ),
  );
  return `<div class="sb-matrix">${panels.join("")}</div>`;
}

/** A story whose render is `html`, plus the matrix story for the same markup. */
export const story = (html, extra = {}) => ({ render: () => html, ...extra });
export const allThemes = (html) => ({
  name: "All themes",
  render: () => matrix(() => html),
  parameters: { layout: "fullscreen" },
});
