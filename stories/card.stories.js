import { allThemes, story } from "./_lib.js";

export default { title: "Components/Card" };

const card = `<div class="ui-card"><h2 class="ui-header__title">A card</h2>
  <p>One raised surface. Never a card inside a card.</p></div>`;

export const Default = story(card);
export const AllThemes = allThemes(card);
