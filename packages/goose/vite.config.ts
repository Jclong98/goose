import { relative } from "node:path";
import { fileURLToPath, URL } from "node:url";

import tailwindcss from "@tailwindcss/postcss";
import tailwindcssVite from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { webdriverio } from "@vitest/browser-webdriverio";
import Vue from "unplugin-vue/rolldown";
import vueDevTools from "vite-plugin-vue-devtools";
import { defineConfig } from "vite-plus";

const resolvePath = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  // Vite plugins for Vitest (and any `vp dev` against this package).
  plugins: [vue(), vueDevTools(), tailwindcssVite()],
  resolve: {
    alias: {
      "@": resolvePath("./src"),
    },
  },

  // `vp pack` (tsdown) builds the publishable library. Peers
  // (vue, vue-router, @vueuse/core, unimport) are external by default
  // because they are listed in peerDependencies.
  pack: {
    entry: {
      goose: resolvePath("./src/index.ts"),
      components: resolvePath("./src/components/index.ts"),
      composables: resolvePath("./src/composables/index.ts"),
      directives: resolvePath("./src/directives/index.ts"),
      integrations: resolvePath("./src/integrations/index.ts"),
    },
    format: ["esm"],
    platform: "neutral",
    deps: {
      neverBundle: [/^node:/],
    },
    plugins: [Vue({ isProduction: true })],
    // Tailwind v4 is CSS-first; tsdown's CSS pipeline is Lightning CSS by
    // default, so route it through PostCSS with @tailwindcss/postcss instead
    // of the dev-server-only @tailwindcss/vite plugin.
    css: {
      // Single stylesheet for all entries, matching the `./style.css` export.
      fileName: "goose.css",
      transformer: "postcss",
      postcss: { plugins: [tailwindcss()] },
    },
    dts: {
      generator: "tsc",
      vue: true,
      tsconfig: "./tsconfig.app.json",
    },
    copy: [
      { from: "src/assets/tw-theme.css", to: "dist" },
      {
        // Opt-in font CSS: copied verbatim (not processed by tsdown) so the
        // @font-face urls stay relative instead of being inlined as base64.
        from: "src/assets/fonts.css",
        to: "dist",
      },
      {
        // Preserve the `Rubik/…` layout below `src/assets/fonts/` so the
        // relative urls in fonts.css keep resolving.
        from: "src/assets/fonts/**/*",
        to: "dist/fonts",
        flatten: true,
        rename: (_name, _extension, fullPath) =>
          relative(resolvePath("./src/assets/fonts"), fullPath),
      },
    ],
  },

  test: {
    projects: [
      // Unit tests
      {
        test: {
          name: "unit",
          globals: true,
          environment: "jsdom",
          include: ["src/**/*.{spec,test}.ts"],
          exclude: ["src/**/*.b.{spec,test}.ts"],
        },
      },

      // Browser tests
      {
        test: {
          name: "browser",
          include: ["src/**/*.b.{spec,test}.ts"],
          globals: true,
          browser: {
            enabled: true,
            provider: webdriverio(),
            instances: [{ browser: "chrome" }],
            headless: true,
          },
        },
      },
    ],
  },
});
