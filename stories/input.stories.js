import { allThemes, story } from "./_lib.js";

export default { title: "Components/Input and select" };

const all = `<div class="sb-stack">
  <input class="ui-input" aria-label="Name" placeholder="Placeholder" />
  <input class="ui-input num" aria-label="Amount" value="1,234.50" />
  <input class="ui-input" aria-label="Invalid" aria-invalid="true" value="Not a link" />
  <span class="ui-select"><select class="ui-input ui-select__control" aria-label="Unit">
    <option>Metres</option><option>Feet</option></select></span>
  <textarea class="ui-input ui-input--area" aria-label="Notes">Two lines
of text</textarea>
</div>`;

export const Text = story(`<input class="ui-input" aria-label="Name" placeholder="Name" />`);
export const NumberInput = story(`<input class="ui-input num" aria-label="Amount" value="42.00" />`);
export const Invalid = story(`<input class="ui-input" aria-label="Link" aria-invalid="true" value="nope" />`);
export const Select = story(`<span class="ui-select"><select class="ui-input ui-select__control" aria-label="Unit">
  <option>Metres</option><option>Feet</option></select></span>`);
export const Textarea = story(`<textarea class="ui-input ui-input--area" aria-label="Notes"></textarea>`);
export const AllThemes = allThemes(all);
