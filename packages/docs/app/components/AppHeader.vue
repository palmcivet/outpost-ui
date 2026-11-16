<script setup lang="ts">
/**
 * Overrides the Docus header so framework tabs sit in the top bar, next to the
 * logo, the way Nuxt docs keeps section links in the header.
 *
 * Logo, search, color mode, GitHub and the mobile drawer stay Docus components.
 */
const appConfig = useAppConfig();
const { isEnabled, locales } = useDocusI18n();
const { forced: forcedColorMode } = useDocusColorMode();
const { items, sidebarNavigation } = useFrameworkTabs();
const githubUrl = computed(() =>
  appConfig.github && typeof appConfig.github === "object"
    ? appConfig.github.url
    : undefined,
);
</script>

<template>
  <UHeader :ui="{ center: 'flex-1' }">
    <template #left>
      <AppHeaderLeft />

      <!-- Framework tabs live in the header itself, next to the logo. -->
      <UNavigationMenu
        v-if="items.length"
        :items="items"
        variant="link"
        class="hidden lg:flex ms-2"
      />
    </template>

    <!-- Docus' search bar, kept in the header centre as it was. -->
    <AppHeaderCenter />

    <template #right>
      <template v-if="isEnabled && locales.length > 1">
        <ClientOnly>
          <LazyLanguageSelect />

          <template #fallback>
            <div class="h-8 w-8 animate-pulse bg-neutral-200 dark:bg-neutral-800 rounded-md" />
          </template>
        </ClientOnly>

        <USeparator
          orientation="vertical"
          class="h-8"
        />
      </template>

      <UContentSearchButton class="lg:hidden" />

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
      <!-- Mobile menu: framework tabs, then the active framework's pages. -->
      <div class="flex flex-col gap-4">
        <UNavigationMenu
          v-if="items.length"
          :items="items"
          orientation="vertical"
          variant="pill"
        />
        <USeparator />
        <UContentNavigation
          v-if="sidebarNavigation.length"
          :navigation="sidebarNavigation"
          :collapsible="false"
          variant="link"
        />
        <AppHeaderBody v-else />
      </div>
    </template>
  </UHeader>
</template>
