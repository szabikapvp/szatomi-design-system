<!--
  SzTable — records with comparable fields. Body rows are divided by a 1px `border` line;
  there are no column lines and no header fill. Headers use the caption style.
  Custom cells: a scoped slot named `cell-<key>` receives { row, value }.
  Sorting happens here unless `manualSort` is set, then sort the rows yourself on `update:sort`.
-->
<script setup lang="ts" generic="Row extends Record<string, any>">
import { computed } from "vue";
import SzIcon from "./SzIcon.vue";
import type { SortState, TableColumn } from "../types";

const props = withDefaults(
  defineProps<{
    columns: TableColumn<Row>[];
    rows: Row[];
    /** The property that identifies a row. */
    rowKey?: string;
    /** Key of the selected row (filled with surface-active). */
    selectedKey?: string | number;
    /** Make rows clickable; they emit `row-click`. */
    clickable?: boolean;
    /** Shown when there are no rows. */
    empty?: string;
    dense?: boolean;
    caption?: string;
    /** Leave the rows in the order given and only report sort changes. */
    manualSort?: boolean;
  }>(),
  { rowKey: "id", empty: "Nothing to show." },
);

const emit = defineEmits<{ "row-click": [row: Row] }>();

const sort = defineModel<SortState | null>("sort", { default: null });

const primaryIndex = computed(() => {
  const marked = props.columns.findIndex((column) => column.primary);
  return marked >= 0 ? marked : props.clickable ? 0 : -1;
});

function compare(a: unknown, b: unknown): number {
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a ?? "").localeCompare(String(b ?? ""), undefined, { numeric: true });
}

const sortedRows = computed(() => {
  const rows = [...props.rows];
  const state = sort.value;
  if (!state || props.manualSort) return rows;

  const column = props.columns.find((c) => c.key === state.key);
  const valueOf = (row: Row) => (column?.sortValue ? column.sortValue(row) : row[state.key]);
  rows.sort((a, b) => compare(valueOf(a), valueOf(b)) * (state.dir === "desc" ? -1 : 1));
  return rows;
});

function toggleSort(key: string) {
  const state = sort.value;
  sort.value =
    state && state.key === key
      ? { key, dir: state.dir === "asc" ? "desc" : "asc" }
      : { key, dir: "asc" };
}

function sortDir(key: string) {
  return sort.value?.key === key ? sort.value.dir : null;
}

function ariaSort(column: TableColumn<Row>) {
  const dir = sortDir(column.key);
  if (dir === "asc") return "ascending";
  if (dir === "desc") return "descending";
  return column.sortable ? "none" : undefined;
}

function sortIcon(key: string) {
  const dir = sortDir(key);
  return dir === "asc" ? "chevron-up" : dir === "desc" ? "chevron-down" : "chevron-up-down";
}

function keyOf(row: Row, index: number) {
  return row[props.rowKey] ?? index;
}

function activate(row: Row) {
  if (props.clickable) emit("row-click", row);
}
</script>

<template>
  <div class="sz-table-wrap">
    <table :class="['sz-table', { 'sz-table-dense': dense }]">
      <caption v-if="caption" class="sz-table-caption">
        {{
          caption
        }}
      </caption>
      <thead>
        <tr>
          <th
            v-for="column in columns"
            :key="column.key"
            scope="col"
            :style="{ width: column.width, textAlign: column.align ?? 'left' }"
            :aria-sort="ariaSort(column)"
          >
            <button
              v-if="column.sortable"
              type="button"
              class="sz-th-sort"
              @click="toggleSort(column.key)"
            >
              {{ column.label }}
              <SzIcon :name="sortIcon(column.key)" />
            </button>
            <template v-else>{{ column.label }}</template>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(row, index) in sortedRows"
          :key="keyOf(row, index)"
          :class="{ 'sz-tr-click': clickable }"
          :tabindex="clickable ? 0 : undefined"
          :aria-selected="
            selectedKey !== undefined
              ? keyOf(row, index) === selectedKey
                ? 'true'
                : 'false'
              : undefined
          "
          @click="activate(row)"
          @keydown.enter.prevent="activate(row)"
          @keydown.space.prevent="activate(row)"
        >
          <td
            v-for="(column, columnIndex) in columns"
            :key="column.key"
            :class="{ 'sz-td-mono': column.mono, 'sz-td-primary': columnIndex === primaryIndex }"
            :style="{ textAlign: column.align ?? 'left' }"
          >
            <slot :name="`cell-${column.key}`" :row="row" :value="row[column.key]">
              {{ row[column.key] }}
            </slot>
          </td>
        </tr>
        <tr v-if="!sortedRows.length">
          <td :colspan="columns.length" class="sz-td-empty">{{ empty }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style>
/* Table: rows divided by the one allowed divider */
.sz-td-mono {
  font: 400 13px/20px var(--font-mono);
}
.sz-th-sort {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.sz-th-sort:hover,
th[aria-sort="ascending"] .sz-th-sort,
th[aria-sort="descending"] .sz-th-sort {
  color: var(--text);
}
.sz-th-sort .sz-icon {
  font-size: 18px;
}
.sz-tr-click {
  cursor: pointer;
}
.sz-tr-click:hover td {
  background: var(--surface-hover);
}
.sz-tr-click:active td,
.sz-table tr[aria-selected="true"] td {
  background: var(--surface-active);
}
.sz-tr-click td:first-child,
.sz-table tr[aria-selected="true"] td:first-child {
  border-radius: var(--radius-md) 0 0 var(--radius-md);
}
.sz-tr-click td:last-child,
.sz-table tr[aria-selected="true"] td:last-child {
  border-radius: 0 var(--radius-md) var(--radius-md) 0;
}
.sz-tr-click:hover td,
.sz-tr-click:hover + tr td,
.sz-table tr[aria-selected="true"] td,
.sz-table tr[aria-selected="true"] + tr td {
  border-top-color: transparent;
}
.sz-tr-click:focus-visible {
  outline-offset: -2px;
}
.sz-td-empty {
  text-align: center;
  color: var(--muted);
  padding: var(--space-6) var(--space-4) !important;
}
</style>
