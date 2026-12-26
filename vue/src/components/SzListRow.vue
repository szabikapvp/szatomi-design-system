<!--
  SzListRow — one line of an SzList: a lead column, a title, muted metadata
  and trailing content (#trailing slot or the `trailing` prop).
-->
<script setup lang="ts">
import SzIcon from "./SzIcon.vue";

defineProps<{
  title: string;
  meta?: string;
  /** Shown in the lead column (a number or shortcut key). */
  index?: number | string;
  /** Icon for the lead column instead of an index. */
  icon?: string;
  /** Plain trailing text, e.g. a size. Use the #trailing slot for a tag. */
  trailing?: string;
  /** Destructive row: red text. */
  danger?: boolean;
  /** The current or keyboard-selected item. It turns black. */
  selected?: boolean;
  href?: string;
}>();

defineEmits<{ click: [event: MouseEvent] }>();
</script>

<template>
  <li>
    <component
      :is="href ? 'a' : 'button'"
      :href="href"
      :type="href ? undefined : 'button'"
      :class="['sz-lrow', { 'sz-lrow-danger': danger }]"
      :aria-current="selected ? 'true' : undefined"
      @click="$emit('click', $event)"
    >
      <span class="sz-lrow-lead" aria-hidden="true">
        <SzIcon v-if="icon" :name="icon" />
        <template v-else-if="index != null">{{ index }}</template>
      </span>
      <span class="sz-lrow-main">
        <span class="sz-lrow-title">{{ title }}</span>
        <span v-if="meta" class="sz-lrow-meta">{{ meta }}</span>
      </span>
      <span v-if="$slots.trailing || trailing" class="sz-lrow-trail">
        <slot name="trailing">{{ trailing }}</slot>
      </span>
    </component>
  </li>
</template>

<style>
/* ListRow */
.sz-lrow {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--pad-y-md) var(--pad-x-md);
  border-radius: 12px;
  color: var(--text);
  text-decoration: none;
  cursor: pointer;
  background: transparent;
  border: 0;
  width: 100%;
  text-align: left;
  font: inherit;
  transition:
    background-color var(--motion-color),
    color var(--motion-color);
}
.sz-lrow:hover {
  background: var(--surface-hover);
}
.sz-lrow[aria-current="true"] {
  background: var(--inverse);
  color: var(--on-inverse);
  --icon: var(--icon-on);
}
.sz-lrow-lead {
  font: 400 12px/16px var(--font-sans);
  color: var(--muted);
  width: 20px;
  flex: none;
}
.sz-lrow-danger {
  color: var(--accent-text);
}
.sz-lrow-danger .sz-lrow-lead {
  color: var(--accent-text);
}
.sz-lrow-lead .sz-icon {
  font-size: 16px;
}
.sz-lrow[aria-current="true"] .sz-lrow-lead {
  color: var(--on-inverse);
}
.sz-lrow-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.sz-lrow-title {
  font: 400 13px/18px var(--font-sans);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sz-lrow-meta {
  font: 400 12px/16px var(--font-sans);
  color: var(--muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sz-lrow-trail {
  flex: none;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font: 400 12px/16px var(--font-sans);
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}
@media (max-width: 599px) {
  .sz-lrow {
    padding: var(--pad-y-lg) var(--pad-x-lg);
  }
}
.sz-lrow:active {
  scale: var(--press, 0.99);
}
.sz-lrow[aria-current="true"] :is(.sz-lrow-meta, .sz-lrow-trail) {
  color: var(--inverse-muted);
}
.sz-lrow-danger[aria-current="true"],
.sz-lrow-danger[aria-current="true"] .sz-lrow-lead {
  color: var(--inverse-accent-text);
}
</style>
