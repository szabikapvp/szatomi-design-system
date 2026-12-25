<!--
  SzButton — triggers an action. Use one `primary` per screen.
  An icon with no label makes a square icon-only button: give it an aria-label (or a title).
-->
<script setup lang="ts">
import { computed, useAttrs, useSlots } from "vue";
import SzIcon from "./SzIcon.vue";

const props = withDefaults(
  defineProps<{
    variant?: "primary" | "secondary" | "ghost" | "danger";
    /** 32 / 36 / 48 px tall. */
    size?: "sm" | "md" | "lg";
    /** Remix icon before the label. */
    icon?: string;
    /** Remix icon after the label. */
    iconEnd?: string;
    /** Shortcut hint shown in a key box, e.g. "⏎" or "⌘K". */
    kbd?: string;
    /** Renders an <a> styled as a button. */
    href?: string;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
  }>(),
  { variant: "secondary", size: "md", type: "button" },
);

const slots = useSlots();
const attrs = useAttrs();

const iconOnly = computed(() => Boolean(props.icon) && !slots.default);

const classes = computed(() => [
  "sz-btn",
  `sz-btn-${props.variant}`,
  props.size !== "md" && `sz-btn-${props.size}`,
  iconOnly.value && "sz-btn-icon",
]);

// An icon-only button falls back to its title for an accessible name.
const ariaLabel = computed(
  () =>
    (attrs["aria-label"] as string | undefined) ??
    (iconOnly.value ? (attrs.title as string | undefined) : undefined),
);
</script>

<template>
  <a
    v-if="href"
    :href="href"
    :class="classes"
    :aria-label="ariaLabel"
    :aria-disabled="disabled ? 'true' : undefined"
  >
    <SzIcon v-if="icon" :name="icon" />
    <slot />
    <SzIcon v-if="iconEnd" :name="iconEnd" />
    <span v-if="kbd" class="sz-kbd">{{ kbd }}</span>
  </a>
  <button v-else :type="type" :class="classes" :disabled="disabled" :aria-label="ariaLabel">
    <SzIcon v-if="icon" :name="icon" />
    <slot />
    <SzIcon v-if="iconEnd" :name="iconEnd" />
    <span v-if="kbd" class="sz-kbd">{{ kbd }}</span>
  </button>
</template>

<style>
/* Button: no borders; fills only. Clickable text is Bold (700). */
.sz-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--pad-y-md) var(--pad-x-md);
  border: 0;
  border-radius: var(--radius-md);
  font: 700 14px/20px var(--font-sans);
  cursor: pointer;
  white-space: nowrap;
  text-decoration: none;
  background: var(--control);
  color: var(--text);
}
.sz-btn:hover {
  background: var(--control-hover);
}
.sz-btn:active {
  background: var(--control-active);
}
.sz-btn-sm {
  padding: var(--pad-y-sm) var(--pad-x-sm);
}
.sz-btn-lg {
  padding: var(--pad-y-lg) var(--pad-x-lg);
  font-size: 16px;
  line-height: 24px;
}
.sz-btn-primary {
  background: var(--inverse);
  color: var(--on-inverse);
}
.sz-btn-primary:hover {
  background: var(--inverse-hover);
}
.sz-btn-primary:active {
  background: var(--inverse-active);
}
.sz-btn-ghost {
  background: transparent;
}
.sz-btn-ghost:hover {
  background: var(--surface-hover);
}
.sz-btn-ghost:active {
  background: var(--surface-active);
}
.sz-btn-danger {
  background: var(--accent-subtle);
  color: var(--accent-text);
}
.sz-btn-danger:hover {
  background: var(--accent-subtle-hover);
}
.sz-btn-danger:active {
  background: var(--accent-subtle-active);
  color: var(--accent-text-active);
}
.sz-btn-icon {
  width: var(--control-md);
  height: var(--control-md);
  padding: 0;
}
.sz-btn-icon.sz-btn-sm {
  width: var(--control-sm);
  height: var(--control-sm);
}
.sz-btn-icon.sz-btn-lg {
  width: var(--control-lg);
  height: var(--control-lg);
}
.sz-btn:disabled,
.sz-btn[aria-disabled="true"] {
  background: var(--surface);
  color: var(--faint);
  cursor: not-allowed;
}
.sz-btn-primary .sz-kbd {
  background: var(--inverse-active);
}
.sz-btn-danger .sz-kbd {
  background: var(--accent-subtle-active);
}
.sz-btn .sz-icon {
  font-size: 18px;
}
.sz-btn-lg .sz-icon {
  font-size: 20px;
}
</style>
