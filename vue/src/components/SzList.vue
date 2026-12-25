<!--
  SzList — the <ul> that holds SzListRow items.
-->
<script setup lang="ts"></script>

<template>
  <ul class="sz-list">
    <slot />
  </ul>
</template>

<style>
/* List */
.sz-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0;
}
/* A faint line between rows, hidden around a filled one */
.sz-list > li {
  border-top: var(--border-1) solid var(--border);
}
.sz-list > li:first-child,
.sz-list > li:hover,
.sz-list > li:hover + li,
.sz-list > li:has(> [aria-current]),
.sz-list > li:has(> [aria-current]) + li {
  border-top-color: transparent;
}
</style>
