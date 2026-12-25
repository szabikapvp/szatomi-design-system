<!--
  SzAccordion — headings that open secondary detail in place. 
  One section at a time unless `multiple`. Rich content: a slot named after each item's value.
  v-model holds the list of open values.
-->
<script setup lang="ts">
import { useId } from "vue";
import SzIcon from "./SzIcon.vue";
import type { AccordionItem } from "../types";

const props = defineProps<{
  items: AccordionItem[];
  multiple?: boolean;
}>();

const open = defineModel<string[]>({ default: () => [] });
const baseId = useId();

function isOpen(value: string) {
  return open.value.includes(value);
}

function toggle(value: string) {
  if (isOpen(value)) open.value = open.value.filter((v) => v !== value);
  else open.value = props.multiple ? [...open.value, value] : [value];
}
</script>

<template>
  <div class="sz-acc">
    <div
      v-for="item in items"
      :key="item.value"
      :class="['sz-acc-item', { 'sz-acc-open': isOpen(item.value) }]"
    >
      <h3 class="sz-acc-h">
        <button
          :id="`${baseId}-${item.value}-button`"
          type="button"
          class="sz-acc-btn"
          :aria-expanded="isOpen(item.value) ? 'true' : 'false'"
          :aria-controls="`${baseId}-${item.value}-panel`"
          @click="toggle(item.value)"
        >
          <SzIcon
            :name="isOpen(item.value) ? 'arrow-down-s' : 'arrow-right-s'"
            class="sz-acc-chev"
          />
          <span class="sz-acc-title">{{ item.title }}</span>
          <span v-if="item.meta" class="sz-acc-meta">{{ item.meta }}</span>
        </button>
      </h3>
      <div
        v-show="isOpen(item.value)"
        :id="`${baseId}-${item.value}-panel`"
        role="region"
        class="sz-acc-panel"
        :aria-labelledby="`${baseId}-${item.value}-button`"
      >
        <slot :name="item.value">{{ item.content }}</slot>
      </div>
    </div>
  </div>
</template>

<style>
/* Accordion */
.sz-acc {
  display: flex;
  flex-direction: column;
  gap: 0;
}
.sz-acc-h {
  margin: 0;
}
.sz-acc-btn {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  width: 100%;
  padding: var(--pad-y-md) var(--pad-x-md) var(--pad-y-md) var(--pad-icon-md);
  border: 0;
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--text);
  font: 400 14px/20px var(--font-sans);
  text-align: left;
  cursor: pointer;
  transition:
    background-color var(--motion),
    color var(--motion);
}
.sz-acc-btn:hover {
  background: var(--control);
}
.sz-acc-btn:active {
  background: var(--control-hover);
}
.sz-acc-chev {
  font-size: 18px;
  color: var(--muted);
}
.sz-acc-title {
  flex: 1;
  min-width: 0;
}
.sz-acc-meta {
  font: 400 13px/18px var(--font-sans);
  color: var(--muted);
}
.sz-acc-panel {
  padding: var(--space-1) var(--pad-x-md) var(--space-3)
    calc(var(--pad-icon-md) + 18px + var(--space-2));
  font: 400 14px/20px var(--font-sans);
  color: var(--muted);
  animation: sz-fade var(--motion);
}
.sz-acc-item {
  border-top: var(--border-1) solid var(--border);
}
.sz-acc-item:first-child,
.sz-acc-item:has(.sz-acc-btn:hover),
.sz-acc-item:has(.sz-acc-btn:hover) + .sz-acc-item {
  border-top-color: transparent;
}
</style>
