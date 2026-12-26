<!--
  SzPagination — page numbers with previous/next. The current page uses the inverse fill.
  Below 600px the numbers collapse into "3 / 12". Use v-model:page.
-->
<script setup lang="ts">
import { computed } from "vue";
import SzButton from "./SzButton.vue";

const props = withDefaults(
  defineProps<{
    pageCount: number;
    /** Pages shown on each side of the current one. */
    siblings?: number;
    label?: string;
  }>(),
  { siblings: 1, label: "Pagination" },
);

const page = defineModel<number>("page", { default: 1 });

const count = computed(() => Math.max(1, props.pageCount));

type Item = number | "gap-start" | "gap-end";

/** 1 … 4 5 6 … 12 — a gap that would hide a single page shows the page instead. */
const items = computed<Item[]>(() => {
  const last = count.value;
  const start = Math.max(2, page.value - props.siblings);
  const end = Math.min(last - 1, page.value + props.siblings);
  const list: Item[] = [1];

  if (start === 3) list.push(2);
  else if (start > 3) list.push("gap-start");

  for (let n = start; n <= end; n++) list.push(n);

  if (end === last - 2) list.push(last - 1);
  else if (end < last - 2) list.push("gap-end");

  if (last > 1) list.push(last);
  return list;
});

function go(n: number) {
  if (n >= 1 && n <= count.value) page.value = n;
}
</script>

<template>
  <nav class="sz-pages" :aria-label="label">
    <SzButton
      variant="ghost"
      size="sm"
      icon="chevron-left"
      aria-label="Previous page"
      title="Previous page"
      :disabled="page <= 1"
      @click="go(page - 1)"
    />
    <template v-for="item in items" :key="item">
      <span v-if="typeof item === 'string'" class="sz-pages-gap" aria-hidden="true">…</span>
      <button
        v-else
        type="button"
        class="sz-pg"
        :aria-label="`Page ${item}`"
        :aria-current="item === page ? 'page' : undefined"
        @click="go(item)"
      >
        {{ item }}
      </button>
    </template>
    <span class="sz-pages-count">{{ page }} / {{ count }}</span>
    <SzButton
      variant="ghost"
      size="sm"
      icon="chevron-right"
      aria-label="Next page"
      title="Next page"
      :disabled="page >= count"
      @click="go(page + 1)"
    />
  </nav>
</template>

<style>
/* Pagination */
.sz-pages {
  display: flex;
  align-items: center;
  gap: var(--space-1);
}
.sz-pg {
  min-width: var(--control-md);
  height: var(--control-md);
  padding: 0 var(--pad-y-sm);
  border: 0;
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--text);
  font: 400 13px/18px var(--font-sans);
  cursor: pointer;
  font-variant-numeric: tabular-nums;
  transition:
    background-color var(--motion-color),
    color var(--motion-color);
}
.sz-pg:hover {
  background: var(--control);
}
.sz-pg:active {
  background: var(--control);
}
.sz-pg[aria-current="page"] {
  background: var(--inverse);
  color: var(--on-inverse);
}
.sz-pages-gap {
  min-width: var(--control-md);
  text-align: center;
  font: 400 13px/18px var(--font-sans);
  color: var(--muted);
}
.sz-pages-count {
  display: none;
  font: 400 13px/18px var(--font-sans);
  color: var(--muted);
  padding: 0 var(--space-2);
  font-variant-numeric: tabular-nums;
}
@media (max-width: 599px) {
  .sz-pg,
  .sz-pages-gap {
    display: none;
  }
  .sz-pages-count {
    display: inline;
  }
}
</style>
