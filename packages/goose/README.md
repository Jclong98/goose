# @jclong98/goose

**Goose** is a library of Vue 3 components, composables, and directives that
leans heavily into modern HTML and CSS.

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

Peer dependencies:

| Package        | Version   | Needed for                         |
| -------------- | --------- | ---------------------------------- |
| `vue`          | `^3.5.31` | Everything                         |
| `@vueuse/core` | `^15.0.0` | Composables like `useHighlight`    |
| `vue-router`   | `^5.0.4`  | Only if you use the `GLink` button |
| `unimport`     | `^6.0.2`  | Only if you use `GooseAutoImports` |

## Usage

### Styles

Import Goose's styles in your app entry CSS (order matters — Goose's theme
and fonts come before Tailwind so utilities can override them):

```css
@import "@jclong98/goose/style.css";
@import "@jclong98/goose/fonts.css";
@import "@jclong98/goose/tw-theme.css";
@import "tailwindcss";
```

`fonts.css` (the Rubik font family) and `tw-theme.css` are optional.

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

## Exports

| Subpath                        | Contents                                                       |
| ------------------------------ | -------------------------------------------------------------- |
| `@jclong98/goose`              | Components, composables, directives, and integrations          |
| `@jclong98/goose/components`   | Components only                                                |
| `@jclong98/goose/composables`  | Composables only                                               |
| `@jclong98/goose/directives`   | Directives only                                                |
| `@jclong98/goose/integrations` | Auto-import helpers for `unplugin-vue-components` / `unimport` |
| `@jclong98/goose/style.css`    | Component styles and Goose's Tailwind base styles              |
| `@jclong98/goose/tw-theme.css` | Goose's Tailwind v4 theme tokens (optional)                    |
| `@jclong98/goose/fonts.css`    | Rubik `@font-face` declarations (optional)                     |

## Development

This package lives in the [goose monorepo](https://github.com/Jclong98/goose)
and is built with Vite in [library mode](https://vite.dev/guide/build#library-mode).
From the repo root:

```sh
vp install                        # install workspace dependencies
vp -C packages/goose run build    # type-check, then build to dist/
vp -C packages/goose run test     # unit (jsdom) + browser (webdriverio) tests
vp -C packages/goose run type-check
```

Tests live next to the code: `*.spec.ts` runs in jsdom, `*.b.spec.ts` runs in
a real browser. See the [docs source](https://github.com/Jclong98/goose/tree/main/packages/docs)
for usage examples.

## License

ISC
