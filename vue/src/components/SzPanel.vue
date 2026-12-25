<!--
  SzPanel — groups related content on a `surface` fill. No border, no header rule, no shadow.
  Slots: default (the body) and #actions (small ghost buttons in the header).
-->
<script setup lang="ts">
defineProps<{
  /** A sentence-case mono caption, e.g. "Server". */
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
  padding: var(--space-3) var(--space-4);
  min-height: 44px;
}
.sz-panel-title {
  margin: 0;
  font: 700 12px/16px var(--font-mono);
  color: var(--muted);
  line-height: 1;
}
.sz-panel-body {
  padding: var(--space-4);
}
.sz-panel-head + .sz-panel-body {
  padding-top: 0;
}
.sz-panel-flush .sz-panel-body {
  padding: var(--space-1);
}
.sz-panel-flush .sz-panel-head + .sz-panel-body {
  padding-top: var(--space-1);
}
</style>
