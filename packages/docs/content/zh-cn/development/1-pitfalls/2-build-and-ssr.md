---
title: 构建与同构渲染
description: pnpm 工作区依赖、跨框架 React 演示预渲染水合与 Tailwind CSS v4 构建链路踩坑记录。
---

本节归档 Monorepo 依赖安装、Vite / Rolldown 跨框架打包以及在 Vue 文档站中同构预渲染 React 19 组件演示的工程坑位。

## 1. `@nuxt/content` 必须作为文档站直接依赖

- **现象**：启动或构建 `packages/docs` 时抛出 `Cannot use 'import.meta' outside a module`。
- **根因**：`@nuxt/content` 是纯 ESM 包；若仅作为 `docus` 的传递依赖存在，底层 `jiti` 加载器在解析配置时会误将其降级转换为 CJS。
- **解决方式**：在 `packages/docs/package.json` 的 `dependencies` 中显式声明 `@nuxt/content`。
- **验证点**：执行 `pnpm --filter @outpost-ui/docs check` 与 `nuxt prepare` 无模块格式报错。

## 2. `better-sqlite3` 原生模块构建脚本被跳过

- **现象**：Nuxt Content v3 本地 SQLite 数据库初始化失败，开发服务器无法启动。
- **根因**：pnpm 10 默认拦截依赖包的安装期原生构建脚本，导致 `better-sqlite3` 缺少二进制绑定。
- **解决方式**：在仓库根级 `pnpm-workspace.yaml` 的 `onlyBuiltDependencies` 列表中显式加入 `better-sqlite3`。
- **验证点**：全新安装依赖后运行 `pnpm dev`，`.data/content/contents.sqlite` 可正常生成。

## 3. 在 Vue 文档站中隔离 React 演示编译与 SSR 产物格式

- **现象**：若在 Nuxt Vite 管线中直接编译 `packages/react/src` 源码，极易引发 Vue JSX 与 `@vitejs/plugin-react` 冲突，且组件包内的 `@/*` 别名会被 Nuxt 默认劫持到 `packages/docs/app/`；此外演示中引用的第三方图标包若保留外部依赖，在 Nitro SSR 预渲染 `.mjs` 产物中会触发 CJS `require is not defined`。
- **根因**：同一 Vite 实例同时处理两套框架源码时存在 JSX 转换与路径别名竞争；而 Nitro 静态预渲染运行在纯 ESM 上下文。
- **解决方式**：采用构建产物解耦方案：文档站通过 `@outpost-ui/react/demos` 直接消费 `tsdown` 输出的 `dist/demos.js`（根级 `pnpm dev` 会先执行一次 `predev` 构建并并行开启 `tsdown --watch`），并在 `packages/react/tsdown.config.ts` 中将仅供演示使用的图标库列入 `deps.alwaysBundle` 内联为纯 ESM。
- **验证点**：`ReactDemo.vue` 在服务端使用 `react-dom/server` 预渲染 HTML，浏览器端仅用 `hydrateRoot` 水合，`pnpm build` 全量静态预渲染零报错。

## 4. 文档站 Tailwind 增量样式只能写入 `app/app.css`

- **现象**：在 `nuxt.config.ts` 的 `css` 数组中新增样式文件并编写 `@source` 扫描组件源码时，组件对应的 Tailwind 工具类完全不生成，或引发双份 Tailwind 冲突。
- **根因**：`nuxt.config.ts` 的 `css` 数组会作为独立 CSS 入口编译，脱离了 Docus 内置的 Tailwind v4 根上下文；而 `packages/docs/app/app.css` 会被 Docus 自动拼接进其主 Tailwind 入口。
- **解决方式**：文档站所有主题覆盖与 `@source "../../react/src/components/**/*.tsx";` 扫描指令统一写入 `packages/docs/app/app.css`，且不要在该文件中二次 `@import "tailwindcss"`；同时直接引入 `@import "../../theme/src/styles.css";` 复用共享变量与 `[data-theme]` 极性规则。
- **验证点**：演示容器 `[data-slot="demo"]` 内的组件变体与圆角在亮暗两种站点主题下均渲染正常。

## 5. `nuxt generate` 静态预渲染必须配置 `site.url`

- **现象**：本地 `nuxt dev` 正常，但执行 `pnpm build`（`nuxt generate`）时 Sitemap 与元数据预渲染阶段报错中断。
- **根因**：`@nuxtjs/sitemap` 与 OG 相关模块在纯静态构建时需要明确的站点绝对域名来拼接规范链接。
- **解决方式**：在 `packages/docs/nuxt.config.ts` 中显式配置 `site: { url: "https://palmcivet.github.io/outpost-ui", name: "Outpost UI" }`。
- **验证点**：执行 `pnpm --filter @outpost-ui/docs build` 可完整生成静态产物且退出码为 `0`。
