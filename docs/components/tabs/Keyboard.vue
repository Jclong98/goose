<script lang="ts" setup>
import { GCard, GTab, GTabPanel, GTabPanels, GTabs } from "@/components";
import { ref } from "vue";

const selected = ref("tab-1");
</script>

<template>
  <p class="mb-2">
    Focus a tab, then use the arrow keys. Focus wraps around, and <code>Home</code> /
    <code>End</code> jump to the first and last tab.
  </p>

  <GCard class="rounded-lg border">
    <GTabs v-model="selected">
      <GTab
        v-for="index in 10"
        :key="index"
        :id="'tab-' + index"
        :value="'tab-' + index"
        :controls="'panel-' + index"
      >
        Tab index {{ index }}
      </GTab>
    </GTabs>

    <GTabPanels :value="selected">
      <GTabPanel
        v-for="index in 10"
        :key="index"
        :id="'panel-' + index"
        :value="'tab-' + index"
        :described-by="'tab-' + index"
      >
        <p class="p-4">tab {{ index }} content</p>
      </GTabPanel>
    </GTabPanels>
  </GCard>
</template>
