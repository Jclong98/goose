import { fileURLToPath, URL } from "node:url";

import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite-plus";

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  optimizeDeps: {
    // @vue/repl relies on Vite's `?worker` handling for Monaco's web workers
    // and must not be pre-bundled.
    exclude: ["@vue/repl"],
  },
  resolve: {
    // Alias entries match in order, so goose's internal `@/composables`
    // imports (which mean packages/goose/src) must precede the playground's
    // own `@` alias.
    alias: [
      {
        find: "@/composables",
        replacement: fileURLToPath(new URL("../goose/src/composables", import.meta.url)),
      },
      {
        find: "@/directives",
        replacement: fileURLToPath(new URL("../goose/src/directives", import.meta.url)),
      },
      { find: "@", replacement: fileURLToPath(new URL("./src", import.meta.url)) },
      // Develop the host shell directly against the library sources, like
      // packages/dev and packages/docs, so it always dogfoods the current
      // components. (The REPL sandbox still loads the published package.)
      {
        find: "@goose",
        replacement: fileURLToPath(new URL("../goose/src", import.meta.url)),
      },
    ],
  },
});
