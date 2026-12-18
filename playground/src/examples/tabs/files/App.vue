<script setup lang="ts">
import { ref } from "vue";

import { GCard, GTab, GTabPanel, GTabPanels, GTabs } from "@jclong98/goose";

const selected = ref("tab-1");
</script>

<template>
  <div class="p-6">
    <GCard class="rounded-lg border">
      <GTabs v-model="selected">
        <GTab id="tab-1" value="tab-1" controls="panel-1">Tab One</GTab>
        <GTab id="tab-2" value="tab-2" controls="panel-2">Tab Two</GTab>
        <GTab id="tab-3" value="tab-3" controls="panel-3">Tab Three</GTab>
      </GTabs>

      <GTabPanels :value="selected">
        <GTabPanel id="panel-1" value="tab-1" described-by="tab-1">
          <p class="p-4">Content for tab one.</p>
        </GTabPanel>
        <GTabPanel id="panel-2" value="tab-2" described-by="tab-2">
          <p class="p-4">Content for tab two.</p>
        </GTabPanel>
        <GTabPanel id="panel-3" value="tab-3" described-by="tab-3">
          <p class="p-4">Content for tab three.</p>
        </GTabPanel>
      </GTabPanels>
    </GCard>
  </div>
</template>
