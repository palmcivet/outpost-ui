---
title: 文档站与构建踩坑
description: Nuxt 4、Docus 5、Nuxt Content v3、Tailwind CSS v4 与跨包 React 演示同构渲染的工程踩坑记录。
---

文档站基于 Nuxt 4 + Docus 5（Vue 3）构建，同时需要服务端预渲染并水合 React 19 组件演示。本页归档跨技术栈集成与静态构建中的关键坑位。

## 依赖与安装链路

### 1. `@nuxt/content` 必须作为文档站直接依赖

- **现象**：启动或构建 `packages/docs` 时抛出 `Cannot use 'import.meta' outside a module`。
- **根因**：`@nuxt/content` 是纯 ESM 包；若仅作为 `docus` 的传递依赖存在，底层 `jiti` 加载器在解析配置时会误将其降级转换为 CJS。
- **解决方式**：在 `packages/docs/package.json` 的 `dependencies` 中显式声明 `@nuxt/content`。
- **验证点**：执行 `pnpm --filter @outpost-ui/docs check` 与 `nuxt prepare` 无模块格式报错。

### 2. `better-sqlite3` 原生模块构建脚本被跳过

- **现象**：Nuxt Content v3 本地 SQLite 数据库初始化失败，开发服务器无法启动。
- **根因**：pnpm 10 默认拦截依赖包的安装期原生构建脚本，导致 `better-sqlite3` 缺少二进制绑定。
- **解决方式**：在仓库根级 `pnpm-workspace.yaml` 的 `onlyBuiltDependencies` 列表中显式加入 `better-sqlite3`。
- **验证点**：全新安装依赖后运行 `pnpm dev`，`.data/content/contents.sqlite` 可正常生成。

## 跨框架演示与样式编译

### 3. 在 Vue 文档站中隔离 React 演示编译

- **现象**：若在 Nuxt Vite 管线中直接编译 `packages/react/src` 源码，极易引发 Vue JSX 与 `@vitejs/plugin-react`（内部使用 `oxc-transform-react`）冲突，且组件包内的 `@/*` 别名会被 Nuxt 默认劫持到 `packages/docs/app/`。
- **根因**：同一 Vite 实例同时处理两套框架源码时，JSX 转换范围与路径别名存在全局竞争。
- **解决方式**：采用构建产物解耦方案：文档站通过 `@outpost-ui/react/demos` 直接消费 `tsdown` 输出的 `dist/demos.js`（根级 `pnpm dev` 会先执行一次 `predev` 构建并并行开启 `tsdown --watch`）。若未来确需在 Vite 内直编源码，必须将 `@vitejs/plugin-react` 的 `include` 严格限制在 `packages/react/src`，并编写作用域别名插件按导入方路径将 `@/` 重定向回组件包源码目录。
- **验证点**：`ReactDemo.vue` 在服务端使用 `react-dom/server` 预渲染 HTML，浏览器端仅用 `hydrateRoot` 水合，静态产物不打入服务端渲染体积。

### 4. 文档站 Tailwind 增量样式只能写入 `app/app.css`

- **现象**：在 `nuxt.config.ts` 的 `css` 数组中新增样式文件并编写 `@source` 扫描组件源码时，组件对应的 Tailwind 工具类完全不生成，或引发双份 Tailwind 冲突。
- **根因**：`nuxt.config.ts` 的 `css` 数组会作为独立 CSS 入口编译，脱离了 Docus 内置的 Tailwind v4 根上下文；而 `packages/docs/app/app.css` 会被 Docus 自动拼接进其主 Tailwind 入口。
- **解决方式**：文档站所有主题覆盖与 `@source "../../react/src/components/**/*.tsx";` 扫描指令统一写入 `packages/docs/app/app.css`，且不要在该文件中二次 `@import "tailwindcss"`；同时直接引入 `@import "../../theme/src/styles.css";` 复用共享变量与 `[data-theme]` 极性规则。
- **验证点**：演示容器 `[data-slot="demo"]` 内的按钮变体与圆角在亮暗两种站点主题下均渲染正常。

## Nuxt Content 路由与 Docus 导航

### 5. Nuxt Content 会自动剥离 `include` 中的固定目录前缀

- **现象**：使用宽泛 `cwd` 搭配带固定子目录的 `include`（如 `cwd: "../react"` + `include: "src/components/**"`）时，生成的文档路径丢失了期望的层级段落。
- **根因**：Nuxt Content 在计算 `stem` 时，会自动裁掉 `include` 通配符之前的固定目录前缀。
- **解决方式**：将 `cwd` 直接指向目标叶目录，再用 `prefix` 显式声明公开路由前缀，例如 `cwd: "../react/src/components"` 配合 `prefix: "/zh-cn/react/components"`。
- **验证点**：检查生成的路由路径，确认组件页准确落在 `/<locale>/react/components/<name>`。

### 6. Docus `/<locale>/docs` 节点会吞并同级板块导航

- **现象**：一旦在内容集合中挂载了前缀为 `/<locale>/docs` 的目录，顶栏与侧栏中同级的 `/<locale>/react`、`/<locale>/development` 等板块全部消失。
- **根因**：Docus 的 `transformNavigation` 检测到路径为 `/<locale>/docs` 的节点时，会直接返回该节点的 `children` 并丢弃所有同级兄弟目录。
- **解决方式**：禁止在多板块站点中使用 `/<locale>/docs` 作为单个栏目前缀；所有一级板块（如 `guide`、`react`、`development`）均在 `/<locale>/` 下平级挂载。
- **验证点**：全站搜索与顶栏同时包含指南、React 组件与开发文档三个一级板块。

### 7. Docus `useSubNavigation()` 在首页返回空数组

- **现象**：文档内页顶栏显示正常，但回到首页（`/<locale>`）后顶栏导航项全部消失。
- **根因**：Docus 内置的 `useSubNavigation()` 会在 `route.meta.layout !== 'docs'` 时短路返回空列表，而首页使用的是落地页模板而非 `docs` 布局。
- **解决方式**：自定义顶栏导航逻辑时直接注入并遍历根级 `navigation` 数据源，不依赖 `useSubNavigation()` 的布局判断。
- **验证点**：在 `/zh-cn`、`/en` 首页与任意文档子页之间切换，顶栏入口始终保持一致。

### 8. `nuxt generate` 静态预渲染必须配置 `site.url`

- **现象**：本地 `nuxt dev` 正常，但执行 `pnpm build`（`nuxt generate`）时 Sitemap 与元数据预渲染阶段报错中断。
- **根因**：`@nuxtjs/sitemap` 与 OG 相关模块在纯静态构建时需要明确的站点绝对域名来拼接规范链接。
- **解决方式**：在 `packages/docs/nuxt.config.ts` 中显式配置 `site: { url: "https://palmcivet.github.io/outpost-ui", name: "Outpost UI" }`。
- **验证点**：执行 `pnpm --filter @outpost-ui/docs build` 可完整生成静态产物且退出码为 `0`。

### 9. Biome 格式化 Markdown 需开启 `frontmatter` 解析并遵循顶格 MDC 写法

- **现象**：未开启 `frontmatter` 解析或使用缩进/`---` 属性块编写 MDC 组件时，执行 `biome format` 会破坏 YAML 头部缩进，并将 `:::` 紧接 `---` 误判为 CommonMark Setext 二级标题（转义为 `\---`）。
- **根因**：Biome 默认关闭 Markdown `frontmatter` 解析，且按标准 CommonMark 处理块级缩进与 `---` 分隔行。
- **解决方式**：在根级 `biome.json` 中开启 `"markdown": { "parser": { "frontmatter": true } }`；MDC 嵌套层级依靠冒号数量（`::` / `:::` / `::::`）顶格书写，组件属性统一使用行内语法（如 `:::u-button{color="primary"}`），从而无需排除任何文档目录即可对全仓 Markdown、GFM 表格及内嵌代码块统一格式化。
- **验证点**：执行 `pnpm format`、`pnpm lint` 与 `pnpm --filter @outpost-ui/docs build` 全部零报错且 MDC 页面正常渲染。

### 10. `html` 设置 `overflow-x: clip` 会导致打开搜索弹窗时吸顶导航栏消失

- **现象**：在长文档页向下滚动后点击搜索框（或按下快捷键唤起搜索 Modal），原本吸顶（`position: sticky; top: 0`）的顶栏与侧栏瞬间跳回页面最顶部并从视口消失。
- **根因**：Reka UI 的 `useBodyScrollLock` 在弹窗打开时会对 `body` 写入内联 `overflow: hidden`。按 CSS Overflow 规范，只有当根元素 `html` 的两个轴均为 `overflow: visible` 时，`body` 的 `overflow` 才会传播到视口；一旦 `html` 设置了 `overflow-x: clip`，传播失效，`body` 自身会变成 `scrollTop = 0` 的滚动容器，导致内部所有 `sticky` 元素的粘性参考系从当前视口切换回文档顶端（视口上方不可见处）。
- **解决方式**：仅在 `body` 上设置 `overflow-x: clip`，保持 `html` 默认的 `overflow: visible`。
- **验证点**：在任意长文档滚动至中部后打开搜索框，顶栏与两侧边栏保持原地静止不跳动。
