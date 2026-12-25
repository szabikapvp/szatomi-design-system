<!--
  SzCheckbox — turns one independent option on or off.
  A filled 20px box: `control` when off, `inverse` with a check when on, a dash when indeterminate.
-->
<script setup lang="ts">
import { computed, useId, useTemplateRef, watchEffect } from "vue";
import SzIcon from "./SzIcon.vue";

defineOptions({ inheritAttrs: false });

const checked = defineModel<boolean>({ default: false });

const props = defineProps<{
  /** Bold, because clicking it toggles the box. */
  label?: string;
  hint?: string;
  indeterminate?: boolean;
  disabled?: boolean;
  id?: string;
}>();

const autoId = useId();
const inputId = computed(() => props.id ?? autoId);
const input = useTemplateRef<HTMLInputElement>("input");

// `indeterminate` is a DOM property, not an attribute, so it is set by hand.
watchEffect(() => {
  if (input.value) input.value.indeterminate = Boolean(props.indeterminate);
});
</script>

<template>
  <div :class="['sz-check', { 'sz-check-disabled': disabled }]">
    <span class="sz-check-box">
      <input
        :id="inputId"
        ref="input"
        v-model="checked"
        v-bind="$attrs"
        type="checkbox"
        class="sz-check-input"
        :disabled="disabled"
        :aria-describedby="hint ? `${inputId}-hint` : undefined"
      />
      <SzIcon :name="indeterminate ? 'subtract' : 'check'" class="sz-check-mark" />
    </span>
    <span v-if="label || hint" class="sz-check-text">
      <label v-if="label" class="sz-check-label" :for="inputId">{{ label }}</label>
      <span v-if="hint" :id="`${inputId}-hint`" class="sz-check-hint">{{ hint }}</span>
    </span>
  </div>
</template>
