<!--
  SzInput — a labelled single-line field, set in mono because what the user types is data.
  Use v-model. Extra attributes (placeholder, type, autocomplete…) go to the <input>.
-->
<script setup lang="ts">
import { computed, useId } from "vue";

defineOptions({ inheritAttrs: false });

const model = defineModel<string>({ default: "" });

const props = defineProps<{
  label?: string;
  /** Muted helper line under the field. */
  hint?: string;
  /** Replaces the hint, fills the field red and sets the message in red. */
  error?: string;
  /** Fixed mono text before the value, e.g. "~/" or "https://". */
  prefix?: string;
  id?: string;
  disabled?: boolean;
}>();

const autoId = useId();
const inputId = computed(() => props.id ?? autoId);
const message = computed(() => props.error || props.hint);
</script>

<template>
  <div :class="['sz-field', { 'sz-field-error': error, 'sz-field-disabled': disabled }]">
    <label v-if="label" class="sz-field-label" :for="inputId">{{ label }}</label>
    <div class="sz-input-wrap">
      <span v-if="prefix" class="sz-input-prefix" aria-hidden="true">{{ prefix }}</span>
      <input
        :id="inputId"
        v-model="model"
        v-bind="$attrs"
        class="sz-input"
        spellcheck="false"
        :disabled="disabled"
        :aria-invalid="error ? 'true' : undefined"
        :aria-describedby="message ? `${inputId}-msg` : undefined"
      />
    </div>
    <div v-if="message" :id="`${inputId}-msg`" class="sz-field-hint">{{ message }}</div>
  </div>
</template>
