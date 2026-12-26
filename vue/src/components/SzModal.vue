<!--
  SzModal — a blocking dialog on `surface`. The screen behind it gets darker (`dim`).
  Focus moves in when it opens, stays inside, and returns to the opener when it closes.
  Use v-model:open. Slots: default (the body) and #actions (buttons, main action last).
-->
<script setup lang="ts">
import { nextTick, onBeforeUnmount, useId, useTemplateRef, watch } from "vue";
import SzButton from "./SzButton.vue";
import { FOCUSABLE } from "../utils";

const props = withDefaults(
  defineProps<{
    title: string;
    /** 360 / 480 / 720 px wide. */
    size?: "sm" | "md" | "lg";
    /** role="alertdialog", for confirmations. */
    alert?: boolean;
    /** Allow Esc, the close button and a click on the scrim to close it. */
    dismissable?: boolean;
  }>(),
  { size: "md", dismissable: true },
);

const open = defineModel<boolean>("open", { default: false });

const id = useId();
const dialog = useTemplateRef<HTMLElement>("dialog");

let previousFocus: HTMLElement | null = null;
let previousOverflow = "";

function close() {
  if (props.dismissable) open.value = false;
}

function focusables(): HTMLElement[] {
  return Array.from(dialog.value?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") {
    event.preventDefault();
    close();
    return;
  }
  if (event.key !== "Tab") return;

  // Keep Tab and Shift+Tab inside the dialog.
  const items = focusables();
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function onScrimPointer(event: MouseEvent) {
  if (event.target !== event.currentTarget || !props.dismissable) return;
  event.preventDefault(); // keeps focus where it is, so it can be restored
  close();
}

async function onOpen() {
  previousFocus = document.activeElement as HTMLElement | null;
  previousOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  document.addEventListener("keydown", onKeydown);

  await nextTick();
  // Start on the first control that is not the close button (usually Cancel).
  const items = focusables();
  const start =
    items.find((el) => !el.classList.contains("sz-modal-x")) ?? items[0] ?? dialog.value;
  start?.focus();
}

function onClose() {
  document.removeEventListener("keydown", onKeydown);
  document.body.style.overflow = previousOverflow;
  previousFocus?.focus();
}

watch(
  open,
  (isOpen, wasOpen) => {
    if (isOpen) onOpen();
    else if (wasOpen) onClose();
  },
  { immediate: true },
);

onBeforeUnmount(() => {
  if (open.value) onClose();
});
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="sz-scrim" @mousedown="onScrimPointer">
      <div
        ref="dialog"
        :role="alert ? 'alertdialog' : 'dialog'"
        aria-modal="true"
        :aria-labelledby="`${id}-title`"
        :aria-describedby="`${id}-body`"
        tabindex="-1"
        :class="['sz-modal', `sz-modal-${size}`]"
      >
        <div class="sz-modal-head">
          <h2 :id="`${id}-title`" class="sz-modal-title">{{ title }}</h2>
          <SzButton
            v-if="dismissable"
            class="sz-modal-x"
            variant="ghost"
            size="sm"
            icon="dismiss"
            aria-label="Close"
            title="Close (esc)"
            @click="close"
          />
        </div>
        <div :id="`${id}-body`" class="sz-modal-body">
          <slot />
        </div>
        <div v-if="$slots.actions" class="sz-modal-actions">
          <slot name="actions" />
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style>
/* Modal: the screen behind it gets darker, the dialog on surface */
.sz-scrim {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
  background: var(--dim);
  animation: sz-fade var(--motion-color);
}
.sz-modal {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-height: calc(100vh - 2 * var(--space-4));
  overflow: auto;
  border-radius: var(--radius-lg);
  background: var(--surface);
  outline: none;
  animation: sz-drop var(--motion-panel);
}
.sz-modal-sm {
  max-width: 360px;
}
.sz-modal-md {
  max-width: 480px;
}
.sz-modal-lg {
  max-width: 720px;
}
.sz-modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-2) var(--space-2) var(--space-4);
  min-height: 46px;
}
.sz-modal-title {
  margin: 0;
  font: 500 16px/22px var(--font-sans);
  letter-spacing: -0.01em;
}
.sz-modal-body {
  padding: 0 var(--space-4) var(--space-4);
  font: 400 13px/18px var(--font-sans);
  color: var(--text);
}
.sz-modal-actions {
  display: flex;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: var(--space-2);
  padding: 0 var(--space-4) var(--space-4);
}
@media (max-width: 599px) {
  .sz-scrim {
    align-items: flex-end;
    padding: var(--space-2);
  }
  .sz-modal-actions {
    flex-direction: column-reverse;
  }
  .sz-modal-actions > .sz-btn {
    width: 100%;
    padding: var(--pad-y-lg) var(--pad-x-lg);
  }
}
.sz-modal-head .sz-btn {
  border-radius: calc(var(--radius-lg) - var(--space-2));
}
</style>
