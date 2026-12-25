<!--
  SzTabs — switches between views of the same thing. The current tab is filled
  with `inverse`. Arrow keys, Home and End move and select.
  Panels: a slot named after each tab's value (#overview, #logs…), or the default
  slot, which receives { tab } for the current one.
-->
<script setup lang="ts">
import { computed, ref, useId, useSlots } from "vue";
import SzIcon from "./SzIcon.vue";
import SzScramble from "./SzScramble.vue";
import type { TabItem } from "../types";

const props = defineProps<{
  tabs: TabItem[];
  /** Accessible name of the tab list. */
  label?: string;
}>();

const model = defineModel<string>();
const value = computed(() => model.value ?? props.tabs[0]?.value);
const currentIndex = computed(() => props.tabs.findIndex((tab) => tab.value === value.value));
const current = computed(() => props.tabs[currentIndex.value]);

const slots = useSlots();
const hasPanel = computed(
  () => Boolean(current.value) && Boolean(slots[current.value.value] || slots.default),
);

const baseId = useId();
const buttons = ref<HTMLButtonElement[]>([]);

function select(index: number) {
  const tab = props.tabs[index];
  if (!tab || tab.disabled) return;
  model.value = tab.value;
  buttons.value[index]?.focus();
}

function onKeydown(event: KeyboardEvent) {
  const count = props.tabs.length;
  let index = currentIndex.value;
  let step = 0;

  if (event.key === "ArrowRight") step = 1;
  else if (event.key === "ArrowLeft") step = -1;
  else if (event.key === "Home") [index, step] = [-1, 1];
  else if (event.key === "End") [index, step] = [count, -1];
  else return;

  event.preventDefault();
  for (let tries = 0; tries < count; tries++) {
    index = (index + step + count) % count;
    if (!props.tabs[index].disabled) break;
  }
  select(index);
}
</script>

<template>
  <div class="sz-tabs">
    <div role="tablist" class="sz-tablist" :aria-label="label" @keydown="onKeydown">
      <button
        v-for="(tab, index) in tabs"
        :id="`${baseId}-tab-${tab.value}`"
        :key="tab.value"
        ref="buttons"
        type="button"
        role="tab"
        class="sz-tab"
        :aria-selected="index === currentIndex ? 'true' : 'false'"
        :aria-controls="`${baseId}-panel-${tab.value}`"
        :tabindex="index === currentIndex ? 0 : -1"
        :disabled="tab.disabled"
        @click="select(index)"
      >
        <SzIcon v-if="tab.icon" :name="tab.icon" />
        <SzScramble :text="tab.label" />
        <span v-if="tab.count != null" class="sz-tab-count"
          ><SzScramble :text="tab.count" on="change"
        /></span>
      </button>
    </div>

    <div
      v-if="hasPanel"
      :id="`${baseId}-panel-${current.value}`"
      role="tabpanel"
      class="sz-tabpanel"
      tabindex="0"
      :aria-labelledby="`${baseId}-tab-${current.value}`"
    >
      <slot :name="current.value">
        <slot :tab="current" />
      </slot>
    </div>
  </div>
</template>

<style>
/* Tabs: the current tab is filled like the current nav link */
.sz-tablist {
  display: flex;
  gap: var(--space-1);
  overflow-x: auto;
  scrollbar-width: none;
}
.sz-tab {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  flex: none;
  padding: var(--pad-y-sm) var(--pad-x-sm);
  border: 0;
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--muted);
  font: 500 14px/20px var(--font-sans);
  cursor: pointer;
  white-space: nowrap;
  transition:
    background-color var(--motion),
    color var(--motion);
}
.sz-tab:hover {
  background: var(--control);
  color: var(--text);
}
.sz-tab[aria-selected="true"] {
  background: var(--inverse);
  color: var(--on-inverse);
}
.sz-tab:disabled {
  color: var(--faint);
  background: transparent;
  cursor: not-allowed;
}
.sz-tab .sz-icon {
  font-size: 18px;
}
.sz-tab-count {
  font: 400 13px/18px var(--font-sans);
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}
.sz-tabpanel {
  padding-top: var(--space-4);
}
.sz-tabpanel:focus-visible {
  outline-offset: 4px;
}
.sz-table-wrap {
  overflow-x: auto;
  max-width: 100%;
}
.sz-table {
  width: 100%;
  border-collapse: collapse;
  font: 400 14px/20px var(--font-sans);
  color: var(--text);
  font-variant-numeric: tabular-nums;
}
.sz-table-caption {
  caption-side: top;
  text-align: left;
  font: 400 13px/18px var(--font-sans);
  color: var(--muted);
  padding: 0 var(--pad-x-md) var(--space-2);
}
.sz-table th {
  font: 400 13px/18px var(--font-sans);
  color: var(--muted);
  text-align: left;
  vertical-align: bottom;
  padding: var(--pad-y-sm) var(--pad-x-md);
  white-space: nowrap;
}
.sz-table td {
  padding: var(--pad-y-md) var(--pad-x-md);
  border-top: var(--border-1) solid var(--border);
  vertical-align: middle;
}
.sz-table tbody tr:first-child td {
  border-top-color: transparent;
}
.sz-table-dense td {
  padding: var(--pad-y-xs) var(--pad-x-xs);
}
.sz-table-dense th {
  padding: var(--pad-y-xs) var(--pad-x-xs);
}
.sz-tab:has(> .sz-icon) {
  padding-left: var(--pad-icon-sm);
}
</style>
