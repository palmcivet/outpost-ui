<script setup lang="ts">
const SOCIAL_ICON_OVERRIDES: Record<string, string> = {
  docus: "i-custom-docus",
};

const SOCIAL_LABELS: Record<string, string> = {
  docus: "Docus",
  nuxt: "Nuxt",
  x: "X",
};

const appConfig = useAppConfig();
const github = useGitHubConfig();
const { forced: forcedColorMode } = useDocusColorMode();

interface FooterLink {
  icon: string;
  to: string;
  target: "_blank";
  "aria-label": string;
}

const links = computed<FooterLink[]>(() => {
  const socialLinks = Object.entries(appConfig.socials || {}).flatMap(
    ([key, url]) => {
      if (typeof url !== "string" || !url) return [];
      return [
        {
          icon: SOCIAL_ICON_OVERRIDES[key] ?? `i-simple-icons-${key}`,
          to: url,
          target: "_blank" as const,
          "aria-label": SOCIAL_LABELS[key] ?? key,
        },
      ];
    },
  );

  const githubLink = github.value?.url
    ? [
        {
          icon: "i-simple-icons-github",
          to: github.value.url,
          target: "_blank" as const,
          "aria-label": "GitHub",
        },
      ]
    : [];

  return [...socialLinks, ...githubLink];
});
</script>

<template>
  <template v-if="links.length">
    <UTooltip
      v-for="link of links"
      :key="link.to"
      :text="link['aria-label']"
    >
      <UButton
        size="sm"
        color="neutral"
        variant="ghost"
        v-bind="link"
      />
    </UTooltip>
  </template>
  <UColorModeButton
    v-if="!forcedColorMode"
    size="sm"
  />
</template>
