import { allThemes, story } from "./_lib.js";

export default { title: "Components/App shell", parameters: { layout: "fullscreen" } };

const shell = `<div class="ui-shell">
  <header class="ui-header" data-scrolled>
    <div class="ui-header__inner">
      <div class="ui-header__bar">
        <a class="ui-header__pill" href="#/">← Commons</a>
        <div class="ui-header__end"><span class="ui-badge">Private</span></div>
      </div>
      <h1 class="ui-header__title">Units</h1>
    </div>
  </header>
  <main class="ui-column">
    <p class="ui-shell__lede">Convert lengths, weights and temperatures.</p>
    <p class="ui-needs-api" role="status">Connect to use this.</p>
  </main>
</div>`;

export const Page = story(shell);
export const AllThemes = allThemes(shell.replace('class="ui-header"', 'class="ui-header" style="position: static"'));
