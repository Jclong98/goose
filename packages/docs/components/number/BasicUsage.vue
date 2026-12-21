<script lang="ts" setup>
import { ref } from "vue";

import GNumber from "@/components/GNumber/GNumber.vue";

const v = ref(1189);
</script>

<template>
  <div class="flex flex-col gap-2 overflow-auto p-4">
    <input v-model.number="v" class="border" type="number" />
    <input type="range" v-model.number="v" min="0" max="2000" />
    <pre>{{ v }}</pre>
    <GNumber :value="v" />
  </div>
</template>
