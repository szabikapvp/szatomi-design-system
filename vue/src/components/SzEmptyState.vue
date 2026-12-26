<!--
  SzEmptyState — fills a list or panel that has nothing in it yet, and says what to do next.
  Slots: default (one muted line of explanation) and #action (usually one primary button).
-->
<script setup lang="ts">
import SzAsciiField from "./SzAsciiField.vue";
import SzGlyph from "./SzGlyph.vue";

withDefaults(defineProps<{ title?: string; icon?: string }>(), { icon: "mail-inbox" });
</script>

<template>
  <div class="sz-empty">
    <SzAsciiField :clear="0.8" />
    <SzGlyph :name="icon" :size="96" class="sz-empty-icon" />
    <div v-if="title" class="sz-empty-title">{{ title }}</div>
    <div v-if="$slots.default" class="sz-empty-text"><slot /></div>
    <div v-if="$slots.action" class="sz-empty-action"><slot name="action" /></div>
  </div>
</template>

<style>
/* EmptyState */
.sz-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--space-2);
  padding: var(--space-7) var(--space-4);
  position: relative;
  overflow: hidden;
}
.sz-empty-icon {
  color: var(--text);
  margin-bottom: var(--space-2);
}
.sz-empty-title {
  font: 500 16px/22px var(--font-sans);
  color: var(--text);
  letter-spacing: -0.01em;
}
.sz-empty-text {
  font: 400 13px/18px var(--font-sans);
  color: var(--muted);
  max-width: 42ch;
}
.sz-empty-action {
  margin-top: var(--space-3);
  display: flex;
  gap: var(--space-2);
  flex-wrap: wrap;
  justify-content: center;
}
.sz-empty > :not(.sz-ascii) {
  position: relative;
}
</style>
