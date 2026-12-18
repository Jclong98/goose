<script setup lang="ts">
import { GButton, GCard, GDialog } from "@jclong98/goose";
</script>

<template>
  <div class="p-6">
    <GDialog>
      <template #activator="{ binding }">
        <GButton v-bind="binding">Open dialog</GButton>
      </template>

      <template #default="{ closeBinding }">
        <GCard class="rounded-lg border" is="article">
          <GCard variant="info" class="px-4 py-2" is="header">
            <span class="text-xl">Card Header</span>
          </GCard>

          <GCard class="gap-2 overflow-auto px-4 py-2">
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus ipsa deserunt
              modi rem. Atque eveniet optio est deleniti officia non vel cum minus voluptatum
              quibusdam, odit iure, repellendus libero assumenda?
            </p>
          </GCard>

          <GCard class="flex-row justify-end gap-2 border-t p-2" is="footer">
            <GButton v-bind="closeBinding">Cancel</GButton>
            <GButton v-bind="closeBinding" variant="primary">OK</GButton>
          </GCard>
        </GCard>
      </template>
    </GDialog>
  </div>
</template>
