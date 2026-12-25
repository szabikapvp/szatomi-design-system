<!--
  SzTag — a short mono label for a state or category: one or two lowercase words.
  Non-neutral tones carry a dot; the word always names the state.
-->
<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    tone?: "neutral" | "ok" | "warn" | "accent";
    /** Show the dot on a neutral tag too. */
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
  gap: var(--space-1);
  padding: var(--pad-y-xs) var(--pad-x-xs);
  border-radius: var(--radius-sm);
  font: 400 13px/16px var(--font-mono);
  background: var(--control);
  color: var(--text);
  white-space: nowrap;
}
.sz-tag-accent {
  background: var(--accent-subtle);
  color: var(--accent-text);
}
.sz-tag-warn {
  background: var(--warn-subtle);
  color: var(--warn);
}
.sz-tag-ok {
  background: var(--ok-subtle);
  color: var(--ok);
}
.sz-dot {
  width: 8px;
  height: 8px;
  border-radius: var(--radius-full);
  background: currentColor;
  flex: none;
}
</style>
