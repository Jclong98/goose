<script setup lang="ts">
import { ref } from "vue";

import { useHighlight } from "@jclong98/goose/composables";

const container = ref<HTMLElement | null>(null);
const query = ref("the");
const { matchCount } = useHighlight(container, query, {
  cssHighlightKey: "playground-highlight",
});
</script>

<template>
  <div class="grid gap-3 p-6" style="align-items: flex-start">
    <label>
      Search text:
      <input
        v-model="query"
        class="ml-2 rounded border px-2 py-1"
        placeholder="Type to highlight"
      />
    </label>
    <p>
      Matches: <strong>{{ matchCount }}</strong>
    </p>
    <div ref="container" style="line-height: 1.6">
      The quick brown fox jumps over the lazy dog. Sphinx of black quartz, judge my vow. Pack my box
      with five dozen liquor jugs.
    </div>
  </div>
</template>

<style scoped>
::highlight(playground-highlight) {
  background: var(--color-goose);
  color: black;
}
</style>
