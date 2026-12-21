import type { ImportMap } from "@vue/repl";

const GOOSE_PACKAGE = "@jclong98/goose";

/**
 * Peer dependencies externalized by esm.sh. They are resolved through the
 * sandbox's import map instead of being bundled, so the sandbox runs against
 * a single shared Vue instance.
 */
const GOOSE_EXTERNALS = "vue,vue-router,@vueuse/core,unimport";

/** Import map entries for the externalized peers, all sharing one Vue. */
const PEER_IMPORTS: Record<string, string> = {
  "@vueuse/core": "https://esm.sh/@vueuse/core@15?external=vue",
  "vue-router": "https://esm.sh/vue-router@5?external=vue",
  unimport: "https://esm.sh/unimport@6",
};

function jsdelivrFile(file: string, version: string) {
  return `https://cdn.jsdelivr.net/npm/${GOOSE_PACKAGE}@${version}/dist/${file}`;
}

/**
 * A `data:` URL module that injects a stylesheet, so sandbox code can write
 * `import "@jclong98/goose/style.css"` and have it work like a real bundler.
 */
function cssImportShim(file: string, version: string) {
  const code = [
    "const link = document.createElement('link');",
    "link.rel = 'stylesheet';",
    `link.href = ${JSON.stringify(jsdelivrFile(file, version))};`,
    "document.head.appendChild(link);",
    "export default {};",
  ].join("");
  return `data:text/javascript,${encodeURIComponent(code)}`;
}

/**
 * Import map entries that let sandboxed code import the published
 * `@jclong98/goose` package from esm.sh.
 */
export function gooseImportMap(version: string): ImportMap {
  const base = `https://esm.sh/${GOOSE_PACKAGE}@${version}`;
  const external = `?external=${GOOSE_EXTERNALS}`;
  return {
    imports: {
      [GOOSE_PACKAGE]: `${base}${external}`,
      [`${GOOSE_PACKAGE}/components`]: `${base}/components${external}`,
      [`${GOOSE_PACKAGE}/composables`]: `${base}/composables${external}`,
      [`${GOOSE_PACKAGE}/directives`]: `${base}/directives${external}`,
      [`${GOOSE_PACKAGE}/integrations`]: `${base}/integrations${external}`,
      [`${GOOSE_PACKAGE}/style.css`]: cssImportShim("goose.css", version),
      [`${GOOSE_PACKAGE}/fonts.css`]: cssImportShim("fonts.css", version),
      ...PEER_IMPORTS,
    },
  };
}

export interface GooseVersions {
  /** Version behind the `latest` dist-tag. */
  latest: string;
  /** All published stable versions, oldest first. */
  versions: string[];
}

/** Fetch published versions of the goose package from the npm registry. */
export async function fetchGooseVersions(): Promise<GooseVersions> {
  const response = await fetch("https://registry.npmjs.org/@jclong98%2fgoose");
  if (!response.ok) {
    throw new Error(`npm registry responded with ${response.status}`);
  }
  const data = await response.json();
  const versions: string[] = Object.keys(data.versions ?? {}).filter(
    (version) => !version.includes("-"),
  );
  return {
    latest: data["dist-tags"]?.latest ?? versions.at(-1) ?? "",
    versions,
  };
}
