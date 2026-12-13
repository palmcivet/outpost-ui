---
title: 文档写作与站点壳层
description: 独立路由、ASD-STE100 精简写作、MDC 演示对齐及文档站 SSR 壳层规范。
---

## 路由契约、粒度元数据与双语边界

- **无查询字符串独立路径**：每篇文档均拥有独立静态路径（如 `/<locale>/<framework>/components/<name>`、`/<locale>/theme/components/<name>`），不使用查询参数切换框架或规范视图。
- **粒度 Frontmatter 与设计来源落点**：组件文档与跨端规范在 YAML Frontmatter 中声明 `scope`（`"atomic" | "domain"`）以驱动侧栏「原子组件 / 业务组件」分组；变体的设计来源统一在设计系统指南与跨端规范页（`packages/theme/src/components/`）中使用 `:origin-badge{origin="canon" | "extrapolated" | "web-utility"}` 徽标与正文区分展示，禁止在组件实现页的演示章节或 API 文档中堆砌徽标或硬拆同维度变体演示。装配模式写在指南 `4-patterns.md`，不声明 `scope`，不进入组件侧栏。
- **双语同步与壳层隔离**：组件用法、API 表、跨端绘制规范及安装指南同步维护完整的 `.cn.md` 与 `.en.md`；`packages/docs` 仅作站点渲染外壳与全局指南/工程规范容器，不存放具体组件的业务文档。

## ASD-STE100 精简写作与版式优先

遵循 **ASD-STE100 简化技术英语**与版式自解释原则：

- **禁止硬编码标题序号**：Markdown 标题（`##`、`###`）严禁携带 `1.`、`1.1` 等手工编号；有先后顺序的流程步骤统一使用 `::steps` 容器自动生成序号。
- **让版式代替冗余导语**：禁止在章节标题下添加仅复述标题含义或描述下方实时演示可见外观的过渡段，从 `## 变体` / `## Variants` 或 `## 尺寸` / `## Sizes` 直接进入 `::tabs`。
- **保持演示画布纯净**：不在演示舞台内渲染多余的说明性副标题横幅，除非标签本身属于被演示控件的一部分（如设置列表行左侧标题）。
- **高可扫读结构**：避免多句叙事段落，坚持一句一事；优先采用紧凑表格、`::steps`、`::field-group` 或单句列表。`::field` 属性描述控制在 `1–2` 句内，且首句必须直接标明默认值（`默认 "..."` / `Defaults to "..."`）。

## Docus MDC 语法与演示代码 1:1 对齐

- **MDC 书写规范**：容器冒号（`::`、`:::`、`::::`）一律顶格书写并使用行内属性 `{key="value"}`；按键提示使用 `:kbd{value="Tab"}`，包管理器使用 `::code-group{sync="pm"}`，代码块标注 `[filename]`，提示框使用 `::note` / `::tip` / `::warning`，禁止使用原始 `$$...$$` 公式块。
- **演示预览与代码块结构对齐**：
  - 交互演示统一包裹于 `::tabs`（`预览 / 代码` | `Preview / Code`），预览面板挂载四冒号演示标签（如 `::::react-demo{demo="<name>/<key>"}`）。
  - 代码面板中的示例必须与对应演示文件保持 **DOM 层级、组件 Props、外层容器类名（含 `data-theme`）及交互状态逻辑 1:1 一致**；仅将包内别名 `@/*` 替换为公开包名 `@outpost-ui/<framework>`，并将 `COPY[locale]` 展开为当前文档语种的字面量文案。

## 文档站同构壳层规范（`packages/docs/app/`）

- **SSR 与水合确定性**：跨组件共享状态统一使用 `useState`、`useAsyncData` 与挂载在应用实例上的 `effectScope` 单例（如 `useFrameworkTabs`），禁止在每个组件实例中重复注册全局 `watch`。
- **副作用与根节点回收**：定时器及命令式渲染根节点（如 `createRoot` / `hydrateRoot`）必须在 `onScopeDispose` 或 `onBeforeUnmount` 中完整卸载清理。
- **单一配置源与覆写克制**：顶栏导航、多框架包元信息（自动驱动 `content.config.ts` 集合挂载与侧栏/规范页签路由投影）及仓库链接元数据唯一来源于 `navigation.config.ts` 与 `useGitHubConfig()`；`packages/docs/app/` 下的局部覆写优先复用 Docus / Nuxt UI 内置组件，避免重复实现基础原语。
