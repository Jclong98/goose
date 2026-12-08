<script lang="ts" setup>
import { ref } from "vue";
import DarkToggle from "./DarkToggle.vue";

import { GTab, GTabs } from "@/components";

const currentTab = ref("t1");
</script>

<template>
  <div class="bg-surface-1 min-h-screen">
    <DarkToggle />

    <GTabs v-model="currentTab">
      <GTab value="t1" id="tab-1">Tab One</GTab>
      <GTab value="t2" id="tab-2">Tab Two</GTab>
      <GTab value="t3" id="tab-3">Tab Three</GTab>
    </GTabs>
  </div>
</template>
