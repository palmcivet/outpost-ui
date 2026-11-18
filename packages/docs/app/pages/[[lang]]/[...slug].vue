<script setup lang="ts">
import type { Collections, ContentNavigationItem } from "@nuxt/content";
import { findPageHeadline } from "@nuxt/content/utils";

type DocsPageRecord = Collections["docs_zh_cn"];

definePageMeta({
  layout: "docs",
});

const route = useRoute();
const { locale, isEnabled, t } = useDocusI18n();
const { isOpen } = useAssistant();
const appConfig = useAppConfig();
const navigation = inject<Ref<ContentNavigationItem[]>>("navigation");
const { componentDocTabs } = useFrameworkTabs();

const localeKey = computed(() => String(locale.value).replaceAll("-", "_"));
const collectionName = computed(
  () =>
    (isEnabled.value ? `docs_${localeKey.value}` : "docs") as keyof Collections,
);

const routeKey = computed(() =>
  route.path.replace(/^\/+/, "").replaceAll("/", "_"),
);

const [{ data: page }, { data: surround }] = await Promise.all([
  useAsyncData(`doc:${routeKey.value}`, () =>
    queryCollection(collectionName.value)
      .path(route.path)
      .first() as Promise<DocsPageRecord | null>,
  ),
  useAsyncData(`surround:${routeKey.value}`, () =>
    queryCollectionItemSurroundings(collectionName.value, route.path, {
      fields: ["description"],
    }),
  ),
]);

if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Page not found",
    fatal: true,
  });
}

const title = page.value.seo?.title || page.value.title || "";
const description =
  page.value.seo?.description || page.value.description || "";

const headline = ref(findPageHeadline(navigation?.value, page.value?.path));
const breadcrumbs = computed(() =>
  findPageBreadcrumbs(navigation?.value, page.value?.path || ""),
);

useSeo({
  title,
  description,
  type: "article",
  modifiedAt: (page.value as unknown as Record<string, unknown>).modifiedAt as
    | string
    | undefined,
  breadcrumbs,
});

watch(
  () => navigation?.value,
  () => {
    headline.value =
      findPageHeadline(navigation?.value, page.value?.path) || headline.value;
  },
);

defineOgImage("Docs", {
  headline: headline.value,
  title: formatOgTitle(title),
  description: formatOgDescription(title, description),
});

const github = computed(() => (appConfig.github ? appConfig.github : null));

const editLink = computed(() => {
  if (!github.value) return undefined;
  return [
    github.value.url,
    "edit",
    github.value.branch,
    github.value.rootDir,
    "content",
    `${page.value?.stem}.${page.value?.extension}`,
  ]
    .filter(Boolean)
    .join("/");
});
</script>

<template>
  <UPage
    v-if="page"
    :ui="isOpen ? { center: 'lg:col-span-10' } : undefined"
  >
    <UPageHeader
      :title="page.title"
      :description="page.description"
      :headline="headline"
      :ui="{
        wrapper: 'flex-row items-center flex-wrap justify-between',
      }"
    >
      <template #links>
        <UFieldGroup
          v-if="componentDocTabs"
          size="sm"
        >
          <UButton
            v-for="(tab, idx) in componentDocTabs"
            :key="tab.to"
            :label="tab.label"
            :icon="tab.icon"
            :to="tab.to"
            :color="tab.active ? 'primary' : 'neutral'"
            variant="soft"
            :class="idx > 0 ? 'border-l border-muted' : undefined"
            :ui="{ leadingIcon: 'size-3.5' }"
          />
        </UFieldGroup>

        <UButton
          v-for="(link, index) in page.links"
          :key="index"
          size="sm"
          v-bind="link"
        />

        <LazyDocsPageHeaderLinks hydrate-on-idle />
      </template>
    </UPageHeader>

    <UPageBody>
      <ContentRenderer
        v-if="page"
        :value="page"
      />

      <USeparator v-if="github">
        <div class="flex items-center gap-2 text-sm text-muted">
          <UButton
            variant="link"
            color="neutral"
            :to="editLink"
            target="_blank"
            icon="i-lucide-pen"
            :ui="{ leadingIcon: 'size-4' }"
          >
            {{ t("docs.edit") }}
          </UButton>
          <template v-if="github?.url">
            <span>{{ t("common.or") }}</span>
            <UButton
              variant="link"
              color="neutral"
              :to="`${github.url}/issues/new/choose`"
              target="_blank"
              icon="i-lucide-alert-circle"
              :ui="{ leadingIcon: 'size-4' }"
            >
              {{ t("docs.report") }}
            </UButton>
          </template>
        </div>
      </USeparator>

      <LazyUContentSurround
        :surround="surround"
        hydrate-on-visible
      />
    </UPageBody>

    <template
      v-if="!isOpen"
      #right
    >
      <DocsAsideRight :page="page" />
    </template>
  </UPage>
</template>
