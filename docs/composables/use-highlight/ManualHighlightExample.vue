<script setup lang="ts">
import { useHighlight } from "@/composables/useHighlight";
import { ref } from "vue";
import { GButton } from "@/components";

const container = ref<HTMLElement | null>(null);
const query = ref("fox");

const { highlight, clearHighlight } = useHighlight(container, query, {
  manual: true,
  cssHighlightKey: "manual-highlight",
});
</script>

<template>
  <div class="demo" style="flex-direction: column; align-items: flex-start">
    <div class="flex gap-2">
      <input v-model="query" class="rounded border px-2 py-1" placeholder="Query" />
      <GButton @click="highlight(query)">Highlight</GButton>
      <GButton @click="clearHighlight">Clear</GButton>
    </div>
    <div ref="container" style="line-height: 1.6">
      Foxes are fast. A fox can jump quickly and another fox might follow.
    </div>
  </div>
</template>

<style scoped>
::highlight(manual-highlight) {
  background: var(--color-goose);
  color: black;
}
</style>
