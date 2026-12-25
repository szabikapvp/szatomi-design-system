<!--
  SzStatusLine — reports the result of an action in one terminal-style line.
  The message takes the tone's colour: ok green, info default text, warn amber, error red.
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
      <SzIcon name="close" />
    </button>
  </div>
</template>

<style>
/* StatusLine. 2:1 padding only beside text: next to a trailing control the right side drops to the vertical padding. */
.sz-status {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--pad-y-md) var(--pad-x-md);
  border-radius: var(--radius-lg);
  background: var(--surface);
  font: 400 15px/22px var(--font-mono);
  color: var(--text);
}
.sz-status-msg {
  flex: 1;
  min-width: 0;
}
.sz-status-ok {
  background: var(--ok-subtle);
  color: var(--ok);
}
.sz-status-warn {
  background: var(--warn-subtle);
  color: var(--warn);
}
.sz-status-error {
  background: var(--accent-subtle);
  color: var(--accent-text);
}
.sz-status-x {
  display: inline-flex;
  background: transparent;
  border: 0;
  color: var(--muted);
  font-size: 18px;
  cursor: pointer;
  padding: var(--pad-y-xs) var(--pad-x-xs);
  border-radius: var(--radius-sm);
}
.sz-status-x:hover {
  color: var(--text);
  background: var(--surface-hover);
}
.sz-status-error .sz-status-x:hover {
  background: var(--accent-subtle-active);
}
.sz-status-ok .sz-status-x:hover {
  background: var(--ok-subtle-active);
}
.sz-status-warn .sz-status-x:hover {
  background: var(--warn-subtle-active);
}
.sz-status:has(> .sz-btn:last-child, > .sz-status-x:last-child) {
  padding-right: var(--pad-y-md);
}
</style>
