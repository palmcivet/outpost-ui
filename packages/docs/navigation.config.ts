export type FrameworkSlug = "react" | "vue";

export interface TopNavSectionConfig {
  slug: string;
  icon: string;
  labelKey: string;
  framework?: {
    slug: FrameworkSlug;
    label: string;
    packageName: string;
  };
}

/**
 * Single source of truth for top-level navigation menu items.
 * Array order strictly controls header menu order.
 */
export const TOP_NAV_SECTIONS: readonly TopNavSectionConfig[] = [
  {
    slug: "guide",
    icon: "i-lucide-book-open",
    labelKey: "nav.guide",
  },
  {
    slug: "react",
    icon: "i-simple-icons-react",
    labelKey: "nav.react",
    framework: {
      slug: "react",
      label: "React",
      packageName: "@outpost-ui/react",
    },
  },
  {
    slug: "vue",
    icon: "i-simple-icons-vuedotjs",
    labelKey: "nav.vue",
    framework: {
      slug: "vue",
      label: "Vue",
      packageName: "@outpost-ui/vue",
    },
  },
  {
    slug: "development",
    icon: "i-lucide-wrench",
    labelKey: "nav.development",
  },
];

export const TOP_NAV_BY_SLUG = new Map(
  TOP_NAV_SECTIONS.map((section) => [section.slug, section]),
);
