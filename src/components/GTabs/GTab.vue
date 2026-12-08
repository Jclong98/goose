<script lang="ts" setup generic="T">
import { computed, inject, type Component, type Ref } from "vue";

const props = withDefaults(
  defineProps<{
    is?: string | Component;
    value: T;
    id: string;
  }>(),
  {
    is: "button",
  },
);

const currentTab = inject<Ref<{ id: string; value: T }>>("currentTab");

const isSelected = computed(() => currentTab!.value.id === props.id);

function onClick() {
  currentTab!.value = { id: props.id, value: props.value };
}
</script>

<template>
  <component
    :is="props.is"
    role="tab"
    :id="props.id"
    @click="onClick"
    class="g-tab"
    :class="{ '--selected': isSelected }"
    :aria-selected="isSelected"
    :tabindex="isSelected ? 0 : -1"
  >
    <slot></slot>
  </component>
</template>

<style scoped>
@layer components {
  .g-tab {
    cursor: pointer;

    background-color: var(--color-surface-1);
    border: 1px solid transparent;

    &:hover {
      background-color: var(--color-surface-1-hover);
    }

    &:active {
      background-color: var(--color-surface-1-active);
    }

    &.--selected {
      border-color: var(--color-success);
    }
  }
}
</style>
