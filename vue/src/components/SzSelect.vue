<!--
  SzSelect — picks one value from five or more options. It is the native <select>,
  so the keyboard, screen readers and the phone's own picker all work.
  For 2–4 short options use SzToggle instead.
-->
<script setup lang="ts">
import { computed, useId } from "vue";
import SzIcon from "./SzIcon.vue";
import type { Option } from "../types";
import { normaliseOptions } from "../utils";

defineOptions({ inheritAttrs: false });

const model = defineModel<string>({ default: "" });

const props = defineProps<{
  options: Option[];
  label?: string;
  hint?: string;
  error?: string;
  /** Start empty with this muted, unselectable first option ("Pick a host"). */
  placeholder?: string;
  id?: string;
  disabled?: boolean;
}>();

const autoId = useId();
const fieldId = computed(() => props.id ?? autoId);
const message = computed(() => props.error || props.hint);
const items = computed(() => normaliseOptions(props.options));
const isEmpty = computed(() => model.value === "");
</script>

<template>
  <div :class="['sz-field', { 'sz-field-error': error, 'sz-field-disabled': disabled }]">
    <label v-if="label" class="sz-field-label" :for="fieldId">{{ label }}</label>
    <div class="sz-input-wrap sz-select-wrap">
      <select
        :id="fieldId"
        v-model="model"
        v-bind="$attrs"
        :class="['sz-select', { 'sz-select-empty': isEmpty }]"
        :disabled="disabled"
        :aria-invalid="error ? 'true' : undefined"
        :aria-describedby="message ? `${fieldId}-msg` : undefined"
      >
        <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
        <option
          v-for="item in items"
          :key="item.value"
          :value="item.value"
          :disabled="item.disabled"
        >
          {{ item.label }}
        </option>
      </select>
      <SzIcon name="chevron-down" class="sz-select-chev" />
    </div>
    <div v-if="message" :id="`${fieldId}-msg`" class="sz-field-hint">{{ message }}</div>
  </div>
</template>

<style>
/* Select (shares the field styles in base.css) */
.sz-select-wrap {
  position: relative;
  padding: 0;
}
.sz-select {
  appearance: none;
  -webkit-appearance: none;
  width: 100%;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--text);
  font: 400 13px/18px var(--font-sans);
  padding: var(--pad-y-md) calc(var(--pad-x-md) + 20px) var(--pad-y-md) var(--pad-x-md);
  cursor: pointer;
  border-radius: var(--radius-md);
}
.sz-select-empty {
  color: var(--muted);
}
.sz-select option {
  background: var(--control);
  color: var(--text);
}
.sz-select-chev {
  position: absolute;
  right: var(--pad-icon-md);
  top: 50%;
  transform: translateY(-50%);
  font-size: 16px;
  color: var(--muted);
  pointer-events: none;
}
/* The open list as a float that covers the field, where the browser allows it */
@supports (appearance: base-select) {
  .sz-select,
  .sz-select::picker(select) {
    appearance: base-select;
  }
  .sz-select::picker-icon {
    display: none;
  }
  .sz-select::picker(select) {
    inset: auto;
    top: anchor(top);
    left: anchor(left);
    min-width: anchor-size(width);
    margin: 0;
    border: 0;
    padding: var(--space-1);
    border-radius: var(--radius-float);
    background: var(--float);
    color: var(--text);
  }
  .sz-select option {
    min-height: var(--control-md);
    padding: var(--pad-y-md) var(--pad-x-md);
    border-radius: calc(var(--radius-float) - var(--space-1));
    background: transparent;
  }
  .sz-select option:is(:hover, :focus-visible) {
    background: var(--float-hover);
    outline: 0;
  }
  .sz-select option:checked {
    background: var(--inverse);
    color: var(--on-inverse);
  }
  .sz-select option:disabled {
    color: var(--faint);
  }
  .sz-select option::checkmark {
    display: none;
  }
}
</style>
