import { allThemes, story } from "./_lib.js";

export default { title: "Components/Button", tags: ["autodocs"] };

const all = `<div class="sb-row">
  <button class="ui-button ui-button--primary" type="button">Save</button>
  <button class="ui-button ui-button--secondary" type="button">Cancel</button>
  <button class="ui-button ui-button--danger" type="button">Delete</button>
  <button class="ui-button ui-button--danger-outline" type="button">Delete…</button>
  <button class="ui-button ui-button--ghost" type="button">Edit</button>
  <button class="ui-button ui-button--primary" type="button" disabled>Disabled</button>
</div>
<button class="ui-button ui-button--primary ui-button--lg ui-button--block" type="button">
  <span class="ui-spinner" aria-hidden="true"></span> Run (large, block)
</button>`;

export const Primary = story(`<button class="ui-button ui-button--primary" type="button">Save</button>`);
export const Secondary = story(`<button class="ui-button ui-button--secondary" type="button">Cancel</button>`);
export const Danger = story(`<button class="ui-button ui-button--danger" type="button">Delete</button>`);
export const DangerOutline = story(`<button class="ui-button ui-button--danger-outline" type="button">Delete…</button>`, { name: "Danger outline" });
export const Ghost = story(`<button class="ui-button ui-button--ghost" type="button">Edit</button>`);
export const Disabled = story(`<button class="ui-button ui-button--primary" type="button" disabled>Save</button>`);
export const LargeBlock = story(
  `<button class="ui-button ui-button--primary ui-button--lg ui-button--block" type="button">Run</button>`,
  { name: "Large, block" },
);
export const Variants = story(`<div class="sb-stack">${all}</div>`);
export const AllThemes = allThemes(all);
