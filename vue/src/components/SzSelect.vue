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
      <SzIcon name="arrow-down-s" class="sz-select-chev" />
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
  font: 700 15px/22px var(--font-mono);
  padding: var(--pad-y-md) calc(var(--pad-x-md) + 22px) var(--pad-y-md) var(--pad-x-md);
  cursor: pointer;
  border-radius: var(--radius-md);
}
.sz-select-empty {
  color: var(--muted);
  font-weight: 400;
}
.sz-select option {
  background: var(--control);
  color: var(--text);
}
.sz-select-chev {
  position: absolute;
  right: var(--pad-y-md);
  top: 50%;
  transform: translateY(-50%);
  font-size: 18px;
  color: var(--muted);
  pointer-events: none;
}
</style>
