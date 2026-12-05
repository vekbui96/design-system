import { roles, scale, themeNames, themes } from "../dist/tokens.js";
import { matrix, story } from "./_lib.js";

export default { title: "Foundations" };

const colourRoles = roles.filter((r) => !["shadow-raised", "scrim"].includes(r));
const swatches = () =>
  `<div class="sb-stack">${colourRoles
    .map(
      (r) => `<div class="sb-swatch"><span class="sb-swatch__chip" style="background: var(--${r})"></span>
        <code>--${r}</code></div>`,
    )
    .join("")}</div>`;

export const Colours = { name: "Colour roles, all themes", render: () => matrix(swatches), parameters: { layout: "fullscreen" } };

export const Type = story(`<div class="sb-stack">${["display", "2xl", "xl", "lg", "md", "base", "sm"]
  .map(
    (s) =>
      `<p style="margin: 0; font-size: var(--text-${s}); line-height: var(--leading-tight); font-family: var(--font-${
        ["display", "2xl", "xl"].includes(s) ? "display" : "sans"
      })">Text ${s} · ${scale[`text-${s}`]}</p>`,
  )
  .join("")}<p class="num">0123456789 · mono, tabular</p></div>`);

export const Space = story(`<div class="sb-stack">${Object.keys(scale)
  .filter((k) => k.startsWith("space-"))
  .map(
    (k) => `<div class="sb-row"><span style="display: block; width: var(--${k}); height: var(--space-4);
      background: var(--accent)"></span><code>--${k} · ${scale[k]}</code></div>`,
  )
  .join("")}</div>`);

export const Themes = story(
  `<ul>${themeNames
    .map((t) => `<li><strong>${t}</strong>: ${themes[t].mirrorsDark ? "dark only" : "light and dark"}; fonts ${
      themes[t].fonts.sans.split(",")[0]
    } / ${themes[t].fonts.display.split(",")[0]} / ${themes[t].fonts.mono.split(",")[0]}</li>`)
    .join("")}</ul>`,
);
