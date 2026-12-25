<!--
  SzGlyph — a large centrepiece icon drawn in square dots, made from any Remix icon.
  Use it at 72px and up, one per view. Never draw letters or numbers in dots.
-->
<script setup lang="ts">
import { onMounted, ref, watch } from "vue";
import { dotPath } from "../utils";

const props = withDefaults(
  defineProps<{
    /** Remix name, e.g. "music-2". */
    name: string;
    size?: number;
    /** Accessible name. Leave it out when text beside it says the same. */
    label?: string;
  }>(),
  { size: 112 },
);

const GRID = 18;
const path = ref("");

async function draw() {
  const name = props.name;
  const result = await dotPath(name, GRID, 0.25);
  if (name === props.name) path.value = result;
}

onMounted(draw);
watch(() => props.name, draw);
</script>

<template>
  <svg
    class="sz-glyph"
    :width="size"
    :height="size"
    :viewBox="`0 0 ${GRID} ${GRID}`"
    fill="currentColor"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : 'true'"
  >
    <path :d="path" />
  </svg>
</template>
