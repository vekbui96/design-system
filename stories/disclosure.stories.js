import { allThemes, story } from "./_lib.js";

export default { title: "Components/Disclosure" };

const details = `<div class="sb-stack">
  <details class="ui-disclosure">
    <summary class="ui-disclosure__summary">Greg's original plan</summary>
    <div class="ui-disclosure__body"><p>Bring in two, take out two. The arrow turns when this opens.</p></div>
  </details>
  <details class="ui-disclosure" open>
    <summary class="ui-disclosure__summary">Open by default</summary>
    <div class="ui-disclosure__body"><p>The body sits under the summary text, past the arrow.</p></div>
  </details>
  <details class="ui-disclosure ui-disclosure--quiet">
    <summary class="ui-disclosure__summary">Where this came from</summary>
    <div class="ui-disclosure__body"><p>Source, date and author.</p></div>
  </details>
</div>`;

let n = 0;
const button = () => {
  const id = `sb-disc-${++n}`;
  return `<div class="ui-disclosure">
  <button class="ui-disclosure__summary" type="button" aria-expanded="false" aria-controls="${id}"
    onclick="const o = this.getAttribute('aria-expanded') === 'true'; this.setAttribute('aria-expanded', String(!o)); document.getElementById('${id}').hidden = o;">
    Deck list as text
  </button>
  <div class="ui-disclosure__body" id="${id}" hidden><p>Shown and hidden by the page's script.</p></div>
</div>`;
};

export const Details = story(details, { name: "With <details>" });
export const Button = { name: "With a button and aria-expanded", render: button };
export const AllThemes = allThemes(details);
