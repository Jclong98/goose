<script lang="ts" setup>
import { useUniqueId } from "@/composables";
import { provide, useTemplateRef } from "vue";
import { modelValueKey, selectTabKey, tabAnchorKey } from "./keys";

const props = withDefaults(defineProps<{ orientation?: "horizontal" | "vertical" }>(), {
  orientation: "horizontal",
});

const tablistId = useUniqueId();
const modelValue = defineModel<string>();

const tabAnchorName = `--tab-anchor-${tablistId.value}`;

provide(tabAnchorKey, tabAnchorName);
provide(modelValueKey, modelValue);
provide(selectTabKey, (value: string) => (modelValue.value = value));

const KEY_ACTIONS: Record<string, -1 | 1 | "first" | "last"> = {
  ArrowLeft: -1,
  ArrowUp: -1,
  ArrowRight: 1,
  ArrowDown: 1,
  Home: "first",
  End: "last",
};

const tablist = useTemplateRef("tablist");

function onKeydown(e: KeyboardEvent) {
  const action = KEY_ACTIONS[e.key];
  if (action === undefined) return;
  e.preventDefault();

  const tabs = [...(tablist.value?.querySelectorAll<HTMLElement>('[role="tab"]') ?? [])];
  if (!tabs.length) return;

  if (action === "first") return tabs[0].focus();
  if (action === "last") return tabs[tabs.length - 1].focus();

  const focused = tabs.indexOf(document.activeElement as HTMLElement);
  if (focused === -1) return tabs[action === 1 ? 0 : tabs.length - 1].focus();
  tabs[(focused + action + tabs.length) % tabs.length].focus();
}
</script>

<template>
  <div
    ref="tablist"
    role="tablist"
    class="g-tabs"
    :class="[`--${props.orientation}`]"
    @keydown="onKeydown"
  >
    <slot></slot>
  </div>
</template>

<style scoped>
@layer components {
  .g-tabs {
    position: relative;
    display: flex;
    border-bottom: 1px solid var(--color-border-surface-1);
    overflow-x: auto;
    scrollbar-width: none;

    &::after {
      content: "";
      position: absolute;
      bottom: calc(anchor(bottom) + 4px);
      left: calc(anchor(left) + 4px);
      right: calc(anchor(right) + 4px);
      position-anchor: v-bind("tabAnchorName");
      height: 4px;
      transition: all 0.3s;
      border-radius: 999px;

      background-color: var(--color-goose);
    }

    &.--vertical {
      flex-direction: column;

      &::after {
        left: calc(anchor(left) + 4px);
        top: calc(anchor(top) + 4px);
        bottom: calc(anchor(bottom) + 4px);
        right: unset;

        width: 4px;
        height: unset;
      }
    }
  }
}
</style>
