import { allThemes, story } from "./_lib.js";

export default { title: "Components/Switch" };

const sw = (label, attrs = "") => `<label class="ui-switch">
  <input type="checkbox" role="switch" class="ui-switch__input" ${attrs} />
  <span class="ui-switch__label">${label}</span></label>`;
const all = `<div class="sb-stack">${sw("Enabled", "checked")}${sw("Count taps")}${sw("Locked", "disabled")}</div>`;

export const On = story(sw("Enabled", "checked"));
export const Off = story(sw("Enabled"));
export const Disabled = story(sw("Enabled", "disabled checked"));
export const AllThemes = allThemes(all);
