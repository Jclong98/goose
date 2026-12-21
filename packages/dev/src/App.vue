<script lang="ts" setup>
import { ref } from "vue";

import GNumber from "@/components/GNumber/GNumber.vue";

const v = ref(1189);
</script>

<template>
  <div class="flex flex-wrap gap-2 overflow-auto p-4">
    <input v-model.number="v" class="border" type="number" />
    <pre>{{ v }}</pre>
    <GNumber :value="v" />
  </div>
</template>
