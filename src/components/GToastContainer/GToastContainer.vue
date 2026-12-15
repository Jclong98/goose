<script lang="ts" setup>
import { inject, ref } from "vue";
import { GCard, type GCardVariant } from "../GCard";
import type { ShowToastContent, ShowToastOptions, ShowToastReturn } from "./types";

const props = defineProps<{
  anchorName: string;
}>();

const containers = inject<Map<string, Element>>("containers", new Map());

interface Toast {
  id: string;
  content: ShowToastContent;
  /** Left undefined so GCard applies its own default variant. */
  variant?: GCardVariant;
}

const toasts = ref<Toast[]>([]);

function remove(id: string) {
  toasts.value = toasts.value.filter((toast) => toast.id !== id);
}

function show(content: ShowToastContent, options?: ShowToastOptions): ShowToastReturn {
  const { duration = 3000, id = crypto.randomUUID(), variant } = options || {};

  const container = containers.get(props.anchorName);
  if (!container) throw new Error(`Toast container for anchor "${props.anchorName}" not found.`);

  toasts.value.push({ id, content, variant });

  if (duration > 0) {
    setTimeout(() => remove(id), duration);
  }

  return { id, close: () => remove(id) };
}

defineExpose({ show, remove });
</script>

<template>
  <div class="g-toast-container">
    <GCard v-for="toast in toasts" :key="toast.id" class="g-toast" :variant="toast.variant">
      <template v-if="typeof toast.content === 'string'">{{ toast.content }}</template>
      <component v-else :is="toast.content" />
    </GCard>
  </div>
</template>

<style scoped>
@layer components {
  .g-toast-container {
    position: fixed;
    display: flex;
    flex-direction: column;
    gap: 8px;

    position-anchor: v-bind("props.anchorName");
    bottom: calc(anchor(bottom) + 1em);
    left: anchor(center);
    translate: -50% 0;
  }

  /* GCard owns the surface, border and text colors; the toast only owns layout. */
  .g-toast {
    display: flex;
    align-items: center;
    gap: 0.5em;
    padding: 0.5em 1em;
    border-radius: 4px;
    border-width: 1px;
    border-style: solid;
  }
}
</style>
