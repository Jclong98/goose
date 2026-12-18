<script setup lang="ts">
import { ref } from "vue";

import { GButton } from "@jclong98/goose";

const disabledState = ref<boolean | "lite" | undefined>(undefined);

function onDisabledClick() {
  console.log("This is the click:disabled event — the button is disabled!");
}
</script>

<template>
  <div class="grid gap-6 p-6">
    <section>
      <h2 class="mt-0 text-base font-semibold">Variants</h2>
      <div class="flex flex-wrap gap-2">
        <GButton variant="primary">Primary</GButton>
        <GButton>Neutral (default)</GButton>
        <GButton variant="danger">Danger</GButton>
        <GButton variant="ghost">Ghost</GButton>
        <GButton variant="link">Link</GButton>
      </div>
    </section>

    <section>
      <h2 class="mt-0 text-base font-semibold">Disabled</h2>
      <select v-model="disabledState" class="mb-2 rounded border px-2 py-1">
        <option :value="undefined">Enabled</option>
        <option :value="true">Disabled</option>
        <option :value="'lite'">Disabled Lite</option>
      </select>
      <div>
        <GButton :disabled="disabledState" @click:disabled="onDisabledClick"> Click Me </GButton>
      </div>
    </section>

    <section>
      <h2 class="mt-0 text-base font-semibold">Loading</h2>
      <div class="flex flex-wrap gap-2">
        <GButton loading>Loading</GButton>
        <GButton loading>
          <template #icon>
            <span>🙂</span>
          </template>
          <template #loading>
            <span class="animate-spin">😵‍💫</span>
          </template>
          Custom loading slot
        </GButton>
      </div>
    </section>
  </div>
</template>
