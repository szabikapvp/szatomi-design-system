<!--
  SzBreadcrumbs — where a page sits, written as a mono path: szatomi / notes / groceries.md.
  The last item is the current page. Items without an href emit `select` when clicked.
-->
<script setup lang="ts">
import type { Crumb } from "../types";

withDefaults(defineProps<{ items: Crumb[]; label?: string }>(), { label: "Breadcrumb" });

defineEmits<{ select: [item: Crumb, index: number] }>();
</script>

<template>
  <nav class="sz-crumbs-nav" :aria-label="label">
    <ol class="sz-crumbs">
      <li v-for="(item, index) in items" :key="index" class="sz-crumb">
        <span v-if="index === items.length - 1" class="sz-crumb-current" aria-current="page">
          {{ item.label }}
        </span>
        <a v-else-if="item.href" class="sz-crumb-link" :href="item.href">{{ item.label }}</a>
        <button v-else type="button" class="sz-crumb-link" @click="$emit('select', item, index)">
          {{ item.label }}
        </button>
        <span v-if="index < items.length - 1" class="sz-crumb-sep" aria-hidden="true">/</span>
      </li>
    </ol>
  </nav>
</template>

<style>
/* Breadcrumbs: a mono path */
.sz-crumbs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-1);
  list-style: none;
  margin: 0;
  padding: 0;
  font: 400 14px/20px var(--font-mono);
}
.sz-crumb {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  min-width: 0;
}
.sz-crumb-link {
  font: 700 14px/20px var(--font-mono);
  color: var(--muted);
  text-decoration: none;
  background: transparent;
  border: 0;
  cursor: pointer;
  padding: var(--pad-y-2xs) var(--pad-x-2xs);
  border-radius: var(--radius-sm);
}
.sz-crumb-link:hover {
  color: var(--text);
  background: var(--surface-hover);
}
.sz-crumb-link:active {
  background: var(--surface-active);
}
.sz-crumb-current {
  font-weight: 700;
  color: var(--text);
  padding: var(--pad-y-2xs) var(--pad-x-2xs);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sz-crumb-sep {
  color: var(--muted);
}
</style>
