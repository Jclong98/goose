<script lang="ts" setup>
import { GCard } from "@/components";
</script>

<template>
  <div class="flex flex-wrap gap-2 overflow-auto p-4">
    <!-- surface 1 -->
    <GCard interactive is="button" variant="surface-1" class="rounded border px-3 py-1">
      Surface 1
    </GCard>

    <!-- surface 2 -->
    <GCard interactive is="button" variant="surface-2" class="rounded border px-3 py-1">
      Surface 2
    </GCard>

    <!-- surface 3 -->
    <GCard interactive is="button" variant="surface-3" class="rounded border px-3 py-1">
      Surface 3
    </GCard>

    <!-- success -->
    <GCard interactive is="button" variant="success" class="rounded border px-3 py-1">
      Success
    </GCard>

    <!-- danger -->
    <GCard interactive is="button" variant="danger" class="rounded border px-3 py-1">
      Danger
    </GCard>

    <!-- warning -->
    <GCard interactive is="button" variant="warning" class="rounded border px-3 py-1">
      Warning
    </GCard>

    <!-- info -->
    <GCard interactive is="button" variant="info" class="rounded border px-3 py-1"> Info </GCard>
  </div>
</template>
