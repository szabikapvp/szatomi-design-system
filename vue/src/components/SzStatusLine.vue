<!--
  SzStatusLine — reports the result of an action in one line.
  It sits on the flat `float` fill. Only the error tone changes colour, to red text.
  Slots: default (the message; wrap names in SzName) and #action (a small button such as Retry).
-->
<script setup lang="ts">
import SzIcon from "./SzIcon.vue";
import type { Tone } from "../types";

withDefaults(
  defineProps<{
    tone?: Tone;
    /** Show a close button that emits `dismiss`. */
    dismissible?: boolean;
  }>(),
  { tone: "info" },
);

defineEmits<{ dismiss: [] }>();
</script>

<template>
  <div :class="['sz-status', `sz-status-${tone}`]" :role="tone === 'error' ? 'alert' : 'status'">
    <span class="sz-status-msg"><slot /></span>
    <slot name="action" />
    <button
      v-if="dismissible"
      type="button"
      class="sz-status-x"
      aria-label="Dismiss"
      title="Dismiss (esc)"
      @click="$emit('dismiss')"
    >
      <SzIcon name="dismiss" />
    </button>
  </div>
</template>

<style>
/* StatusLine. 2:1 padding only beside text: next to a trailing control the right side drops to the vertical padding. */
.sz-status {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: 10px 16px;
  border-radius: var(--radius-float);
  background: var(--float);
  font: 400 13px/18px var(--font-sans);
  color: var(--text);
}
.sz-status-msg {
  flex: 1;
  min-width: 0;
}
.sz-status-error {
  color: var(--accent-text-strong);
}
.sz-status-x {
  display: inline-flex;
  background: transparent;
  border: 0;
  color: var(--muted);
  font-size: 16px;
  cursor: pointer;
  padding: 7px;
  border-radius: calc(var(--radius-float) - var(--pad-y-md));
  transition:
    background-color var(--motion-color),
    color var(--motion-color);
}
.sz-status-x:hover {
  color: var(--text);
  background: var(--float-hover);
}
.sz-status .sz-btn {
  background: var(--float-hover);
  color: var(--text);
  min-height: var(--control-md);
  border-radius: calc(var(--radius-float) - var(--pad-y-md));
}
.sz-status .sz-btn:hover {
  background: var(--float-active);
}
.sz-status:has(> .sz-btn:last-child, > .sz-status-x:last-child) {
  padding: var(--pad-y-md) var(--pad-y-md) var(--pad-y-md) 16px;
  min-height: 42px;
}
</style>
