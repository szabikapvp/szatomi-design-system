<!--
  SzButton — triggers an action. Use one `primary` or `main` per screen.
  An icon with no label makes a square icon-only button: give it an aria-label (or a title).
-->
<script setup lang="ts">
import { computed, Text, useAttrs, useSlots } from "vue";
import SzIcon from "./SzIcon.vue";
import SzScramble from "./SzScramble.vue";

const props = withDefaults(
  defineProps<{
    /** `main` is the round red button: icon only, one per screen. */
    variant?: "primary" | "secondary" | "ghost" | "danger" | "main";
    /** 24 / 30 / 44 px tall. */
    size?: "sm" | "md" | "lg";
    /** Icon before the label. */
    icon?: string;
    /** Icon after the label. */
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
  !iconOnly.value && props.icon && "sz-btn-lead",
  !iconOnly.value && props.iconEnd && !props.kbd && "sz-btn-trail",
  props.kbd && "sz-btn-key",
]);

/** The label, when it is plain text: only that can scramble. */
function plainLabel(): string | undefined {
  const nodes = slots.default?.() ?? [];
  if (!nodes.length || nodes.some((node) => node.type !== Text)) return undefined;
  return nodes
    .map((node) => node.children)
    .join("")
    .trim();
}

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
    <SzScramble v-if="plainLabel()" :text="plainLabel()!" />
    <slot v-else />
    <SzIcon v-if="iconEnd" :name="iconEnd" />
    <span v-if="kbd" class="sz-kbd">{{ kbd }}</span>
  </a>
  <button v-else :type="type" :class="classes" :disabled="disabled" :aria-label="ariaLabel">
    <SzIcon v-if="icon" :name="icon" />
    <SzScramble v-if="plainLabel()" :text="plainLabel()!" />
    <slot v-else />
    <SzIcon v-if="iconEnd" :name="iconEnd" />
    <span v-if="kbd" class="sz-kbd">{{ kbd }}</span>
  </button>
</template>

<style>
/* Button: no borders, fills only */
.sz-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--pad-y-md) var(--pad-x-md);
  border: 0;
  border-radius: var(--radius-md);
  font: 500 13px/18px var(--font-sans);
  cursor: pointer;
  white-space: nowrap;
  text-decoration: none;
  background: var(--control);
  color: var(--text);
  transition:
    background-color var(--motion-color),
    color var(--motion-color),
    scale var(--motion);
}
.sz-btn:hover {
  background: var(--control-hover);
}
.sz-btn:active {
  background: var(--control-hover);
  scale: var(--press, 0.98);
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
  background: var(--inverse-hover);
}
.sz-btn-ghost {
  background: transparent;
}
.sz-btn-ghost:hover {
  background: var(--control);
}
.sz-btn-ghost:active {
  background: var(--control);
}
.sz-btn-danger {
  background: var(--control);
  color: var(--accent-text-strong);
}
.sz-btn-danger:hover {
  background: var(--control-hover);
  color: var(--accent-text-hover);
}
.sz-btn-danger:active {
  background: var(--control-hover);
  color: var(--accent-text-hover);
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
/* The one main action of a screen: a red circle, icon only */
.sz-btn-main {
  --icon: var(--icon-on);
  width: var(--control-main);
  height: var(--control-main);
  padding: 0;
  border-radius: var(--radius-full);
  background: var(--accent);
  color: var(--on-accent);
}
.sz-btn-main:hover {
  background: var(--accent-hover);
}
.sz-btn-main:active {
  background: var(--accent-hover);
}
.sz-btn:disabled,
.sz-btn[aria-disabled="true"] {
  background: var(--surface-hover);
  color: var(--faint);
  cursor: not-allowed;
}
.sz-btn-primary .sz-kbd {
  background: var(--inverse-control);
}
.sz-btn-danger .sz-kbd {
  background: var(--control-active);
}
.sz-btn .sz-icon {
  font-size: 16px;
}
.sz-btn-lg .sz-icon {
  font-size: 20px;
}
.sz-btn-main .sz-icon {
  font-size: 30px;
}
/* Less padding beside an icon than beside text: about the space above the icon */
.sz-btn-lead {
  padding-left: var(--pad-icon-md);
}
.sz-btn-trail {
  padding-right: var(--pad-icon-md);
}
.sz-btn-key {
  padding-right: var(--pad-y-md);
}
.sz-btn-sm.sz-btn-lead {
  padding-left: var(--pad-icon-sm);
}
.sz-btn-sm.sz-btn-trail {
  padding-right: var(--pad-icon-sm);
}
.sz-btn-sm.sz-btn-key {
  padding-right: var(--pad-y-sm);
}
.sz-btn-lg.sz-btn-lead {
  padding-left: var(--pad-icon-lg);
}
.sz-btn-lg.sz-btn-trail,
.sz-btn-lg.sz-btn-key {
  padding-right: var(--pad-icon-lg);
}
.sz-btn .sz-kbd {
  border-radius: var(--radius-xs);
}
.sz-btn:is(:disabled, [aria-disabled="true"]):active {
  scale: none;
}
</style>
