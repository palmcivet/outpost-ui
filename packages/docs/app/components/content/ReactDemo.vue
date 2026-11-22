<script setup lang="ts">
import {
  type DemoLocale,
  type DemoProps,
  demoRegistry,
} from "@outpost-ui/react/demos";
import { createElement, type ReactNode } from "react";
import { createRoot, hydrateRoot, type Root } from "react-dom/client";

const props = defineProps<{
  demo: string;
}>();

const { locale } = useDocusI18n();

const demoLocale = computed<DemoLocale>(() =>
  String(locale.value).toLowerCase().startsWith("en") ? "en" : "zh-cn",
);

function resolveEntry(name: string): (props: DemoProps) => ReactNode {
  const entry = demoRegistry[name];
  if (!entry) {
    const known = Object.keys(demoRegistry).join(", ") || "none";
    throw new Error(`Unknown React demo: ${name}. Registered: ${known}`);
  }
  return entry as (props: DemoProps) => ReactNode;
}

function buildElement() {
  return createElement(resolveEntry(props.demo), { locale: demoLocale.value });
}

// Keyed by both locale and demo slug so prerendered payloads for `/zh-cn/...`
// and `/en/...` never collide. Freeze `initialMarkup` at setup time so Vue
// `v-html` never overwrites the DOM after React `hydrateRoot` takes ownership.
const markup = useState(
  `react-demo:${demoLocale.value}:${props.demo}`,
  () => "",
);

if (import.meta.server) {
  const { renderToString } = await import("react-dom/server");
  markup.value = renderToString(buildElement());
}

const initialMarkup = markup.value;

const container = useTemplateRef<HTMLDivElement>("container");
let root: Root | null = null;

onMounted(() => {
  if (!container.value) return;
  const node = container.value;
  const element = buildElement();

  if (!node.innerHTML.trim()) {
    root = createRoot(node);
    root.render(element);
    return;
  }

  root = hydrateRoot(node, element);
});

watch([() => props.demo, demoLocale], () => {
  root?.render(buildElement());
});

onBeforeUnmount(() => {
  root?.unmount();
  root = null;
});
</script>

<template>
  <div
    data-slot="demo"
    class="my-5 rounded-op-lg border border-op-border bg-op-bg bg-op-grid p-6 text-op-fg"
  >
    <!-- eslint-disable-next-line vue/no-v-html -- prerendered React tree -->
    <div
      ref="container"
      v-html="initialMarkup"
    />
  </div>
</template>
