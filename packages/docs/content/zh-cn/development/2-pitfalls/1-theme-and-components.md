---
title: 主题与组件实现
description: 语义 Token、@layer components 特异性纪律、多态渲染与最小命名作用域踩坑记录。
---

## 组件样式混入裸色值导致主题极性失控

- **现象**：组件在亮暗切换或局部 `[data-theme]` 嵌套时出现色差与圆角不一致。
- **根因**：在样式中写死了 `#fff`、`rgba(...)` 或裸 `oklch(...)` 字面量，绕过了语义 Token。
- **解决方式**：变量值只写在 `packages/theme/src/tokens.css` 的 `--*-op-*` 自定义属性里。画布、可读前景与对比度走 `light-dark()`；材质填色与 `panel` / `hud` 写死绝对色。需要 Tailwind 工具类时，在 `packages/theme/src/tailwind.css` 用 `@theme inline reference` 增加一行同名引用。组件样式只引用这些变量。
- **验证点**：检索 `packages/theme/src/components/` 与 `packages/*/src/components/`，确认零裸色值与零任意值方括号。

## `@layer components` 选择器特异性压制焦点环或显式子图标尺寸

- **现象**：带外轮廓的按钮在悬停聚焦时冲掉 `:focus-visible` 焦点环，或在按钮内传入 `<Icon size="lg" />` 时被按钮后代 `svg` 规则锁死尺寸。
- **根因**：高特异性的属性组合选择器或后代标签选择器（如 `[data-slot="op-button"][data-size="icon-sm"] svg`）压制了状态伪类与子组件属性选择器。
- **解决方式**：外环开关统一通过 CSS 变量 `--_btn-halo-w` 控制而非直接声明 `outline`；宿主内默认图标尺寸通过零特异性的 `:where([data-slot="op-button"] svg)` 与继承变量 `--_host-icon-size` 兜底，让显式传入 `size` 的 `<Icon>` 始终优先生效；同时所有组件规则置于 `@layer components` 内，使 `@layer utilities` 工具类天然覆盖默认样式。
- **验证点**：`pnpm lint` 零 CSS 特异性告警，`:focus-visible` 在悬停态下保持 `2px` `--color-op-focus` 焦点环，且显式 `<Icon size="...">` 不被父级按钮吞掉。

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

## 通用 `data-slot` 值套到宿主组件上

- **现象**：文档站目录高亮、复选框或提示条图标被画成终末地菱形，或被改成固定的 `1rem` 图标。
- **根因**：`@layer components` 里的 `[data-slot="indicator"]` 对整页生效。Nuxt UI 用同一个属性标记目录、Tabs、Checkbox 的内部零件，名字也是 `indicator`、`icon`、`button`。
- **解决方式**：槽值固定为 `op-<component>`，子槽为 `op-<component>-<part>`。选择器只写这一个槽名，不用 `data-variant` 或 `data-tone` 再滤一遍。
- **验证点**：检索 `packages/theme/src/components/`，每个 `data-slot` 的值都以 `op-` 开头。

## 用信号黄或提示橙充当功能告警

- **现象**：警告条、失败提示或成功回执使用信号黄胶囊或未读橙菱形。用户分不清主确认、未读角标与系统告警。
- **根因**：品牌强调色与功能状态色共用同一色相。
- **解决方式**：信号黄 `--color-op-accent` 只用于主确认与焦点。提示橙 `--color-op-notify` 只用于未读菱形。功能告警使用 `--color-op-warning`、`--color-op-danger`、`--color-op-success`，并搭配 `1px` 描边与图标。
- **验证点**：检索告警样式。确认警告、危险与成功填色不使用 `bg-op-accent` 或 `bg-op-notify`。

## 在模块或属性层级硬编码品牌前缀

- **现象**：公开图标名、局部极性类名或演示容器被绑死旧品牌或外部 IP 前缀，重命名时引发破坏性变更与跨包耦合。
- **根因**：在已具备 ESM 模块或 HTML 属性隔离的层级重复叠加全局前缀。
- **解决方式**：遵循**命名最小作用域原则**：
  - **仅全局扁平层加前缀**：npm 包作用域（`@outpost-ui/*`）、CSS 自定义属性与动画（`--*-op-*`）、`data-slot` 的值（`op-button`）。
  - **模块与状态层不加前缀**：组件与图形按职责命名（`Button`、`CloseIcon`、`CreditIcon`、`DiamondIcon`）；`data-variant`、`data-size`、`data-theme` 保持通用值。
- **验证点**：检索导出符号，确认组件名无品牌前缀；检索 `data-slot`，确认值都以 `op-` 开头。
