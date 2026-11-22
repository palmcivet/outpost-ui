export default defineAppConfig({
  header: {
    title: "Outpost UI",
  },
  seo: {
    title: "Outpost UI",
    description:
      "Design system and UI component library distilled from Arknights: Endfield in-game controls.",
    schema: {
      type: "SoftwareApplication",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      price: 0,
      sameAs: ["https://github.com/palmcivet/outpost-ui"],
    },
  },
  navigation: {
    // Narrow the sidebar to the active top-level section.
    sub: "aside",
  },
  search: {
    // FTS runs in the browser against the prerendered SQLite dump.
    fts: true,
  },
  github: {
    owner: "palmcivet",
    name: "outpost-ui",
    url: "https://github.com/palmcivet/outpost-ui",
    branch: "main",
  },
  socials: {
    docus: "https://docus.dev",
    nuxt: "https://nuxt.com",
  },
  ui: {
    colors: {
      primary: "green",
      neutral: "neutral",
    },
    navigationMenu: {
      slots: {
        linkLeadingIcon: "size-4",
        linkTrailingIcon: "size-4",
        childLinkIcon: "size-4",
      },
    },
    tabs: {
      variants: {
        size: {
          md: {
            leadingIcon: "size-4",
          },
        },
      },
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
    prose: {
      codeIcon: {
        pnpm: "i-simple-icons-pnpm",
        npm: "i-simple-icons-npm",
        yarn: "i-simple-icons-yarn",
        bun: "i-simple-icons-bun",
        css: "i-simple-icons-css",
        ts: "i-simple-icons-typescript",
        tsx: "i-simple-icons-react",
        vue: "i-simple-icons-vuedotjs",
        json: "i-lucide-braces",
        md: "i-simple-icons-markdown",
        yml: "i-lucide-file-code",
        yaml: "i-lucide-file-code",
      },
      tabs: {
        slots: {
          root: "w-full",
        },
      },
    },
  },
});
