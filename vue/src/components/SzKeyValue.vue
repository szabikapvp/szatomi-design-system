<!--
  SzKeyValue — the properties of one thing as label/value pairs.
  Two columns from 600px; below that each label sits above its value.
  Rich values: a scoped slot named `value-<index>` receives { item }.
-->
<script setup lang="ts">
import type { KeyValueItem } from "../types";

defineProps<{ items: KeyValueItem[] }>();
</script>

<template>
  <dl class="sz-kv">
    <template v-for="(item, index) in items" :key="index">
      <dt class="sz-kv-k">{{ item.label }}</dt>
      <dd :class="['sz-kv-v', { 'sz-kv-mono': item.mono }]">
        <slot :name="`value-${index}`" :item="item">{{ item.value }}</slot>
      </dd>
    </template>
  </dl>
</template>

<style>
/* KeyValue */
.sz-kv {
  display: grid;
  grid-template-columns: minmax(96px, max-content) 1fr;
  gap: var(--space-2) var(--space-5);
  margin: 0;
}
.sz-kv-k {
  font: 400 13px/22px var(--font-sans);
  color: var(--muted);
}
.sz-kv-v {
  margin: 0;
  font: 400 14px/22px var(--font-sans);
  color: var(--text);
  min-width: 0;
  overflow-wrap: anywhere;
}
.sz-kv-mono {
  font: 400 13px/22px var(--font-mono);
}
@media (max-width: 599px) {
  .sz-kv {
    grid-template-columns: 1fr;
    gap: 0;
  }
  .sz-kv-v {
    margin-bottom: var(--space-3);
  }
}
</style>
