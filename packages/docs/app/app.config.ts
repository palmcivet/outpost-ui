export default defineAppConfig({
  header: {
    title: "End UI",
  },
  seo: {
    title: "End UI",
    description: "Arknights: Endfield UI component library.",
  },
  navigation: {
    // Narrow the sidebar to the active framework. The framework switch itself
    // is rendered in `AppHeader`, in the same bar as the logo (Nuxt docs).
    sub: "aside",
  },
  search: {
    // FTS runs in the browser against the prerendered SQLite dump.
    fts: true,
  },
  socials: {},
  ui: {
    colors: {
      primary: "green",
      neutral: "neutral",
    },
    pageHero: {
      slots: {
        container: "py-16 sm:py-24",
        title: "sm:text-5xl",
      },
    },
  },
});
