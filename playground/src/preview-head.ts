/**
 * Extra `<head>` content injected into the sandbox preview iframe:
 * goose styles, the Tailwind v4 browser runtime (so examples can use utility
 * classes), and a class-based `dark:` variant matching the theme toggle.
 *
 * Kept out of SFCs on purpose: the literal `</script>` sequence inside the
 * template string would terminate a `<script>` block if this lived in a .vue
 * file (and formatters may unescape it anyway).
 */
export function previewHeadHTML(gooseVersion: string): string {
  const closeScript = "</" + "script>";
  return [
    // Declare Tailwind v4's canonical cascade-layer order BEFORE goose.css
    // loads. Layer order is fixed by first declaration, and the browser
    // runtime injects its own statement only at runtime (after static links);
    // without this, goose's `@layer components` would lose to preflight's
    // `@layer base` button/form resets (e.g. interactive GCard buttons).
    `<style>@layer theme, base, components, utilities;</style>`,
    `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@jclong98/goose@${gooseVersion}/dist/goose.css" />`,
    `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@jclong98/goose@${gooseVersion}/dist/fonts.css" />`,
    // Docs demos style themselves with VitePress theme tokens; map the few
    // they use onto goose's mode-aware surface tokens.
    `<style>:root{--vp-c-bg:var(--color-surface-1);--vp-c-divider:var(--color-border-surface-1)}</style>`,
    `<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4">${closeScript}`,
    `<style type="text/tailwindcss">@custom-variant dark (&:where(.dark, .dark *));</style>`,
  ].join("\n");
}
