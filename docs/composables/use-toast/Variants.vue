<script lang="ts" setup>
import { CARD_VARIANTS, GButton } from "@/components";
import { useToast } from "@/composables/useToast";

const toast = useToast("--variants");
</script>

<template>
  <div class="flex h-96 flex-col gap-2 rounded-lg" style="anchor-name: --variants">
    <GButton
      v-for="variant in CARD_VARIANTS"
      :key="variant"
      @click="toast.show(variant, { variant })"
    >
      {{ variant }}
    </GButton>
  </div>
</template>
