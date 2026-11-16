/**
 * Framework tabs for the top navigation bar.
 *
 * Wraps the top-level framework folders and adds path projection: switching
 * framework keeps the reader on the same relative page, e.g.
 * `/zh-cn/react/components/button` -> `/zh-cn/vue/components/button`.
 *
 * `navigation.sub` stays `aside`, so the sidebar lists only the active
 * framework. These tabs are the visible switch, drawn in the header.
 */

/** Minimal shape of the navigation tree items we touch. */
interface NavItem {
  path?: string;
  children?: NavItem[];
}

interface FrameworkSection {
  label: string;
  icon?: string;
  to: string;
  active: boolean;
}

/** `/zh-cn/react/getting-started/installation` -> `/zh-cn/react` */
function frameworkRoot(sectionTo: string): string {
  return `/${sectionTo.split("/").filter(Boolean).slice(0, 2).join("/")}`;
}

export function useFrameworkTabs() {
  const route = useRoute();
  const navigation = inject<Ref<NavItem[] | null | undefined>>("navigation");
  const { sections, sidebarNavigation } = useSubNavigation();

  /** Every page path in the tree, used to validate projected links. */
  const knownPaths = computed(() => {
    const paths = new Set<string>();

    const walk = (items: NavItem[] | undefined) => {
      for (const item of items ?? []) {
        if (item.path) paths.add(item.path);
        if (item.children) walk(item.children);
      }
    };

    walk(navigation?.value ?? undefined);
    return paths;
  });

  const currentSection = computed(() =>
    sections.value.find((section) => section.active),
  );

  /**
   * Project the current page onto another framework, falling back to that
   * framework's landing page when the target has no such page.
   */
  function projectedPath(section: FrameworkSection): string {
    // The active tab keeps the reader on the page they are already viewing.
    if (section.active) return route.path;

    const current = currentSection.value;
    if (!current) return section.to;

    const currentRoot = frameworkRoot(current.to);
    if (!route.path.startsWith(`${currentRoot}/`)) return section.to;

    const projected = `${frameworkRoot(section.to)}${route.path.slice(currentRoot.length)}`;
    return knownPaths.value.has(projected) ? projected : section.to;
  }

  const items = computed(() =>
    sections.value.map((section) => ({
      label: section.label,
      icon: section.icon,
      to: projectedPath(section),
      active: section.active,
    })),
  );

  return { items, sections, currentSection, projectedPath, sidebarNavigation };
}
