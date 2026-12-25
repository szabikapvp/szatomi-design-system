<!--
  SzIcon — a Remix Icon glyph (remixicon 4.9.1).
  It inherits currentColor and the surrounding font size unless `size` is set.
-->
<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  /** Remix name without the style suffix ("folder"), or a full "ri-…" class used as is. */
  name: string;
  /** Use the -fill style (selected or current states). Default is -line. */
  fill?: boolean;
  /** Pixel number or any CSS length. */
  size?: number | string;
  /** Accessible name. Leave it out for icons next to text. */
  label?: string;
}>();

const iconClass = computed(() => {
  if (props.name.startsWith("ri-")) return props.name;
  if (/-(line|fill)$/.test(props.name)) return `ri-${props.name}`;
  return `ri-${props.name}-${props.fill ? "fill" : "line"}`;
});

const sizeStyle = computed(() => {
  if (props.size == null) return undefined;
  return { fontSize: typeof props.size === "number" ? `${props.size}px` : props.size };
});
</script>

<template>
  <i
    :class="['sz-icon', iconClass]"
    :style="sizeStyle"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : 'true'"
  />
</template>
