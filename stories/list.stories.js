import { allThemes, story } from "./_lib.js";

export default { title: "Components/List row" };

const rows = `<ul class="ui-list">
  <li class="ui-listrow"><a class="ui-listrow__link" href="#/apps/units">
    <span class="ui-mark ui-mark--cobalt" aria-hidden="true">U</span>
    <span class="ui-listrow__text"><span class="ui-listrow__title">Units</span>
      <span class="ui-listrow__desc">Convert lengths, weights and temperatures.</span></span>
    <span class="ui-listrow__arrow" aria-hidden="true">→</span></a></li>
  <li class="ui-listrow"><a class="ui-listrow__link" href="#/apps/server-map">
    <span class="ui-mark ui-mark--steel" aria-hidden="true">S</span>
    <span class="ui-listrow__text"><span class="ui-listrow__title">Server map</span>
      <span class="ui-listrow__desc">What runs where.</span></span>
    <span class="ui-listrow__arrow" aria-hidden="true">→</span></a></li>
</ul>`;
const buttons = `<ul class="ui-list ui-list--ruled">
  <li class="ui-listrow"><button type="button" class="ui-listrow__link ui-listrow__link--no-mark">
    <span class="ui-listrow__text"><span class="ui-listrow__title">Desk lamp</span>
      <span class="ui-listrow__desc">Run a shortcut · <span class="num">12</span> taps</span></span>
    <span class="ui-listrow__end"><span class="ui-badge ui-badge--sm ui-badge--warn">Off</span>
      <span class="ui-listrow__arrow" aria-hidden="true">›</span></span></button></li>
  <li class="ui-listrow"><button type="button" class="ui-listrow__link ui-listrow__link--no-mark">
    <span class="ui-listrow__text"><span class="ui-listrow__title">Front door</span>
      <span class="ui-listrow__desc">Open a link · <span class="num">3</span> taps</span></span>
    <span class="ui-listrow__end"><span class="ui-listrow__arrow" aria-hidden="true">›</span></span></button></li>
</ul>`;

export const Links = story(rows, { name: "Links with marks" });
export const Buttons = story(buttons, { name: "Buttons, no mark, end slot" });
export const AllThemes = allThemes(`${rows}${buttons}`);
