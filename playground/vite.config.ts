import { fileURLToPath, URL } from "node:url";

import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite-plus";

import { docsExamplesPlugin } from "./vite/docs-examples-plugin";

export default defineConfig({
  plugins: [vue(), docsExamplesPlugin()],
  optimizeDeps: {
    // @vue/repl relies on Vite's `?worker` handling for Monaco's web workers
    // and must not be pre-bundled.
    exclude: ["@vue/repl"],
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
