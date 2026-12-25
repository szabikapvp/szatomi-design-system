<!--
  SzThemeToggle — a ghost icon button that flips between the dark and light themes.
-->
<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import SzButton from "./SzButton.vue";
import { getTheme, setTheme } from "../utils";

withDefaults(defineProps<{ size?: "sm" | "md" | "lg" }>(), { size: "sm" });

const theme = ref<"dark" | "light">("dark");
onMounted(() => (theme.value = getTheme()));

const next = computed(() => (theme.value === "dark" ? "light" : "dark"));

function toggle() {
  setTheme(next.value);
  theme.value = next.value;
}
</script>

<template>
  <SzButton
    variant="ghost"
    :size="size"
    :icon="theme === 'dark' ? 'weather-sunny' : 'weather-moon'"
    :aria-label="`Switch to ${next} theme`"
    :title="`Switch to ${next} theme`"
    @click="toggle"
  />
</template>
