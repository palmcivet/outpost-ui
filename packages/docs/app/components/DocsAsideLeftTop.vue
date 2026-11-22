<script setup lang="ts">
const { isComponentLibrarySection } = useFrameworkTabs();
</script>

<template>
  <div
    v-if="isComponentLibrarySection"
    class="mb-2"
  >
    <DocsFrameworkSelect />

    <USeparator
      type="dashed"
      class="my-4"
    />
  </div>

  <div v-else />
</template>
