import { allThemes, story } from "./_lib.js";

export default { title: "Components/Badge" };

const badges = `<div class="sb-row">
  <span class="ui-badge">Private</span>
  <span class="ui-badge ui-badge--sm">New</span>
  <span class="ui-badge ui-badge--sm ui-badge--ok">On</span>
  <span class="ui-badge ui-badge--sm ui-badge--warn">Off</span>
  <span class="ui-badge ui-badge--sm ui-badge--danger">Failed</span>
</div>`;

export const Header = story(`<span class="ui-badge">Private</span>`, { name: "Header badge" });
export const Status = story(badges, { name: "Status and sizes" });
export const AllThemes = allThemes(badges);
