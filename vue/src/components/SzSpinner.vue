<!--
  SzSpinner — a terminal spinner: | / - \ stepped every 120 ms, never eased.
  It holds still when the user prefers reduced motion. The only moving element in szatomi.
-->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

defineProps<{
  /** e.g. "Connecting to homelab-01". Without one, screen readers hear "Loading". */
  label?: string;
}>();

const FRAMES = ["|", "/", "-", "\\"];
const frame = ref(0);
let timer: number | undefined;

onMounted(() => {
  const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (still) return;
  timer = window.setInterval(() => {
    frame.value = (frame.value + 1) % FRAMES.length;
  }, 120);
});

onBeforeUnmount(() => window.clearInterval(timer));
</script>

<template>
  <span class="sz-spinner" role="status">
    <span class="sz-spinner-glyph" aria-hidden="true">{{ FRAMES[frame] }}</span>
    <span v-if="label" class="sz-spinner-label">{{ label }}</span>
    <span v-else class="sz-sr">Loading</span>
  </span>
</template>

<style>
/* Spinner: a stepped terminal spinner, never eased */
.sz-spinner {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font: 400 15px/22px var(--font-mono);
  color: var(--muted);
}
.sz-spinner-glyph {
  display: inline-block;
  width: 1ch;
  font-weight: 700;
  color: var(--text);
}
</style>
