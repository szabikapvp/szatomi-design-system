<!--
  SzSwitch — an on/off setting that applies immediately, with no Save button.
  A 44 × 26 px filled track, not a pill. The knob jumps; it never slides.
-->
<script setup lang="ts">
import { computed, useId } from "vue";

const on = defineModel<boolean>({ default: false });

const props = defineProps<{
  /** Name the thing that is on ("Sync over mobile data"), not a question. */
  label?: string;
  hint?: string;
  disabled?: boolean;
  id?: string;
}>();

const autoId = useId();
const switchId = computed(() => props.id ?? autoId);
</script>

<template>
  <div :class="['sz-check', 'sz-switch-row', { 'sz-check-disabled': disabled }]">
    <button
      :id="switchId"
      type="button"
      role="switch"
      class="sz-switch"
      :aria-checked="on ? 'true' : 'false'"
      :disabled="disabled"
      :aria-describedby="hint ? `${switchId}-hint` : undefined"
      @click="on = !on"
    >
      <span class="sz-switch-knob" />
    </button>
    <span v-if="label || hint" class="sz-check-text">
      <label v-if="label" class="sz-check-label" :for="switchId">{{ label }}</label>
      <span v-if="hint" :id="`${switchId}-hint`" class="sz-check-hint">{{ hint }}</span>
    </span>
  </div>
</template>

<style>
/* Switch (shares the choice styles in base.css) */
.sz-switch {
  position: relative;
  flex: none;
  width: 44px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: var(--radius-md);
  background: var(--control-active);
  cursor: pointer;
  margin: -3px 0;
  transition: background-color var(--motion);
}
.sz-switch:hover {
  background: var(--control-hover);
}
.sz-switch-knob {
  position: absolute;
  left: 4px;
  top: 4px;
  width: 18px;
  height: 18px;
  border-radius: calc(var(--radius-md) - var(--space-1));
  background: var(--surface);
  transition:
    left var(--motion),
    background-color var(--motion);
}
.sz-switch[aria-checked="true"] {
  background: var(--inverse);
}
.sz-switch[aria-checked="true"]:hover {
  background: var(--inverse-hover);
}
.sz-switch[aria-checked="true"] .sz-switch-knob {
  left: 22px;
  background: var(--on-inverse);
}
</style>
