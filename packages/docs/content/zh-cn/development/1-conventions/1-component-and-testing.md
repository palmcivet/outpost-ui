---
title: 组件实现与测试
description: 跨端规范落点、同目录文件结构、变体与样式合并、双语演示及防脆弱单测规范。
---

## 目录组织与仓库隔离

新增或迭代组件时，按主题层与框架实现包分层落点：

1. **跨端绘制规范**：`packages/theme/src/components/<name>/<name>.{cn,en}.md`，完整记录分层几何、比例公式、Token 绑定、变体语义与设计来源、尺寸配对、状态矩阵与无障碍约束。
2. **框架组件同目录与扁平导出**：`packages/<framework>/src/components/<name>/`（如 `packages/react/src/components/<name>/`）同目录维护 `index.ts`、`<name>.tsx`、`<name>.test.tsx`、`<name>.demo.tsx`、`<name>.cn.md` 与 `<name>.en.md`，并在包根 `src/index.ts` 与 `src/demos.ts` 扁平注册。无论组件属于 `atomic`（原子组件）还是 `domain`（业务组件），均共享同一扁平源码目录与 ESM 根导出以支持原生 Tree-shaking，不在包导出层拆分二级路径。
3. **外部资产零耦合**：严禁向本仓拷贝外部参考截图，禁止在代码、注释或文档中出现外部图鉴仓库名、本地挂载路径或截图文件名（公开介绍文案可正常说明设计灵感源自《明日方舟：终末地》）。

## 变体、导出与样式合并

- **导出与类型签名**：每个组件模块同时导出组件本体与 `<name>Variants`（`cva`）；组件 Props 统一由原生宿主属性与 `VariantProps<typeof <name>Variants>` 组合。
- **包内引用与图标复用**：包内模块间引用统一使用 `@/*` 别名；通用图形统一复用 `@/components/icon`，禁止在业务组件或演示中散落重复内联 SVG。
- **类名合并安全**：所有条件类名与外部覆盖一律走 `cn()`（`@/lib/cn`）。凡在 `packages/theme/src/tokens.css` 新增非颜色类 `@theme` 命名空间（如 `bg-image`、`radius`、`shadow`、`spacing`），必须同步注册至 `extendTailwindMerge`。

## 双语交互演示与 SSR 打包契约

- **双语文案字典**：`*.demo.tsx` 接收 `{ locale }: DemoProps`（`"zh-cn" | "en"`），通过文件顶部的 `COPY[locale]` 字典驱动全部可见文案与 `aria-label`，禁止写死单语字符串；需要使用状态 Hook 的局部场景拆分为接收 `locale` 的内部子组件。
- **SSR 纯 ESM 内联**：文档站服务端预渲染直接消费组件包的 `dist/demos.js` 产物。若演示新增引入含 CJS 回退的第三方依赖（如社区图标包），必须将其加入组件包 `tsdown.config.ts` 的 `deps.alwaysBundle`。

## 防脆弱单测与验收门禁

- **选择器契约**：单测仅通过 `data-slot`、`data-*` 或按空白切分后的类名集合断言，禁止直接比对完整 `className` 字符串顺序。
- **必测覆盖面**：
  1. 默认变体与尺寸下的语义标签、`data-slot` 及 `data-*` 属性；
  2. 自定义 `@theme` Token 并存（如表面色 `bg-op-*` 与等高线纹理 `bg-op-topo-*` 同时保留）及外部 `className` 冲突覆盖；
  3. 多态渲染安全（默认按钮含 `type="button"`，非按钮宿主如 `<a>` 绝不注入 `type`）与无障碍属性（`aria-label`、`aria-hidden`、`role`）。
- **全量验证门禁**：交付与评审统一通过根级命令验收（`precheck` 会先行构建组件包声明以供文档站类型检查消费）：

```bash
pnpm format && pnpm lint && pnpm test && pnpm check && pnpm build
```
