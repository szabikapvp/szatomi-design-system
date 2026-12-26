<!--
  SzTooltip — a small floating label for an icon-only control or its shortcut.
  Appears after half a second on hover, at once with the keyboard, hides on Esc.
  Default slot: one focusable element (usually an icon SzButton). Text: `content` or #content.
-->
<script lang="ts">
/** When the last tooltip closed. The next one doesn't wait if that was just now. */
let lastClosed = 0;
</script>

<script setup lang="ts">
import { cloneVNode, computed, ref, useId, useSlots } from "vue";

const props = withDefaults(
  defineProps<{
    content?: string;
    side?: "top" | "bottom";
    /** Force it open (for previews and screenshots). */
    open?: boolean;
  }>(),
  { side: "top", open: undefined },
);

const id = useId();
const shown = ref(false);
const wait = ref("0ms");
const visible = computed(() => props.open ?? shown.value);

function show(delay: string) {
  wait.value = delay;
  shown.value = true;
}
function leave() {
  if (shown.value) lastClosed = Date.now();
  shown.value = false;
}

// Point the trigger at the tooltip, so screen readers announce it as a description.
const slots = useSlots();
function Trigger() {
  const [first] = slots.default?.() ?? [];
  return first ? cloneVNode(first, { "aria-describedby": id }) : null;
}
</script>

<template>
  <span
    class="sz-tip-wrap"
    @mouseenter="show(Date.now() - lastClosed < 300 ? '0ms' : '500ms')"
    @mouseleave="leave"
    @focusin="show('0ms')"
    @focusout="shown = false"
    @keydown.esc="shown = false"
  >
    <Trigger />
    <span
      :id="id"
      role="tooltip"
      :hidden="!visible"
      :style="{ '--tip-wait': wait }"
      :class="['sz-tip', `sz-tip-${side}`]"
    >
      <slot name="content">{{ content }}</slot>
    </span>
  </span>
</template>

<style>
/* Tooltip: the flat float fill */
.sz-tip-wrap {
  position: relative;
  display: inline-flex;
}
.sz-tip {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  z-index: 45;
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--pad-y-md) var(--pad-x-md);
  border-radius: var(--radius-md);
  background: var(--float);
  color: var(--text);
  font: 400 12px/16px var(--font-sans);
  white-space: nowrap;
  pointer-events: none;
  animation: sz-fade var(--motion) var(--tip-wait, 500ms) backwards;
}
.sz-tip[hidden] {
  display: none;
}
.sz-tip-top {
  bottom: calc(100% + var(--space-2));
}
.sz-tip-bottom {
  top: calc(100% + var(--space-2));
}
.sz-tip .sz-kbd {
  background: transparent;
  color: var(--muted);
  padding: 0;
}
</style>
