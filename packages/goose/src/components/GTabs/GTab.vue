<script lang="ts" setup>
import { computed, inject, onMounted, type Component } from "vue";
import { modelValueKey, selectTabKey, tabAnchorKey } from "./keys";

const props = withDefaults(
  defineProps<{
    is?: string | Component;
    value: string;
    id: string;

    /**
     * ID of the controlled panel
     * Must match the panel's ID
     */
    controls: string;
  }>(),
  {
    is: "button",
  },
);

const modelValue = inject(modelValueKey)!;
const selectTab = inject(selectTabKey)!;
const tabAnchorName = inject(tabAnchorKey)!;

const isSelected = computed(() => modelValue.value === props.value);

onMounted(() => {
  // If no value was provided, adopt the first mounted tab.
  // Later tabs skip this because the first one fills in the value.
  if (!modelValue.value) selectTab(props.value);
});

function onClick() {
  selectTab(props.value);
}
</script>

<template>
  <component
    :is="props.is"
    role="tab"
    :id="props.id"
    :class="{ '--selected': isSelected }"
    :aria-selected="isSelected"
    :tabindex="isSelected ? 0 : -1"
    class="g-tab"
    :aria-controls="props.controls"
    @click="onClick"
  >
    <slot></slot>
  </component>
</template>

<style scoped>
@layer components {
  .g-tab {
    cursor: pointer;

    background-color: var(--color-surface-1);
    color: var(--color-on-surface-1);
    border: 1px solid transparent;
    padding: 0.5em 1em;
    display: flex;
    flex-wrap: nowrap;
    white-space: nowrap;
    font-weight: 500;

    &:hover {
      background-color: var(--color-surface-1-hover);
    }

    &:active {
      background-color: var(--color-surface-1-active);
    }

    &.--selected {
      anchor-name: v-bind(tabAnchorName);
    }
  }
}
</style>
