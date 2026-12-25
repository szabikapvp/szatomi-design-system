<!--
  SzTooltip — a small inverse label for an icon-only control or its shortcut.
  Appears instantly on hover and keyboard focus, hides on Esc.
  Default slot: one focusable element (usually an icon SzButton). Text: `content` or #content.
-->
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
const hovered = ref(false);
const visible = computed(() => props.open ?? hovered.value);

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
    @mouseenter="hovered = true"
    @mouseleave="hovered = false"
    @focusin="hovered = true"
    @focusout="hovered = false"
    @keydown.esc="hovered = false"
  >
    <Trigger />
    <span :id="id" role="tooltip" :hidden="!visible" :class="['sz-tip', `sz-tip-${side}`]">
      <slot name="content">{{ content }}</slot>
    </span>
  </span>
</template>

<style>
/* Tooltip: the inverse fill, instant */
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
  padding: var(--pad-y-xs) var(--pad-x-xs);
  border-radius: var(--radius-sm);
  background: var(--inverse);
  color: var(--on-inverse);
  font: 400 13px/18px var(--font-sans);
  white-space: nowrap;
  pointer-events: none;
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
  background: var(--inverse-active);
  color: var(--on-inverse);
}
</style>
