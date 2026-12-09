---
prev:
  text: "GTable"
  link: "/components/table"
next:
  text: "GTimeline"
  link: "/components/timeline"
---

<script setup>
import BasicUsage from './BasicUsage.vue'
import Vertical from './Vertical.vue'
import Keyboard from './Keyboard.vue'
</script>

# GTabs

<div class="flex gap-2">
  <SourceChip path="src/components/GTabs/GTabs.vue" />
  <SourceChip path="src/components/GTabs/GTab.vue" />
  <SourceChip path="src/components/GTabs/GTabPanels.vue" />
  <SourceChip path="src/components/GTabs/GTabPanel.vue" />
</div>

A tab set built on the [CSS anchor positioning API](https://developer.mozilla.org/en-US/docs/Web/CSS/css_anchor_positioning). The active indicator is the `::after` of the tab list. The active tab is given the anchor name of the tab list, so the indicator moves over.

## Demo

### Basic Usage

The tabs and panels are paired by `value`. Each `GTab` gets an `id` and points at its panel with `controls`; each `GTabPanel` gets an `id` and points back at its tab with `describedBy`.

<!-- example -->
<BasicUsage />

### Vertical

Set `orientation="vertical"` to stack the tabs in a column.

<!-- example -->
<Vertical />

### Keyboard

Arrow keys (or Up/Down for vertical layouts) move focus, wrapping at the ends. `Home` and `End` jump to the first and last tab. Only the selected tab is reachable with `Tab`.

<!-- example -->
<Keyboard />

## API

### GTabs

<!-- component-meta: GTabs -->

### GTab

<!-- component-meta: GTab -->

### GTabPanels

<!-- component-meta: GTabPanels -->

### GTabPanel

<!-- component-meta: GTabPanel -->
