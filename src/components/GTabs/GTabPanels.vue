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
  <div>
    <slot></slot>
  </div>
</template>
