import { existsSync } from "node:fs";
import { join } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import Components from "unplugin-vue-components/vite";
import { defineConfig } from "vitepress";
import { componentMetaPlugin } from "./plugins/component-meta-plugin";
import { fixCssLayerOrder } from "./plugins/css-layer-order";
import { exampleWrapperPlugin } from "./plugins/example-wrapper-plugin";

/**
 * Resolve a path inside a sibling `packages/*` package. `import.meta.url`
 * is unreliable here: VitePress bundles this config into
 * `node_modules/.vite-temp/`, so relative URLs resolve against the temp
 * file instead of this source file. `process.cwd()` is the package dir
 * when run via `vp -C packages/docs` / root tasks, or the repo root for
 * a manual `vitepress build packages/docs`.
 */
function workspacePath(...parts: string[]): string {
  const candidates = [
    join(process.cwd(), "..", ...parts),
    join(process.cwd(), "packages", ...parts),
  ];
  return candidates.find((candidate) => existsSync(candidate)) ?? candidates[0];
}

const srcDir = workspacePath("goose", "src");
const docsDir = process.cwd().endsWith("packages/docs")
  ? process.cwd()
  : join(process.cwd(), "packages", "docs");
const componentsDir = workspacePath("goose", "src", "components");
const tsConfigPath = workspacePath("goose", "tsconfig.app.json");

// Base URL of the Goose Playground for the per-demo "Open in Playground"
// buttons. Defaults to the local dev server in `vitepress dev`; set
// GOOSE_PLAYGROUND_URL for deployed docs. Kept as a separate typed object
// because VitePress's DefaultTheme type has no such key yet.
const playgroundThemeConfig: { playgroundUrl?: string } = {
  playgroundUrl:
    process.env.GOOSE_PLAYGROUND_URL ??
    (process.argv.slice(2).includes("dev") ? "http://localhost:5199" : undefined),
};

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Goose UI",
  description: "Goose UI docs",
  buildEnd: fixCssLayerOrder,
  vite: {
    // Pin the dev port alongside the playground's (5199): `docs:dev`
    // starts both in parallel, and a drifted docs port breaks the
    // expected http://localhost:5173 URL.
    server: { port: 5173, strictPort: true },
    resolve: {
      alias: {
        "@": srcDir,
        "@docs": docsDir,
      },
    },
    plugins: [
      Components({
        dirs: [componentsDir],
        include: [/\.(vue|md)($|\?)/],
      }),
      tailwindcss(),
      exampleWrapperPlugin(),
      componentMetaPlugin(tsConfigPath, srcDir),
    ],
  },
  themeConfig: {
    // Base URL of the Goose Playground for the per-demo "Open in
    // Playground" buttons. Defaults to the local dev server in `vitepress dev`;
    // set GOOSE_PLAYGROUND_URL for deployed docs. Spread (rather than inlined)
    // because VitePress's DefaultTheme type has no such key yet.
    ...playgroundThemeConfig,

    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: "Guide", link: "/guide/index" },
      { text: "Components", link: "/components/button/index" },
      { text: "Composables", link: "/composables/use-highlight/index" },
      { text: "Directives", link: "/directives/focus/index" },
    ],

    sidebar: {
      "/guide/": [
        {
          text: "Guide",
          items: [
            { text: "Getting Started", link: "/guide/index" },
            { text: "Auto Imports", link: "/guide/auto-imports" },
          ],
        },
      ],
      "/": [
        {
          text: "Components",
          items: [
            { text: "GButton", link: "/components/button/index" },
            { text: "GCard", link: "/components/card/index" },
            { text: "GDialog", link: "/components/dialog/index" },
            { text: "GDrawer", link: "/components/drawer/index" },
            { text: "GGraph", link: "/components/graph/index" },
            { text: "GNumber", link: "/components/number/index" },
            { text: "GPopover", link: "/components/popover/index" },
            { text: "GSegmentedControl", link: "/components/segmented-control/index" },
            { text: "GSelect", link: "/components/select/index" },
            { text: "GTable", link: "/components/table/index" },
            { text: "GTabs", link: "/components/tabs/index" },
            { text: "GTimeline", link: "/components/timeline/index" },
          ],
        },
        {
          text: "Composables",
          items: [
            { text: "useDialogForm", link: "/composables/use-dialog-form/index" },
            { text: "useHighlight", link: "/composables/use-highlight/index" },
            { text: "useMultiplier", link: "/composables/use-multiplier/index" },
            { text: "useToast", link: "/composables/use-toast/index" },
            { text: "useUniqueId", link: "/composables/use-unique-id/index" },
          ],
        },
        {
          text: "Directives",
          items: [{ text: "v-focus", link: "/directives/focus/index" }],
        },
      ],
    },

    socialLinks: [{ icon: "github", link: "https://github.com/jclong98/goose" }],
    editLink: {
      pattern: "https://github.com/jclong98/goose/edit/main/packages/docs/:path",
    },
  },
});
