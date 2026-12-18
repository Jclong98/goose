<script setup lang="ts">
import { GCard } from "@jclong98/goose";

const variants = [
  "surface-1",
  "surface-2",
  "surface-3",
  "success",
  "danger",
  "warning",
  "info",
] as const;
</script>

<template>
  <div class="grid gap-6 p-6">
    <section>
      <h2 class="mt-0 text-base font-semibold">Variants</h2>
      <div class="grid gap-3">
        <GCard
          v-for="variant in variants"
          :key="variant"
          :variant="variant"
          class="rounded border px-4 py-3"
        >
          <p class="my-0">{{ variant }}</p>
        </GCard>
      </div>
    </section>

    <section>
      <h2 class="mt-0 text-base font-semibold">Interactive</h2>
      <div class="flex flex-wrap gap-2">
        <GCard
          v-for="variant in variants"
          :key="variant"
          interactive
          is="button"
          :variant="variant"
          class="rounded border px-3 py-1"
        >
          {{ variant }}
        </GCard>
      </div>
    </section>
  </div>
</template>
