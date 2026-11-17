<script setup lang="ts">
import { demoRegistry } from "@endui/react/demos";
import { createElement, type ReactNode } from "react";
import { createRoot, hydrateRoot, type Root } from "react-dom/client";

const props = defineProps<{
  demo: string;
}>();

const entry = demoRegistry[props.demo];

if (!entry) {
  const known = Object.keys(demoRegistry).join(", ") || "none";
  throw new Error(`Unknown React demo: ${props.demo}. Registered: ${known}`);
}

const element = createElement(entry as () => ReactNode);

// The string is built while pages are prerendered and stored in the payload.
// The browser only hydrates that HTML, so the static site never loads
// `react-dom/server`.
const markup = useState(`react-demo:${props.demo}`, () => "");

const container = ref<HTMLElement | null>(null);
let root: Root | null = null;

onMounted(() => {
  if (!container.value) return;
  const node = container.value;

  if (!node.innerHTML.trim()) {
    root = createRoot(node);
    root.render(element);
    return;
  }

  root = hydrateRoot(node, element);
});

onBeforeUnmount(() => {
  root?.unmount();
  root = null;
});

if (import.meta.server) {
  const { renderToString } = await import("react-dom/server");
  markup.value = renderToString(element);
}
</script>

<template>
  <div
    class="ed-demo my-8 rounded-ed-lg border border-ed-border bg-ed-bg bg-ed-grid p-6 text-ed-fg"
  >
    <!-- eslint-disable-next-line vue/no-v-html -- prerendered React tree -->
    <div
      ref="container"
      v-html="markup"
    />
  </div>
</template>
