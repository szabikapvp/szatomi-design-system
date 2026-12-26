<!--
  SzNavBar — the 56px top bar of every szatomi tool: the wordmark, "/ tool",
  section links and, in the #actions slot, buttons such as SzThemeToggle.
-->
<script setup lang="ts">
import type { NavLink } from "../types";

withDefaults(
  defineProps<{
    /** The szatomi wordmark image. Without it the name is set in text. */
    logoSrc?: string;
    /** The current tool's name, shown as "/ notes". */
    tool?: string;
    homeHref?: string;
    links?: NavLink[];
  }>(),
  { homeHref: "/", links: () => [] },
);
</script>

<template>
  <nav class="sz-nav" aria-label="Main">
    <a class="sz-nav-brand" :href="homeHref">
      <img v-if="logoSrc" class="sz-logo" :src="logoSrc" alt="szatomi" />
      <span v-else class="h3">szatomi</span>
      <span v-if="tool" class="sz-nav-tool">{{ tool }}</span>
    </a>
    <div class="sz-nav-links">
      <a
        v-for="link in links"
        :key="link.label"
        class="sz-nav-link"
        :href="link.href ?? '#'"
        :aria-current="link.active ? 'page' : undefined"
      >
        {{ link.label }}
      </a>
    </div>
    <div v-if="$slots.actions" class="sz-nav-actions">
      <slot name="actions" />
    </div>
  </nav>
</template>

<style>
/* NavBar: surface fill, no rule under it */
.sz-nav {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  height: 46px;
  padding: 0 var(--space-2) 0 var(--space-4);
  background: var(--surface);
  border-radius: var(--radius-lg);
}
.sz-nav-brand {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  text-decoration: none;
  color: var(--text);
  flex: none;
}
.sz-logo {
  height: 18px;
  width: auto;
  display: block;
}
.sz-nav-tool {
  font: 400 13px/18px var(--font-sans);
  color: var(--muted);
}
.sz-nav-tool::before {
  content: "/ ";
}
.sz-nav-links {
  display: flex;
  gap: var(--space-1);
  flex: 1;
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: none;
}
.sz-nav-link {
  font: 500 13px/18px var(--font-sans);
  color: var(--muted);
  text-decoration: none;
  padding: var(--pad-y-md) var(--pad-x-md);
  border-radius: calc(var(--radius-lg) - var(--space-2));
  white-space: nowrap;
  transition:
    background-color var(--motion-color),
    color var(--motion-color);
}
.sz-nav-link:hover {
  background: var(--control);
  color: var(--text);
}
.sz-nav-link[aria-current="page"] {
  color: var(--on-inverse);
  background: var(--inverse);
}
.sz-nav-actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  flex: none;
}
@media (max-width: 599px) {
  .sz-nav-tool {
    display: none;
  }
}
[data-theme="dark"] .sz-logo {
  filter: invert(1);
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) .sz-logo {
    filter: invert(1);
  }
}
.sz-nav .sz-btn {
  border-radius: calc(var(--radius-lg) - var(--space-2));
}
</style>
