<script lang="ts" setup>
import { computed } from "vue";

const props = defineProps<{
  value: number;
}>();

const characters = computed(() => {
  const asString = props.value.toLocaleString();
  const result: { char: string; class: string; style: Record<string, string> }[] = [];

  let commasSeen = 0;
  for (let i = asString.length - 1; i >= 0; i--) {
    if (asString[i] === ",") commasSeen++;
  }

  let commaSkips = 0;
  for (let i = 0; i < asString.length; i++) {
    const char = asString[i];
    const isComma = char === ",";
    if (isComma) commaSkips++;

    // digits to the right of this position (excluding commas)
    const zeros = asString.length - 1 - i - commasSeen;
    const place = "1" + "0".repeat(Math.max(0, zeros));

    result.push({
      char: char,
      class: isComma ? "comma" : "digit",
      style: { "--g-number-place": place },
    });
  }

  return result;
});
</script>

<template>
  <span class="g-number" :style="{ '--g-number-value': props.value }">
    <span
      v-for="(character, index) in characters"
      :key="index"
      :style="character.style"
      :class="character.class"
      >{{ character.char === "," ? "," : "" }}</span
    >
  </span>
</template>

<style>
@property --g-number-value {
  syntax: "<integer>";
  inherits: true;
  initial-value: 0;
}

/* https://codepen.io/diegohaz/pen/ogWOQWw */
.g-number {
  display: inline-flex;
  @media (prefers-reduced-motion: no-preference) {
    transition: --g-number-value 0.6s ease-out;
  }

  /* The real value as text, which only screen readers read. */
  &::after {
    content: counter(value);
    position: absolute;
    clip-path: inset(50%);
  }

  .digit {
    display: inline-flex;
    height: 1lh;
    overflow: clip;
    font-variant-numeric: tabular-nums;

    &::before {
      content: "0\A 1\A 2\A 3\A 4\A 5\A 6\A 7\A 8\A 9\A 0";
      white-space: pre;
      --count: round(down, var(--g-number-value) / var(--g-number-place));
      --rest: mod(var(--g-number-value), var(--g-number-place));
      --carry: max(0, var(--rest) - var(--g-number-place) + 1);
      --lines: calc(mod(var(--count), 10) + var(--carry));
      translate: 0 calc(var(--lines) * -1lh);
    }
  }

  .digit,
  .comma {
    --reach: var(--g-number-value) - var(--g-number-place) + 1;
    --show: clamp(0, var(--reach), 1);
    max-width: calc(var(--show) * 1em);
    opacity: var(--show);
  }
}
</style>
