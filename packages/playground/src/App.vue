<script setup lang="ts">
import { Repl, mergeImportMap, useStore, useVueImportMap } from "@vue/repl";
import Monaco from "@vue/repl/monaco-editor";
import { computed, version as installedVueVersion, onMounted, ref, watch, watchEffect } from "vue";

import { GButton, GPopover, GSelect } from "@goose/components";

import GCard from "@goose/components/GCard/GCard.vue";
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

const gooseVersionItems = computed<{ label: string; value: string }[]>(() => [
  { label: gooseLatest.value ? `latest (${gooseLatest.value})` : "latest", value: "latest" },
  ...gooseVersions.value.map((version) => ({ label: version, value: version })),
]);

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

// @vue/repl's bundled Vue language service is built against TypeScript ~5.9;
// the default "latest" would load TS 6.x from the CDN and silently break
// template type-checking and completions, so pin a compatible version.
const store = useStore(
  {
    builtinImportMap,
    vueVersion,
    dependencyVersion,
    sfcOptions,
    typescriptVersion: ref("5.9.3"),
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
          <span>goose</span>
          <GSelect v-model="gooseVersion" :items="gooseVersionItems" />
        </label>
      </div>

      <div class="actions ml-auto flex gap-2">
        <GPopover class="mt-1" mode="interest" popover="hint">
          <template #activator="{ binding }">
            <GButton :aria-pressed="useSSR" v-bind="binding" @click="useSSR = !useSSR">
              SSR
            </GButton>
          </template>

          <GCard class="max-w-64 rounded border p-2 text-sm">
            Server-render the preview with @vue/server-renderer
          </GCard>
        </GPopover>

        <GPopover class="mt-1" mode="interest" popover="hint">
          <template #activator="{ binding }">
            <GButton
              :aria-pressed="productionMode"
              v-bind="binding"
              @click="productionMode = !productionMode"
            >
              Prod
            </GButton>
          </template>

          <GCard class="max-w-64 rounded border p-2 text-sm"> Use Vue's production builds </GCard>
        </GPopover>

        <GPopover class="mt-1" mode="interest" popover="hint">
          <template #activator="{ binding }">
            <GButton v-bind="binding" @click="theme = theme === 'dark' ? 'light' : 'dark'">
              <template #icon>
                {{ theme === "dark" ? "☀️" : "🌙" }}
              </template>
            </GButton>
          </template>

          <GCard class="max-w-64 rounded border p-2 text-sm">
            {{ theme === "dark" ? "Switch to light theme" : "Switch to dark theme" }}
          </GCard>
        </GPopover>

        <GPopover class="mt-1" mode="interest" popover="hint">
          <template #activator="{ binding }">
            <GButton v-bind="binding" @click="copyLink">
              {{ copied ? "Copied!" : "Share" }}
            </GButton>
          </template>

          <GCard class="max-w-64 rounded border p-2 text-sm">
            Copy a link to this playground state
          </GCard>
        </GPopover>

        <GPopover class="mt-1" mode="interest" popover="hint">
          <template #activator="{ binding }">
            <GCard
              is="a"
              interactive
              variant="surface-2"
              href="https://github.com/Jclong98/goose"
              target="_blank"
              rel="noopener"
              v-bind="binding"
              class="justify-center rounded border px-3"
            >
              GitHub
            </GCard>
          </template>

          <GCard class="max-w-64 rounded border p-2 text-sm"> View on GitHub </GCard>
        </GPopover>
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
