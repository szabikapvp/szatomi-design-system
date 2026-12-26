<!--
  SzTag — a short label for a state or category: one or two lowercase words.
  Non-neutral tones carry a small square mark; the word always names the state.
-->
<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    tone?: "neutral" | "ok" | "warn" | "accent";
    /** Show the mark on a neutral tag too. */
    dot?: boolean;
  }>(),
  { tone: "neutral" },
);

const showDot = computed(() => props.dot || props.tone !== "neutral");
</script>

<template>
  <span :class="['sz-tag', tone !== 'neutral' && `sz-tag-${tone}`]">
    <span v-if="showDot" class="sz-dot" aria-hidden="true" />
    <slot />
  </span>
</template>

<style>
/* Tag */
.sz-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: var(--pad-y-xs) var(--pad-x-xs);
  border-radius: var(--radius-sm);
  font: 400 12px/16px var(--font-sans);
  background: var(--control);
  color: var(--text);
  white-space: nowrap;
}
.sz-tag-accent {
  color: var(--accent-text-strong);
}
.sz-dot {
  width: 8px;
  height: 8px;
  border-radius: var(--radius-mark);
  background: currentColor;
  flex: none;
}
/* Marks: solid for ok, hatched for warn, red for a failure */
.sz-tag-warn .sz-dot {
  background: repeating-linear-gradient(135deg, currentColor 0 1px, transparent 1px 3px);
}
</style>
