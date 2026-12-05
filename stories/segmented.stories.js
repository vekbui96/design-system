import { allThemes, story } from "./_lib.js";

export default { title: "Components/Segmented control" };

const seg = `<div class="ui-segmented" role="group" aria-label="Theme">
  <button class="ui-segmented__option" type="button" aria-pressed="false">Light</button>
  <button class="ui-segmented__option" type="button" aria-pressed="true">Dark</button>
  <button class="ui-segmented__option" type="button" aria-pressed="false">System</button>
</div>`;

export const ThemeToggle = story(seg, { name: "Theme toggle" });
export const AllThemes = allThemes(seg);
