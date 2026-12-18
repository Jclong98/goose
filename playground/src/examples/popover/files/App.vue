<script setup lang="ts">
import { GButton, GCard, GPopover } from "@jclong98/goose";
</script>

<template>
  <div class="p-6">
    <GPopover class="mt-1">
      <template #activator="{ binding }">
        <GButton v-bind="binding">Open popover</GButton>
      </template>

      <GCard class="rounded border p-4">
        <p class="my-0">Popovers have position-area="bottom" by default</p>
      </GCard>
    </GPopover>
  </div>
</template>
