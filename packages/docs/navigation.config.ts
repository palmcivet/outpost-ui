export interface TopNavSectionConfig {
  slug: string;
  icon: string;
  labelKey: string;
  frameworkLabel?: string;
}

/**
 * Single source of truth for top-level navigation menu items and UI frameworks.
 * Array order strictly controls header menu order; declaring `frameworkLabel`
 * automatically wires content collections, sidebar switching, and spec tabs.
 */
export const TOP_NAV_SECTIONS = [
  {
    slug: "guide",
    icon: "i-lucide-book-open",
    labelKey: "nav.guide",
  },
  {
    slug: "react",
    icon: "i-simple-icons-react",
    labelKey: "nav.react",
    frameworkLabel: "React",
  },
  {
    slug: "vue",
    icon: "i-simple-icons-vuedotjs",
    labelKey: "nav.vue",
    frameworkLabel: "Vue",
  },
  {
    slug: "development",
    icon: "i-lucide-wrench",
    labelKey: "nav.development",
  },
] as const satisfies readonly TopNavSectionConfig[];

type ConfiguredFrameworkSection = Extract<
  (typeof TOP_NAV_SECTIONS)[number],
  { frameworkLabel: string }
>;

export type FrameworkSlug = ConfiguredFrameworkSection["slug"];

export interface FrameworkMeta {
  slug: FrameworkSlug;
  label: string;
  icon: string;
}

export const FRAMEWORK_SECTIONS: readonly FrameworkMeta[] =
  TOP_NAV_SECTIONS.flatMap((section) =>
    "frameworkLabel" in section
      ? [
          {
            slug: section.slug,
            label: section.frameworkLabel,
            icon: section.icon,
          },
        ]
      : [],
  );

const firstFramework = FRAMEWORK_SECTIONS[0];
if (!firstFramework) {
  throw new Error(
    "TOP_NAV_SECTIONS must declare at least one framework section.",
  );
}

export const DEFAULT_FRAMEWORK_META: FrameworkMeta = firstFramework;

const frameworkSlugs: ReadonlySet<string> = new Set(
  FRAMEWORK_SECTIONS.map((section) => section.slug),
);

export function isFrameworkSlug(slug: string): slug is FrameworkSlug {
  return frameworkSlugs.has(slug);
}

export const COMPONENT_LIBRARY_SECTIONS: ReadonlySet<string> = new Set([
  ...frameworkSlugs,
  "theme",
]);

export const TOP_NAV_BY_SLUG: ReadonlyMap<string, TopNavSectionConfig> =
  new Map(TOP_NAV_SECTIONS.map((section) => [section.slug, section]));
