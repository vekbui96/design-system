import { story } from "./_lib.js";

export default { title: "Opt-in/Playing cards", parameters: { layout: "fullscreen" } };

const art = `<svg class="ui-playcard__art" viewBox="0 0 200 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <rect width="200" height="150" fill="var(--art-sun)"/>
  <circle cx="78" cy="78" r="46" fill="var(--art-red)"/>
  <path d="M96 130 140 34l44 96Z" fill="var(--art-ink)"/>
</svg>`;
const card = (title, text, { live = "", end = false } = {}) =>
  `<li style="width: 13rem"><a class="ui-playcard${end ? " ui-playcard--end" : ""}" data-theme="playing-card" href="#">
    <span class="ui-playcard__title">${title}</span>${art}<span class="ui-playcard__text">${text}</span>
    ${live ? `<span class="ui-playcard__live">${live}</span>` : ""}</a></li>`;

const table = (mode) => `<main data-theme="table${mode}" style="min-height: 100vh; padding: var(--space-6)">
  <h1 class="ui-poster">Two things are waiting on you</h1>
  <p style="color: var(--text-muted)">Muted text on the table, and <a href="#">a link</a>.</p>
  <p><button class="ui-button ui-button--primary" type="button">Find</button>
  <button class="ui-button ui-button--secondary" type="button">All apps</button></p>
  <ul style="display: flex; flex-wrap: wrap; gap: var(--space-8); margin: var(--space-8) 0 0; padding: 0; list-style: none">
    ${card("Sample card", "One line about what it does", { live: "2 waiting" })}
    ${card("Right side", "Title and label on the right", { live: "1 running", end: true })}
  </ul></main>`;

export const OnTheTable = story(table(""), { name: "On the table (page mode)" });
export const OnTheDarkTable = story(table(" dark").replaceAll('"playing-card"', '"playing-card dark"'), {
  name: "On the table, dark",
});
