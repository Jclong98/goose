<script setup lang="ts">
import { computed, onMounted, ref, watch, watchEffect } from "vue";
import { version as installedVueVersion } from "vue";
import { Repl, mergeImportMap, useStore, useVueImportMap } from "@vue/repl";
import Monaco from "@vue/repl/monaco-editor";

import { examples } from "./load-examples";
import { fetchGooseVersions, gooseImportMap } from "./import-map";
import { previewHeadHTML } from "./preview-head";
import welcomeSFC from "./welcome";

const {
  importMap: vueImportMap,
  productionMode,
  vueVersion,
} = useVueImportMap({
  runtimeDev: `https://cdn.jsdelivr.net/npm/vue@${installedVueVersion}/dist/vue.runtime.esm-browser.js`,
  runtimeProd: `https://cdn.jsdelivr.net/npm/vue@${installedVueVersion}/dist/vue.runtime.esm-browser.prod.js`,
  serverRenderer: `https://cdn.jsdelivr.net/npm/@vue/server-renderer@${installedVueVersion}/dist/server-renderer.esm-browser.js`,
});

// --- goose package version -------------------------------------------------

const gooseVersion = ref("latest");
const gooseVersions = ref<string[]>([]);
const gooseLatest = ref("");

onMounted(async () => {
  try {
    const info = await fetchGooseVersions();
    gooseLatest.value = info.latest;
    gooseVersions.value = [...info.versions].reverse();
  } catch (error) {
    console.error("[goose-playground] failed to fetch versions", error);
  }
});

// --- store -----------------------------------------------------------------

const builtinImportMap = computed(() =>
  mergeImportMap(vueImportMap.value, gooseImportMap(gooseVersion.value)),
);

const dependencyVersion = computed(() => ({
  "@jclong98/goose": gooseVersion.value,
}));

const sfcOptions = computed(() => ({
  script: { isProd: productionMode.value },
  style: { isProd: productionMode.value },
  template: { isProd: productionMode.value },
}));

const store = useStore(
  {
    builtinImportMap,
    vueVersion,
    dependencyVersion,
    sfcOptions,
    template: ref({ welcomeSFC }),
  },
  location.hash,
);

// persist state to URL hash
watchEffect(() => history.replaceState({}, "", store.serialize()));

// --- preview ---------------------------------------------------------------

const previewOptions = computed(() => ({
  headHTML: previewHeadHTML(gooseVersion.value),
}));

const useSSR = ref(false);

// --- examples --------------------------------------------------------------

const selectedExample = ref("");

function onExampleChange(event: Event) {
  const name = (event.target as HTMLSelectElement).value;
  const example = examples.find((item) => item.name === name);
  if (example) void store.setFiles(example.files);
  selectedExample.value = "";
}

// --- theme -----------------------------------------------------------------

const THEME_KEY = "goose-playground-theme";
const theme = ref<"dark" | "light">(localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light");

watch(theme, (value) => {
  localStorage.setItem(THEME_KEY, value);
  document.documentElement.classList.toggle("dark", value === "dark");
});

document.documentElement.classList.toggle("dark", theme.value === "dark");

// --- share -----------------------------------------------------------------

const copied = ref(false);
let copyTimeout: ReturnType<typeof setTimeout> | undefined;

async function copyLink() {
  try {
    await navigator.clipboard.writeText(location.href);
    copied.value = true;
    clearTimeout(copyTimeout);
    copyTimeout = setTimeout(() => (copied.value = false), 1500);
  } catch {
    // clipboard unavailable (e.g. non-secure context) — ignore
  }
}
</script>

<template>
  <div class="playground" :class="theme">
    <header>
      <a class="brand" href="https://github.com/Jclong98/goose" target="_blank" rel="noopener">
        <span class="logo" aria-hidden="true">🪿</span>
        <span>Goose Playground</span>
      </a>

      <div class="controls">
        <label class="control">
          <span>Example</span>
          <select :value="selectedExample" @change="onExampleChange">
            <option value="" disabled>Select an example…</option>
            <option v-for="example in examples" :key="example.name" :value="example.name">
              {{ example.label }}
            </option>
          </select>
        </label>

        <label class="control">
          <span>goose</span>
          <select v-model="gooseVersion">
            <option value="latest">latest{{ gooseLatest ? ` (${gooseLatest})` : "" }}</option>
            <option v-for="version in gooseVersions" :key="version" :value="version">
              {{ version }}
            </option>
          </select>
        </label>
      </div>

      <div class="actions">
        <button
          type="button"
          :aria-pressed="useSSR"
          title="Server-render the preview with @vue/server-renderer"
          @click="useSSR = !useSSR"
        >
          SSR
        </button>
        <button
          type="button"
          :aria-pressed="productionMode"
          title="Use Vue's production builds"
          @click="productionMode = !productionMode"
        >
          Prod
        </button>
        <button
          type="button"
          :title="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
          @click="theme = theme === 'dark' ? 'light' : 'dark'"
        >
          {{ theme === "dark" ? "☀️" : "🌙" }}
        </button>
        <button type="button" title="Copy a link to this playground state" @click="copyLink">
          {{ copied ? "Copied!" : "Share" }}
        </button>
        <a
          href="https://www.npmjs.com/package/@jclong98/goose"
          target="_blank"
          rel="noopener"
          title="View on npm"
        >
          npm
        </a>
        <a
          href="https://github.com/Jclong98/goose"
          target="_blank"
          rel="noopener"
          title="View on GitHub"
        >
          GitHub
        </a>
      </div>
    </header>

    <main class="repl-container">
      <Repl
        :theme="theme"
        :editor="Monaco"
        :store="store"
        :ssr="useSSR"
        :show-compile-output="true"
        :show-import-map="true"
        :show-ts-config="true"
        :clear-console="false"
        :preview-options="previewOptions"
      />
    </main>
  </div>
</template>
