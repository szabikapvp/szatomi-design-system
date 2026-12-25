<!--
  SzProgress — how far a task has got: a flat 8px bar under a label and a mono value.
  No stripes, no animation. Use SzSpinner when the total is unknown.
-->
<script setup lang="ts">
import { computed, useId } from "vue";

const props = withDefaults(
  defineProps<{
    value: number;
    max?: number;
    label?: string;
    /** Replaces the percentage, e.g. "12 of 40 files". */
    valueText?: string;
    showValue?: boolean;
    /** Green when done, red when the task failed. */
    tone?: "ok" | "error";
  }>(),
  { max: 100, showValue: true },
);

const id = useId();
const percent = computed(() => Math.max(0, Math.min(100, (props.value / props.max) * 100)));
const shownValue = computed(() => props.valueText ?? `${Math.round(percent.value)}%`);
</script>

<template>
  <div :class="['sz-progress', tone && `sz-progress-${tone}`]">
    <div v-if="label || showValue" class="sz-progress-row">
      <span v-if="label" :id="`${id}-label`" class="sz-progress-label">{{ label }}</span>
      <span v-else />
      <span v-if="showValue" class="sz-progress-value">{{ shownValue }}</span>
    </div>
    <div
      class="sz-progress-track"
      role="progressbar"
      aria-valuemin="0"
      :aria-valuemax="max"
      :aria-valuenow="value"
      :aria-valuetext="valueText"
      :aria-labelledby="label ? `${id}-label` : undefined"
      :aria-label="label ? undefined : 'Progress'"
    >
      <div class="sz-progress-bar" :style="{ width: `${percent}%` }" />
    </div>
  </div>
</template>

<style>
/* Progress */
.sz-progress {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  min-width: 0;
}
.sz-progress-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-3);
}
.sz-progress-label {
  font: 400 14px/20px var(--font-sans);
  color: var(--text);
}
.sz-progress-value {
  font: 400 13px/18px var(--font-mono);
  color: var(--muted);
}
.sz-progress-track {
  height: 8px;
  border-radius: 2px;
  background: var(--control);
  overflow: hidden;
}
.sz-progress-bar {
  height: 100%;
  background: var(--text);
}
.sz-progress-ok .sz-progress-bar {
  background: var(--ok);
}
.sz-progress-error .sz-progress-bar {
  background: var(--accent);
}
.sz-progress-ok .sz-progress-value {
  color: var(--ok);
}
.sz-progress-error .sz-progress-value {
  color: var(--accent-text);
}
</style>
