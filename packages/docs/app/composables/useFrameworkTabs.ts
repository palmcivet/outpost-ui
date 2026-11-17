import type { ContentNavigationItem } from "@nuxt/content";

const FRAMEWORK_SLUGS = new Set(["react", "vue"]);

const FRAMEWORK_ICONS: Record<string, string> = {
  react: "i-simple-icons-react",
  vue: "i-simple-icons-vuedotjs",
};

const MOBILE_SECTION_ICONS: Record<string, string> = {
  "design-system": "i-lucide-swatch-book",
  react: "i-simple-icons-react",
  vue: "i-simple-icons-vuedotjs",
  development: "i-lucide-wrench",
};

export interface TopNavItem {
  slug: string;
  label: string;
  icon?: string;
  to: string;
  active: boolean;
  isFramework: boolean;
}

/** `/zh-cn/react/getting-started/installation` -> `react` */
function extractSectionSlug(path: string): string {
  const parts = path.split("/").filter(Boolean);
  return parts[1] ?? parts[0] ?? "";
}

/** `/zh-cn/react/getting-started/installation` -> `/zh-cn/react` */
function sectionRoot(path: string): string {
  return `/${path.split("/").filter(Boolean).slice(0, 2).join("/")}`;
}

export function useFrameworkTabs() {
  const route = useRoute();
  const navigation =
    inject<Ref<ContentNavigationItem[] | null | undefined>>("navigation");

  /** Every concrete page path in the tree, used to validate projected links. */
  const knownPaths = computed(() => {
    const paths = new Set<string>();

    const walk = (items: ContentNavigationItem[] | undefined) => {
      for (const item of items ?? []) {
        if (item.children?.length) {
          walk(item.children);
        } else if (item.path) {
          paths.add(item.path);
        }
      }
    };

    walk(navigation?.value ?? undefined);
    return paths;
  });

  const rawSections = computed(() =>
    (navigation?.value ?? []).filter((item) => item.children?.length),
  );

  const activeSectionItem = computed(() =>
    rawSections.value.find(
      (item) =>
        route.path === item.path || route.path.startsWith(`${item.path}/`),
    ),
  );

  const activeSlug = computed(() =>
    activeSectionItem.value
      ? extractSectionSlug(activeSectionItem.value.path)
      : undefined,
  );

  /**
   * Project the current page onto another framework when both source and
   * target are framework sections; otherwise navigate to the section's first page.
   */
  function resolveTargetPath(
    item: ContentNavigationItem,
    slug: string,
  ): string {
    const isActive =
      route.path === item.path || route.path.startsWith(`${item.path}/`);
    if (isActive) return route.path;

    const fallback = getFirstPagePath(item);
    const currentSlug = activeSlug.value;
    const currentItem = activeSectionItem.value;

    if (
      !currentSlug ||
      !currentItem ||
      !FRAMEWORK_SLUGS.has(currentSlug) ||
      !FRAMEWORK_SLUGS.has(slug)
    ) {
      return fallback;
    }

    const currentRoot = sectionRoot(currentItem.path);
    if (!route.path.startsWith(`${currentRoot}/`)) return fallback;

    const projected = `${sectionRoot(item.path)}${route.path.slice(currentRoot.length)}`;
    return knownPaths.value.has(projected) ? projected : fallback;
  }

  const items = computed<TopNavItem[]>(() =>
    rawSections.value.map((item) => {
      const slug = extractSectionSlug(item.path);
      const isFramework = FRAMEWORK_SLUGS.has(slug);
      const active =
        route.path === item.path || route.path.startsWith(`${item.path}/`);
      const explicitIcon =
        typeof item.icon === "string" && item.icon ? item.icon : undefined;

      return {
        slug,
        label: item.title,
        icon: explicitIcon ?? (isFramework ? FRAMEWORK_ICONS[slug] : undefined),
        to: resolveTargetPath(item, slug),
        active,
        isFramework,
      };
    }),
  );

  const mobileItems = computed(() =>
    items.value.map((item) => ({
      ...item,
      icon: item.icon ?? MOBILE_SECTION_ICONS[item.slug],
    })),
  );

  const activeSidebarNavigation = computed(
    () => activeSectionItem.value?.children ?? [],
  );

  return {
    items,
    mobileItems,
    activeSidebarNavigation,
  };
}
