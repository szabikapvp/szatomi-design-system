<!--
  SzCodeBlock — code, config or output shown exactly, in Geist Mono on a `control` fill.
  The header holds the file name, a muted language label and a Copy button.
-->
<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from "vue";
import SzButton from "./SzButton.vue";
import SzName from "./SzName.vue";

const props = withDefaults(
  defineProps<{
    code: string;
    /** File name, shown as an SzName. */
    title?: string;
    lang?: string;
    /** Muted line numbers that are not copied. */
    lineNumbers?: boolean;
    /** Wrap long lines instead of scrolling sideways. */
    wrap?: boolean;
    /** Show the Copy button. */
    copy?: boolean;
  }>(),
  { copy: true },
);

const copied = ref(false);
let resetTimer: number | undefined;

const lines = computed(() => props.code.replace(/\n$/, "").split("\n"));
const hasHeader = computed(() => Boolean(props.title || props.lang || props.copy));

async function copyCode() {
  try {
    await navigator.clipboard.writeText(props.code);
    copied.value = true;
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => (copied.value = false), 2000);
  } catch {
    /* clipboard access can be refused; the code stays selectable */
  }
}

onBeforeUnmount(() => window.clearTimeout(resetTimer));
</script>

<template>
  <figure class="sz-code">
    <figcaption v-if="hasHeader" class="sz-code-head">
      <span class="sz-code-meta">
        <SzName v-if="title">{{ title }}</SzName>
        <span v-if="lang" class="sz-code-lang">{{ lang }}</span>
      </span>
      <SzButton
        v-if="copy"
        variant="ghost"
        size="sm"
        :icon="copied ? 'check' : 'file-copy'"
        @click="copyCode"
      >
        {{ copied ? "Copied" : "Copy" }}
      </SzButton>
    </figcaption>
    <!-- Whitespace inside <pre> is displayed, so this element is deliberately kept on one line. -->
    <!-- prettier-ignore -->
    <pre :class="['sz-code-pre', { 'sz-code-wrap': wrap }]"><code v-if="lineNumbers"><span v-for="(line, index) in lines" :key="index" class="sz-code-line"><span class="sz-code-ln" aria-hidden="true">{{ index + 1 }}</span>{{ line }}</span></code><code v-else>{{ code }}</code></pre>
  </figure>
</template>

<style>
/* CodeBlock */
.sz-code {
  margin: 0;
  border-radius: var(--radius-md);
  background: var(--control);
  min-width: 0;
}
.sz-code-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding: var(--space-1) var(--space-1) 0 var(--pad-x-md);
  min-height: 40px;
}
.sz-code-meta {
  display: inline-flex;
  align-items: baseline;
  gap: var(--space-2);
  font: 400 13px/18px var(--font-sans);
  color: var(--text);
  min-width: 0;
}
.sz-code-lang {
  color: var(--muted);
}
.sz-code-pre {
  margin: 0;
  padding: var(--pad-y-md) var(--pad-x-md) var(--space-4);
  overflow-x: auto;
  font: 400 13px/20px var(--font-mono);
  color: var(--text);
  tab-size: 2;
}
.sz-code-head + .sz-code-pre {
  padding-top: var(--space-1);
}
.sz-code-pre code {
  font: inherit;
}
.sz-code-wrap {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.sz-code-line {
  display: block;
}
.sz-code-ln {
  display: inline-block;
  width: 3ch;
  margin-right: var(--space-3);
  text-align: right;
  color: var(--muted);
  user-select: none;
}
.sz-code-head .sz-btn {
  border-radius: calc(var(--radius-md) - var(--space-1));
}
</style>
