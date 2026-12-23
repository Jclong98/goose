import { defineConfig } from "vite-plus";

export default defineConfig({
  defaultPackage: {
    dev: "./packages/dev",
    build: "./packages/goose",
  },

  staged: {
    "*": "vp check --fix",
  },

  fmt: {
    sortTailwindcss: {},
    semi: true,
  },

  lint: {
    // Sandbox examples target the published CDN package and are verified by
    // E2E instead; they can't type-check against repo sources.
    ignorePatterns: ["packages/playground/src/examples/**"],
    plugins: ["eslint", "typescript", "vue", "import", "oxc", "unicorn"],
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
    },
    options: {
      typeAware: true,
      typeCheck: true,
    },
    jsPlugins: [
      {
        name: "vite-plus",
        specifier: "vite-plus/oxlint-plugin",
      },
    ],
  },

  run: {
    tasks: {
      // Cross-package conveniences. Run every package's own script with
      // `vp run -r <name>` (e.g. `vp run -r build`, `vp run -r test`).
      dev: { command: "vp -C packages/dev dev", cache: false },
      // Also start the playground: the docs' "Open in Playground" buttons
      // link to its dev server (http://localhost:5199), so docs-only
      // leaves those links dead. `--parallel` runs both `dev` scripts
      // together; each package pins its own port (see the packages' configs).
      "docs:dev": {
        command:
          "vp run --parallel --fail-if-no-match --filter ./packages/docs --filter ./packages/playground dev",
        cache: false,
      },
      "docs:build": { command: "vp -C packages/docs run build" },
      "docs:preview": { command: "vp -C packages/docs run preview", cache: false },
      "playground:dev": { command: "vp -C packages/playground dev", cache: false },
      "playground:build": { command: "vp -C packages/playground build" },
      "playground:preview": { command: "vp -C packages/playground preview", cache: false },
    },
  },
});
