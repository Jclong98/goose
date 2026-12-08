<script lang="ts" setup generic="T">
import { computed, provide, ref, useTemplateRef } from "vue";

const props = defineProps<{}>();

const id = ref<string>();
const modelValue = defineModel<T>();

const currentTab = computed({
  get() {
    return {
      id: id.value,
      value: modelValue.value,
    };
  },
  set(v) {
    id.value = v.id;
    modelValue.value = v.value;
  },
});

provide("currentTab", currentTab);

const tablist = useTemplateRef("tablist");

function getTabs() {
  return tablist.value?.querySelectorAll<HTMLElement>('[role="tab"]');
}

function focusTab(direction: -1 | 1) {
  // find all tabs in tablist
  const tabs = getTabs();

  if (!tabs?.length) return;

  const focusedIndex = Array.from(tabs || []).findIndex((tab) => tab === document.activeElement);

  const next = (focusedIndex + direction + tabs.length) % tabs.length;
  tabs?.[next]?.focus();
}

function focusFirstTab() {
  const tabs = getTabs();
  tabs?.[0]?.focus();
}

function focusLastTab() {
  const tabs = getTabs();
  tabs?.[tabs.length - 1]?.focus();
}
</script>

<template>
  <div
    ref="tablist"
    role="tablist"
    @keydown.prevent.left="focusTab(-1)"
    @keydown.prevent.up="focusTab(-1)"
    @keydown.prevent.right="focusTab(1)"
    @keydown.prevent.down="focusTab(1)"
    @keydown.prevent.home="focusFirstTab"
    @keydown.prevent.end="focusLastTab"
  >
    <slot></slot>
    <pre>{{ currentTab }}</pre>
  </div>
</template>
