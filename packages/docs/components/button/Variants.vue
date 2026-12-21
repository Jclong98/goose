<script setup lang="ts">
import { GButton } from "@/components";
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <GButton variant="primary">Primary</GButton>
    <GButton variant="neutral">Neutral (default)</GButton>
    <GButton variant="danger">Danger</GButton>
    <GButton variant="ghost">Ghost</GButton>
    <GButton variant="link">Link</GButton>
  </div>
</template>
