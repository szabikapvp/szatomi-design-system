<!--
  SzPrompt — the szatomi command line: a muted sigil, a mono input and matching commands.
  ↑/↓ move through the hints, Tab completes, Enter runs, Esc clears the selection.
-->
<script setup lang="ts">
import { computed, ref } from "vue";
import type { PromptHint } from "../types";

const props = withDefaults(
  defineProps<{
    /** The tool's name, shown before "›". */
    sigil?: string;
    placeholder?: string;
    hints?: PromptHint[];
    /** Accessible name of the input. */
    label?: string;
    autofocus?: boolean;
  }>(),
  { sigil: "szatomi", placeholder: "type a command", hints: () => [], label: "Command" },
);

const emit = defineEmits<{ submit: [command: string] }>();

const value = defineModel<string>({ default: "" });
const active = ref(-1);

const shown = computed(() => {
  const typed = value.value.toLowerCase();
  return props.hints.filter((hint) => !typed || hint.cmd.toLowerCase().startsWith(typed));
});

function submit(command: string) {
  emit("submit", command);
  value.value = "";
  active.value = -1;
}

function onInput() {
  active.value = -1;
}

function onKeydown(event: KeyboardEvent) {
  const count = shown.value.length;
  const current = shown.value[active.value];

  switch (event.key) {
    case "ArrowDown":
      if (!count) return;
      event.preventDefault();
      active.value = (active.value + 1) % count;
      break;
    case "ArrowUp":
      if (!count) return;
      event.preventDefault();
      active.value = active.value <= 0 ? count - 1 : active.value - 1;
      break;
    case "Tab":
      if (!current) return;
      event.preventDefault();
      value.value = `${current.cmd} `;
      active.value = -1;
      break;
    case "Enter":
      event.preventDefault();
      submit(current ? current.cmd : value.value);
      break;
    case "Escape":
      active.value = -1;
      break;
  }
}
</script>

<template>
  <div :class="['sz-prompt', { 'sz-prompt-list': hints.length }]">
    <div class="sz-prompt-line">
      <span class="sz-prompt-sigil" aria-hidden="true">{{ sigil }} ›</span>
      <input
        v-model="value"
        class="sz-prompt-input"
        :placeholder="placeholder"
        :autofocus="autofocus"
        :aria-label="label"
        spellcheck="false"
        autocomplete="off"
        autocapitalize="off"
        @input="onInput"
        @keydown="onKeydown"
      />
    </div>
    <ul v-if="shown.length" class="sz-prompt-hints" role="listbox">
      <li
        v-for="(hint, index) in shown"
        :key="hint.cmd"
        role="option"
        class="sz-prompt-hint"
        :aria-selected="index === active ? 'true' : 'false'"
        @mouseenter="active = index"
        @click="submit(hint.cmd)"
      >
        <span class="sz-prompt-hint-cmd">{{ hint.cmd }}</span>
        <span v-if="hint.desc" class="sz-prompt-hint-desc">{{ hint.desc }}</span>
      </li>
    </ul>
  </div>
</template>

<style>
/* Prompt */
.sz-prompt {
  background: var(--control);
  border-radius: var(--radius-float);
}
.sz-prompt:focus-within {
  outline: var(--border-2) solid var(--focus);
  outline-offset: 2px;
}
.sz-prompt-line {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-height: var(--control-lg);
  padding: var(--pad-y-lg) var(--pad-x-lg);
}
/* With a list of commands it is a panel, with the same corners and row fills as a flush Panel */
.sz-prompt-list {
  border-radius: var(--radius-lg);
}
.sz-prompt-list .sz-prompt-line {
  padding: var(--space-4) var(--space-4) var(--space-2);
}
.sz-prompt-list .sz-prompt-line:last-child {
  padding-bottom: var(--space-4);
}
.sz-prompt-sigil {
  font: 400 13px/18px var(--font-mono);
  color: var(--muted);
  white-space: nowrap;
}
.sz-prompt-input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--text);
  font: 400 13px/18px var(--font-mono);
  caret-color: var(--text);
  padding: 0;
}
.sz-prompt-input::placeholder {
  color: var(--muted);
}
.sz-prompt-hints {
  list-style: none;
  margin: 0;
  padding: 0 var(--space-1) var(--space-1);
}
.sz-prompt-hint {
  display: flex;
  gap: var(--space-3);
  align-items: baseline;
  padding: var(--pad-y-md) var(--pad-x-md);
  border-radius: calc(var(--radius-lg) - var(--space-1));
  cursor: pointer;
  transition: background-color var(--motion-color);
}
.sz-prompt-hint:hover {
  background: var(--control-hover);
}
.sz-prompt-hint[aria-selected="true"] {
  background: var(--inverse);
}
.sz-prompt-hint-cmd {
  font: 400 13px/18px var(--font-mono);
  color: var(--text);
  white-space: nowrap;
}
.sz-prompt-hint-desc {
  font: 400 13px/18px var(--font-sans);
  color: var(--muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sz-prompt-hint[aria-selected="true"] .sz-prompt-hint-cmd {
  color: var(--on-inverse);
}
.sz-prompt-hint[aria-selected="true"] .sz-prompt-hint-desc {
  color: var(--inverse-muted);
}
</style>
