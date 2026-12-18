<script setup lang="ts">
import { GTimeline, GTimelineItem } from "@jclong98/goose";
</script>

<template>
  <div class="p-6">
    <GTimeline class="gap-8">
      <GTimelineItem state="completed" class="rounded border p-3">
        <p>first item in the timeline</p>
        <p>each item has a state</p>
      </GTimelineItem>

      <GTimelineItem state="active" class="rounded border p-3">
        <p>Second item</p>
        <p>This one has multiple p tags</p>
        <p>it shows that the timeline graphic on the left can vary in height</p>
      </GTimelineItem>

      <GTimelineItem state="pending" class="rounded border p-3">
        <p>third item</p>
      </GTimelineItem>
    </GTimeline>
  </div>
</template>
