---
title: Design Tokens
description: op- 命名空间、三层 OKLCH 语义变量表与样式入口。
---

::warning
视觉参数必须先在 `@outpost-ui/theme` 中定义为 `--*-op-*` 语义 Token（自适应极性统一采用 CSS `light-dark()`）；组件代码中严禁出现 `#fff`、`12px`、`rgba(...)`、`oklch(...)` 或 `-[...]` 任意值方括号。
::

## 命名空间与三层分工

遵循**命名最小作用域原则**：仅全局扁平层携带 `op-` 前缀，避免污染宿主项目的 `rounded-md`、`font-sans` 或 `--ui-*` 变量。这一层包括 npm 包作用域 `@outpost-ui/*`、CSS 自定义属性 `--*-op-*`，以及 `data-slot` 的值（`op-button`、`op-button-line`）。组件导出名、`data-variant` 与 `data-size` 不加前缀：

1. **基础尺度**：色相、明度梯度、字重与圆角阶梯。
2. **语义 Token**：表达画布、面板极性、控件表面、信号强调与分离外环，供组件变体直接绑定。
3. **结构辅助 Token**：同心胶囊收口内边距、内高光阴影、等高线/网格纹理与关键帧动效。

## 语义 Token 速查表

### 画布、容器与前景

| Token 变量                      | Tailwind 工具类                    | 极性行为 / 默认值             | 职责                     |
| ------------------------------- | ---------------------------------- | ----------------------------- | ------------------------ |
| `--color-op-bg`                 | `bg-op-bg`                         | `light-dark(0.915, 0.205)`    | 自适应画布与演示舞台底色 |
| `--color-op-surface`            | `bg-op-surface`                    | `light-dark(0.865, 0.265)`    | 自适应面板与列表行底色   |
| `--color-op-panel` / `panel-fg` | `bg-op-panel` / `text-op-panel-fg` | `oklch(0.91)` / `oklch(0.26)` | 显式浅灰面板与深色正文   |
| `--color-op-hud` / `hud-fg`     | `bg-op-hud` / `text-op-hud-fg`     | `oklch(0.19)` / `oklch(0.95)` | 显式深色 HUD 与浅白正文  |
| `--color-op-border`             | `border-op-border`                 | `light-dark(0.78, 0.36)`      | 容器与控件分隔描边       |
| `--color-op-fg` / `fg-muted`    | `text-op-fg` / `text-op-fg-muted`  | `light-dark(...)`             | 主/次可读文本与图标色    |

### 控件表面、信号色与外环

| Token 变量                            | Tailwind 工具类                      | 默认值                                  | 职责                                      |
| ------------------------------------- | ------------------------------------ | --------------------------------------- | ----------------------------------------- |
| `--color-op-porcelain`                | `bg-op-porcelain`                    | `light-dark(0.965, 0.945)`              | 瓷白主交互表面（含 `-hover` / `-active`） |
| `--color-op-porcelain-fg`             | `text-op-porcelain-fg`               | `oklch(0.32 0.004 260)`                 | 瓷白表面深炭灰文字与反转圆章底色          |
| `--color-op-porcelain-border`         | `border-op-porcelain-border`         | `light-dark(0.7, 0.76)`                 | 瓷白控件内沿描边                          |
| `--color-op-tactical`                 | `bg-op-tactical`                     | `oklch(0.38 0.005 260 / 0.94)`          | 战术深灰表面（含 `-hover` / `-active`）   |
| `--color-op-tactical-border`          | `border-op-tactical-border`          | `light-dark(0.3, 0.54)`                 | 战术深灰描边                              |
| `--color-op-accent` / `accent-fg`     | `bg-op-accent` / `text-op-accent-fg` | `oklch(0.92 0.195 102)` / `oklch(0.25)` | 信号黄强调表面与深炭灰前景                |
| `--color-op-focus`                    | `outline-op-focus`                   | `light-dark(0.62, 0.92)`                | 自适应高对比键盘焦点环                    |
| `--color-op-notify`                   | `bg-op-notify`                       | `oklch(0.7 0.195 48)`                   | `45°` 同心菱形未读提示信号橙              |
| `--color-op-halo-{light,dark,accent}` | `outline-op-halo-*`                  | `light-dark(...)`                       | 分离式 `1px` 外轮廓环（含 `-hover`）      |

### 几何、阴影、纹理与字体

| Token 变量                                          | 值 / 说明                                    | 职责                              |
| --------------------------------------------------- | -------------------------------------------- | --------------------------------- |
| `--radius-op-{sm,md,lg,pill}`                       | `0.125rem` / `0.25rem` / `0.5rem` / `9999px` | 微标记、浮层、面板与全胶囊圆角    |
| `--shadow-op-btn-{light,dark,accent,press}`         | 顶部 `1px` 内高光 + 底影 / 内凹阴影          | 立体浮起层次与 `:active` 按压反馈 |
| `--background-image-op-{topo-light,topo-dark,grid}` | 内联 SVG 纹理                                | 胶囊等高线暗纹与舞台方格底纹      |
| `--font-op-{sans,mono}`                             | 无衬线 / 等宽字体栈                          | 界面正文与数值代码字体            |

## 样式入口

::code-group

```css [app.css (Tailwind v4 + React)]
@import "tailwindcss";
@import "@outpost-ui/react/styles.css";
```

```css [styles.css (纯标准 CSS / 无 Tailwind 宿主)]
@import "@outpost-ui/theme/styles.css";
```

::

变量值只写在 `packages/theme/src/tokens.css`。需要 `bg-op-*` 一类工具类时，在 `packages/theme/src/tailwind.css` 用 `@theme inline reference` 增加一行同名引用。纯 CSS 宿主只引入 `styles.css`。
