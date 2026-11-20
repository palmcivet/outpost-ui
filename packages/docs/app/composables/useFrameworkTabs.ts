import type { ContentNavigationItem } from "@nuxt/content";
import {
  type DocLocaleCode,
  type FrameworkSlug,
  TOP_NAV_BY_SLUG,
  TOP_NAV_SECTIONS,
} from "../../navigation.config";

export type { FrameworkSlug };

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

const FRAMEWORK_SECTIONS = TOP_NAV_SECTIONS.flatMap((section) =>
  section.framework
    ? [
        {
          slug: section.framework.slug,
          label: section.framework.label,
          packageName: section.framework.packageName,
          icon: section.icon,
        },
      ]
    : [],
);

const DEFAULT_FRAMEWORK_META = {
  slug: "react" as FrameworkSlug,
  label: "React",
  packageName: "@outpost-ui/react",
  icon: "i-simple-icons-react",
};

const FRAMEWORK_SLUGS = new Set<string>(
  FRAMEWORK_SECTIONS.map((section) => section.slug),
);

const COMPONENT_LIBRARY_SECTIONS = new Set<string>([
  ...FRAMEWORK_SLUGS,
  "theme",
]);

const TOP_SECTION_ORDER_INDEX = new Map(
  TOP_NAV_SECTIONS.map((section, index) => [section.slug, index]),
);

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

function normalizeRootNavigation(
  raw: ContentNavigationItem[] | null | undefined,
  localeCode: DocLocaleCode,
): ContentNavigationItem[] | undefined {
  if (!raw?.length) return undefined;

  let changed = false;
  const enriched = raw.map((item) => {
    const slug = extractSectionSlug(item.path);
    const def = TOP_NAV_BY_SLUG.get(slug);
    if (!def) return item;

    const title = def.labels[localeCode];
    const icon = def.icon;
    if (item.title === title && item.icon === icon) return item;

    changed = true;
    return { ...item, title, icon };
  });

  const sorted = [...enriched].sort((a, b) => {
    const rankA = TOP_SECTION_ORDER_INDEX.get(extractSectionSlug(a.path)) ?? 99;
    const rankB = TOP_SECTION_ORDER_INDEX.get(extractSectionSlug(b.path)) ?? 99;
    return rankA - rankB;
  });

  if (!changed && sorted.every((item, idx) => item === raw[idx])) {
    return undefined;
  }
  return sorted;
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

  const isZh = computed(() => String(locale.value).startsWith("zh"));
  const localeCode = computed<DocLocaleCode>(() =>
    isZh.value ? "zh-cn" : "en",
  );

  // Synchronize Docus's shared `navigation` tree with `TOP_NAV_SECTIONS` so
  // breadcrumbs, mobile bar, and search dialog share the exact same titles,
  // icons, and ordering without scattered root `.navigation.yml` files.
  watch(
    [() => navigation?.value, localeCode],
    ([raw, loc]) => {
      if (!navigation) return;
      const normalized = normalizeRootNavigation(raw, loc);
      if (normalized) {
        navigation.value = normalized;
      }
    },
    { immediate: true },
  );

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

  const sectionBySlug = computed(
    () =>
      new Map(
        rawSections.value.map((item) => [extractSectionSlug(item.path), item]),
      ),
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
      sectionBySlug.value.get(activeFrameworkSlug.value) ??
      frameworkSections.value[0],
  );

  const isComponentLibrarySection = computed(() =>
    COMPONENT_LIBRARY_SECTIONS.has(currentSectionSlug.value),
  );

  /**
   * Project the current route onto `targetFramework` (`react` | `vue`) using
   * real paths only. Returns `undefined` when the framework package has not
   * been added to the workspace yet.
   */
  function resolveFrameworkTarget(
    targetSlug: FrameworkSlug,
  ): string | undefined {
    const targetSection = sectionBySlug.value.get(targetSlug);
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
    () =>
      FRAMEWORK_SECTIONS.find(
        (item) => item.slug === activeFrameworkSlug.value,
      ) ?? DEFAULT_FRAMEWORK_META,
  );

  /** Fumadocs-style dropdown items for `DocsAsideLeftTop.vue`. */
  const frameworkDropdownItems = computed<FrameworkDropdownOption[][]>(() => [
    FRAMEWORK_SECTIONS.map((meta) => {
      const targetUrl = resolveFrameworkTarget(meta.slug);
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
        checked: activeFrameworkSlug.value === meta.slug,
        onSelect: available
          ? () => {
              preferredFramework.value = meta.slug;
            }
          : undefined,
      };
    }),
  ]);

  /**
   * Primary header links driven strictly by `TOP_NAV_SECTIONS` order.
   */
  const items = computed<TopNavItem[]>(() => {
    const result: TopNavItem[] = [];

    for (const def of TOP_NAV_SECTIONS) {
      const section = sectionBySlug.value.get(def.slug);
      if (!section) continue;

      const isFramework = Boolean(def.framework);
      const active =
        route.path === section.path ||
        route.path.startsWith(`${section.path}/`) ||
        (isFramework &&
          currentSectionSlug.value === "theme" &&
          activeFrameworkSlug.value === def.slug);

      result.push({
        slug: def.slug,
        label: def.labels[localeCode.value],
        icon: def.icon,
        to: getFirstPagePath(section),
        active,
      });
    }

    return result;
  });

  const mobileItems = items;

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
   * Component-level path pair when on a component route.
   */
  const componentDocTabs = computed(() => {
    const match = route.path.match(
      /^\/([^/]+)\/(react|vue|theme)\/components\/([^/]+)$/,
    );
    if (!match?.[1] || !match[2] || !match[3]) return undefined;

    const [, loc, section, compSlug] = match;
    const preferredImpl = `/${loc}/${activeFrameworkSlug.value}/components/${compSlug}`;
    const fallbackReactImpl = `/${loc}/react/components/${compSlug}`;
    const implPath = knownPaths.value.has(preferredImpl)
      ? preferredImpl
      : knownPaths.value.has(fallbackReactImpl)
        ? fallbackReactImpl
        : undefined;

    const specPath = `/${loc}/theme/components/${compSlug}`;
    const hasSpec = knownPaths.value.has(specPath);

    if (!implPath || !hasSpec) return undefined;

    return [
      {
        label: isZh.value ? "组件实现" : "Implementation",
        icon: "i-lucide-code-xml",
        to: implPath,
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
