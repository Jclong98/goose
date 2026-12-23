import { fileURLToPath, URL } from "node:url";

import tailwindcssVite from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { webdriverio } from "@vitest/browser-webdriverio";
import dts from "vite-plugin-dts";
import { viteStaticCopy } from "vite-plugin-static-copy";
import vueDevTools from "vite-plugin-vue-devtools";
import { defineConfig } from "vite-plus";

const resolvePath = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    tailwindcssVite(),
    dts({
      entryRoot: resolvePath("./src"),
      tsconfigPath: "./tsconfig.app.json",
      outDirs: "dist",
      processor: "vue",
      cleanVueFileName: true,
      exclude: ["**/*.spec.ts", "**/*.b.spec.ts"],
    }),
    viteStaticCopy({
      targets: [
        { src: "src/assets/fonts.css", dest: ".", rename: { stripBase: true } },
        { src: "src/assets/tw-theme.css", dest: ".", rename: { stripBase: true } },
        { src: "src/assets/fonts/**/*", dest: "fonts", rename: { stripBase: 3 } },
      ],
    }),
  ],
  resolve: {
    alias: {
      "@": resolvePath("./src"),
    },
  },

  build: {
    lib: {
      entry: {
        goose: resolvePath("./src/index.ts"),
        components: resolvePath("./src/components/index.ts"),
        composables: resolvePath("./src/composables/index.ts"),
        directives: resolvePath("./src/directives/index.ts"),
        integrations: resolvePath("./src/integrations/index.ts"),
      },
      formats: ["es"],
      cssFileName: "goose",
    },
    cssCodeSplit: false,
    rolldownOptions: {
      external: [
        // Keep in sync with `peerDependencies` in package.json.
        "vue",
        "vue-router",
        "@vueuse/core",
        "unimport",
        /^node:/,
      ],
    },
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
