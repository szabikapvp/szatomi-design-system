<!--
  SzProgress — how far a task has got: a row of 16 squares under a label, with the value beside it.
  The squares fill up and the number just changes. Use SzSpinner when the total is unknown.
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
    /** `error` turns the value red. */
    tone?: "ok" | "error";
  }>(),
  { max: 100, showValue: true },
);

const id = useId();
const percent = computed(() => Math.max(0, Math.min(100, (props.value / props.max) * 100)));
const filled = computed(() => Math.round((percent.value / 100) * 16));
const shownValue = computed(() => props.valueText ?? `${Math.round(percent.value)}%`);
</script>

<template>
  <div :class="['sz-progress', tone && `sz-progress-${tone}`]">
    <span v-if="label" :id="`${id}-label`" class="sz-progress-label">{{ label }}</span>
    <div class="sz-progress-row">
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
        <i v-for="square in 16" :key="square" :class="{ on: square <= filled }" />
      </div>
      <span v-if="showValue" class="sz-progress-value">{{ shownValue }}</span>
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
  align-items: center;
  justify-content: flex-start;
  gap: var(--space-3);
}
.sz-progress-label {
  font: 400 13px/18px var(--font-sans);
  color: var(--text);
}
.sz-progress-value {
  font: 400 12px/16px var(--font-sans);
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}
.sz-progress-track {
  display: flex;
  gap: 2px;
  flex: none;
  color: var(--text);
}
.sz-progress-ok .sz-progress-value {
  color: var(--text);
}
.sz-progress-error .sz-progress-value {
  color: var(--accent-text);
}
.sz-progress-track i {
  width: 8px;
  height: 8px;
  background: var(--control-active);
  transition: background-color var(--motion-color);
}
.sz-progress-track .on {
  background: currentColor;
}
</style>
