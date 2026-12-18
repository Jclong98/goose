<script setup lang="ts">
import { useUniqueId } from "@jclong98/goose/composables";

const id = useUniqueId();
</script>

<template>
  <div class="grid gap-3 p-6" style="align-items: flex-start">
    <label :for="id">Generated ID label</label>
    <input :id="id" class="rounded border px-2 py-1" type="text" placeholder="Type here" />
    <p>
      Current id: <strong>{{ id }}</strong>
    </p>
  </div>
</template>
