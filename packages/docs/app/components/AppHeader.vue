<script setup lang="ts">
/**
 * Top header layout:
 * - Left: Brand title/logo + primary navigation links (no vertical dividers)
 * - Right: Compact search button + locale / color-mode / GitHub controls
 */
const appConfig = useAppConfig();
const { isEnabled, locales } = useDocusI18n();
const { forced: forcedColorMode } = useDocusColorMode();
const { items, mobileItems, activeSidebarNavigation } = useFrameworkTabs();
const githubUrl = computed(() =>
  appConfig.github && typeof appConfig.github === "object"
    ? appConfig.github.url
    : undefined,
);
</script>

<template>
  <UHeader>
    <template #left>
      <div class="shrink-0 font-semibold text-highlighted">
        <AppHeaderLeft />
      </div>

      <UNavigationMenu
        v-if="items.length"
        :items="items"
        variant="link"
        class="hidden lg:flex ms-5"
      />
    </template>

    <template #right>
      <UContentSearchButton
        :collapsed="false"
        variant="soft"
        class="hidden lg:flex w-48 xl:w-56 me-3"
        :ui="{ leadingIcon: 'size-4 mx-0.5' }"
      />

      <UContentSearchButton class="lg:hidden" />

      <template v-if="isEnabled && locales.length > 1">
        <ClientOnly>
          <LazyLanguageSelect />

          <template #fallback>
            <div class="h-8 w-8 animate-pulse bg-neutral-200 dark:bg-neutral-800 rounded-md" />
          </template>
        </ClientOnly>

        <USeparator
          orientation="vertical"
          class="h-6 mx-0.5"
        />
      </template>

      <ClientOnly v-if="!forcedColorMode">
        <UColorModeButton />

        <template #fallback>
          <div class="h-8 w-8 animate-pulse bg-neutral-200 dark:bg-neutral-800 rounded-md" />
        </template>
      </ClientOnly>

      <UButton
        v-if="githubUrl"
        color="neutral"
        variant="ghost"
        icon="i-simple-icons-github"
        :to="githubUrl"
        target="_blank"
        aria-label="GitHub"
      />
    </template>

    <template #toggle="{ open, toggle }">
      <IconMenuToggle
        :open="open"
        class="lg:hidden"
        @click="toggle"
      />
    </template>

    <template #body>
      <div class="flex flex-col gap-4">
        <UNavigationMenu
          v-if="mobileItems.length"
          :items="mobileItems"
          orientation="vertical"
          variant="pill"
        />
        <template v-if="activeSidebarNavigation.length">
          <USeparator />
          <UContentNavigation
            :navigation="activeSidebarNavigation"
            :collapsible="false"
            variant="link"
          />
        </template>
      </div>
    </template>
  </UHeader>
</template>
