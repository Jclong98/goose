<script lang="ts" setup>
import { ref } from "vue";
import DarkToggle from "./DarkToggle.vue";

import { GCard, GTab, GTabPanel, GTabPanels, GTabs } from "@/components";

const currentTab = ref("t1");
</script>

<template>
  <div class="bg-surface-1 min-h-screen">
    <DarkToggle />
    <GCard class="m-8 rounded-lg border">
      <GTabs v-model="currentTab" orientation="vertical">
        <GTab value="t1" id="tab-1" controls="tab-panel-1">Tab One</GTab>
        <GTab value="t2" id="tab-2" controls="tab-panel-2">Tab Two</GTab>
        <GTab value="t3" id="tab-3" controls="tab-panel-3">Tab Three</GTab>
        <GTab value="t4" id="tab-4" controls="tab-panel-4">Tab Four</GTab>
        <GTab value="t5" id="tab-5" controls="tab-panel-5">Tab Five</GTab>
        <GTab value="t6" id="tab-6" controls="tab-panel-6">Tab Six</GTab>
      </GTabs>

      <GTabs v-model="currentTab">
        <GTab value="t1" id="tab-1" controls="tab-panel-1">Tab One</GTab>
        <GTab value="t2" id="tab-2" controls="tab-panel-2">Tab Two</GTab>
        <GTab value="t3" id="tab-3" controls="tab-panel-3">Tab Three</GTab>
        <GTab value="t4" id="tab-4" controls="tab-panel-4">Tab Four</GTab>
        <GTab value="t5" id="tab-5" controls="tab-panel-5">Tab Five</GTab>
        <GTab value="t6" id="tab-6" controls="tab-panel-6">Tab Six</GTab>
      </GTabs>

      <GTabPanels :value="currentTab">
        <GTabPanel id="tab-panel-1" value="t1" described-by="tab-1">
          <GCard variant="surface-2" class="m-3 rounded border px-4 py-2">
            Content for Tab One
          </GCard>
        </GTabPanel>
        <GTabPanel id="tab-panel-2" value="t2" described-by="tab-2">
          <GCard variant="info" class="m-3 rounded border px-4 py-2"> Content for Tab Two </GCard>
        </GTabPanel>
        <GTabPanel id="tab-panel-3" value="t3" described-by="tab-3">
          <GCard variant="warning" class="m-3 rounded border px-4 py-2">
            Content for Tab Three
          </GCard>
        </GTabPanel>
      </GTabPanels>
    </GCard>
  </div>
</template>
