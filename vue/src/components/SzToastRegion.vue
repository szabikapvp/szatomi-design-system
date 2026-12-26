<!--
  SzToastRegion — pins SzStatusLines to the bottom-right corner as toasts
  (full width at the bottom on phones). Dismiss ok toasts after ~4 s, keep errors.
-->
<script setup lang="ts">
defineProps<{
  /** Render in place instead of in <body>. */
  inline?: boolean;
}>();
</script>

<template>
  <Teleport to="body" :disabled="inline">
    <div class="sz-toasts" aria-live="polite">
      <slot />
    </div>
  </Teleport>
</template>

<style>
/* ToastRegion: StatusLines pinned to the corner */
.sz-toasts {
  position: fixed;

  bottom: var(--space-4);
  z-index: 60;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  width: min(420px, calc(100vw - 2 * var(--space-4)));
  left: 50%;
  transform: translateX(-50%);
}
@media (max-width: 599px) {
  .sz-toasts {
    left: var(--space-2);
    right: var(--space-2);
    bottom: var(--space-2);
    width: auto;
    transform: none;
  }
}
</style>
