export default defineAppConfig({
  header: {
    title: "Outpost UI",
  },
  seo: {
    title: "Outpost UI",
    description:
      "Design system and UI component library distilled from Arknights: Endfield in-game controls.",
  },
  navigation: {
    // Narrow the sidebar to the active top-level section.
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
        container: "max-w-5xl py-10 sm:py-12 lg:py-14 gap-8 sm:gap-y-10",
        wrapper: "max-w-2xl mx-auto",
        title: "text-4xl sm:text-5xl",
        description: "mt-4 text-base sm:text-lg",
        footer: "mt-6",
      },
    },
    pageGrid: {
      base: "gap-4 sm:gap-5",
    },
    pageCard: {
      slots: {
        container: "p-4 sm:p-5",
      },
    },
  },
});
