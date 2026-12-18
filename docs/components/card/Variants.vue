<script setup lang="ts">
import { GCard } from "@/components";
</script>

<template>
  <div class="grid gap-3">
    <!-- surface 1 -->
    <GCard variant="surface-1" class="border px-4 py-3">
      <p>Surface 1</p>
    </GCard>

    <!-- surface 2 -->
    <GCard variant="surface-2" class="border px-4 py-3">
      <p>Surface 2</p>
    </GCard>

    <!-- surface 3 -->
    <GCard variant="surface-3" class="border px-4 py-3">
      <p>Surface 3</p>
    </GCard>

    <!-- success -->
    <GCard variant="success" class="border px-4 py-3">
      <p>Success</p>
    </GCard>

    <!-- danger -->
    <GCard variant="danger" class="border px-4 py-3">
      <p>Danger</p>
    </GCard>

    <!-- warning -->
    <GCard variant="warning" class="border px-4 py-3">
      <p>Warning</p>
    </GCard>

    <!-- info -->
    <GCard variant="info" class="border px-4 py-3">
      <p>Info</p>
    </GCard>
  </div>
</template>
