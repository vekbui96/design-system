import { allThemes, story } from "./_lib.js";

export default { title: "Components/Segmented control" };

const seg = `<div class="ui-segmented" role="group" aria-label="Theme">
  <button class="ui-segmented__option" type="button" aria-pressed="false">Light</button>
  <button class="ui-segmented__option" type="button" aria-pressed="true">Dark</button>
  <button class="ui-segmented__option" type="button" aria-pressed="false">System</button>
</div>`;

const lg = `<div class="ui-segmented ui-segmented--lg" role="group" aria-label="Game">
  <button class="ui-segmented__option" type="button" aria-pressed="true">G1</button>
  <button class="ui-segmented__option" type="button" aria-pressed="false">G2</button>
  <button class="ui-segmented__option" type="button" aria-pressed="false">G3</button>
</div>`;

export const ThemeToggle = story(seg, { name: "Theme toggle" });
export const Large = story(lg, { name: "Large (44px, opt-in)" });
export const AllThemes = allThemes(seg + lg);
