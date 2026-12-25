<!--
  SzMenu — a button that opens a short list of actions. The list floats over other
  content, so it uses the flat `float` fill: no border, no shadow.
  Enter, Space or ↓ opens it; arrows, Home and End move; Esc closes and refocuses the button.
-->
<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, useTemplateRef, watch } from "vue";
import SzButton from "./SzButton.vue";
import SzIcon from "./SzIcon.vue";
import SzScramble from "./SzScramble.vue";
import type { MenuItem, MenuSeparator } from "../types";

const props = withDefaults(
  defineProps<{
    items: (MenuItem | MenuSeparator)[];
    /** Text button. Leave it out for a ghost "more" icon button. */
    label?: string;
    /** Accessible name of the icon-only button. */
    ariaLabel?: string;
    icon?: string;
    variant?: "primary" | "secondary" | "ghost";
    size?: "sm" | "md" | "lg";
    /** Open from the right edge of the button. */
    align?: "start" | "end";
    defaultOpen?: boolean;
  }>(),
  { ariaLabel: "More", align: "start" },
);

const emit = defineEmits<{ select: [item: MenuItem] }>();

const open = ref(props.defaultOpen);
const root = useTemplateRef<HTMLElement>("root");
const list = useTemplateRef<HTMLElement>("list");

const isSeparator = (item: MenuItem | MenuSeparator): item is MenuSeparator => "separator" in item;

function enabledItems(): HTMLButtonElement[] {
  return Array.from(
    list.value?.querySelectorAll<HTMLButtonElement>(".sz-menu-item:not([disabled])") ?? [],
  );
}

function trigger(): HTMLButtonElement | null {
  return root.value?.querySelector<HTMLButtonElement>(".sz-menu-trigger") ?? null;
}

async function openMenu(focusFirst: boolean) {
  open.value = true;
  if (!focusFirst) return;
  await nextTick();
  enabledItems()[0]?.focus();
}

function close(refocus: boolean) {
  open.value = false;
  if (refocus) trigger()?.focus();
}

function choose(item: MenuItem) {
  close(true);
  item.onSelect?.();
  emit("select", item);
}

function onTriggerClick() {
  if (open.value) close(false);
  else openMenu(true);
}

function onTriggerKeydown(event: KeyboardEvent) {
  if (event.key === "ArrowDown" && !open.value) {
    event.preventDefault();
    openMenu(true);
  }
}

function onMenuKeydown(event: KeyboardEvent) {
  const items = enabledItems();
  const index = items.indexOf(document.activeElement as HTMLButtonElement);

  switch (event.key) {
    case "ArrowDown":
      event.preventDefault();
      items[(index + 1) % items.length]?.focus();
      break;
    case "ArrowUp":
      event.preventDefault();
      items[index <= 0 ? items.length - 1 : index - 1]?.focus();
      break;
    case "Home":
      event.preventDefault();
      items[0]?.focus();
      break;
    case "End":
      event.preventDefault();
      items[items.length - 1]?.focus();
      break;
    case "Escape":
      event.preventDefault();
      close(true);
      break;
    case "Tab":
      close(false);
      break;
  }
}

// A click anywhere outside the menu closes it.
function onDocumentPointer(event: MouseEvent) {
  if (root.value && !root.value.contains(event.target as Node)) close(false);
}

watch(
  open,
  (isOpen) => {
    if (isOpen) document.addEventListener("mousedown", onDocumentPointer);
    else document.removeEventListener("mousedown", onDocumentPointer);
  },
  { immediate: true },
);

onBeforeUnmount(() => document.removeEventListener("mousedown", onDocumentPointer));
</script>

<template>
  <div ref="root" class="sz-menu-wrap">
    <SzButton
      class="sz-menu-trigger"
      :variant="variant ?? (label ? 'secondary' : 'ghost')"
      :size="size"
      :icon="icon ?? (label ? undefined : 'more-2')"
      :icon-end="label ? 'arrow-down-s' : undefined"
      aria-haspopup="menu"
      :aria-expanded="open ? 'true' : 'false'"
      :aria-label="label ? undefined : ariaLabel"
      :title="label ? undefined : ariaLabel"
      @click="onTriggerClick"
      @keydown="onTriggerKeydown"
    >
      <template v-if="label" #default>{{ label }}</template>
    </SzButton>

    <div
      v-if="open"
      ref="list"
      role="menu"
      :class="['sz-menu', { 'sz-menu-end': align === 'end' }]"
      @keydown="onMenuKeydown"
    >
      <template v-for="(item, index) in items" :key="index">
        <div v-if="isSeparator(item)" role="separator" class="sz-menu-sep" />
        <button
          v-else
          type="button"
          role="menuitem"
          tabindex="-1"
          :disabled="item.disabled"
          :class="['sz-menu-item', { 'sz-menu-danger': item.danger }]"
          @click="choose(item)"
        >
          <SzIcon v-if="item.icon" :name="item.icon" />
          <span class="sz-menu-label"><SzScramble :text="item.label" /></span>
          <span v-if="item.kbd" class="sz-kbd">{{ item.kbd }}</span>
        </button>
      </template>
    </div>
  </div>
</template>

<style>
/* Menu: a floating list on the flat float fill, no border, no shadow */
.sz-menu-wrap {
  position: relative;
  display: inline-flex;
}
.sz-menu {
  position: absolute;
  top: calc(100% + var(--space-1));
  left: 0;
  z-index: 40;
  min-width: 200px;
  max-width: min(320px, calc(100vw - 2 * var(--space-4)));
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 6px;
  border-radius: var(--radius-float);
  background: var(--float);
  color: var(--text);
  animation: sz-drop var(--motion);
}
.sz-menu-end {
  left: auto;
  right: 0;
}
.sz-menu-item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  width: 100%;
  padding: var(--pad-y-md) var(--pad-x-sm);
  border: 0;
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--text);
  font: 400 14px/20px var(--font-sans);
  text-align: left;
  cursor: pointer;
  white-space: nowrap;
  transition:
    background-color var(--motion),
    color var(--motion);
}
.sz-menu-item:hover,
.sz-menu-item:focus {
  background: var(--float-hover);
}
.sz-menu-item:focus-visible {
  outline-offset: -2px;
}
.sz-menu-item:active {
  background: var(--float-active);
}
.sz-menu-item .sz-icon {
  font-size: 18px;
  color: inherit;
}
.sz-menu-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sz-menu-item .sz-kbd {
  color: inherit;
  background: transparent;
  padding: 0;
}
.sz-menu-danger,
.sz-menu-danger .sz-icon {
  color: var(--accent-text-strong);
}
.sz-menu-danger:is(:hover, :focus),
.sz-menu-danger:is(:hover, :focus) .sz-icon {
  color: var(--accent-text-hover);
}
.sz-menu-item:disabled {
  color: var(--faint);
  background: transparent;
  cursor: not-allowed;
}
.sz-menu-sep {
  height: var(--border-1);
  margin: var(--space-1) var(--pad-x-sm);
  background: var(--float-hover);
}
.sz-menu-item:has(> .sz-icon) {
  padding-left: var(--pad-icon-md);
}
</style>
