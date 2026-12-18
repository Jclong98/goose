<script setup lang="ts">
import { useData } from "vitepress";
import { computed, ref } from "vue";
import ChevronUp from "./icons/ChevronUp.vue";
import Code from "./icons/Code.vue";
import GitHub from "./icons/GitHub.vue";
import Playground from "./icons/Playground.vue";

const props = defineProps<{ sourceUrl?: string; playgroundState?: string }>();
const showCode = ref(false);

const { theme } = useData();

/**
 * Link into the playground for this demo, or null when no URL is configured.
 * The state is the same serialized payload the playground's Share button puts
 * in `location.hash`, so the store loads the example on startup.
 */
const playgroundHref = computed(() => {
  const base = (theme.value as { playgroundUrl?: string }).playgroundUrl;
  if (!base || !props.playgroundState) return null;
  return `${base.replace(/\/$/, "")}#${props.playgroundState}`;
});
</script>

<template>
  <div class="example-wrapper overflow-hidden rounded-lg border border-(--vp-c-divider)">
    <!-- rendered example -->
    <div class="vp-raw p-2">
      <slot />
    </div>

    <!-- code toggle button -->
    <div
      class="example-wrapper-actions flex border-t border-(--vp-c-divider)"
      :class="{ 'border-b': showCode }"
    >
      <button class="example-wrapper-toggle border-t" @click="showCode = !showCode">
        <Code v-if="!showCode" />
        <ChevronUp v-else />

        {{ showCode ? "Hide code" : "View code" }}
      </button>

      <!-- Open in playground link -->
      <a
        v-if="playgroundHref"
        class="example-wrapper-playground border-l border-(--vp-c-divider)"
        :href="playgroundHref"
        target="_blank"
        rel="noopener noreferrer"
        title="Open this example in the Goose Playground"
        aria-label="Open this example in the Goose Playground"
      >
        <Playground />
      </a>

      <!-- GitHub source link -->
      <a
        v-if="sourceUrl"
        class="example-wrapper-github border-l border-(--vp-c-divider)"
        :href="sourceUrl"
        target="_blank"
        rel="noopener noreferrer"
        title="View source on GitHub"
        aria-label="View source on GitHub"
      >
        <GitHub />
      </a>
    </div>

    <!-- code block -->
    <div class="code-block" :class="{ open: showCode }">
      <slot name="code" />
    </div>
  </div>
</template>

<style scoped>
.example-wrapper-toggle {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  flex: 1;
  justify-content: center;
  padding: 0.5rem 1rem;
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
  cursor: pointer;
  background: transparent;
  border: none;
  transition:
    color 0.15s,
    background-color 0.15s;

  &:hover {
    color: var(--vp-c-brand-1);
    background-color: var(--vp-c-bg-soft);
  }
}

.example-wrapper-github {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem 0.85rem;
  color: var(--vp-c-text-2);
  transition:
    color 0.15s,
    background-color 0.15s;

  &:hover {
    color: var(--vp-c-brand-1);
    background-color: var(--vp-c-bg-soft);
  }
}

.example-wrapper-playground {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.5rem 0.85rem;
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
  white-space: nowrap;
  transition:
    color 0.15s,
    background-color 0.15s;

  &:hover {
    color: var(--vp-c-brand-1);
    background-color: var(--vp-c-bg-soft);
  }
}

/* the only thing that should ever be in here is code so !important should be okay */
.code-block {
  interpolate-size: allow-keywords;
  overflow: hidden;
  transition: height 0.2s ease;
  height: 0;

  &.open {
    height: auto;
  }

  & > * {
    margin: 0 !important;
    border-radius: 0 !important;
  }
}
</style>
