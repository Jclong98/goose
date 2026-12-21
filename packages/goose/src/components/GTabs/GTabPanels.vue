<script lang="ts" setup>
import { computed, provide } from "vue";
import { tabValueKey } from "./keys";

const props = defineProps<{
  value: string;
}>();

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
