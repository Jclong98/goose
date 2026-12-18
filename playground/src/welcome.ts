/**
 * Default SFC shown when the playground loads without shared state.
 * It runs inside the REPL sandbox, so it imports the published package.
 */
export default `<script lang="ts" setup>
import { GButton, GCard } from "@jclong98/goose";
</script>

<template>
  <div class="grid gap-4 p-6" style="max-width: 640px">
    <GCard class="rounded-lg border p-5">
      <h1 class="mt-0 text-2xl font-bold">Welcome to the Goose Playground</h1>
      <p>
        This is a live SFC editor for <strong>@jclong98/goose</strong>. Edit the
        code and the preview updates instantly.
      </p>
      <ul>
        <li>Pick a component example from the header dropdown</li>
        <li>Add more files with the + button in the file list</li>
        <li>Share your work with the Share button</li>
      </ul>
    </GCard>

    <div class="flex flex-wrap gap-2">
      <GButton variant="primary">Primary</GButton>
      <GButton>Neutral</GButton>
      <GButton variant="danger">Danger</GButton>
      <GButton variant="ghost">Ghost</GButton>
      <GButton variant="link">Link</GButton>
    </div>

    <p class="text-sm opacity-60">
      Components, composables, and directives are imported from the published
      package via esm.sh — exactly like a real app would.
    </p>
  </div>
</template>
`;
