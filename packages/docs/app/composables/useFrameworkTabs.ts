import type { ContentNavigationItem } from "@nuxt/content";

export type FrameworkSlug = "react" | "vue";

export interface FrameworkDropdownOption {
  label: string;
  description: string;
  icon: string;
  to?: string;
  disabled?: boolean;
  type: "checkbox";
  checked: boolean;
  onSelect?: () => void;
}

const FRAMEWORK_SLUGS = new Set<string>(["react", "vue"]);
const COMPONENT_LIBRARY_SECTIONS = new Set<string>(["react", "vue", "theme"]);

const FRAMEWORK_META: Record<
  FrameworkSlug,
  { label: string; packageName: string; icon: string }
> = {
  react: {
    label: "React",
    packageName: "@outpost-ui/react",
    icon: "i-simple-icons-react",
  },
  vue: {
    label: "Vue",
    packageName: "@outpost-ui/vue",
    icon: "i-simple-icons-vuedotjs",
  },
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
}

/** `/zh-cn/react/components/button` -> `react` */
function extractSectionSlug(path: string): string {
  const parts = path.split("/").filter(Boolean);
  return parts[1] ?? parts[0] ?? "";
}

/** `/zh-cn/react/components/button` -> `/zh-cn/react` */
function sectionRoot(path: string): string {
  return `/${path.split("/").filter(Boolean).slice(0, 2).join("/")}`;
}

function withActiveComponentPath(
  items: ContentNavigationItem[],
  activePath: string | undefined,
): ContentNavigationItem[] {
  if (!activePath) return items;
  return items.map((item) => {
    if (item.children?.length) {
      return {
        ...item,
        children: withActiveComponentPath(item.children, activePath),
      };
    }
    if (item.path === activePath) {
      return { ...item, active: true };
    }
    return item;
  });
}

export function useFrameworkTabs() {
  const route = useRoute();
  const { locale } = useDocusI18n();
  const navigation =
    inject<Ref<ContentNavigationItem[] | null | undefined>>("navigation");

  const preferredFramework = useState<FrameworkSlug>(
    "docs:preferred-framework",
    () => "react",
  );

  const currentSectionSlug = computed(() => extractSectionSlug(route.path));

  watch(
    currentSectionSlug,
    (slug) => {
      if (slug === "react" || slug === "vue") {
        preferredFramework.value = slug;
      }
    },
    { immediate: true },
  );

  /** Every concrete page path in the navigation tree. */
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

  const frameworkSections = computed(() =>
    rawSections.value.filter((item) =>
      FRAMEWORK_SLUGS.has(extractSectionSlug(item.path)),
    ),
  );

  const activeFrameworkSlug = computed<FrameworkSlug>(() => {
    const slug = currentSectionSlug.value;
    if (slug === "react" || slug === "vue") return slug;
    const hasPreferred = frameworkSections.value.some(
      (item) => extractSectionSlug(item.path) === preferredFramework.value,
    );
    return hasPreferred ? preferredFramework.value : "react";
  });

  const activeFrameworkSection = computed(
    () =>
      frameworkSections.value.find(
        (item) => extractSectionSlug(item.path) === activeFrameworkSlug.value,
      ) ?? frameworkSections.value[0],
  );

  const isComponentLibrarySection = computed(() =>
    COMPONENT_LIBRARY_SECTIONS.has(currentSectionSlug.value),
  );

  const isZh = computed(() => String(locale.value).startsWith("zh"));

  /**
   * Project the current route onto `targetFramework` (`react` | `vue`) using
   * real paths only. Returns `undefined` when the framework package has not
   * been added to the workspace yet.
   */
  function resolveFrameworkTarget(
    targetSlug: FrameworkSlug,
  ): string | undefined {
    const targetSection = frameworkSections.value.find(
      (item) => extractSectionSlug(item.path) === targetSlug,
    );
    if (!targetSection) return undefined;

    const fallback = getFirstPagePath(targetSection);
    if (!isComponentLibrarySection.value) return fallback;

    const currentRoot = sectionRoot(route.path);
    if (!route.path.startsWith(`${currentRoot}/`)) return fallback;

    const suffix = route.path.slice(currentRoot.length);
    const projected = `${sectionRoot(targetSection.path)}${suffix}`;
    return knownPaths.value.has(projected) ? projected : fallback;
  }

  const currentFrameworkMeta = computed(
    () => FRAMEWORK_META[activeFrameworkSlug.value],
  );

  /** Fumadocs-style dropdown items for `DocsAsideLeftTop.vue`. */
  const frameworkDropdownItems = computed<FrameworkDropdownOption[][]>(() => [
    (["react", "vue"] as const).map((slug) => {
      const meta = FRAMEWORK_META[slug];
      const targetUrl = resolveFrameworkTarget(slug);
      const available = Boolean(targetUrl);

      return {
        label: meta.label,
        description: available
          ? meta.packageName
          : isZh.value
            ? `${meta.packageName} · 规划中`
            : `${meta.packageName} · Planned`,
        icon: meta.icon,
        to: targetUrl,
        disabled: !available,
        type: "checkbox" as const,
        checked: activeFrameworkSlug.value === slug,
        onSelect: available
          ? () => {
              preferredFramework.value = slug;
            }
          : undefined,
      };
    }),
  ]);

  /**
   * Primary header links: exposes each mounted top-level section (`设计系统`,
   * `React`, `开发`; hides the shared `theme` spec bucket) and always points
   * each link to that section's entry page (`getFirstPagePath`).
   */
  const items = computed<TopNavItem[]>(() => {
    const result: TopNavItem[] = [];

    for (const item of rawSections.value) {
      const slug = extractSectionSlug(item.path);
      if (slug === "theme") continue;

      const isFramework = FRAMEWORK_SLUGS.has(slug);
      const active =
        route.path === item.path ||
        route.path.startsWith(`${item.path}/`) ||
        (isFramework &&
          currentSectionSlug.value === "theme" &&
          activeFrameworkSlug.value === slug);

      const explicitIcon =
        typeof item.icon === "string" && item.icon ? item.icon : undefined;

      result.push({
        slug,
        label: item.title,
        icon:
          explicitIcon ??
          (isFramework
            ? FRAMEWORK_META[slug as FrameworkSlug]?.icon
            : undefined),
        to: getFirstPagePath(item),
        active,
      });
    }

    return result;
  });

  const mobileItems = computed(() =>
    items.value.map((item) => ({
      ...item,
      icon: item.icon ?? MOBILE_SECTION_ICONS[item.slug],
    })),
  );

  /**
   * Sidebar tree: when viewing `/<locale>/theme/components/<name>` (a component
   * design spec), keep the active framework's sidebar mounted and highlight the
   * corresponding component entry.
   */
  const activeSidebarNavigation = computed<ContentNavigationItem[]>(() => {
    if (isComponentLibrarySection.value) {
      const children = activeFrameworkSection.value?.children ?? [];
      if (currentSectionSlug.value !== "theme") return children;

      const themeMatch = route.path.match(
        /^\/([^/]+)\/theme\/components\/([^/]+)$/,
      );
      if (!themeMatch?.[1] || !themeMatch?.[2]) return children;

      const candidate = `/${themeMatch[1]}/${activeFrameworkSlug.value}/components/${themeMatch[2]}`;
      return withActiveComponentPath(children, candidate);
    }

    const section = rawSections.value.find(
      (item) =>
        route.path === item.path || route.path.startsWith(`${item.path}/`),
    );
    return section?.children ?? [];
  });

  /**
   * Component-level path pair (`用法` vs `设计规范`) when on a component route.
   */
  const componentDocTabs = computed(() => {
    const match = route.path.match(
      /^\/([^/]+)\/(react|vue|theme)\/components\/([^/]+)$/,
    );
    if (!match?.[1] || !match[2] || !match[3]) return undefined;

    const [, loc, section, compSlug] = match;
    const preferredUsage = `/${loc}/${activeFrameworkSlug.value}/components/${compSlug}`;
    const fallbackReactUsage = `/${loc}/react/components/${compSlug}`;
    const usagePath = knownPaths.value.has(preferredUsage)
      ? preferredUsage
      : knownPaths.value.has(fallbackReactUsage)
        ? fallbackReactUsage
        : undefined;

    const specPath = `/${loc}/theme/components/${compSlug}`;
    const hasSpec = knownPaths.value.has(specPath);

    if (!usagePath || !hasSpec) return undefined;

    return [
      {
        label: isZh.value ? "用法" : "Usage",
        icon: "i-lucide-code-xml",
        to: usagePath,
        active: section !== "theme",
      },
      {
        label: isZh.value ? "设计规范" : "Specification",
        icon: "i-lucide-compass",
        to: specPath,
        active: section === "theme",
      },
    ];
  });

  return {
    items,
    mobileItems,
    isComponentLibrarySection,
    currentFrameworkMeta,
    frameworkDropdownItems,
    activeSidebarNavigation,
    componentDocTabs,
  };
}
