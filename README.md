# Goose UI ![NPM Version](https://img.shields.io/npm/v/%40jclong98%2Fgoose) [![build status](https://github.com/Jclong98/goose/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Jclong98/goose/actions/workflows/ci.yml)

**Goose** is a library of Vue 3 components, composables, and directives that leans heavily into modern html and css.

## Features

- 🧩 **Components**: Buttons, Dialogs, Drawers, Popovers, Segmented Controls, Selects, Tables, Timelines, and more
- 🪝 **Composables**: Useful Vue composables like `useHighlight` and `useUniqueId`
- 🏷️ **Directives**: Directives such as `v-focus`
- 🎨 **Theming**: Includes core and Tailwind-compatible theme CSS
- 🛠️ **TypeScript**: Full type support for all exports
- 📦 **Tree-shakable**: Import only what you need

## Installation

```sh
pnpm add @jclong98/goose
```

### Example project scaffolding

[This project](https://github.com/Jclong98/goose-starter) shows how to import `@jclong98/goose` components and styles

```sh
vp create github:@jclong98/goose-starter
```

## Usage

### Import Individual Components

```ts
import { GButton, GDialog } from "@jclong98/goose";
```

### Use Composables

```ts
import { useHighlight } from "@jclong98/goose/composables";
const { highlighted } = useHighlight("text");
```

### Use Directives

```ts
import { createApp } from "vue";
import { Focus } from "@jclong98/goose/directives";

const app = createApp();
app.directive("focus", Focus);
```

### Auto Import Components

```ts
// vite.config.ts
import { defineConfig } from "vite";
import Components from "unplugin-vue-components/vite";
import { GooseVueComponentsResolver } from "@jclong98/goose/integrations";

export default defineConfig({
  plugins: [
    // https://github.com/unplugin/unplugin-vue-components
    Components({
      resolvers: [GooseVueComponentsResolver],
    }),
  ],
});
```

### Auto Import Composables and Directives

```ts
// vite.config.ts
import { defineConfig } from "vite";
import AutoImport from "unplugin-auto-import/vite";

import { GooseAutoImports } from "@jclong98/goose/integrations";

export default defineConfig({
  plugins: [
    // https://github.com/unplugin/unplugin-auto-import
    AutoImport({
      imports: [GooseAutoImports],
    }),
  ],
});
```

## Development

This is a Vite+ monorepo. The root `vite.config.ts` only owns shared
lint/format/check settings and cross-package tasks; each package keeps its
own `vite.config.ts`.

- `packages/goose` — the publishable `@jclong98/goose` library (built with `vp pack`)
- `packages/dev` — dev harness, aliased straight at `packages/goose/src`
- `packages/playground` — standalone SFC playground (against the published package)
- `packages/docs` — VitePress docs

```sh
vp check                # Format, lint, and type-check (also run on staged files)
vp run dev              # Start the dev harness (packages/dev)
vp run -r test          # Run tests in every package (unit: *.spec.ts, browser: *.b.spec.ts)
vp run -r build         # Build every package; vp -C packages/goose build packs the library
vp run -r type-check    # Type-check every package
vp fmt                  # Format code
vp lint                 # Lint with type-aware rules
vp run docs:dev         # Start the VitePress docs dev server
```

### Playground

`packages/playground/` is a standalone Vite app (modeled on Vue's SFC playground) for trying out
`@jclong98/goose` in the browser. The preview compiles SFCs in a sandboxed iframe against
the **published** package from esm.sh.

Examples come from `packages/docs/`: a Vite plugin rewrites the demo components' imports onto the
published package and serves them in the playground's dropdown. Docs pages link to the
playground with the demo source embedded as the same serialized state the Share button
puts in `location.hash`, so a link opens the playground with the demo loaded.

```sh
vp run playground:dev     # dev server
vp run playground:build   # production build
vp run playground:preview # preview the production build
```

## Releasing

Releases are published automatically to npm by GitHub Actions when a `vX.Y.Z` tag is pushed from `main`. The tag must match the `version` in `packages/goose/package.json`; the workflow verifies this, then checks linting and formatting, then publishes.

```sh
pnpm --filter @jclong98/goose version patch  # Bump version, commit, and tag vX.Y.Z
git push origin main v0.0.7 # Push the tag to trigger the publish
```

Use `pnpm version minor` or `major` as needed, and watch the run under the repo's [Actions](https://github.com/Jclong98/goose/actions) tab.

## License

ISC
