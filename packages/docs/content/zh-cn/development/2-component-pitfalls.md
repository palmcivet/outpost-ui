---
title: Token 与组件实现陷阱
description: 组件开发阶段围绕语义 Token、多态渲染、Tailwind v4 产物扫描与测试钩子的常见陷阱。
---

本页汇总组件包在设计与编码阶段容易踩中的高频问题。所有规则均已在 `packages/react` 中落地验证。

## 1. 变体中混入裸露视觉值导致主题失控

- **现象**：局部组件在暗色舞台或主题微调时出现色差、圆角不统一，难以全局校准。
- **根因**：在 `cva` 变体或内联类名中直接写死了 `#fff`、`12px`、`rgba(...)` 或任意值工具类，绕过了语义 Token 层。
- **解决方式**：任何视觉参数必须先在 `packages/react/src/tokens.css` 的 `@theme` 中定义为语义变量（如 `--color-ed-surface`、`--radius-ed-md`），再在组件变体中通过语义工具类（如 `bg-ed-surface`、`rounded-ed-md`）引用。
- **验证点**：全局搜索 `src/components/`，确认不存在裸色值与任意像素方括号写法。

## 2. `asChild` 多态模式污染 `<a>` 等非按钮宿主

- **现象**：使用 `<Button asChild><a href="/docs">跳转</a></Button>` 时，渲染出的 `<a>` 标签带上了非法的 `type="button"` 属性，污染 HTML 语义与可访问性校验。
- **根因**：在函数参数解构阶段直接写了 `type = "button"`，导致属性在进入 `Slot` 合并前就已经被无条件赋值。
- **解决方式**：保持解构参数中的 `type` 为 `undefined`，仅在 `!asChild`（即渲染原生 `<button>`）时回退默认 `type`：

```tsx
const Comp = asChild ? Slot : "button";

return (
  <Comp
    type={asChild ? type : (type ?? "button")}
    {...props}
  />
);
```

- **验证点**：单测中同时断言默认 `<button>` 拥有 `type="button"`，以及 `asChild` 包裹 `<a>` 时不包含 `type` 属性。

## 3. Tailwind CSS v4 消费端丢失组件样式类

- **现象**：外部业务项目安装组件包并引入 `@endui/react/styles.css` 后，Token 变量存在，但组件内部的布局与交互工具类未生成。
- **根因**：Tailwind CSS v4 默认忽略 `node_modules`，且不会自动从编译后的 `.js` 产物推断类名来源。
- **解决方式**：在 `packages/react/src/styles.css` 中显式保留相对 `dist/` 生效的 `@source` 声明：

```css
@import "./tokens.css";
@source "./**/*.js";
```

- **验证点**：构建 `packages/react` 后检查 `dist/styles.css`，确认 `@source "./**/*.js";` 原样输出且宿主构建能扫出全部变体类名。

## 4. 测试与样式覆盖耦合内部工具类顺序

- **现象**：仅调整 Tailwind 类名写法或合并顺序，功能与视觉完全未变，单测或业务侧覆盖选择器却大面积失效。
- **根因**：断言直接匹配了编译后的原子类名字符串，缺少稳定的组件结构契约。
- **解决方式**：所有组件统一通过 `@/lib/cn` 合并外部 `className`，并在根元素固定标记 `data-slot="<name>"`，将 `variant`、`size`、`block` 等关键变体同步映射为 `data-*` 属性。
- **验证点**：单测优先通过 `getByRole` 与 `dataset`（如 `data-slot`、`data-variant`）断言状态，不硬编码原子类名列表。

## 5. `tailwind-merge` 将自定义背景纹理 Token 误判为背景色并吞掉底色

- **现象**：同时声明表面底色与纹理叠层（如 `"bg-ed-porcelain bg-ed-topo-light"`）时，渲染后的元素在亮暗两种主题下背景均完全透明，仅在悬停（`hover:bg-*`）时才出现底色。
- **根因**：默认 `twMerge` 仅识别内置渐变前缀为 `bg-image`，其余所有 `bg-*` 自定义工具类一律归入 `bg-color` 冲突组，导致排在后面的 `bg-ed-topo-light` 将前面的 `bg-ed-porcelain` 覆盖剔除；同理自定义 `--radius-ed-*` 与 `--shadow-ed-*` 若未注册也会合并异常。
- **解决方式**：在 `packages/react/src/lib/cn.ts` 中使用 `extendTailwindMerge` 显式声明自定义 `@theme` 命名空间归属组（`bg-image`、`radius`、`shadow`、`spacing`）。
- **验证点**：单测对根元素 `class` 按空白切分精确断言词元（避免 `"hover:bg-ed-porcelain-hover"` 子串误判通过），确认底色与纹理类名同时保留。
