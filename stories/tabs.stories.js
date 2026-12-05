import { allThemes, story } from "./_lib.js";

export default { title: "Components/Tabs" };

const tabs = `<div class="ui-tabs" role="tablist" aria-label="Sections">
  <button class="ui-chip" role="tab" type="button" aria-selected="true">Apps</button>
  <button class="ui-chip" role="tab" type="button" aria-selected="false">Profiles</button>
  <button class="ui-chip" role="tab" type="button" aria-selected="false">Ops <span class="ui-count">2</span></button>
  <button class="ui-chip" role="tab" type="button" aria-selected="false">NFC controls</button>
  <button class="ui-chip" role="tab" type="button" aria-selected="false">Feedback</button>
</div>`;

export const Default = story(tabs);
export const AllThemes = allThemes(tabs);
