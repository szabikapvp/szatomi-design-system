<!--
  SzScramble — text that passes through ASCII symbols: when the button or link around it is
  hovered or focused, or (on="change") when the text changes. SzButton uses it already.
  Never in a list (rows, menu items, tabs, options, links next to each other).
  It holds still when the user prefers reduced motion.
-->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from "vue";

const props = withDefaults(
  defineProps<{
    text: string | number;
    on?: "hover" | "change";
  }>(),
  { on: "hover" },
);

const SYMBOLS = "#/+=:*<>%&";

const root = useTemplateRef<HTMLElement>("root");
const frame = ref<{ char: string; width: number }[] | null>(null);
let timer: number | undefined;
let host: HTMLElement | null = null;

function stop() {
  window.clearInterval(timer);
  timer = undefined;
  frame.value = null;
}

function play(from?: string) {
  if (timer || !root.value) return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  const node = Array.from(root.value.childNodes).find(
    (n) => n.nodeType === Node.TEXT_NODE && n.textContent,
  );
  if (!node) return;

  // Lock every letter to its own width, so nothing around the text moves.
  const range = document.createRange();
  let position = 0;
  const letters = Array.from(String(props.text)).map((char, index) => {
    range.setStart(node, position);
    range.setEnd(node, (position += char.length));
    const still = char === " " || (from !== undefined && from[index] === char);
    return { char, still, width: range.getBoundingClientRect().width };
  });

  const end = Math.min(12, 5 + letters.length * 0.5);
  let tick = 0;
  const step = () => {
    if (++tick > end) return stop();
    frame.value = letters.map(({ char, still, width }, index) => {
      const done = still || tick > 3 + (index / letters.length) * (end - 3);
      return { width, char: done ? char : SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)] };
    });
  };
  timer = window.setInterval(step, 35);
  step();
}

const onEnter = () => play();
const onFocus = () => host?.matches(":focus-visible") && play();

onMounted(() => {
  if (props.on === "change") return;
  host = root.value?.closest<HTMLElement>("a, button") ?? root.value;
  host?.addEventListener("pointerenter", onEnter);
  host?.addEventListener("focus", onFocus);
});

watch(
  () => String(props.text),
  (_, from) => {
    if (timer) stop();
    else if (props.on === "change") play(from);
  },
  { flush: "post" },
);

onBeforeUnmount(() => {
  window.clearInterval(timer);
  host?.removeEventListener("pointerenter", onEnter);
  host?.removeEventListener("focus", onFocus);
});
</script>

<template>
  <!-- prettier-ignore -->
  <span ref="root" class="sz-scr"><template v-if="frame"><span class="sz-sr">{{ text }}</span><span aria-hidden="true"><span v-for="(letter, index) in frame" :key="index" class="sz-scr-c" :style="{ width: `${letter.width}px` }">{{ letter.char }}</span></span></template><template v-else>{{ text }}</template></span>
</template>
