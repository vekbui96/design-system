import { allThemes, story } from "./_lib.js";

export default { title: "Components/Skeleton and spinner" };

const sk = `<div class="sb-stack" aria-busy="true" aria-label="Loading">
  <span class="ui-skeleton" style="width: 5rem; height: var(--text-sm)"></span>
  <span class="ui-skeleton" style="width: 70%; height: var(--text-2xl)"></span>
  <span class="ui-skeleton" style="width: 45%; height: var(--text-md)"></span>
  <button class="ui-button ui-button--secondary" type="button" disabled><span class="ui-spinner" aria-hidden="true"></span>Saving</button>
</div>`;

export const Default = story(sk);
export const AllThemes = allThemes(sk);
