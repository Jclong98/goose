<script lang="ts" setup>
import { computed, inject, onMounted, watch, type Component, type Ref } from "vue";

const props = withDefaults(
  defineProps<{
    is?: string | Component;
    value: string;
    id: string;
  }>(),
  {
    is: "button",
  },
);

const currentTab = inject<Ref<{ id: string; value: string }>>("currentTab");
const tabAnchorName = inject<Ref<string>>("tabAnchorName");

const isSelected = computed(() => currentTab!.value.value === props.value);

// Keep GTabs' selectedId in sync with the value-based selection, so things
// keyed off the id (e.g. CSS anchor positioning) work even when the parent
// sets the default via v-model instead of a click.
watch(
  isSelected,
  (selected) => {
    if (selected && currentTab!.value.id !== props.id) {
      currentTab!.value = { id: props.id, value: props.value };
    }
  },
  { immediate: true },
);

onMounted(() => {
  // If no default value was provided, adopt the first mounted tab.
  // Later tabs skip this because the first one fills in the value.
  if (currentTab!.value.id === undefined && currentTab!.value.value === undefined) {
    currentTab!.value = { id: props.id, value: props.value };
  }
});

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
    color: var(--color-on-surface-1);
    border: 1px solid transparent;
    padding: 0.5em 1em;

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
