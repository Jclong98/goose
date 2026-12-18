<script lang="ts" setup>
import { GButton } from "@/components";
import { useToast } from "@/composables/useToast";
import { GCard } from "@/components";

const leftToast = useToast("--left");
const rightToast = useToast("--right");
</script>

<template>
  <div class="grid h-96 grid-cols-2 rounded-lg border border-(--vp-c-divider)">
    <GCard class="p-4" variant="danger" style="anchor-name: --left">
      <GButton @click="leftToast.show('Hello, world!')"> Show Left Toast </GButton>
    </GCard>
    <GCard class="p-4" variant="success" style="anchor-name: --right">
      <GButton @click="rightToast.show('Hello, world!')"> Show Right Toast </GButton>
    </GCard>
  </div>
</template>
