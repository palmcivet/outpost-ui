import { mkdirSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import "@nuxt/content";
import "@nuxt/fonts";
import "docus";
import { defineNuxtConfig, type NuxtConfig } from "nuxt/config";
import {
  DEFAULT_LOCALE,
  LOCALE_SUFFIX_RE,
  NUXT_I18N_LOCALES,
} from "./i18n.config";
import { TOP_NAV_SECTIONS } from "./navigation.config";

const repoRootDir = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

type DocusSiteConfig = NuxtConfig & {
  [key: string]: unknown;
  mcp?: {
    enabled?: boolean;
  };
  site: {
    name: string;
    url: string;
  };
};

const TOP_SECTION_ORDER: Record<string, string> = {
  ...Object.fromEntries(
    TOP_NAV_SECTIONS.map((section, index) => [
      section.slug,
      `${String(index + 1).padStart(2, "0")}-${section.slug}`,
    ]),
  ),
  theme: "99-theme",
};

const config = {
  extends: ["docus"],
  modules: ["@nuxt/fonts", "@nuxtjs/i18n"],
  devtools: {
    enabled: process.env.NODE_ENV !== "production",
  },

  site: {
    url: "https://palmcivet.github.io",
    name: "Outpost UI",
  },

  // Assistant and MCP both expose server routes. Static hosting cannot run them.
  docus: {
    assistant: {
      enabled: false,
    },
  },
  mcp: {
    enabled: false,
  },

  icon: {
    serverBundle: {
      collections: ["lucide", "simple-icons"],
    },
    clientBundle: {
      scan: {
        globInclude: [
          "app/**/*.{vue,ts}",
          "navigation.config.ts",
          "content/**/*.md",
          "../*/docs/**/*.md",
          "../*/src/components/**/*.md",
        ],
      },
      // Dynamic social icon constructed from `app.config.ts` (`socials.nuxt`).
      icons: ["simple-icons:nuxt"],
    },
  },

  fonts: {
    families: [
      {
        name: "Inter",
        weights: [400, 500, 600, 700],
        subsets: ["latin", "latin-ext"],
        global: true,
        fallbacks: ["PingFang SC", "Noto Sans SC", "Microsoft YaHei"],
      },
      {
        name: "Outfit",
        weights: [400, 500, 600, 700],
        global: true,
        fallbacks: ["Inter", "PingFang SC", "Noto Sans SC", "Microsoft YaHei"],
      },
      {
        name: "Noto Sans SC",
        weights: [400, 500, 700],
        global: true,
      },
    ],
  },

  i18n: {
    defaultLocale: DEFAULT_LOCALE,
    locales: NUXT_I18N_LOCALES,
  },

  content: {
    experimental: { sqliteConnector: "native" },
    build: {
      markdown: {
        highlight: {
          langs: ["bash", "tsx", "ts", "css", "json", "yaml", "vue", "html"],
        },
      },
    },
  },

  hooks: {
    "nitro:config"(nitroConfig) {
      const registryDir = resolve(repoRootDir, "packages/react/.registry");
      mkdirSync(registryDir, { recursive: true });
      const nitro = nitroConfig as typeof nitroConfig & {
        publicAssets?: Array<{
          baseURL?: string;
          dir?: string;
          maxAge?: number;
        }>;
      };
      nitro.publicAssets ??= [];
      nitro.publicAssets.push({
        baseURL: "/r",
        dir: registryDir,
        maxAge: 0,
      });
    },
    "content:file:afterParse"({ file, content, collection }) {
      if (!collection.name.startsWith("docs")) return;
      if (typeof content.stem !== "string" || typeof content.path !== "string")
        return;

      if (file.path && file.extension !== ".yml") {
        content.repoPath = relative(repoRootDir, file.path).replaceAll(
          "\\",
          "/",
        );
      }

      if (typeof content.scope === "string" && content.navigation !== false) {
        const navMeta =
          typeof content.navigation === "object" && content.navigation !== null
            ? (content.navigation as Record<string, unknown>)
            : {};
        content.navigation = {
          ...navMeta,
          scope: content.scope,
        };
      }

      // 1. Strip the content-language suffix (`.cn`, `.en`).
      let stem = content.stem.replace(LOCALE_SUFFIX_RE, "");

      // 2. Collapse `<locale>/<section>/components/<name>/<name>` (or `/index`)
      //    into `/<locale>/<section>/components/<name>`.
      const compMatch = stem.match(
        /^([^/]+\/[^/]+\/components\/(?:\d+[.-])?([^/]+))\/(?:\2|index)$/,
      );
      if (compMatch?.[1]) {
        stem = compMatch[1];
      }

      // 3. Drop numeric ordering prefixes (`1-` or `1.`) from the URL.
      //    Keep `.navigation` markers so the sidebar can still read them.
      const segments = stem.split("/").filter(Boolean);
      const urlSegments = segments
        .map((seg, idx) => {
          if (seg === ".navigation") return seg;
          const clean = seg.replace(/^\d+[.-]/, "");
          return idx === segments.length - 1 && clean === "index" ? "" : clean;
        })
        .filter(Boolean);
      content.path = `/${urlSegments.join("/")}`;

      // 4. Sort guide sections ahead of `components/` in framework sidebars,
      //    and keep top-level sections in deterministic reading order.
      content.stem = stem
        .replace(/^([^/]+\/[^/]+)\/components(\/|$)/, "$1/~components$2")
        .replace(/^([^/]+)\/([^/]+)(\/|$)/, (match, locale, section, rest) => {
          const ordered = TOP_SECTION_ORDER[section];
          return ordered ? `${locale}/${ordered}${rest}` : match;
        });
    },
  },
} satisfies DocusSiteConfig;

export default defineNuxtConfig(config);
