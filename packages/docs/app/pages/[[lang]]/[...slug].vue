<script setup lang="ts">
import type { Collections, ContentNavigationItem } from '@nuxt/content';
import { findPageHeadline } from '@nuxt/content/utils';

type DocsPageRecord = Collections['docs_zh_cn'];

definePageMeta({
  layout: 'docs',
});

const route = useRoute();
const { locale, isEnabled, t } = useDocusI18n();
const { isOpen } = useAssistant();
const github = useGitHubConfig();
const navigation = inject<Ref<ContentNavigationItem[]>>('navigation');
const { componentDocTabs } = useFrameworkTabs();

const localeKey = computed(() => String(locale.value).replaceAll('-', '_'));
const collectionName = computed(
  () => (isEnabled.value ? `docs_${localeKey.value}` : 'docs') as keyof Collections
);

const routeKey = computed(() => route.path.replace(/^\/+/, '').replaceAll('/', '_'));

const [{ data: page }, { data: surround }] = await Promise.all([
  useAsyncData(
    () => `doc:${routeKey.value}`,
    () =>
      queryCollection(collectionName.value)
        .path(route.path)
        .first() as Promise<DocsPageRecord | null>
  ),
  useAsyncData(
    () => `surround:${routeKey.value}`,
    () =>
      queryCollectionItemSurroundings(collectionName.value, route.path, {
        fields: ['description'],
      })
  ),
]);

if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true,
  });
}

const title = computed(() => page.value?.seo?.title || page.value?.title || '');
const description = computed(
  () => page.value?.seo?.description || page.value?.description || ''
);

const headline = computed(() => findPageHeadline(navigation?.value, page.value?.path));
const breadcrumbs = computed(() =>
  findPageBreadcrumbs(navigation?.value, page.value?.path || '')
);

useSeo({
  title: title.value,
  description: description.value,
  type: 'article',
  modifiedAt: (page.value as unknown as Record<string, unknown>).modifiedAt as
    | string
    | undefined,
  breadcrumbs,
});

defineOgImage('Docs', {
  headline: headline.value,
  title: formatOgTitle(title.value),
  description: formatOgDescription(title.value, description.value),
});

const editLink = computed(() =>
  github.value?.url && page.value?.repoPath
    ? `${github.value.url}/edit/${github.value.branch || 'main'}/${page.value.repoPath}`
    : undefined
);

const site = useSiteConfig();
const runtimeConfig = useRuntimeConfig();
const docsOrigin = computed(() => {
  const origin = site.url.replace(/\/+$/, '');
  const base = runtimeConfig.app.baseURL.replace(/\/+$/, '');
  if (base === '' || base === '/') {
    return origin;
  }
  return `${origin}${base.startsWith('/') ? base : `/${base}`}`;
});
</script>

<template>
  <UPage v-if="page" :ui="isOpen ? { center: 'lg:col-span-10' } : undefined">
    <UPageHeader
      :title="page.title"
      :description="page.description"
      :headline="headline"
      :ui="{
        wrapper: 'flex-row items-center flex-wrap justify-between',
      }"
    >
      <template #links>
        <UFieldGroup v-if="componentDocTabs" size="sm">
          <UButton
            v-for="(tab, idx) in componentDocTabs"
            :key="tab.to"
            :label="tab.label"
            :icon="tab.icon"
            :to="tab.to"
            :active="tab.active"
            color="neutral"
            variant="soft"
            :class="[
              'group cursor-default',
              idx > 0 && 'border-l border-muted',
              tab.active
                ? 'bg-accented/60 text-highlighted'
                : 'text-muted hover:text-default',
            ]"
            :ui="{
              leadingIcon: [
                'size-3.5 transition-colors',
                tab.active ? 'text-primary' : 'text-muted group-hover:text-default',
              ],
            }"
          />
        </UFieldGroup>

        <UButton
          v-for="link in page.links"
          :key="link.to || link.label"
          size="sm"
          color="neutral"
          variant="soft"
          class="cursor-default"
          v-bind="link"
        />

        <LazyDocsPageHeaderLinks hydrate-on-idle />
      </template>
    </UPageHeader>

    <UPageBody>
      <ContentRenderer v-if="page" :value="page" :data="{ docsOrigin }" />

      <USeparator v-if="github && (editLink || github.url)">
        <div class="flex items-center gap-2 text-sm text-muted">
          <UButton
            v-if="editLink"
            variant="link"
            color="neutral"
            :to="editLink"
            target="_blank"
            icon="i-lucide-pen"
            :ui="{ leadingIcon: 'size-4' }"
          >
            {{ t('docs.edit') }}
          </UButton>
          <template v-if="github.url">
            <span v-if="editLink">{{ t('common.or') }}</span>
            <UButton
              variant="link"
              color="neutral"
              :to="`${github.url}/issues/new/choose`"
              target="_blank"
              icon="i-lucide-alert-circle"
              :ui="{ leadingIcon: 'size-4' }"
            >
              {{ t('docs.report') }}
            </UButton>
          </template>
        </div>
      </USeparator>

      <LazyUContentSurround :surround="surround" hydrate-on-visible />
    </UPageBody>

    <template v-if="!isOpen" #right>
      <DocsAsideRight :page="page" />
    </template>
  </UPage>
</template>
