<!--
  SzIcon — a Fluent icon: a thin line, filled when it is on.
  It inherits currentColor and the surrounding font size unless `size` is set.
-->
<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  /** Fluent name with dashes, e.g. "folder". See guidebook/17-icon-list.md. */
  name: string;
  /** Filled, for something that is on, such as a liked song. */
  on?: boolean;
  /** Pixel number or any CSS length. */
  size?: number | string;
  /** Accessible name. Leave it out for icons next to text. */
  label?: string;
}>();

const sizeStyle = computed(() => {
  if (props.size == null) return undefined;
  return { fontSize: typeof props.size === "number" ? `${props.size}px` : props.size };
});
</script>

<template>
  <i
    :class="['sz-icon', `fi-${name}`, { 'fi-on': on }]"
    :style="sizeStyle"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : 'true'"
  />
</template>
