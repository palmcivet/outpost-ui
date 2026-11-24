// `code` is the URL prefix. `contentDir` and `sourceSuffix` preserve the
// existing content layout without coupling filesystem names to public URLs.
export const DOC_LOCALES = [
  {
    code: "zh-cn",
    name: "简体中文",
    language: "zh-CN",
    contentDir: "zh-cn",
    sourceSuffix: "cn",
  },
  {
    code: "en",
    name: "English",
    language: "en-US",
    contentDir: "en",
    sourceSuffix: "en",
  },
] as const;

export const DEFAULT_LOCALE = "zh-cn";

export const NUXT_I18N_LOCALES = DOC_LOCALES.map(
  ({ code, name, language }) => ({
    code,
    name,
    language,
    file: `${code}.json`,
  }),
);

export const LOCALE_SUFFIX_RE = /\.(cn|en)$/;
