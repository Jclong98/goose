/**
 * Docs demo sources use `@/...` aliases that only exist inside the docs and
 * goose repos. The playground sandbox runs against the published package, so
 * the specifiers have to be rewritten before a demo can run there.
 *
 * Shared with the docs site, which mints pre-filled playground URLs from the
 * same transformed sources.
 */

/**
 * Rewrite docs import specifiers to the published package, or explain why the
 * source cannot run in the sandbox.
 */
export function transformDocsSource(code: string): { code: string } | { skip: string } {
  // GNumber exists in the repo but not in the published builds the sandbox loads.
  if (/@\/components\/GNumber/.test(code)) {
    return { skip: "imports @/components/GNumber, which is not published" };
  }
  const REWRITES: [RegExp, string][] = [
    [/from\s+(["'])@\/components(?:\/[^"']*)?\1/g, 'from "@jclong98/goose/components"'],
    [/from\s+(["'])@\/composables(?:\/[^"']*)?\1/g, 'from "@jclong98/goose/composables"'],
    [/from\s+(["'])@\/directives(?:\/[^"']*)?\1/g, 'from "@jclong98/goose/directives"'],
  ];
  let out = code;
  for (const [pattern, replacement] of REWRITES) out = out.replace(pattern, replacement);
  if (/from\s+["']@\//.test(out)) {
    return { skip: "has an unmapped @/ import" };
  }
  return { code: out };
}
