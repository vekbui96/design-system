/**
 * The design system's own Storybook: every component in every theme, light and dark.
 * Plain HTML stories (@storybook/html-vite), styled only by the built dist/ files.
 * `npm run build-storybook` writes storybook-static/ with relative asset paths, so it
 * works from any folder, e.g. /components/design-system/ in the private component library.
 */
export default {
  framework: { name: "@storybook/html-vite", options: {} },
  stories: ["../stories/**/*.stories.js"],
  addons: ["@storybook/addon-a11y"],
  core: { disableTelemetry: true },
  viteFinal(config) {
    config.base = "./";
    return config;
  },
};
