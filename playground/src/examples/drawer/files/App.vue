<script setup lang="ts">
import { GButton, GCard, GDrawer } from "@jclong98/goose";
</script>

<template>
  <div class="p-6">
    <div
      class="grid h-96 place-content-center rounded-lg border"
      style="anchor-name: --drawer-anchor"
    >
      <GDrawer anchor="--drawer-anchor">
        <template #activator="{ binding }">
          <GButton v-bind="binding">Open drawer</GButton>
        </template>

        <template #default="{ closeBinding }">
          <GCard class="flex-1 p-4">
            <p>this drawer has some stuff in it!</p>

            <GButton class="mt-auto" v-bind="closeBinding">Close</GButton>
          </GCard>
        </template>
      </GDrawer>
    </div>
  </div>
</template>
