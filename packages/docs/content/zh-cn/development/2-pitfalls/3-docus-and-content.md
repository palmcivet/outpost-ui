---
title: Docus 导航与排版
description: Nuxt Content v3 路由裁剪、Docus 导航转换、Biome MDC 格式化与粘性顶栏滚动锁踩坑记录。
---

## 1. Nuxt Content 自动剥离 `include` 固定目录前缀

- **现象**：配置 `cwd: "../react"` + `include: "src/components/**"` 时，生成的路由丢失了目录层级。
- **根因**：Nuxt Content 计算 `stem` 时会自动裁掉通配符前的固定前缀。
- **解决方式**：将 `cwd` 直接指向目标叶目录，再用 `prefix` 显式声明路由前缀（如 `cwd: "../react/src/components"` + `prefix: "/zh-cn/react/components"`）。
- **验证点**：组件文档准确落在 `/<locale>/react/components/<name>`。

## 2. Docus `/<locale>/docs` 节点吞并同级板块

- **现象**：一旦挂载 `/<locale>/docs` 前缀，同级的 `guide`、`react`、`development` 导航全部消失。
- **根因**：`transformNavigation` 检测到 `/<locale>/docs` 时会直接返回其子节点并丢弃兄弟节点。
- **解决方式**：多板块站点禁止使用 `/<locale>/docs`；所有一级板块在 `/<locale>/` 下平级挂载。
- **验证点**：顶栏与搜索同时包含所有一级板块。

## 3. `useSubNavigation()` 在落地页返回空数组

- **现象**：文档内页顶栏正常，回到首页（`/<locale>`）后顶栏导航项消失。
- **根因**：`useSubNavigation()` 在 `route.meta.layout !== 'docs'` 时直接短路返回空数组。
- **解决方式**：顶栏导航直接读取根级 `navigation` 树并与 `navigation.config.ts` 同步，不依赖布局判断。
- **验证点**：首页与文档内页切换时顶栏始终一致。

## 4. Biome 格式化 Markdown 需开启 `frontmatter` 并使用顶格行内 MDC

- **现象**：执行 `biome format` 后 YAML 头部被压平，或 `---` 属性块被转义为 `\---`。
- **根因**：Biome 默认关闭 `frontmatter` 解析，且将文本行紧接 `---` 识别为 Setext 标题。
- **解决方式**：在 `biome.json` 开启 `"markdown": { "parser": { "frontmatter": true } }`；MDC 块顶格书写并用冒号数量（`::` / `:::`）区分层级，属性统一用行内 `{key="value"}` 语法。
- **验证点**：`pnpm format` 与 `pnpm build` 零报错且页面渲染正常。

## 5. `html` 设置 `overflow-x: clip` 导致弹窗打开时吸顶栏消失

- **现象**：向下滚动后打开搜索弹窗，`sticky` 顶栏与侧栏瞬间跳回页面顶部并从视口消失。
- **根因**：弹窗锁滚动会向 `body` 写入 `overflow: hidden`；当 `html` 不是 `overflow: visible` 时，`body` 自身会变成 `scrollTop = 0` 的滚动容器，使内部 `sticky` 元素丢失视口参考系。
- **解决方式**：仅在 `body` 上设置 `overflow-x: clip`，保持 `html` 默认 `overflow: visible`。
- **验证点**：页面滚动至中部打开搜索框时，顶栏与侧栏保持静止。
