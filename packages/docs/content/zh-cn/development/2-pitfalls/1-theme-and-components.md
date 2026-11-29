---
title: 主题与组件实现
description: 语义 Token、tailwind-merge 命名空间、多态渲染、Tailwind v4 扫描与最小命名作用域踩坑记录。
---

## 1. 变体混入裸值导致主题失控

- **现象**：组件在亮暗切换或全局调色时出现色差与圆角不一致。
- **根因**：在 `cva` 中写死了 `#fff`、`12px`、`rgba(...)` 或任意值方括号，绕过了语义 Token。
- **解决方式**：先在 `packages/theme/src/tokens.css` 的 `@theme` 定义 `--*-op-*` 变量，再通过语义工具类（`bg-op-surface`、`rounded-op-pill`）引用。
- **验证点**：检索 `src/components/`，确认零裸色值与零像素方括号。

## 2. `tailwind-merge` 将背景纹理误判为背景色并吞掉底色

- **现象**：同时声明 `"bg-op-porcelain bg-op-topo-light"` 时，按钮静态底色完全透明，仅悬停时才出现底色。
- **根因**：默认 `twMerge` 将非渐变 `bg-*` 一律归入 `bg-color` 冲突组，后面的 `bg-op-topo-light` 会剔除前面的 `bg-op-porcelain`。
- **解决方式**：在 `packages/react/src/lib/cn.ts` 中通过 `extendTailwindMerge` 显式注册 `bg-image`、`radius`、`shadow`、`spacing` 自定义组。
- **验证点**：单测按空白切分 `class` 词元，断言 `bg-op-porcelain` 与 `bg-op-topo-light` 同时保留。

## 3. `asChild` 多态模式污染 `<a>` 宿主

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

## 4. Tailwind CSS v4 消费端丢失组件工具类

- **现象**：外部项目引入 `@outpost-ui/react/styles.css` 后，Token 存在但组件布局类未生成。
- **根因**：Tailwind v4 默认忽略 `node_modules`，不会自动扫描编译后的 `.js` 产物。
- **解决方式**：在 `packages/react/src/styles.css` 保留相对 `dist/` 生效的 `@source` 指令：

```css [packages/react/src/styles.css]
@import "./tokens.css";
@import "./base.css";
@source "./**/*.js";
```

- **验证点**：检查 `dist/styles.css` 含 `@source "./**/*.js";`。

## 5. 测试耦合内部原子类名顺序

- **现象**：仅调整工具类顺序，单测或外部样式覆盖即失效。
- **根因**：断言直接匹配了完整 `className` 字符串。
- **解决方式**：根元素固定标记 `data-slot="<name>"`，关键变体映射为 `data-variant`、`data-size`、`data-halo`。
- **验证点**：单测通过 `data-slot`、`data-*` 或词元集合断言。

## 6. 在模块或属性层级硬编码品牌前缀

- **现象**：公开图标名、局部极性类名或演示容器被绑死旧品牌或外部 IP 前缀，重命名时引发破坏性变更与跨包耦合。
- **根因**：在已具备 ESM 模块或 HTML 属性隔离的层级重复叠加全局前缀。
- **解决方式**：遵循**命名最小作用域原则**：
  - **仅全局扁平层加前缀**：npm 包作用域（`@outpost-ui/*`）与 CSS `@theme` 变量/动画（`--*-op-*`）。
  - **模块与属性层不加前缀**：组件与图形按职责命名（`Button`、`CloseIcon`、`CreditIcon`、`DiamondIcon`）；局部极性用 `[data-theme="light" | "dark"]`；演示直接组合标准 Tailwind 工具类。
- **验证点**：检索 `packages/react/src` 导出符号与 DOM 属性，确认除 `op-*` 样式类外零品牌前缀。
