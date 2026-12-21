<script setup lang="ts">
import { GButton, GCard, GDialog } from "@/components";
</script>

<template>
  <div class="flex gap-2">
    <!-- none -->
    <GDialog closedby="none">
      <template #activator="{ binding }">
        <GButton v-bind="binding">none</GButton>
      </template>

      <template #default="{ closeBinding }">
        <GCard class="rounded-lg border" is="article">
          <GCard variant="info" class="px-4 py-2" is="header">
            <span class="text-xl">Closedby: none</span>
          </GCard>

          <GCard class="gap-2 overflow-auto px-4 py-2">
            <p>This dialog can only be closed by the following:</p>
            <ul class="list-disc pl-6">
              <li>close button</li>
              <li>javascript</li>
            </ul>
          </GCard>

          <GCard class="flex-row justify-end gap-2 border-t p-2" is="footer">
            <GButton v-bind="closeBinding">Close</GButton>
          </GCard>
        </GCard>
      </template>
    </GDialog>

    <!-- close-request -->
    <GDialog closedby="close-request">
      <template #activator="{ binding }">
        <GButton v-bind="binding">close-request</GButton>
      </template>

      <template #default="{ closeBinding }">
        <GCard class="rounded-lg border" is="article">
          <GCard variant="info" class="px-4 py-2" is="header">
            <span class="text-xl">Closedby: close-request</span>
          </GCard>

          <GCard class="gap-2 overflow-auto px-4 py-2">
            <p>This dialog can be closed by the following:</p>
            <ul class="list-disc pl-6">
              <li>close button</li>
              <li>javascript</li>
              <li>escape/back</li>
            </ul>
          </GCard>

          <GCard class="flex-row justify-end gap-2 border-t p-2" is="footer">
            <GButton v-bind="closeBinding">Close</GButton>
          </GCard>
        </GCard>
      </template>
    </GDialog>

    <!-- any -->
    <GDialog closedby="any">
      <template #activator="{ binding }">
        <GButton v-bind="binding">any</GButton>
      </template>

      <template #default="{ closeBinding }">
        <GCard class="rounded-lg border" is="article">
          <GCard variant="info" class="px-4 py-2" is="header">
            <span class="text-xl">Closedby: any</span>
          </GCard>

          <GCard class="gap-2 overflow-auto px-4 py-2">
            <p>This dialog can be closed by the following:</p>
            <ul class="list-disc pl-6">
              <li>close button</li>
              <li>javascript</li>
              <li>escape/back</li>
              <li>clicking outside</li>
            </ul>
          </GCard>

          <GCard class="flex-row justify-end gap-2 border-t p-2" is="footer">
            <GButton v-bind="closeBinding">Close</GButton>
          </GCard>
        </GCard>
      </template>
    </GDialog>
  </div>
</template>
