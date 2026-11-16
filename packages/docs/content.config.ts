import {
  type DefinedCollection,
  defineCollection,
  defineContentConfig,
  z,
} from "@nuxt/content";
import { DOC_LOCALES } from "./i18n.config";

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
// them. The homepage is only `content/<locale>/index.md`. Everything else —
// installation, each component — comes from the component package.
const collections: Record<string, DefinedCollection> = {};

for (const { code, contentDir, sourceSuffix } of DOC_LOCALES) {
  const key = code.replaceAll("-", "_");

  collections[`landing_${key}`] = defineCollection({
    type: "page",
    source: {
      cwd: "content",
      include: `${contentDir}/index.md`,
    },
  });

  collections[`docs_${key}`] = defineCollection({
    type: "page",
    source: [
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
    ],
    schema: docsSchema,
  });
}

export default defineContentConfig({ collections });
