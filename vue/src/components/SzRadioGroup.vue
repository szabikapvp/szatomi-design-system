<!--
  SzRadioGroup — picks exactly one option from a short, stacked list.
  Native radios, so the arrow keys move the choice. Use `inline` for one row of short options.
-->
<script setup lang="ts">
import { computed, useId } from "vue";
import type { Option } from "../types";
import { normaliseOptions } from "../utils";

const model = defineModel<string | null>({ default: null });

const props = defineProps<{
  options: Option[];
  /** The group's label. */
  label?: string;
  inline?: boolean;
  disabled?: boolean;
  /** The radios' name attribute. Generated when left out. */
  name?: string;
}>();

const autoId = useId();
const groupName = computed(() => props.name ?? autoId);
const items = computed(() => normaliseOptions(props.options));
</script>

<template>
  <div
    role="radiogroup"
    :aria-labelledby="label ? `${groupName}-label` : undefined"
    :class="['sz-radios', { 'sz-radios-inline': inline }]"
  >
    <div v-if="label" :id="`${groupName}-label`" class="sz-field-label">{{ label }}</div>
    <div class="sz-radios-list">
      <div
        v-for="item in items"
        :key="item.value"
        :class="['sz-check', { 'sz-check-disabled': item.disabled || disabled }]"
      >
        <span class="sz-check-box">
          <input
            :id="`${groupName}-${item.value}`"
            v-model="model"
            type="radio"
            class="sz-check-input sz-radio-input"
            :name="groupName"
            :value="item.value"
            :disabled="item.disabled || disabled"
            :aria-describedby="item.hint ? `${groupName}-${item.value}-hint` : undefined"
          />
          <span class="sz-radio-dot" aria-hidden="true" />
        </span>
        <span class="sz-check-text">
          <label class="sz-check-label" :for="`${groupName}-${item.value}`">{{ item.label }}</label>
          <span v-if="item.hint" :id="`${groupName}-${item.value}-hint`" class="sz-check-hint">
            {{ item.hint }}
          </span>
        </span>
      </div>
    </div>
  </div>
</template>

<style>
/* RadioGroup (shares the choice styles in base.css) */
.sz-radio-dot {
  position: absolute;
  left: 6px;
  top: 6px;
  width: 8px;
  height: 8px;
  border-radius: var(--radius-full);
  background: var(--on-inverse);
  pointer-events: none;
  visibility: hidden;
}
.sz-radio-input:checked + .sz-radio-dot {
  visibility: visible;
}
.sz-radios {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  border: 0;
  padding: 0;
  margin: 0;
}
.sz-radios-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}
.sz-radios-inline .sz-radios-list {
  flex-direction: row;
  flex-wrap: wrap;
  gap: var(--space-3) var(--space-5);
}
</style>
