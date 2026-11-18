<script setup lang="ts">
const {
  isComponentLibrarySection,
  currentFrameworkMeta,
  frameworkDropdownItems,
} = useFrameworkTabs();
</script>

<template>
  <div
    v-if="isComponentLibrarySection"
    class="mb-2"
  >
    <UDropdownMenu
      :items="frameworkDropdownItems"
      :content="{ align: 'start', sideOffset: 6 }"
      :ui="{ content: 'w-(--reka-dropdown-menu-trigger-width)' }"
    >
      <UButton
        color="neutral"
        variant="subtle"
        block
        :icon="currentFrameworkMeta.icon"
        trailing-icon="i-lucide-chevrons-up-down"
        :ui="{ trailingIcon: 'ms-auto text-dimmed size-4' }"
      >
        <span class="truncate">{{ currentFrameworkMeta.label }}</span>
      </UButton>
    </UDropdownMenu>

    <USeparator
      type="dashed"
      class="my-4"
    />
  </div>

  <div v-else />
</template>
