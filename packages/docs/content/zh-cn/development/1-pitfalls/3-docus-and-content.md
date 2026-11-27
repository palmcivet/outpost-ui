---
title: Docus 导航与排版
description: Nuxt Content v3 路由裁剪、Docus 导航树转换、Biome MDC 格式化与视口粘性定位踩坑记录。
---

本节归档 Nuxt Content v3 集合路径解析、Docus 5 导航栏渲染、MDC 语法格式化以及页面布局滚动交互中的坑位。

## 1. Nuxt Content 会自动剥离 `include` 中的固定目录前缀

- **现象**：使用宽泛 `cwd` 搭配带固定子目录的 `include`（如 `cwd: "../react"` + `include: "src/components/**"`）时，生成的文档路径丢失了期望的层级段落。
- **根因**：Nuxt Content 在计算 `stem` 时，会自动裁掉 `include` 通配符之前的固定目录前缀。
- **解决方式**：将 `cwd` 直接指向目标叶目录，再用 `prefix` 显式声明公开路由前缀，例如 `cwd: "../react/src/components"` 配合 `prefix: "/zh-cn/react/components"`。
- **验证点**：检查生成的路由路径，确认组件页准确落在 `/<locale>/react/components/<name>`。

## 2. Docus `/<locale>/docs` 节点会吞并同级板块导航

- **现象**：一旦在内容集合中挂载了前缀为 `/<locale>/docs` 的目录，顶栏与侧栏中同级的 `/<locale>/react`、`/<locale>/development` 等板块全部消失。
- **根因**：Docus 的 `transformNavigation` 检测到路径为 `/<locale>/docs` 的节点时，会直接返回该节点的 `children` 并丢弃所有同级兄弟目录。
- **解决方式**：禁止在多板块站点中使用 `/<locale>/docs` 作为单个栏目前缀；所有一级板块（如 `guide`、`react`、`development`）均在 `/<locale>/` 下平级挂载。
- **验证点**：全站搜索与顶栏同时包含指南、React 组件与开发文档三个一级板块。

## 3. Docus `useSubNavigation()` 在首页返回空数组

- **现象**：文档内页顶栏显示正常，但回到首页（`/<locale>`）后顶栏导航项全部消失。
- **根因**：Docus 内置的 `useSubNavigation()` 会在 `route.meta.layout !== 'docs'` 时短路返回空列表，而首页使用的是落地页模板而非 `docs` 布局。
- **解决方式**：自定义顶栏导航逻辑时直接注入并遍历根级 `navigation` 数据源，不依赖 `useSubNavigation()` 的布局判断。
- **验证点**：在 `/zh-cn`、`/en` 首页与任意文档子页之间切换，顶栏入口始终保持一致。

## 4. Biome 格式化 Markdown 需开启 `frontmatter` 解析并遵循顶格 MDC 写法

- **现象**：未开启 `frontmatter` 解析或使用缩进/`---` 属性块编写 MDC 组件时，执行 `biome format` 会破坏 YAML 头部缩进，并将 `:::` 紧接 `---` 误判为 CommonMark Setext 二级标题（转义为 `\---`）。
- **根因**：Biome 默认关闭 Markdown `frontmatter` 解析，且按标准 CommonMark 处理块级缩进与 `---` 分隔行。
- **解决方式**：在根级 `biome.json` 中开启 `"markdown": { "parser": { "frontmatter": true } }`；MDC 嵌套层级依靠冒号数量（`::` / `:::` / `::::`）顶格书写，组件属性统一使用行内语法（如 `:::u-button{color="primary"}`），从而无需排除任何文档目录即可对全仓 Markdown、GFM 表格及内嵌代码块统一格式化。
- **验证点**：执行 `pnpm format`、`pnpm lint` 与 `pnpm --filter @outpost-ui/docs build` 全部零报错且 MDC 页面正常渲染。

## 5. `html` 设置 `overflow-x: clip` 会导致打开搜索弹窗时吸顶导航栏消失

- **现象**：在长文档页向下滚动后点击搜索框（或按下快捷键唤起搜索 Modal），原本吸顶（`position: sticky; top: 0`）的顶栏与侧栏瞬间跳回页面最顶部并从视口消失。
- **根因**：Reka UI 的 `useBodyScrollLock` 在弹窗打开时会对 `body` 写入内联 `overflow: hidden`。按 CSS Overflow 规范，只有当根元素 `html` 的两个轴均为 `overflow: visible` 时，`body` 的 `overflow` 才会传播到视口；一旦 `html` 设置了 `overflow-x: clip`，传播失效，`body` 自身会变成 `scrollTop = 0` 的滚动容器，导致内部所有 `sticky` 元素的粘性参考系从当前视口切换回文档顶端（视口上方不可见处）。
- **解决方式**：仅在 `body` 上设置 `overflow-x: clip`，保持 `html` 默认的 `overflow: visible`。
- **验证点**：在任意长文档滚动至中部后打开搜索框，顶栏与两侧边栏保持原地静止不跳动。
