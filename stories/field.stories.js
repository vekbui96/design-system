import { allThemes, story } from "./_lib.js";

export default { title: "Components/Field" };

const hint = `<div class="ui-field">
  <label class="ui-field__label" for="f-name">Name</label>
  <input class="ui-input" id="f-name" value="Kitchen light" />
  <p class="ui-field__hint">Shown on the tag's page.</p>
</div>`;
const error = `<div class="ui-field">
  <label class="ui-field__label" for="f-url">Link</label>
  <input class="ui-input" id="f-url" aria-invalid="true" aria-describedby="f-url-e" value="example" />
  <p class="ui-field__error" id="f-url-e">Enter a link that starts with https://</p>
</div>`;

export const WithHint = story(hint, { name: "With hint" });
export const WithError = story(error, { name: "With error" });
export const AllThemes = allThemes(`<div class="sb-stack">${hint.replaceAll("f-name", "m-name")}${error
  .replaceAll("f-url", "m-url")}</div>`);
