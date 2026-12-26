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
      class="sz-toggle-opt"
      @click="pick(index)"
    >
      <SzIcon v-if="item.icon" :name="item.icon" />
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
  padding: 3px;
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
  padding: var(--pad-y-sm) var(--pad-x-md);
  border: 0;
  border-radius: calc(var(--radius-md) - 3px);
  background: transparent;
  color: var(--text);
  font: 500 13px/18px var(--font-sans);
  cursor: pointer;
  white-space: nowrap;
  transition:
    background-color var(--motion-color),
    color var(--motion-color);
}
.sz-toggle-block .sz-toggle-opt {
  flex: 1;
}
.sz-toggle-sm .sz-toggle-opt {
  padding: 0 var(--pad-x-sm);
}
.sz-toggle-opt .sz-icon {
  font-size: 16px;
}
.sz-toggle-opt:hover {
  background: var(--control-hover);
}
.sz-toggle-opt:active {
  background: var(--control-hover);
}
.sz-toggle-opt[aria-checked="true"],
.sz-toggle-opt[aria-checked="true"]:hover,
.sz-toggle-opt[aria-checked="true"]:active {
  --icon: var(--icon-on);
  background: var(--inverse);
  color: var(--on-inverse);
}
.sz-toggle-opt:disabled {
  background: transparent;
  color: var(--faint);
  cursor: not-allowed;
}
.sz-toggle[aria-disabled="true"] {
  background: var(--surface-hover);
}
.sz-toggle-opt:has(> .sz-icon) {
  padding-left: var(--pad-icon-md);
}
.sz-toggle-sm .sz-toggle-opt:has(> .sz-icon) {
  padding-left: var(--pad-icon-sm);
}
/* The black box slides to the next option, where the browser knows anchors */
@supports (anchor-scope: all) {
  .sz-toggle {
    position: relative;
    isolation: isolate;
    anchor-scope: --sz-on;
  }
  .sz-toggle-opt[aria-checked="true"],
  .sz-toggle-opt[aria-checked="true"]:hover,
  .sz-toggle-opt[aria-checked="true"]:active {
    background: transparent;
    anchor-name: --sz-on;
  }
  .sz-toggle:has([aria-checked="true"]:not(:disabled))::before {
    content: "";
    position: absolute;
    z-index: -1;
    position-anchor: --sz-on;
    inset: anchor(top) anchor(right) anchor(bottom) anchor(left);
    border-radius: calc(var(--radius-md) - 3px);
    background: var(--inverse);
    transition:
      left var(--motion),
      right var(--motion);
  }
}
</style>
