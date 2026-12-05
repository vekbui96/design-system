import { allThemes, story } from "./_lib.js";

export default { title: "Components/Notice" };

const check = `<svg class="ui-notice__icon" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
  <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>`;
const n = (v, title, text, icon = "") => `<div class="ui-notice${v ? ` ui-notice--${v}` : ""}" role="status">${icon}
  <p class="ui-notice__title">${title}</p><p class="ui-notice__text">${text}</p></div>`;
const all = `<div class="sb-stack">
  ${n("ok", "Done", "The shortcut ran.", check)}
  ${n("danger", "Didn't work", "The server didn't answer. Try again.")}
  ${n("warn", "Offline copy", "The server is offline, so this is a saved copy.")}
  ${n("info", "How to write a tag", "Hold the tag to the top of your phone.")}
  ${n("", "Couldn't load your tags", "Check the connection and try again.")}
</div>`;

export const Ok = story(n("ok", "Done", "The shortcut ran.", check));
export const Danger = story(n("danger", "Didn't work", "The server didn't answer."));
export const Variants = story(all);
export const AllThemes = allThemes(all);
