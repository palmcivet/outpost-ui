---
title: 组件实现与测试
description: 跨端样式与规范同目录落点、薄语义 DOM 壳层、双语演示及契约单测规范。
---

## 目录组织与仓库隔离

新增或迭代组件时，按无框架主题层与框架语义适配包分层落点：

1. **跨端样式与绘制规范（`@outpost-ui/theme`）**：`packages/theme/src/components/<name>/` 同目录维护 `<name>.css`（置于 `@layer components`，完全由 `data-slot`、`data-*` 与原生 HTML/ARIA 状态驱动所有几何公式、状态矩阵与极性配色）与 `<name>.{cn,en}.md` 双语规范，并由 `packages/theme/src/styles.css` 汇总导出。`@outpost-ui/theme` 保持零 JS 构建与零框架运行时依赖。
2. **框架组件同目录与扁平导出**：`packages/<framework>/src/components/<name>/`（如 `packages/react/src/components/<name>/`）同目录维护 `index.ts`、`<name>.tsx`、`<name>.test.tsx`、`<name>.demo.tsx`、`<name>.cn.md` 与 `<name>.en.md`，并在包根 `src/index.ts` 与 `src/demos.ts` 扁平注册。无论组件属于 `atomic`（原子组件）还是 `domain`（业务组件），均共享同一扁平源码目录与 ESM 根导出以支持原生 Tree-shaking，不在包导出层拆分二级路径。
3. **外部资产零耦合**：严禁向本仓拷贝外部参考截图，禁止在代码、注释或文档中出现外部图鉴仓库名、本地挂载路径或截图文件名（公开介绍文案可正常说明设计灵感源自《明日方舟：终末地》）。

## 薄语义壳层与级联层覆盖

- **导出与类型签名**：每个组件模块仅作为薄语义 DOM + ARIA 适配层，导出组件本体与显式联合类型（如 `ButtonProps`、`ButtonVariant`、`ButtonSize`），不在各框架包内重复编写 `cva` 类名字符串或引入 `tailwind-merge`。
- **包内引用与图标复用**：包内模块间引用统一使用 `@/*` 别名；通用图形统一复用 `@/components/icon`，禁止在业务组件或演示中散落重复内联 SVG。
- **原生级联层覆盖**：组件样式统一收敛于 `@layer components`，业务侧传入的 Tailwind `@layer utilities` 类名依据原生 CSS Cascade Layers 规则天然覆盖组件默认样式，无需运行时类名消解。

## 双语交互演示与 SSR 打包契约

- **双语文案字典**：`*.demo.tsx` 接收 `{ locale }: DemoProps`（`"zh-cn" | "en"`），通过文件顶部的 `COPY[locale]` 字典驱动全部可见文案与 `aria-label`，禁止写死单语字符串；需要使用状态 Hook 的局部场景拆分为接收 `locale` 的内部子组件。
- **SSR 纯 ESM 内联**：文档站服务端预渲染直接消费组件包的 `dist/demos.js` 产物。若演示新增引入含 CJS 回退的第三方依赖（如社区图标包），必须将其加入组件包 `tsdown.config.ts` 的 `deps.alwaysBundle` 与 `deps.onlyBundle`。

## 防脆弱单测与验收门禁

- **选择器契约**：单测仅围绕语义标签、`data-slot`、`data-*` 与 ARIA 属性断言，确保任意新框架实现只要满足同一套 DOM 契约即可直接复用 `@outpost-ui/theme` 整套样式与测试规范。
- **必测覆盖面**：
  1. 默认变体与尺寸下的语义标签、`data-slot` 及 `data-*` 属性；
  2. 外部 `className` 透传及多态宿主类名合并；
  3. 多态渲染安全（默认按钮含 `type="button"`，非按钮宿主如 `<a>` 绝不注入 `type`）与无障碍属性（`aria-label`、`aria-hidden`、`role`）。
- **全量验证门禁**：交付与评审统一通过根级命令验收（`precheck` 会先行构建上游框架包声明以供文档站类型检查消费）：

```bash
pnpm format && pnpm lint && pnpm test && pnpm check && pnpm build
```
