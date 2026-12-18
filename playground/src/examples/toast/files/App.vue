<script lang="ts" setup>
import { GButton } from "@jclong98/goose";
import { useToast } from "@jclong98/goose/composables";

const toast = useToast();
</script>

<template>
  <div class="p-6">
    <div
      class="grid h-96 place-content-center rounded-lg border"
      style="anchor-name: --g-toast-anchor"
    >
      <div class="flex flex-col gap-2">
        <GButton @click="toast.show('Hello, world!')">Show Toast</GButton>
        <GButton @click="toast.show('Toasts are GCards, so they take any variant!')">
          Another toast
        </GButton>
      </div>
    </div>
  </div>
</template>
