<script setup lang="ts">
const route = useRoute();
const requestUrl = useRequestURL();
const runtimeConfig = useRuntimeConfig();
const { t } = useDocusI18n();

const appBaseURL = runtimeConfig.app?.baseURL || "/";
const rawPrefix =
  (runtimeConfig.public.agentDiscovery as { rawPrefix?: string } | undefined)
    ?.rawPrefix || "/raw";

function joinPath(...segments: string[]): string {
  const joined = segments
    .filter(Boolean)
    .join("/")
    .replace(/\/+/g, "/");
  return joined.startsWith("/") ? joined : `/${joined}`;
}

const rawPath = computed(() => `${joinPath(rawPrefix, route.path)}.md`);
const markdownLink = computed(
  () => `${requestUrl.origin}${joinPath(appBaseURL, rawPath.value)}`,
);

const copied = ref(false);
let copyTimer: ReturnType<typeof setTimeout> | undefined;

async function writeClipboard(text: string) {
  await navigator.clipboard?.writeText(text);
  copied.value = true;
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    copied.value = false;
  }, 1500);
}

onScopeDispose(() => {
  clearTimeout(copyTimer);
});

const items = computed(() => [
  [
    {
      label: t("docs.copy.link"),
      icon: "i-lucide-link",
      onSelect() {
        writeClipboard(markdownLink.value);
      },
    },
    {
      label: t("docs.copy.view"),
      icon: "i-simple-icons-markdown",
      target: "_blank",
      to: markdownLink.value,
    },
    {
      label: t("docs.copy.gpt"),
      icon: "i-simple-icons-openai",
      target: "_blank",
      to: `https://chatgpt.com/?hints=search&q=${encodeURIComponent(`Read ${markdownLink.value} so I can ask questions about it.`)}`,
    },
    {
      label: t("docs.copy.claude"),
      icon: "i-simple-icons-anthropic",
      target: "_blank",
      to: `https://claude.ai/new?q=${encodeURIComponent(`Read ${markdownLink.value} so I can ask questions about it.`)}`,
    },
  ],
]);

async function copyPage() {
  const page = await $fetch<string>(rawPath.value);
  await writeClipboard(page);
}
</script>

<template>
  <UFieldGroup size="sm">
    <UButton
      :label="t('docs.copy.page')"
      :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'"
      color="neutral"
      variant="soft"
      :ui="{
        leadingIcon: 'text-neutral size-3.5',
      }"
      @click="copyPage"
    />

    <UDropdownMenu
      size="sm"
      :items="items"
      :content="{
        align: 'end',
        side: 'bottom',
        sideOffset: 8,
      }"
    >
      <UButton
        icon="i-lucide-chevron-down"
        color="neutral"
        variant="soft"
        :aria-label="t('docs.copy.more')"
        class="border-l border-muted"
      />
    </UDropdownMenu>
  </UFieldGroup>
</template>
