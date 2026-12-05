---
title: 构建与同构渲染
description: pnpm 原生依赖、跨框架演示 SSR 预渲染水合、前置类型构建与 Tailwind v4 样式编译踩坑记录。
---

## `@nuxt/content` 必须作为文档站直接依赖

- **现象**：启动或构建 `packages/docs` 抛出 `Cannot use 'import.meta' outside a module`。
- **根因**：`@nuxt/content` 为纯 ESM 包；仅作为传递依赖时会被 `jiti` 误降级为 CJS。
- **解决方式**：在 `packages/docs/package.json` 的 `dependencies` 中显式声明 `@nuxt/content`。
- **验证点**：`pnpm --filter @outpost-ui/docs check` 无报错。

## `better-sqlite3` 原生构建脚本被拦截

- **现象**：Nuxt Content v3 本地 SQLite 初始化失败。
- **根因**：pnpm 10 默认拦截依赖包的 `postinstall` 原生编译脚本。
- **解决方式**：在根级 `pnpm-workspace.yaml` 的 `onlyBuiltDependencies` 中加入 `better-sqlite3`。
- **验证点**：`pnpm dev` 正常生成 `.data/content/contents.sqlite`。

## 隔离文档站与组件演示编译及 SSR 模块格式

- **现象**：在 Nuxt Vite 中直编 `packages/react/src` 会导致 JSX 转换与 `@/*` 别名冲突；若演示依赖的图标包保留外部引用，Nitro SSR 预渲染 `.mjs` 时会报 `require is not defined`。
- **根因**：同一 Vite 实例存在双编译器竞争，且 Nitro 预渲染运行在纯 ESM 环境。
- **解决方式**：文档站通过 `@outpost-ui/react/demos` 消费 `tsdown` 产物 `dist/demos.js`，并在 `packages/react/tsdown.config.ts` 中将 `lucide-react` 列入 `deps.alwaysBundle` 内联为纯 ESM。
- **验证点**：`ReactDemo.vue` 服务端 `renderToString` 预渲染、客户端 `hydrateRoot` 水合，`pnpm build` 零报错。

## 文档站类型检查读取旧组件产物声明

- **现象**：新增组件或演示键名后直接执行 `pnpm check`，文档站报找不到导出或读取了过期的 `demos.d.ts`。
- **根因**：`@outpost-ui/docs` 的 `nuxi typecheck` 解析各框架组件包的 `dist/*.d.ts` 编译产物；未先构建前置包时类型声明滞后。
- **解决方式**：在根级 `package.json` 配置拓扑过滤的 `precheck`（`pnpm --filter @outpost-ui/docs^... build`，与 `predev` 一致），执行 `pnpm check` 前自动先行构建所有上游框架包（`@outpost-ui/theme` 为纯静态 CSS 包，零构建步骤）。
- **验证点**：清理 `dist/` 后直接运行 `pnpm check` 退出码为 `0`。

## 文档站 Tailwind 增量扫描只能写入 `app/app.css`

- **现象**：在 `nuxt.config.ts` 的 `css` 数组中另起文件写 `@source` 时，演示工具类不生成。
- **根因**：`css` 数组项会作为独立入口编译，脱离 Docus 主 Tailwind 上下文；而 `app/app.css` 会被自动拼接进主入口。
- **解决方式**：`@source "../../*/src/components/**/*.demo.*";` 与 `@import "../../theme/src/tailwind.css";` 统一写在 `packages/docs/app/app.css` 中，且不重复 `@import "tailwindcss"`。
- **验证点**：`[data-slot="demo"]` 在亮暗主题下样式均完整生效。

## `nuxt generate` 静态预渲染必须配置 `site.url`

- **现象**：`nuxt dev` 正常，但 `pnpm build` 在 Sitemap / OG 阶段中断。
- **根因**：静态预渲染生成规范链接需要站点绝对域名。
- **解决方式**：在 `packages/docs/nuxt.config.ts` 中配置仅含 Origin 的 `site: { url: "https://palmcivet.github.io", name: "Outpost UI" }`，子路径部署统一通过 `NUXT_APP_BASE_URL` 注入。
- **验证点**：`pnpm --filter @outpost-ui/docs build` 退出码为 `0`。
