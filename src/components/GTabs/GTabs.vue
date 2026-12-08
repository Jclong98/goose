<script lang="ts" setup>
import { useUniqueId } from "@/composables";
import { computed, provide, ref, useTemplateRef } from "vue";

const tablistId = useUniqueId();
const selectedId = ref<string>();
const modelValue = defineModel<string>();

const currentTab = computed({
  get() {
    return {
      id: selectedId.value,
      value: modelValue.value ?? "",
    };
  },
  set(v) {
    selectedId.value = v.id;
    modelValue.value = v.value;
  },
});

const tabAnchorName = computed(() => `--tab-anchor-${tablistId.value}`);

provide("tabAnchorName", tabAnchorName);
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
    class="g-tabs"
    @keydown.prevent.left="focusTab(-1)"
    @keydown.prevent.up="focusTab(-1)"
    @keydown.prevent.right="focusTab(1)"
    @keydown.prevent.down="focusTab(1)"
    @keydown.prevent.home="focusFirstTab"
    @keydown.prevent.end="focusLastTab"
  >
    <slot></slot>
  </div>
</template>

<style scoped>
@layer components {
  .g-tabs {
    position: relative;

    &::after {
      content: "";
      position: absolute;
      bottom: anchor(bottom);
      left: anchor(left);
      right: anchor(right);
      position-anchor: v-bind("tabAnchorName");
      height: 4px;
      transition: all 0.3s;
      border-radius: 999px;

      background-color: var(--color-goose);
    }
  }
}
</style>
