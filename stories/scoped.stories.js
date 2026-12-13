import { story } from "./_lib.js";

export default { title: "Foundations/Scoped themes" };

const sample = `<div class="sb-stack">
  <p>Text on this subtree's background. <a href="#">A link</a>.</p>
  <div class="sb-row">
    <button class="ui-button ui-button--primary" type="button">Primary</button>
    <span class="ui-badge ui-badge--sm ui-badge--threat-critical">Critical</span>
    <span class="ui-badge ui-badge--sm ui-badge--domain-order">Order</span>
    <span class="ui-badge ui-badge--sm ui-badge--dashed">AI analysis</span>
  </div>
</div>`;

const wrap = (attr, label) =>
  `<section data-theme="${attr}" style="padding: var(--space-5); border-radius: var(--radius-lg)" aria-label="${label}">
    <p class="sb-panel__label">data-theme="${attr}"</p>${sample}</section>`;

// The page keeps the toolbar's theme; each section applies its own (dist/scoped/<name>.css).
export const Riftbound = story(
  `<div class="sb-stack"><p>The page theme (from the toolbar).</p>${wrap("riftbound", "Riftbound app root")}</div>`,
  { name: "Riftbound app root" },
);
export const PortfolioDarkSection = story(
  `<div class="sb-stack">${wrap("portfolio dark", "A dark section")}${wrap("portfolio light", "A light section")}</div>`,
  { name: "Portfolio dark and light sections" },
);
