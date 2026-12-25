<!--
  SzName — an entity name (hostname, file name, ID) in bold Space Mono.
  It keeps the colour and size of the text around it.
-->
<script setup lang="ts"></script>

<template>
  <span class="sz-name"><slot /></span>
</template>

<style>
/* Name: an entity name set apart from the text around it */
.sz-name {
  font-family: var(--font-mono);
  font-weight: 700;
}
</style>
