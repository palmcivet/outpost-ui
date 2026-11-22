<script setup lang="ts">
const {
  activeFrameworkSlug,
  currentFrameworkMeta,
  frameworkTabs,
  isZh,
  selectFramework,
} = useFrameworkTabs();
</script>

<template>
  <USelect
    :model-value="activeFrameworkSlug"
    :items="frameworkTabs"
    :icon="currentFrameworkMeta.icon"
    :aria-label="isZh ? '切换组件框架' : 'Select framework'"
    color="neutral"
    variant="soft"
    size="sm"
    class="w-full"
    :content="{ sideOffset: 6 }"
    :ui="{
      base: 'font-medium text-default hover:text-highlighted data-[state=open]:bg-elevated data-[state=open]:text-highlighted',
      leadingIcon: 'size-4 text-primary',
      trailingIcon:
        'size-3.5 text-dimmed transition-transform duration-200 group-data-[state=open]:rotate-180',
      itemTrailingIcon: 'size-3.5 text-primary',
    }"
    @update:model-value="selectFramework(String($event))"
  >
    <template #item-trailing="{ item }">
      <span
        v-if="item.disabled && item.hint"
        class="text-xs text-dimmed"
      >
        {{ item.hint }}
      </span>
    </template>
  </USelect>
</template>
