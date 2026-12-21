import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { SiteConfig } from "vitepress";

/**
 * VitePress wraps its default theme styles in `@layer __vitepress_base` so
 * that site styles can override them, and Tailwind v4 emits
 * `@layer theme/base/components/utilities` (Goose component styles live in
 * `@layer components`). In the production build everything is bundled into a
 * single stylesheet, but the bundler drops the `@layer` order statement and
 * only reorders layer blocks partially — so `__vitepress_base` ends up
 * registered *after* `utilities` and `components`.
 *
 * Later cascade layers win regardless of specificity, so VitePress resets
 * (e.g. `button { background: transparent; border: 0; padding: 0 }`)
 * silently override Tailwind utilities and scoped component styles, and every
 * docs example renders unstyled.
 *
 * Browsers honor an `@layer` order statement even when the layer blocks
 * physically appear out of order, so prepending the canonical order to each
 * emitted stylesheet fixes the cascade.
 *
 * This runs as the VitePress `buildEnd` hook because the final CSS assets are
 * written after the underlying Vite build completes — a regular Vite plugin
 * hook (e.g. `closeBundle`) fires too early and its patch gets overwritten.
 */
const LAYER_ORDER = "@layer theme, base, __vitepress_base, components, utilities;\n";

export async function fixCssLayerOrder(siteConfig: SiteConfig): Promise<void> {
  const outDir = siteConfig.outDir as string;
  let patched = 0;
  for (const dir of [outDir, join(outDir, "assets")]) {
    let files: string[];
    try {
      files = readdirSync(dir);
    } catch {
      continue;
    }
    for (const file of files) {
      if (!file.endsWith(".css")) continue;
      const path = join(dir, file);
      const css = readFileSync(path, "utf8");
      // An `@layer` order statement looks like `@layer a, b;` — a layer
      // *block* looks like `@layer a{...}`, so match on the semicolon.
      if (!/^@layer [^;{]*;/.test(css)) {
        writeFileSync(path, LAYER_ORDER + css);
        patched++;
      }
    }
  }
  if (patched) {
    siteConfig.logger.info(`[css-layer-order] prepended layer order to ${patched} stylesheet(s)`);
  }
}
