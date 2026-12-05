import { allThemes, story } from "./_lib.js";

export default { title: "Components/Dialog and sheet" };

const body = (id) => `<div class="ui-dialog__body">
  <h2 class="ui-dialog__title" id="${id}">Delete this tag?</h2>
  <p class="ui-dialog__text">Tapping it will show "This tag isn't available."</p>
  <div class="ui-dialog__actions">
    <button class="ui-button ui-button--secondary" type="button">Keep</button>
    <button class="ui-button ui-button--danger" type="button">Delete</button>
  </div></div>`;

/** A real modal: showModal() after render, so the backdrop (scrim) shows. */
const modal = (sheet) => ({
  render: () => {
    const wrap = document.createElement("div");
    wrap.innerHTML = `<button class="ui-button ui-button--secondary" type="button">Open</button>
      <dialog class="ui-dialog${sheet ? " ui-dialog--sheet" : ""}" aria-labelledby="d-t">${body("d-t")}</dialog>`;
    const dialog = wrap.querySelector("dialog");
    wrap.querySelector("button").addEventListener("click", () => dialog.showModal());
    dialog.addEventListener("click", (e) => e.target === dialog && dialog.close());
    for (const b of dialog.querySelectorAll("button")) b.addEventListener("click", () => dialog.close());
    queueMicrotask(() => wrap.isConnected && dialog.showModal());
    return wrap;
  },
});

export const Dialog = modal(false);
export const Sheet = { ...modal(true), name: "Sheet (bottom on phones)" };
export const InPlace = story(
  `<div class="sb-inplace"><dialog class="ui-dialog" open aria-labelledby="p-t">${body("p-t")}</dialog></div>`,
  { name: "In place" },
);
export const AllThemes = allThemes(`<dialog class="ui-dialog" open aria-label="Delete this tag?">${body("")}</dialog>`);
