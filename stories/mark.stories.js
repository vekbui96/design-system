import { tints } from "../dist/tokens.js";
import { allThemes, story } from "./_lib.js";

export default { title: "Components/App mark" };

const marks = `<div class="sb-row">${tints
  .map((t) => `<span class="ui-mark ui-mark--${t}" title="${t}">${t[0].toUpperCase()}</span>`)
  .join("")}</div>`;

export const Tints = story(marks);
export const AllThemes = allThemes(marks);
