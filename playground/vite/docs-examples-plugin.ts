import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";

const VIRTUAL_ID = "virtual:goose-docs-examples";
const RESOLVED_ID = `\0${VIRTUAL_ID}`;

const PLAYGROUND_DIR = dirname(dirname(fileURLToPath(import.meta.url)));
const DOCS_DIR = join(PLAYGROUND_DIR, "..", "docs");

/** Top-level docs directories that contain runnable demo components. */
const SECTIONS = ["components", "composables", "directives"];

export interface DocsExample {
  /** Stable identifier, e.g. `components/button/BasicUsage`. */
  slug: string;
  /** Dropdown group label, e.g. `Button` or `useToast`. */
  group: string;
  /** Dropdown option label, e.g. `Basic Usage`. */
  name: string;
  /** File contents keyed by playground file name. */
  files: Record<string, string>;
}

interface SkippedExample {
  slug: string;
  reason: string;
}

/**
 * Rewrite docs import specifiers to the published package so demos run in the
 * sandbox against esm.sh. The package exports map has no wildcards, so deep
 * subpath imports (e.g. `@/composables/useToast`) collapse onto their barrel.
 */
const REWRITES: [RegExp, string][] = [
  [/from\s+(["'])@\/components(?:\/[^"']*)?\1/g, 'from "@jclong98/goose/components"'],
  [/from\s+(["'])@\/composables(?:\/[^"']*)?\1/g, 'from "@jclong98/goose/composables"'],
  [/from\s+(["'])@\/directives(?:\/[^"']*)?\1/g, 'from "@jclong98/goose/directives"'],
];

/**
 * Rewrite docs import specifiers to the published package, or explain why the
 * source cannot run in the sandbox. Shared with the docs site, which mints
 * pre-filled playground URLs from the same transformed sources.
 */
export function transformDocsSource(code: string): { code: string } | { skip: string } {
  // GNumber exists in the repo but not in the published builds the sandbox loads.
  if (/@\/components\/GNumber/.test(code)) {
    return { skip: "imports @/components/GNumber, which is not published" };
  }
  let out = code;
  for (const [pattern, replacement] of REWRITES) out = out.replace(pattern, replacement);
  if (/from\s+["']@\//.test(out)) {
    return { skip: "has an unmapped @/ import" };
  }
  return { code: out };
}

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** `use-dialog-form` -> `useDialogForm`, `button` -> `Button`. */
function groupLabel(segment: string): string {
  const parts = segment.split(/[-_]/);
  if (parts[0] === "use") return parts.map(capitalize).join("");
  return capitalize(segment);
}

/** `BasicUsage` -> `Basic Usage`, `Sticky-Scrolling` -> `Sticky Scrolling`. */
function demoLabel(segment: string): string {
  return segment
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, capitalize)
    .trim();
}

function walkVueFiles(dir: string, into: string[]): void {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walkVueFiles(full, into);
    else if (entry.name.endsWith(".vue")) into.push(full);
  }
}

function scanDocs(): { examples: DocsExample[]; skipped: SkippedExample[] } {
  const examples: DocsExample[] = [];
  const skipped: SkippedExample[] = [];

  for (const section of SECTIONS) {
    const sectionDir = join(DOCS_DIR, section);
    const files: string[] = [];
    walkVueFiles(sectionDir, files);

    for (const file of files) {
      const rel = relative(DOCS_DIR, file).split(sep).join("/");
      const slug = rel.replace(/\.vue$/, "");
      const parts = slug.split("/");
      const result = transformDocsSource(readFileSync(file, "utf-8"));
      if ("skip" in result) {
        skipped.push({ slug, reason: result.skip });
        continue;
      }
      examples.push({
        slug,
        group: groupLabel(parts.length > 2 ? (parts[1] ?? section) : section),
        name: demoLabel(parts[parts.length - 1] ?? slug),
        files: { "App.vue": result.code },
      });
    }
  }

  examples.sort((a, b) => a.slug.localeCompare(b.slug));
  return { examples, skipped };
}

function generateModule(payload: { examples: DocsExample[]; skipped: SkippedExample[] }): string {
  return [
    `export const docsExamples = ${JSON.stringify(payload.examples)};`,
    `export const skippedDocsExamples = ${JSON.stringify(payload.skipped)};`,
    "",
  ].join("\n");
}

/**
 * Exposes the docs demo components as playground examples. The sources are
 * read from `docs/` at build time (and watched in dev), so the playground and
 * the docs site can never drift apart.
 */
export function docsExamplesPlugin(): Plugin {
  let cached: ReturnType<typeof scanDocs> | null = null;
  const scan = () => (cached ??= scanDocs());

  return {
    name: "goose-docs-examples",
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID;
      return null;
    },
    load(id) {
      if (id !== RESOLVED_ID) return null;
      const payload = scan();
      for (const { slug, reason } of payload.skipped) {
        this.warn(`skipping docs example ${slug}: ${reason}`);
      }
      return generateModule(payload);
    },
    configureServer(server) {
      server.watcher.add(DOCS_DIR);
      server.watcher.on("all", (_event, file) => {
        if (!file.startsWith(DOCS_DIR)) return;
        cached = null;
        server.ws.send({ type: "full-reload" });
      });
    },
  };
}
