export interface Example {
  /** URL-safe identifier. */
  name: string;
  /** Human-readable label shown in the dropdown. */
  label: string;
  /** File contents keyed by path relative to the playground's `src/`. */
  files: Record<string, string>;
}

const LABELS: Record<string, string> = {
  button: "Button",
  card: "Card",
  dialog: "Dialog",
  "dialog-form": "Dialog Form (useDialogForm)",
  drawer: "Drawer",
  focus: "Directive: v-focus",
  graph: "Graph",
  highlight: "Composable: useHighlight",
  popover: "Popover",
  select: "Select",
  "segmented-control": "Segmented Control",
  table: "Table (multi-file)",
  tabs: "Tabs",
  timeline: "Timeline",
  toast: "Composable: useToast",
  "unique-id": "Composable: useUniqueId",
};

const modules = import.meta.glob("./examples/*/files/**/*", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function buildExamples(): Example[] {
  const grouped = new Map<string, Record<string, string>>();
  for (const [path, code] of Object.entries(modules)) {
    // Glob keys look like "./examples/<name>/files/<file>" (dev: "/src/...");
    // match on the stable "examples/<name>/files/" part.
    const match = path.match(/examples\/([^/]+)\/files\/(.+)$/);
    if (!match) continue;
    const [, name, file] = match;
    let files = grouped.get(name);
    if (!files) grouped.set(name, (files = {}));
    files[file] = code;
  }
  return [...grouped.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, files]) => ({
      name,
      label: LABELS[name] ?? name,
      files,
    }));
}

export const examples: Example[] = buildExamples();
