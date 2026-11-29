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
import { FRAMEWORK_SECTIONS } from "./navigation.config";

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
  const themeComponentsDir = resolve(packagesRootDir, "theme/src/components");

  const frameworkSources = FRAMEWORK_SECTIONS.flatMap(({ slug }) => {
    const frameworkDocsDir = resolve(packagesRootDir, slug, "docs", contentDir);
    const frameworkComponentsDir = resolve(
      packagesRootDir,
      slug,
      "src/components",
    );

    return [
      ...(existsSync(frameworkDocsDir)
        ? [
            {
              cwd: `../${slug}/docs/${contentDir}`,
              include: "**/*.{md,yml}",
              prefix: `/${code}/${slug}`,
            },
          ]
        : []),
      ...(existsSync(frameworkComponentsDir)
        ? [
            {
              cwd: `../${slug}/src/components`,
              include: `**/*.${sourceSuffix}.{md,yml}`,
              prefix: `/${code}/${slug}/components`,
            },
          ]
        : []),
    ];
  });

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
      ...frameworkSources,
      ...(existsSync(themeComponentsDir)
        ? [
            {
              cwd: "../theme/src/components",
              include: `**/*.${sourceSuffix}.{md,yml}`,
              prefix: `/${code}/theme/components`,
            },
          ]
        : []),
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
