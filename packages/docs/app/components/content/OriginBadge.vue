<script setup lang="ts">
export type DesignOrigin = "canon" | "extrapolated" | "web-utility";

const props = defineProps<{
  origin: DesignOrigin;
}>();

const { t } = useDocusI18n();

const meta = computed(() => {
  if (props.origin === "canon") {
    return {
      label: t("designOrigin.canon"),
      icon: "i-lucide-crosshair",
      color: "primary" as const,
      variant: "subtle" as const,
    };
  }
  if (props.origin === "extrapolated") {
    return {
      label: t("designOrigin.extrapolated"),
      icon: "i-lucide-compass",
      color: "warning" as const,
      variant: "subtle" as const,
    };
  }
  return {
    label: t("designOrigin.web-utility"),
    icon: "i-lucide-globe",
    color: "neutral" as const,
    variant: "outline" as const,
  };
});
</script>

<template>
  <UBadge
    :label="meta.label"
    :icon="meta.icon"
    :color="meta.color"
    :variant="meta.variant"
    size="sm"
    class="mx-0.5 align-middle font-normal leading-none whitespace-nowrap"
  />
</template>
