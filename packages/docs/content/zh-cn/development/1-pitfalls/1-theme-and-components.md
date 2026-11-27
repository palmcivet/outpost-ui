---
title: 主题与组件实现
description: 围绕语义 Token、tailwind-merge 命名空间、多态渲染、Tailwind v4 产物扫描与命名解耦的踩坑记录。
---

本节归档 `@outpost-ui/theme` 与 `@outpost-ui/react` 在样式变量、组件实现与测试契约中验证过的高频陷阱。新增条目统一按「现象 → 根因 → 解决方式 → 验证点」四段式记录。

## 1. 变体中混入裸露视觉值导致主题失控

- **现象**：局部组件在暗色舞台或主题微调时出现色差、圆角不统一，难以全局校准。
- **根因**：在 `cva` 变体或内联类名中直接写死了 `#fff`、`12px`、`rgba(...)` 或任意值工具类，绕过了语义 Token 层。
- **解决方式**：任何视觉参数必须先在 `packages/theme/src/tokens.css` 的 `@theme` 中定义为语义变量（如 `--color-op-surface`、`--radius-op-md`），再在组件变体中通过语义工具类（如 `bg-op-surface`、`rounded-op-md`）引用。
- **验证点**：全局搜索 `src/components/`，确认不存在裸色值与任意像素方括号写法。

## 2. `tailwind-merge` 将自定义背景纹理 Token 误判为背景色并吞掉底色

- **现象**：同时声明表面底色与纹理叠层（如 `"bg-op-porcelain bg-op-topo-light"`）时，渲染后的元素在亮暗两种主题下背景均完全透明，仅在悬停（`hover:bg-*`）时才出现底色。
- **根因**：默认 `twMerge` 仅识别内置渐变前缀为 `bg-image`，其余所有 `bg-*` 自定义工具类一律归入 `bg-color` 冲突组，导致排在后面的 `bg-op-topo-light` 将前面的 `bg-op-porcelain` 覆盖剔除；同理自定义 `--radius-op-*` 与 `--shadow-op-*` 若未注册也会合并异常。
- **解决方式**：在 `packages/react/src/lib/cn.ts` 中使用 `extendTailwindMerge` 显式声明自定义 `@theme` 命名空间归属组（`bg-image`、`radius`、`shadow`、`spacing`）。
- **验证点**：单测对根元素 `class` 按空白切分精确断言词元（避免 `"hover:bg-op-porcelain-hover"` 子串误判通过），确认底色与纹理类名同时保留。

## 3. `asChild` 多态模式污染 `<a>` 等非按钮宿主

- **现象**：使用 `<Button asChild><a href="/docs">跳转</a></Button>` 时，渲染出的 `<a>` 标签带上了非法的 `type="button"` 属性，污染 HTML 语义与可访问性校验。
- **根因**：在函数参数解构阶段直接写了 `type = "button"`，导致属性在进入 `Slot` 合并前就已经被无条件赋值。
- **解决方式**：保持解构参数中的 `type` 为 `undefined`，仅在 `!asChild`（即渲染原生 `<button>`）时回退默认 `type`：

```tsx [button.tsx]
const Comp = asChild ? Slot : "button";

return (
  <Comp
    {...(asChild ? {} : { type: type ?? "button" })}
    {...props}
  />
);
```

- **验证点**：单测中同时断言默认 `<button>` 拥有 `type="button"`，以及 `asChild` 包裹 `<a>` 时不包含 `type` 属性。

## 4. Tailwind CSS v4 消费端丢失组件样式类

- **现象**：外部业务项目安装组件包并引入 `@outpost-ui/react/styles.css` 后，Token 变量存在，但组件内部的布局与交互工具类未生成。
- **根因**：Tailwind CSS v4 默认忽略 `node_modules`，且不会自动从编译后的 `.js` 产物推断类名来源。
- **解决方式**：在 `packages/react/src/styles.css` 中显式保留相对 `dist/` 生效的 `@source` 声明：

```css [packages/react/src/styles.css]
@import "./tokens.css";
@import "./base.css";
@source "./**/*.js";
```

- **验证点**：构建 `packages/react` 后检查 `dist/styles.css`，确认 `@source "./**/*.js";` 原样输出且宿主构建能扫出全部变体类名。

## 5. 测试与样式覆盖耦合内部工具类顺序

- **现象**：仅调整 Tailwind 类名写法或合并顺序，功能与视觉完全未变，单测或业务侧覆盖选择器却大面积失效。
- **根因**：断言直接匹配了编译后的原子类名字符串，缺少稳定的组件结构契约。
- **解决方式**：所有组件统一通过 `@/lib/cn` 合并外部 `className`，并在根元素固定标记 `data-slot="<name>"`，将 `variant`、`size`、`block` 等关键变体同步映射为 `data-*` 属性。
- **验证点**：单测优先通过语义属性与 `data-slot` / `data-variant` 断言状态。

## 6. 在已有模块或语义隔离的层级绑死品牌与参考源名称

- **现象**：在项目演进或跨场景复用时，若公开导出的图标函数名、局部亮暗极性类名、组件演示容器或文档站状态键被硬编码了品牌名或外部参考源前缀，不仅容易引发破坏性 API 变更，还会造成跨包隐式样式耦合。
- **根因**：混淆了“缺乏模块隔离的全局空间”与“天然具备作用域隔离的模块/属性空间”，习惯性地给所有标识符冠上前缀，甚至在组件演示（`packages/react`）中反向依赖文档站（`packages/docs`）定义的私有全局类名。
- **解决方式**：严格执行**命名最小作用域原则**：
  1. **必须加命名空间的全局层**：仅限 npm 包作用域（`@outpost-ui/*`）与浏览器全局扁平的 CSS `@theme` 变量及 `@keyframes`（统一使用双字母 `op-`，防止污染宿主项目的 `rounded-md`、`font-sans`、`--color-accent` 或框架自身的 `--ui-*` 变量）。
  2. **禁止绑死名称的模块与语义层**：
     - **ESM 导出符号**：组件与内置图形一律按职责或几何特征命名（如 `Button`、`CloseIcon`、`CreditIcon`、`DiamondIcon`）。
     - **局部表面极性与槽位钩子**：嵌套浅色面板与深色 HUD 统一使用 `[data-theme="light"]` / `[data-theme="dark"]` 切换 `color-scheme`，结构槽位使用 `data-slot="<name>"`。
     - **组件演示自包含**：`*.demo.tsx` 布局直接组合标准 Tailwind 工具类（如 `flex flex-wrap items-center gap-3`），不依赖文档站外壳的私有样式类。
- **验证点**：检索 `packages/react/src` 的公开导出类型与 DOM 钩子，确认除 `op-*` 原子样式类外无冗余品牌前缀耦合。
