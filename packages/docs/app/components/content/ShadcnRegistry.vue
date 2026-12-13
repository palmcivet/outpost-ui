<script setup lang="ts">
const props = defineProps<{
  origin: string;
}>();

const commands = computed(() => {
  const registryUrl = `${props.origin}/r/{name}.json`;
  return [
    {
      filename: "pnpm",
      code: `pnpm dlx shadcn@latest registry add @outpost=${registryUrl}`,
    },
    {
      filename: "npm",
      code: `npx shadcn@latest registry add @outpost=${registryUrl}`,
    },
    {
      filename: "yarn",
      code: `yarn dlx shadcn@latest registry add @outpost=${registryUrl}`,
    },
    {
      filename: "bun",
      code: `bunx --bun shadcn@latest registry add @outpost=${registryUrl}`,
    },
  ];
});
</script>

<template>
  <ProseCodeGroup sync="pm">
    <ProsePre
      v-for="command in commands"
      :key="command.filename"
      :filename="command.filename"
      language="bash"
      :code="command.code"
    >
      {{ command.code }}
    </ProsePre>
  </ProseCodeGroup>
</template>
