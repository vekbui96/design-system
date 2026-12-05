import { allThemes, story } from "./_lib.js";

export default { title: "Components/Chip and count" };

const chips = `<div class="sb-row">
  <button class="ui-chip" type="button" aria-pressed="true">All</button>
  <button class="ui-chip" type="button" aria-pressed="false">Public</button>
  <button class="ui-chip" type="button" aria-pressed="false">Private <span class="ui-count">3</span></button>
</div>`;

export const Filters = story(chips);
export const AllThemes = allThemes(chips);
