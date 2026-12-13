import { allThemes, story } from "./_lib.js";

export default { title: "Components/Chip and count" };

const chips = `<div class="sb-row">
  <button class="ui-chip" type="button" aria-pressed="true">All</button>
  <button class="ui-chip" type="button" aria-pressed="false">Public</button>
  <button class="ui-chip" type="button" aria-pressed="false">Private <span class="ui-count">3</span></button>
</div>`;

const dashed = `<div class="sb-row">
  <button class="ui-chip" type="button" aria-pressed="false">Sourced</button>
  <button class="ui-chip ui-chip--dashed" type="button" aria-pressed="false">AI analysis</button>
  <button class="ui-chip ui-chip--dashed" type="button" aria-pressed="true">AI analysis (on)</button>
</div>`;

export const Filters = story(chips);
export const Dashed = story(dashed, { name: "Dashed (AI analysis)" });
export const AllThemes = allThemes(chips + dashed);
