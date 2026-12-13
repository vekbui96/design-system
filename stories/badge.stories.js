import { allThemes, story } from "./_lib.js";

export default { title: "Components/Badge" };

const badges = `<div class="sb-row">
  <span class="ui-badge">Private</span>
  <span class="ui-badge ui-badge--sm">New</span>
  <span class="ui-badge ui-badge--sm ui-badge--ok">On</span>
  <span class="ui-badge ui-badge--sm ui-badge--warn">Off</span>
  <span class="ui-badge ui-badge--sm ui-badge--danger">Failed</span>
</div>`;

const threat = `<div class="sb-row">
  <span class="ui-badge ui-badge--sm ui-badge--threat-critical">Critical</span>
  <span class="ui-badge ui-badge--sm ui-badge--threat-high">High</span>
  <span class="ui-badge ui-badge--sm ui-badge--threat-medium">Medium</span>
  <span class="ui-badge ui-badge--sm ui-badge--threat-low">Low</span>
</div>`;

const domain = `<div class="sb-row">
  <span class="ui-badge ui-badge--sm ui-badge--domain-fury">Fury</span>
  <span class="ui-badge ui-badge--sm ui-badge--domain-calm">Calm</span>
  <span class="ui-badge ui-badge--sm ui-badge--domain-mind">Mind</span>
  <span class="ui-badge ui-badge--sm ui-badge--domain-body">Body</span>
  <span class="ui-badge ui-badge--sm ui-badge--domain-chaos">Chaos</span>
  <span class="ui-badge ui-badge--sm ui-badge--domain-order">Order</span>
</div>`;

const outlined = `<div class="sb-row">
  <span class="ui-badge ui-badge--sm ui-badge--neutral">Sourced</span>
  <span class="ui-badge ui-badge--sm ui-badge--dashed">AI analysis</span>
  <span class="ui-badge ui-badge--sm ui-badge--outline ui-badge--neutral">Draft</span>
  <span class="ui-badge ui-badge--sm ui-badge--outline ui-badge--warn">Check</span>
  <span class="ui-badge ui-badge--sm ui-badge--outline ui-badge--threat-critical">Critical</span>
</div>`;

export const Header = story(`<span class="ui-badge">Private</span>`, { name: "Header badge" });
export const Status = story(badges, { name: "Status and sizes" });
export const Threat = story(threat, { name: "Threat levels" });
export const Domain = story(domain, { name: "Riftbound domains" });
export const Outlined = story(outlined, { name: "Outlined, dashed, neutral" });
export const AllThemes = allThemes(badges + threat + domain + outlined);
