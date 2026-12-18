<script setup lang="ts">
import { ref } from "vue";

import { GSelect } from "@jclong98/goose";

const items = [
  { label: "One", value: 1 },
  { label: "Two", value: "two" },
  { label: "Three", value: { three: 3 } },
];

const selectedValue = ref<number | string | Record<string, number>>(1);
</script>

<template>
  <div class="grid gap-4 p-6">
    <GSelect :items="items" v-model="selectedValue" />
    <pre>Selected: {{ selectedValue }}</pre>
  </div>
</template>
