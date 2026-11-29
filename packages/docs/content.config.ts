import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  type DefinedCollection,
  defineCollection,
  defineContentConfig,
  z,
} from "@nuxt/content";
import { DOC_LOCALES } from "./i18n.config";

const __dirname = dirname(fileURLToPath(import.meta.url));
const contentRootDir = resolve(__dirname, "content");
const packagesRootDir = resolve(__dirname, "..");

export const COMPONENT_SCOPES = ["atomic", "domain"] as const;

const docsSchema = z.object({
  repoPath: z.string().optional(),
  scope: z.enum(COMPONENT_SCOPES).optional(),
  links: z
    .array(
      z.object({
        label: z.string(),
        icon: z.string(),
        to: z.string(),
        target: z.string().optional(),
      }),
    )
    .optional(),
});

// Every document owns a distinct, query-string-free path
const collections: Record<string, DefinedCollection> = {};

for (const { code, contentDir, sourceSuffix } of DOC_LOCALES) {
  const key = code.replaceAll("-", "_");
  const guideDir = resolve(contentRootDir, contentDir, "guide");
  const developmentDir = resolve(contentRootDir, contentDir, "development");
  const reactDocsDir = resolve(packagesRootDir, "react/docs", contentDir);
  const vueDocsDir = resolve(packagesRootDir, "vue/docs", contentDir);
  const vueComponentsDir = resolve(packagesRootDir, "vue/src/components");

  collections[`landing_${key}`] = defineCollection({
    type: "page",
    source: {
      cwd: "content",
      include: `${contentDir}/index.{md,mdc}`,
    },
  });

  collections[`docs_${key}`] = defineCollection({
    type: "page",
    source: [
      ...(existsSync(guideDir)
        ? [
            {
              cwd: `content/${contentDir}/guide`,
              include: "**/*.{md,yml}",
              prefix: `/${code}/guide`,
            },
          ]
        : []),
      ...(existsSync(reactDocsDir)
        ? [
            {
              cwd: `../react/docs/${contentDir}`,
              include: "**/*.{md,yml}",
              prefix: `/${code}/react`,
            },
          ]
        : []),
      {
        cwd: "../react/src/components",
        include: `**/*.${sourceSuffix}.{md,yml}`,
        prefix: `/${code}/react/components`,
      },
      ...(existsSync(vueDocsDir)
        ? [
            {
              cwd: `../vue/docs/${contentDir}`,
              include: "**/*.{md,yml}",
              prefix: `/${code}/vue`,
            },
          ]
        : []),
      ...(existsSync(vueComponentsDir)
        ? [
            {
              cwd: "../vue/src/components",
              include: `**/*.${sourceSuffix}.{md,yml}`,
              prefix: `/${code}/vue/components`,
            },
          ]
        : []),
      {
        cwd: "../theme/src/components",
        include: `**/*.${sourceSuffix}.{md,yml}`,
        prefix: `/${code}/theme/components`,
      },
      ...(existsSync(developmentDir)
        ? [
            {
              cwd: `content/${contentDir}/development`,
              include: "**/*.{md,yml}",
              prefix: `/${code}/development`,
            },
          ]
        : []),
    ],
    schema: docsSchema,
  });
}

export default defineContentConfig({ collections });
