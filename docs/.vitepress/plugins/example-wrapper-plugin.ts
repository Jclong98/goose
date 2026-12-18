import { existsSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { deflateSync } from "node:zlib";
import type { Plugin } from "vite";
import { transformDocsSource } from "../../../playground/vite/docs-examples-plugin";
import { githubBlobUrl } from "./github";

/** Matches `import Name from './Relative/Path.vue'` inside a markdown file. */
const VUE_IMPORT_RE = /import\s+(\w+)\s+from\s+'(\.\/[^']+\.vue)'/g;

/** Matches a fenced code block (```...```), used to skip over code samples. */
const FENCE_RE = /(```[\s\S]*?```)/g;

/**
 * Wraps every `<!-- example -->`-marked component tag in a `<ClientOnly>` +
 * `<ExampleWrapper>` so the docs page shows a live demo, a collapsible code
 * block, and a link to the component's source on GitHub.
 *
 * Input:
 *
 *     <!-- example -->
 *     <BasicUsage class="vp-raw" />
 *
 * Output:
 *
 *     <ClientOnly>
 *     <ExampleWrapper source-url="https://github.com/.../BasicUsage.vue">
 *     <BasicUsage class="vp-raw" />
 *     <template #code>
 *
 *     ```vue
 *     ...component source...
 *     ```
 *     </template>
 *     </ExampleWrapper>
 *     </ClientOnly>
 */
export function exampleWrapperPlugin(): Plugin {
  return {
    name: "goose-example-wrapper",
    enforce: "pre",
    transform(code, id) {
      if (!id.endsWith(".md")) return null;

      // Resolve the git root from the markdown file's own directory so the
      // GitHub source links are correct regardless of the process cwd.
      const mdDir = dirname(id);
      const examples = collectExamples(code, mdDir, findRepoRoot(mdDir));
      if (examples.size === 0) return null;

      // Split into alternating prose / fenced-code chunks so example markers
      // inside code samples are never touched. Odd indexes are code fences.
      return code
        .split(FENCE_RE)
        .map((chunk, index) => (index % 2 === 1 ? chunk : wrapExamples(chunk, examples)))
        .join("");
    },
  };
}

/** An example tag to wrap: the component plus everything needed to render it. */
interface Example {
  /** Component tag name, e.g. `BasicUsage`. */
  name: string;
  /** Raw source of the component's `.vue` file, shown in the code block. */
  source: string;
  /** GitHub blob URL for the component file, linked from the wrapper. */
  sourceUrl: string;
  /** Pre-filled playground state (the `#`-payload without the `#`), or undefined. */
  playgroundState?: string;
}

/**
 * Serialize demo files into the payload format @vue/repl's store uses for
 * `location.hash` (`#` + base64 of zlib-compressed JSON), so a docs link
 * opens the playground with the example loaded, exactly like the Share
 * button. `atou` sniffs the zlib header, so Node's deflateSync is compatible.
 */
function playgroundStateFor(files: Record<string, string>): string {
  return deflateSync(Buffer.from(JSON.stringify(files), "utf8"), { level: 9 }).toString("base64");
}

/**
 * Finds every locally-imported `.vue` component used in `code` and pairs it
 * with its source and GitHub URL. Components that are imported but never used
 * as an example are skipped (and never read from disk).
 */
function collectExamples(code: string, mdDir: string, repoRoot: string): Map<string, Example> {
  const examples = new Map<string, Example>();

  VUE_IMPORT_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = VUE_IMPORT_RE.exec(code)) !== null) {
    const [, name, relPath] = match;
    if (!name || !relPath) continue;

    // Only wrap tags that are actually marked as examples.
    const tagRe = new RegExp(`<!-- example -->\\s*<${name}[\\s/>]`);
    if (!tagRe.test(code)) continue;

    const filePath = resolve(mdDir, relPath);
    const source = readFileSync(filePath, "utf-8").trim();
    const transformed = transformDocsSource(source);
    examples.set(name, {
      name,
      source,
      sourceUrl: githubBlobUrl(relative(repoRoot, filePath)),
      playgroundState:
        "code" in transformed ? playgroundStateFor({ "App.vue": transformed.code }) : undefined,
    });
  }

  return examples;
}

/**
 * Replaces every `<!-- example -->\n<Name ... />` tag in a prose chunk with
 * its `<ClientOnly>`-wrapped counterpart. Chunks with no examples are
 * returned unchanged.
 */
function wrapExamples(chunk: string, examples: Map<string, Example>): string {
  for (const example of examples.values()) {
    // The attrs group requires whitespace (or an immediate `/>`) after the
    // tag name, so a longer tag like `<BasicUsageCard />` never matches a
    // `BasicUsage` pattern.
    const tagRe = new RegExp(`<!-- example -->\\s*<${example.name}((?:\\s[^>]*)?)\\s*/>`, "g");
    chunk = chunk.replace(tagRe, (_, attrs: string) => renderWrapper(example, attrs));
  }
  return chunk;
}

/** Builds the replacement markup for a single example tag. */
function renderWrapper(example: Example, attrs: string): string {
  // `attrs` is the raw capture between the tag name and `/>`: either empty,
  // a bare space (no attributes), or ` attr="value" ` with surrounding
  // whitespace. Re-emitting it with a single leading space (when non-empty)
  // reproduces the original tag formatting, including its quirks.
  const stateAttr = example.playgroundState ? ` playground-state="${example.playgroundState}"` : "";
  return [
    "<ClientOnly>",
    `<ExampleWrapper source-url="${example.sourceUrl}"${stateAttr}>`,
    `<${example.name}${attrs ? ` ${attrs.trim()}` : ""} />`,
    "<template #code>",
    "",
    "```vue",
    example.source,
    "```",
    "</template>",
    "</ExampleWrapper>",
    "</ClientOnly>",
  ].join("\n");
}

/**
 * Walks up from `start` to find the git repo root (the directory containing
 * `.git`), falling back to `start` if none is found.
 */
function findRepoRoot(start: string): string {
  let dir = start;
  while (!existsSync(join(dir, ".git"))) {
    const parent = dirname(dir);
    if (parent === dir) return start; // reached filesystem root
    dir = parent;
  }
  return dir;
}
