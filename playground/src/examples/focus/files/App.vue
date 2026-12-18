<script lang="ts" setup>
import { Focus as vFocus } from "@jclong98/goose/directives";
</script>

<template>
  <div class="grid gap-4 p-6">
    <p>
      This input uses the <code>v-focus</code> directive — it receives focus as soon as the example
      loads:
    </p>
    <input v-focus class="rounded-md border px-3 py-2" placeholder="Focused on load" />
  </div>
</template>
