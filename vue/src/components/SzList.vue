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
  gap: 2px;
}
</style>
