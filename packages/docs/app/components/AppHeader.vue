<script setup lang="ts">
const { isEnabled, locales } = useDocusI18n();
const { forced: forcedColorMode } = useDocusColorMode();
const github = useGitHubConfig();
const { items, isComponentLibrarySection, activeSidebarNavigation } =
  useFrameworkTabs();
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

      <UContentSearchButton
        class="lg:hidden size-8 justify-center"
        :ui="{ leadingIcon: 'size-4' }"
      />

      <template v-if="isEnabled && locales.length > 1">
        <ClientOnly>
          <LazyLanguageSelect />

          <template #fallback>
            <div class="size-8 animate-pulse bg-neutral-200 dark:bg-neutral-800 rounded-md" />
          </template>
        </ClientOnly>

        <USeparator
          orientation="vertical"
          class="h-6 mx-0.5"
        />
      </template>

      <UColorModeButton
        v-if="!forcedColorMode"
        class="size-8 justify-center"
        :ui="{ leadingIcon: 'size-4' }"
      />

      <UTooltip
        v-if="github?.url"
        text="GitHub"
      >
        <UButton
          color="neutral"
          variant="ghost"
          icon="i-simple-icons-github"
          :to="github.url"
          target="_blank"
          aria-label="GitHub"
          class="size-8 justify-center"
          :ui="{ leadingIcon: 'size-4' }"
        />
      </UTooltip>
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
          v-if="items.length"
          :items="items"
          orientation="vertical"
          variant="pill"
        />

        <template v-if="isComponentLibrarySection">
          <USeparator type="dashed" />
          <DocsFrameworkSelect />
        </template>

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
