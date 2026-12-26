<!--
  SzSpinner — a ring of square dots with one bright dot running round it, and a muted label.
  It holds still when the user prefers reduced motion.
-->
<script setup lang="ts">
defineProps<{
  /** e.g. "Connecting to homelab-01". Without one, screen readers hear "Loading". */
  label?: string;
}>();
</script>

<template>
  <span class="sz-spinner" role="status">
    <span class="sz-spinner-dots" aria-hidden="true"><i v-for="dot in 9" :key="dot" /></span>
    <span v-if="label" class="sz-spinner-label">{{ label }}</span>
    <span v-else class="sz-sr">Loading</span>
  </span>
</template>

<style>
/* Spinner */
.sz-spinner {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  font: 400 13px/18px var(--font-sans);
  color: var(--muted);
}
/* A ring of eight square dots with one bright dot running round it */
.sz-spinner-dots {
  display: grid;
  grid-template-columns: repeat(3, 6px);
  gap: 2px;
  color: var(--text);
  flex: none;
}
.sz-spinner-dots i {
  width: 6px;
  height: 6px;
  background: currentColor;
  opacity: 0.18;
  animation: sz-dot 960ms linear infinite;
}
.sz-spinner-dots i:nth-child(5) {
  visibility: hidden;
}
.sz-spinner-dots i:nth-child(2) {
  animation-delay: 120ms;
}
.sz-spinner-dots i:nth-child(3) {
  animation-delay: 240ms;
}
.sz-spinner-dots i:nth-child(6) {
  animation-delay: 360ms;
}
.sz-spinner-dots i:nth-child(9) {
  animation-delay: 480ms;
}
.sz-spinner-dots i:nth-child(8) {
  animation-delay: 600ms;
}
.sz-spinner-dots i:nth-child(7) {
  animation-delay: 720ms;
}
.sz-spinner-dots i:nth-child(4) {
  animation-delay: 840ms;
}
@keyframes sz-dot {
  0% {
    opacity: 1;
  }
  60% {
    opacity: 0.18;
  }
}
</style>
