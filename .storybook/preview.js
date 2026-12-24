import "../dist/fonts/commons.css";
import "../dist/fonts/portfolio.css";
import "../dist/fonts/hand.css";
import "../dist/tokens.css";
import "../dist/base.css";
import "../dist/components.css";
import "../stories/generated/scoped-themes.css";
import "../dist/scoped/riftbound.css";
import "../dist/scoped/portfolio.css";
import "../dist/scoped/table.css";
import "../dist/scoped/playing-card.css";
import "../dist/optin/playcard.css";
import "./preview.css";
import commons from "../dist/themes/commons.css?inline";
import portfolio from "../dist/themes/portfolio.css?inline";
import cardlens from "../dist/themes/cardlens.css?inline";
import riftbound from "../dist/themes/riftbound.css?inline";

const THEMES = { commons, portfolio, cardlens, riftbound };

/** One site theme on :root at a time (as on a real site), plus light / dark / system. */
function apply(theme, mode) {
  let style = document.getElementById("ds-theme");
  if (!style) {
    style = document.createElement("style");
    style.id = "ds-theme";
    document.head.append(style);
  }
  const css = THEMES[theme] ?? THEMES.commons;
  if (style.textContent !== css) style.textContent = css;
  const root = document.documentElement;
  if (mode === "light" || mode === "dark") root.setAttribute("data-theme", mode);
  else root.removeAttribute("data-theme");
}

/** @type {import("@storybook/html-vite").Preview} */
const preview = {
  globalTypes: {
    dsTheme: {
      description: "Site theme",
      toolbar: {
        title: "Theme",
        icon: "paintbrush",
        items: [
          { value: "commons", title: "Commons (Ops, NFC controls)" },
          { value: "portfolio", title: "Portfolio" },
          { value: "cardlens", title: "CardLens (dark only)" },
          { value: "riftbound", title: "Riftbound (dark only)" },
        ],
        dynamicTitle: true,
      },
    },
    mode: {
      description: "Light or dark",
      toolbar: {
        title: "Mode",
        icon: "mirror",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
          { value: "system", title: "System" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { dsTheme: "commons", mode: "light" },
  decorators: [
    (story, context) => {
      apply(context.globals.dsTheme, context.globals.mode);
      return story();
    },
  ],
  parameters: {
    layout: "padded",
    a11y: { test: "error" },
    viewport: {
      options: {
        phone: { name: "Phone 390", styles: { width: "390px", height: "844px" }, type: "mobile" },
        desktop: { name: "Desktop 1440", styles: { width: "1440px", height: "900px" }, type: "desktop" },
      },
    },
  },
};

export default preview;
