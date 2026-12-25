<!--
  SzAsciiField — ASCII characters that fill a large empty area.
  It covers its parent, which needs `position: relative`. Content goes on top.
-->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from "vue";
import { asciiField } from "../utils";

const props = defineProps<{
  /** 0 to 1: leaves an empty ellipse in the middle for content. */
  clear?: number;
}>();

const root = useTemplateRef<HTMLElement>("root");
const text = ref("");
let observer: ResizeObserver | undefined;

function draw() {
  if (!root.value) return;
  const { clientWidth, clientHeight } = root.value;
  text.value = asciiField(Math.ceil(clientWidth / 12), Math.ceil(clientHeight / 18), props.clear);
}

onMounted(() => {
  observer = new ResizeObserver(draw);
  if (root.value) observer.observe(root.value);
  draw();
});
watch(() => props.clear, draw);
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <div ref="root" class="sz-ascii" aria-hidden="true">{{ text }}</div>
</template>
