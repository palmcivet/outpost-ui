import "@nuxt/content";
import "@nuxt/fonts";
import "docus";
import { defineNuxtConfig, type NuxtConfig } from "nuxt/config";
import {
  DEFAULT_LOCALE,
  LOCALE_SUFFIX_RE,
  NUXT_I18N_LOCALES,
} from "./i18n.config";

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

const config = {
  extends: ["docus"],
  modules: ["@nuxt/fonts", "@nuxtjs/i18n"],

  site: {
    url: "https://endui.dev",
    name: "End UI",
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
          langs: [
            "bash",
            "diff",
            "json",
            "js",
            "ts",
            "tsx",
            "html",
            "css",
            "vue",
            "shell",
            "mdc",
            "md",
            "yaml",
          ],
        },
      },
    },
  },

  hooks: {
    "content:file:afterParse"({ content, collection }) {
      if (!collection.name.startsWith("docs")) return;
      if (typeof content.stem !== "string" || typeof content.path !== "string")
        return;

      // 1. Strip the content-language suffix (`.cn`, `.en`).
      let stem = content.stem.replace(LOCALE_SUFFIX_RE, "");

      // 2. Collapse `<locale>/<framework>/components/<name>/<name>` (or
      //    `/index`) into a single component page.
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

      // 4. Sort guide sections ahead of `components/` in the sidebar.
      content.stem = stem.replace(
        /^([^/]+\/[^/]+)\/components(\/|$)/,
        "$1/~components$2",
      );
    },
  },
} satisfies DocusSiteConfig;

export default defineNuxtConfig(config);
