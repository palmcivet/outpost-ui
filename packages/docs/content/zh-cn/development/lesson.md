## 依赖问题

- `@nuxt/content` 必须是 `packages/docs` 的直接依赖
  - 它是纯 ESM，如果只是 docus 的传递依赖，jiti 会把它转成 CJS，报 `Cannot use 'import.meta' outside a module`
- `onlyBuiltDependencies` 必须包含 `better-sqlite3`，Nuxt Content 依赖它的原生模块，构建脚本被跳过就跑不起来

## Nuxt 配置

- `nuxt.config.ts` 里 `@vitejs/plugin-react` 的 `include` 只匹配 `packages/react/src`，避免与 Vue 的 JSX 处理冲突。该插件在 6.x 内部已用 `oxc-transform-react`
- Nuxt Content 会把 `include` 里固定的目录部分从路径里剥掉
  - 组件文档的 source 用 `cwd: "../react/src/components"` + `prefix: "/docs/react/components"`，而不是 `cwd: "../react"` + `include: "src/components/**"`（后者会丢掉 `components/` 段）
- Nuxt 默认将 `@/` 指向 `packages/docs/app/`，`nuxt.config.ts` 中的 `endui-scoped-at-alias` 插件会将来自 `packages/react/src` 的 `@/` 重定向回组件包源码目录
- 文档站的 Tailwind 增量样式只能写在 `app/app.css`，因为 Docus 会把它**拼接进自己的 Tailwind 根文件**；写进 `nuxt.config` 的 `css` 数组是独立入口，`@source` 不生效，组件工具类不会生成
- Tailwind 无法从编译后的 JS 推断类名，因此 `packages/react/src/styles.css` 里必须保留 `@source "./**/*.js";`，它相对 `dist/` 生效
- `nuxt generate` 需要 `site.url`，否则 sitemap 预渲染会失败
