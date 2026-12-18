/// <reference types="vite/client" />

declare module "virtual:goose-docs-examples" {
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

  export const docsExamples: DocsExample[];
  export const skippedDocsExamples: { slug: string; reason: string }[];
}

declare module "*.vue" {
  import type { DefineComponent } from "vue";
  const component: DefineComponent<{}, {}, any>;
  export default component;
}
