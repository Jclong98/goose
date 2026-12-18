<script setup lang="ts">
import { GCard, GTable } from "@jclong98/goose";

import { columns, rows } from "./data";

function statusColor(status: string) {
  switch (status) {
    case "Active":
      return "success";
    case "Pending":
      return "warning";
    case "Inactive":
      return "danger";
    default:
      return "info";
  }
}
</script>

<template>
  <div class="p-6">
    <GTable :columns="columns" :items="rows">
      <template #status-header> Status (but custom!) </template>

      <template #status-cell="{ item }">
        <GCard :variant="statusColor(item.status)" class="rounded-full px-4 py-1">
          {{ item.status }}
        </GCard>
      </template>
    </GTable>
  </div>
</template>
