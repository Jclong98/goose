<script lang="ts" setup>
import { GButton } from "@/components/GButton";
import { useDark, useToggle } from "@vueuse/core";

const isDark = useDark();
const toggleDark = useToggle(isDark);
</script>

<template>
  <GButton @click="toggleDark()"> Toggle Dark </GButton>
</template>
