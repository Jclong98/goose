<script lang="ts" setup generic="T">
import { computed, inject, onMounted, toRaw, type Component, type Ref } from "vue";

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

// Selection is driven by the model value, so the parent can control the
// default selection via v-model. `id` is only for DOM/aria concerns.
// `toRaw` on both sides so a reactive proxy matches its raw object.
// For object values, identity must be stable — pass a constant, not an
// inline literal.
const isSelected = computed(() => toRaw(currentTab!.value.value) === toRaw(props.value));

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
