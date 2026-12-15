---
prev:
  text: "GSegmentedControl"
  link: "/components/segmented-control"
next:
  text: "GTable"
  link: "/components/table"
---

<script setup>
import BasicUsage from './BasicUsage.vue'
import ItemSlot from './ItemSlot.vue'
</script>

# GSelect

<div class="flex gap-2">
  <SourceChip path="src/components/GSelect/GSelect.vue" />
</div>

A native `<select>` styled with the [Customizable Select](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Customizable_select) API (`appearance: base-select`). Supports any value type via `v-model`.

## Basic Usage

<!-- example -->
<BasicUsage />

## Item Slot

<!-- example -->
<ItemSlot />

## API

<!-- component-meta: GSelect -->
