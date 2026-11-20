import type { DOC_LOCALES } from "./i18n.config";

export type DocLocaleCode = (typeof DOC_LOCALES)[number]["code"];
export type FrameworkSlug = "react" | "vue";

export interface TopNavSectionConfig {
  slug: string;
  icon: string;
  labels: Record<DocLocaleCode, string>;
  framework?: {
    slug: FrameworkSlug;
    label: string;
    packageName: string;
  };
}

/**
 * Single source of truth for top-level navigation menu items.
 * Array order strictly controls header menu order (`指南` -> `React 组件` -> `开发文档`).
 */
export const TOP_NAV_SECTIONS: readonly TopNavSectionConfig[] = [
  {
    slug: "guide",
    icon: "i-lucide-book-open",
    labels: {
      "zh-cn": "指南",
      en: "Guide",
    },
  },
  {
    slug: "react",
    icon: "i-simple-icons-react",
    labels: {
      "zh-cn": "React 组件",
      en: "React Components",
    },
    framework: {
      slug: "react",
      label: "React",
      packageName: "@outpost-ui/react",
    },
  },
  {
    slug: "vue",
    icon: "i-simple-icons-vuedotjs",
    labels: {
      "zh-cn": "Vue 组件",
      en: "Vue Components",
    },
    framework: {
      slug: "vue",
      label: "Vue",
      packageName: "@outpost-ui/vue",
    },
  },
  {
    slug: "development",
    icon: "i-lucide-wrench",
    labels: {
      "zh-cn": "开发文档",
      en: "Development",
    },
  },
];

export const TOP_NAV_BY_SLUG = new Map(
  TOP_NAV_SECTIONS.map((section) => [section.slug, section]),
);

/** Convert `i-lucide-book-open` -> `lucide:book-open` for `@nuxt/icon` client bundle. */
export const TOP_NAV_BUNDLE_ICONS = TOP_NAV_SECTIONS.map((section) =>
  section.icon.replace(/^i-(simple-icons|lucide)-/, "$1:"),
);
