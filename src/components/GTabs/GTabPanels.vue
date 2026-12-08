<script lang="ts" setup>
import { computed, provide } from "vue";

const props = defineProps<{
  value: string;
}>();

import { tabValueKey } from "./keys";
provide(
  tabValueKey,
  computed(() => props.value),
);
</script>

<template>
  <div class="g-tab-panels">
    <slot></slot>
  </div>
</template>

<style scoped>
.g-tab-panels {
  display: flex;
  flex-direction: column;
}
</style>
