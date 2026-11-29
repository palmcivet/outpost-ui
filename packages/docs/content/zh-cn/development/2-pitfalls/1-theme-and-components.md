---
title: 主题与组件实现
description: 语义 Token、@layer components 特异性纪律、多态渲染与最小命名作用域踩坑记录。
---

## 组件样式混入裸色值导致主题极性失控

- **现象**：组件在亮暗切换或局部 `[data-theme]` 嵌套时出现色差与圆角不一致。
- **根因**：在样式中写死了 `#fff`、`rgba(...)` 或裸 `oklch(...)` 字面量，绕过了语义 Token。
- **解决方式**：先在 `packages/theme/src/tokens.css` 的 `@theme` 定义 `--*-op-*` 变量（极性切换统一走 `light-dark()`），再由 `packages/theme/src/components/<name>/<name>.css` 引用。
- **验证点**：检索 `packages/theme/src/components/` 与 `packages/*/src/components/`，确认零裸色值与零任意值方括号。

## `@layer components` 复合选择器特异性压制焦点环或触发降序告警

- **现象**：带外轮廓（`data-halo="true"`）的按钮在键盘聚焦并同时悬停时，`:hover` 外环颜色覆盖了 `:focus-visible` 高对比焦点环，或触发 Biome `noDescendingSpecificity` 报错。
- **根因**：`[data-slot="button"][data-halo="true"]:hover`（特异性 `0,3,0`）高于后续的 `[data-slot="button"]:focus-visible`（特异性 `0,2,0`）。
- **解决方式**：辅助布尔钩子统一包裹 `:where([data-halo="true"])` 保持零额外特异性，并将 `:focus-visible` 置于 `:hover` 之后；同时所有组件规则统一包裹在 `@layer components` 内，使业务侧传入的 `@layer utilities` 工具类无需 `tailwind-merge` 即可天然覆盖默认样式。
- **验证点**：`pnpm lint` 零 CSS 特异性告警，且 `:focus-visible` 在悬停态下始终保持 `2px` `--color-op-focus` 焦点环。

## `asChild` 多态模式污染 `<a>` 宿主

- **现象**：`<Button asChild><a href="/docs">跳转</a></Button>` 渲染出的 `<a>` 带有非法 `type="button"`。
- **根因**：参数解构阶段直接写了 `type = "button"`，进入 `Slot` 前已被无条件赋值。
- **解决方式**：仅在渲染原生 `<button>`（`!asChild`）时回退默认 `type`：

```tsx [button.tsx]
const Comp = asChild ? Slot : "button";

return (
  <Comp
    {...(asChild ? {} : { type: type ?? "button" })}
    {...props}
  />
);
```

- **验证点**：单测同时断言默认 `<button>` 含 `type="button"`、`asChild` 包裹 `<a>` 不含 `type`。

## 样式逻辑滞留特定框架包导致跨框架重复抄写

- **现象**：新增框架包（如 `vue` 或 `nsh`）时，不得不把上百行变体类名、同心收口内距与 `12` 宫格锚点矩阵逐字复制一遍，且 `data-variant` 单测无法发现漏写的样式类。
- **根因**：几何公式与状态矩阵写在特定框架的 JS 运行时（如 `cva`）内，而非绑定在 DOM 契约上。
- **解决方式**：将全部绘制规则收敛至 `packages/theme/src/components/<name>/<name>.css`（`@layer components`），直接由 `data-slot`、`data-variant`、`data-size` 与原生 HTML/ARIA 属性驱动；各框架包仅输出语义 DOM 结构。
- **验证点**：框架包 `src/components/` 零工具类拼接逻辑，单测验证 `data-slot` / `data-*` 与主题 CSS 契约一一对应。

## 在模块或属性层级硬编码品牌前缀

- **现象**：公开图标名、局部极性类名或演示容器被绑死旧品牌或外部 IP 前缀，重命名时引发破坏性变更与跨包耦合。
- **根因**：在已具备 ESM 模块或 HTML 属性隔离的层级重复叠加全局前缀。
- **解决方式**：遵循**命名最小作用域原则**：
  - **仅全局扁平层加前缀**：npm 包作用域（`@outpost-ui/*`）与 CSS `@theme` 变量/动画（`--*-op-*`）。
  - **模块与属性层不加前缀**：组件与图形按职责命名（`Button`、`CloseIcon`、`CreditIcon`、`DiamondIcon`）；局部极性用 `[data-theme="light" | "dark"]`；演示直接组合标准 Tailwind 工具类。
- **验证点**：检索框架包导出符号与 DOM 属性，确认除 `op-*` 样式类外零品牌前缀。
