<!--
  SzTextarea — the multi-line version of SzInput, for notes and configs.
  Same states as SzInput. It resizes vertically only.
-->
<script setup lang="ts">
import { computed, useId } from "vue";

defineOptions({ inheritAttrs: false });

const model = defineModel<string>({ default: "" });

const props = withDefaults(
  defineProps<{
    label?: string;
    hint?: string;
    error?: string;
    rows?: number;
    id?: string;
    disabled?: boolean;
  }>(),
  { rows: 4 },
);

const autoId = useId();
const fieldId = computed(() => props.id ?? autoId);
const message = computed(() => props.error || props.hint);
</script>

<template>
  <div :class="['sz-field', { 'sz-field-error': error, 'sz-field-disabled': disabled }]">
    <label v-if="label" class="sz-field-label" :for="fieldId">{{ label }}</label>
    <div class="sz-input-wrap sz-textarea-wrap">
      <textarea
        :id="fieldId"
        v-model="model"
        v-bind="$attrs"
        class="sz-input sz-textarea"
        spellcheck="false"
        :rows="rows"
        :disabled="disabled"
        :aria-invalid="error ? 'true' : undefined"
        :aria-describedby="message ? `${fieldId}-msg` : undefined"
      />
    </div>
    <div v-if="message" :id="`${fieldId}-msg`" class="sz-field-hint">{{ message }}</div>
  </div>
</template>

<style>
/* Textarea (shares the field styles in base.css) */
.sz-textarea-wrap {
  align-items: stretch;
}
.sz-textarea {
  resize: vertical;
  min-height: 60px;
}
</style>
