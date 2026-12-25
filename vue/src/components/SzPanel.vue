<!--
  SzPanel — groups related content on a `surface` fill. No border, no header rule, no shadow.
  Slots: default (the body) and #actions (small ghost buttons in the header).
-->
<script setup lang="ts">
defineProps<{
  /** A sentence-case title, e.g. "Server". */
  title?: string;
  /** Use when the body is an SzList or SzTable, so rows run almost to the edges. */
  flush?: boolean;
}>();
</script>

<template>
  <section :class="['sz-panel', { 'sz-panel-flush': flush }]">
    <header v-if="title || $slots.actions" class="sz-panel-head">
      <h2 v-if="title" class="sz-panel-title">{{ title }}</h2>
      <span v-else />
      <div v-if="$slots.actions" class="sz-row">
        <slot name="actions" />
      </div>
    </header>
    <div class="sz-panel-body">
      <slot />
    </div>
  </section>
</template>

<style>
/* Panel: surface fill, no outline, no rules */
.sz-panel {
  background: var(--surface);
  border-radius: var(--radius-lg);
  min-width: 0;
}
.sz-panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-3) var(--space-2) var(--space-5);
  min-height: 56px;
}
.sz-panel-title {
  margin: 0;
  font: 500 14px/20px var(--font-sans);
  color: var(--text);
}
.sz-panel-body {
  padding: var(--space-5);
}
.sz-panel-head + .sz-panel-body {
  padding-top: 0;
}
/* Flush: row fills stop 8px from the sides and the bottom, with 16px beside the text. */
.sz-panel-flush .sz-panel-body {
  padding: var(--space-2);
}
.sz-panel-flush .sz-panel-body:first-child:has(> .sz-table-wrap) {
  padding-top: var(--space-4);
}
.sz-panel-flush .sz-panel-head + .sz-panel-body {
  padding-top: 0;
}
/* Nested shapes: outer radius minus the gap */
.sz-panel-head .sz-btn {
  border-radius: calc(var(--radius-lg) - var(--space-3));
}
.sz-panel-flush .sz-lrow,
.sz-panel-flush .sz-acc-btn {
  border-radius: calc(var(--radius-lg) - var(--space-2));
}
.sz-panel-flush .sz-lrow {
  padding-inline: var(--space-4);
}
.sz-panel-flush .sz-table tr > :first-child {
  padding-left: var(--space-4);
}
.sz-panel-flush .sz-table tr > :last-child {
  padding-right: var(--space-4);
}
.sz-panel-flush .sz-panel-body:first-child .sz-table th {
  padding-top: var(--space-2);
}
.sz-panel.sz-panel-flush .sz-table tr td:first-child {
  border-radius: calc(var(--radius-lg) - var(--space-2)) 0 0 calc(var(--radius-lg) - var(--space-2));
}
.sz-panel.sz-panel-flush .sz-table tr td:last-child {
  border-radius: 0 calc(var(--radius-lg) - var(--space-2)) calc(var(--radius-lg) - var(--space-2)) 0;
}
</style>
