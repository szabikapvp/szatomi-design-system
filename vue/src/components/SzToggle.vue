<!--
  SzToggle — picks one of 2–4 short options, drawn as connected segments.
  It behaves like a radio group: Tab enters once, the arrow keys move and select.
-->
<script setup lang="ts">
import { computed, ref } from "vue";
import SzIcon from "./SzIcon.vue";
import type { Option } from "../types";
import { normaliseOptions } from "../utils";

const props = withDefaults(
  defineProps<{
    options: Option[];
    /** Accessible name of the group, e.g. "Difficulty". */
    label?: string;
    /** 32 / 36 px segments. */
    size?: "sm" | "md";
    /** Fill the width, with equal segments. */
    block?: boolean;
    disabled?: boolean;
  }>(),
  { size: "md" },
);

const items = computed(() => normaliseOptions(props.options));

// Defaults to the first option when v-model is not set.
const model = defineModel<string>();
const value = computed(() => model.value ?? items.value[0]?.value);
const selectedIndex = computed(() => items.value.findIndex((item) => item.value === value.value));

const buttons = ref<HTMLButtonElement[]>([]);

function pick(index: number) {
  const item = items.value[index];
  if (!item || item.disabled || props.disabled) return;
  model.value = item.value;
  buttons.value[index]?.focus();
}

function onKeydown(event: KeyboardEvent) {
  const forward = event.key === "ArrowRight" || event.key === "ArrowDown";
  const back = event.key === "ArrowLeft" || event.key === "ArrowUp";
  if (!forward && !back) return;
  event.preventDefault();

  const count = items.value.length;
  let index = selectedIndex.value;
  for (let step = 0; step < count; step++) {
    index = (index + (forward ? 1 : -1) + count) % count;
    if (!items.value[index].disabled) break;
  }
  pick(index);
}

// A divider sits between two unselected neighbours only.
function hasDivider(index: number) {
  return index > 0 && index !== selectedIndex.value && index - 1 !== selectedIndex.value;
}
</script>

<template>
  <div
    role="radiogroup"
    :aria-label="label"
    :aria-disabled="disabled ? 'true' : undefined"
    :class="['sz-toggle', { 'sz-toggle-sm': size === 'sm', 'sz-toggle-block': block }]"
    @keydown="onKeydown"
  >
    <button
      v-for="(item, index) in items"
      :key="item.value"
      ref="buttons"
      type="button"
      role="radio"
      :aria-checked="index === selectedIndex ? 'true' : 'false'"
      :tabindex="index === selectedIndex || (selectedIndex < 0 && index === 0) ? 0 : -1"
      :disabled="item.disabled || disabled"
      :class="['sz-toggle-opt', { 'sz-toggle-div': hasDivider(index) }]"
      @click="pick(index)"
    >
      <SzIcon v-if="item.icon" :name="item.icon" :fill="index === selectedIndex" />
      {{ item.label }}
    </button>
  </div>
</template>

<style>
/* Toggle: a radio group shown as connected segments */
.sz-toggle {
  display: inline-flex;
  align-items: stretch;
  gap: 0;
  padding: var(--space-1);
  border-radius: var(--radius-md);
  background: var(--control);
  max-width: 100%;
}
.sz-toggle-block {
  display: flex;
}
.sz-toggle-opt {
  position: relative;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--pad-y-md) var(--pad-x-md);
  border: 0;
  border-radius: calc(var(--radius-md) - var(--space-1));
  background: transparent;
  color: var(--text);
  font: 700 14px/20px var(--font-sans);
  cursor: pointer;
  white-space: nowrap;
}
.sz-toggle-block .sz-toggle-opt {
  flex: 1;
}
.sz-toggle-sm .sz-toggle-opt {
  padding: var(--pad-y-sm) var(--pad-x-sm);
}
.sz-toggle-opt .sz-icon {
  font-size: 18px;
}
.sz-toggle-div::before {
  content: "";
  position: absolute;
  left: 0;
  top: 25%;
  bottom: 25%;
  width: var(--border-1);
  background: var(--border-strong);
}
.sz-toggle-opt:hover {
  background: var(--control-hover);
}
.sz-toggle-opt:active {
  background: var(--control-active);
}
.sz-toggle-opt[aria-checked="true"],
.sz-toggle-opt[aria-checked="true"]:hover,
.sz-toggle-opt[aria-checked="true"]:active {
  background: var(--inverse);
  color: var(--on-inverse);
}
.sz-toggle-opt:disabled {
  background: transparent;
  color: var(--faint);
  cursor: not-allowed;
}
.sz-toggle[aria-disabled="true"] {
  background: var(--surface);
}
</style>
