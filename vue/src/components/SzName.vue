<!--
  SzName — an entity name (hostname, file name, ID) in Medium.
  It keeps the colour and size of the text around it.
-->
<script setup lang="ts"></script>

<template>
  <span class="sz-name"><slot /></span>
</template>

<style>
/* Name: an entity name set apart from the text around it */
.sz-name {
  font-weight: 500;
}
</style>
