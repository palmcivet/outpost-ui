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

const docsSchema = z.object({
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

// Same collection names as the Docus layer, so the project config replaces
// them. Site-level pages live in `content/<locale>/`, while framework guides
// and component docs stay inside each framework package.
const collections: Record<string, DefinedCollection> = {};

for (const { code, contentDir, sourceSuffix } of DOC_LOCALES) {
  const key = code.replaceAll("-", "_");
  const designSystemDir = resolve(contentRootDir, contentDir, "design-system");
  const developmentDir = resolve(contentRootDir, contentDir, "development");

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
      ...(existsSync(designSystemDir)
        ? [
            {
              cwd: `content/${contentDir}/design-system`,
              include: "**/*.{md,yml}",
              prefix: `/${code}/design-system`,
            },
          ]
        : []),
      {
        cwd: `../react/docs/${contentDir}`,
        include: "**/*.{md,yml}",
        prefix: `/${code}/react`,
      },
      {
        cwd: "../react/src/components",
        include: `**/*.${sourceSuffix}.{md,yml}`,
        prefix: `/${code}/react/components`,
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
