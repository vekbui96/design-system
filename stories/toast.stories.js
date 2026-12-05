import { allThemes, story } from "./_lib.js";

export default { title: "Components/Toast" };

const toast = (v, text) => `<div class="ui-toast-region"><div class="ui-toast${
  v ? ` ui-toast--${v}` : ""
}" role="status"><span class="ui-toast__message">${text}</span>
  <button class="ui-toast__close" type="button" aria-label="Dismiss">×</button></div></div>`;
const all = `<div class="sb-stack">${toast("", "Copied the link")}${toast("ok", "Saved")}${toast(
  "warn",
  "Saved here only; the server is offline",
)}${toast("danger", "Couldn't save. Try again.")}</div>`;

export const Default = story(`<div class="sb-inplace">${toast("", "Copied the link")}</div>`);
export const Variants = story(`<div class="sb-inplace">${all}</div>`);
export const Fixed = story(toast("ok", "Saved"), { name: "Fixed (real position)" });
export const AllThemes = allThemes(all);
