<!--
  SzListRow — one line of an SzList: a lead column, a bold mono title, muted metadata
  and trailing content (#trailing slot or the `trailing` prop).
-->
<script setup lang="ts">
import SzIcon from "./SzIcon.vue";

defineProps<{
  title: string;
  meta?: string;
  /** Shown in the lead column (a number or shortcut key). Replaced by › when selected. */
  index?: number | string;
  /** Remix icon for the lead column instead of an index. */
  icon?: string;
  /** Plain trailing text, e.g. a size. Use the #trailing slot for a tag. */
  trailing?: string;
  /** Destructive row: red text and a red hover. */
  danger?: boolean;
  /** The current or keyboard-selected item. */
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
        <template v-if="selected">›</template>
        <SzIcon v-else-if="icon" :name="icon" />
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
  border-radius: var(--radius-md);
  color: var(--text);
  text-decoration: none;
  cursor: pointer;
  background: transparent;
  border: 0;
  width: 100%;
  text-align: left;
  font: inherit;
}
.sz-lrow:hover {
  background: var(--surface-hover);
}
.sz-lrow[aria-current="true"] {
  background: var(--surface-active);
}
.sz-lrow-lead {
  font: 400 13px/18px var(--font-mono);
  color: var(--muted);
  width: 2ch;
  flex: none;
}
.sz-lrow-danger {
  color: var(--accent-text);
}
.sz-lrow-danger .sz-lrow-lead {
  color: var(--accent-text);
}
.sz-lrow-danger:hover {
  background: var(--accent-subtle);
}
.sz-lrow-danger:active,
.sz-lrow-danger[aria-current="true"] {
  background: var(--accent-subtle-active);
}
.sz-lrow-lead .sz-icon {
  font-size: 16px;
}
.sz-lrow[aria-current="true"] .sz-lrow-lead {
  color: var(--accent-text);
  font-weight: 700;
}
.sz-lrow-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.sz-lrow-title {
  font: 700 15px/22px var(--font-mono);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sz-lrow-meta {
  font: 400 13px/18px var(--font-mono);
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
  font: 400 13px/18px var(--font-mono);
  color: var(--muted);
}
@media (max-width: 599px) {
  .sz-lrow {
    padding: var(--pad-y-lg) var(--pad-x-lg);
  }
}
</style>
