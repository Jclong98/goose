<script lang="ts" setup>
import { computed, inject } from "vue";
import { tabValueKey } from "./keys";

const props = defineProps<{
  value: string;

  /**
   * ID of the tab that describes this panel
   */
  describedBy: string;
}>();

const tab = inject(tabValueKey);

const isVisible = computed(() => tab?.value === props.value);
</script>

<template>
  <div class="g-tab-panel" role="tabpanel" v-show="isVisible" :aria-describedby="props.describedBy">
    <slot></slot>
  </div>
</template>

<style scoped>
.g-tab-panel {
  display: flex;
  flex-direction: column;
  flex: 1;
}
</style>
