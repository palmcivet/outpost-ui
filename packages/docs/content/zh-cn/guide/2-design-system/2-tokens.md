---
title: Design Tokens
description: 三层 Token 架构、OKLCH 语义变量清单与样式入口约定。
---

在 Outpost UI 中，Design Tokens 是连接设计规范与各框架实现的唯一视觉契约。

::warning
任何视觉参数必须先定义为语义 Token，再由组件变体引用；组件代码中严禁出现 `#fff`、`12px`、`rgba(...)` 或任意像素方括号字面量。
::

## 命名空间与三层架构

由于 CSS 自定义属性与 `@keyframes` 处于浏览器文档全局扁平空间，为避免覆盖宿主应用的 Tailwind 默认比例尺（如 `rounded-md`、`font-sans`）或第三方样式库变量（如 `--color-accent`、`--ui-*`），所有 `@theme` 变量统一采用简短的 `op-`（Outpost）命名空间前缀。

Token 按抽象职责划分为三层，形成单向依赖：

1. **基础尺度**：色相倾向、明度梯度、间距与字重基准。
2. **语义 Token（Semantic）**：表达界面极性、表面层级、描边、外环与信号角色，是组件变体的首选绑定目标。
3. **结构辅助 Token**：承载同心胶囊内边距、内高光立体投影与等高线表面微纹理。

## 核心语义 Token 清单

所有色彩 Token 使用 **OKLCH** 与原生 CSS `light-dark()` 定义在 `packages/theme/src/tokens.css` 的 `@theme` 块中：

### 画布、表面与前景

| Token 变量            | Tailwind 工具类示例 | 默认值 / 极性行为                                | 语义职责                         |
| --------------------- | ------------------- | ------------------------------------------------ | -------------------------------- |
| `--color-op-bg`       | `bg-op-bg`          | `light-dark(oklch(0.915 ...), oklch(0.205 ...))` | 自适应底层画布与默认演示舞台背景 |
| `--color-op-surface`  | `bg-op-surface`     | `light-dark(oklch(0.865 ...), oklch(0.265 ...))` | 自适应承载面板与设置列表行底色   |
| `--color-op-panel`    | `bg-op-panel`       | `oklch(0.91 0.003 260)`                          | 显式浅灰功能面板底色             |
| `--color-op-panel-fg` | `text-op-panel-fg`  | `oklch(0.26 0.005 260)`                          | 浅灰面板上的深色正文文本         |
| `--color-op-hud`      | `bg-op-hud`         | `oklch(0.19 0.008 250)`                          | 显式深色战术 HUD 容器底色        |
| `--color-op-hud-fg`   | `text-op-hud-fg`    | `oklch(0.95 0.004 260)`                          | 深色 HUD 上的高对比浅色文本      |
| `--color-op-border`   | `border-op-border`  | `light-dark(oklch(0.78 ...), oklch(0.36 ...))`   | 容器分隔与结构边界               |
| `--color-op-fg`       | `text-op-fg`        | `light-dark(oklch(0.25 ...), oklch(0.95 ...))`   | 主要可读文本与图标颜色           |
| `--color-op-fg-muted` | `text-op-fg-muted`  | `light-dark(oklch(0.48 ...), oklch(0.7 ...))`    | 次要说明文本与弱化标识           |

### 控件极性表面、信号色与外环

| Token 变量                    | Tailwind 工具类示例          | 默认值                                                   | 语义职责                                             |
| ----------------------------- | ---------------------------- | -------------------------------------------------------- | ---------------------------------------------------- |
| `--color-op-porcelain`        | `bg-op-porcelain`            | `light-dark(oklch(0.965 ...), oklch(0.945 ...))`         | 常规瓷白按钮表面（含 `hover` / `active` 阶梯）       |
| `--color-op-porcelain-fg`     | `text-op-porcelain-fg`       | `oklch(0.32 0.004 260)`                                  | 瓷白表面上的深炭灰文本及反转圆章底色                 |
| `--color-op-porcelain-border` | `border-op-porcelain-border` | `light-dark(oklch(0.7 ...), oklch(0.76 ...))`            | 瓷白控件内沿结构描边                                 |
| `--color-op-tactical`         | `bg-op-tactical`             | `oklch(0.38 0.005 260 / 0.94)`                           | 深灰半透明战术按钮表面（含 `hover` / `active` 阶梯） |
| `--color-op-tactical-border`  | `border-op-tactical-border`  | `light-dark(oklch(0.3 ...), oklch(0.54 ...))`            | 深灰战术控件结构描边                                 |
| `--color-op-accent`           | `bg-op-accent`               | `oklch(0.92 0.195 102)`                                  | 高辨识度信号黄强调表面                               |
| `--color-op-accent-fg`        | `text-op-accent-fg`          | `oklch(0.25 0.01 100)`                                   | 信号黄表面上的高对比深炭灰前景                       |
| `--color-op-focus`            | `outline-op-focus`           | `light-dark(oklch(0.62 0.18 65), oklch(0.92 0.195 102))` | 亮暗双底板自适应键盘焦点环                           |
| `--color-op-notify`           | `bg-op-notify`               | `oklch(0.7 0.195 48)`                                    | 右上角同心菱形未读提示信号橙                         |
| `--color-op-halo-light`       | `outline-op-halo-light`      | `light-dark(...)`                                        | 瓷白胶囊分离式 `1px` 外轮廓环                        |
| `--color-op-halo-dark`        | `outline-op-halo-dark`       | `light-dark(...)`                                        | 深灰战术胶囊分离式 `1px` 外轮廓环                    |
| `--color-op-halo-accent`      | `outline-op-halo-accent`     | `light-dark(...)`                                        | 信号黄控件分离式 `1px` 外轮廓环                      |

### 圆角、阴影、纹理与字体栈

| Token 变量                                  | 默认值 / 说明                     | 语义职责                             |
| ------------------------------------------- | --------------------------------- | ------------------------------------ |
| `--radius-op-sm` / `md` / `lg`              | `0.125rem` / `0.25rem` / `0.5rem` | 微标记、下拉浮层与承载面板圆角       |
| `--radius-op-pill`                          | `9999px`                          | 胶囊按钮、正圆图标钮与同心圆徽章圆角 |
| `--spacing-op-cap-sm` / `md`                | `0.1875rem` / `0.3125rem`         | 胶囊右端同心圆章精确收口内边距       |
| `--shadow-op-btn-light` / `dark` / `accent` | 顶部 `1px` 内高光 + 柔和底影      | 控件立体边缘与浮起层次               |
| `--shadow-op-btn-press`                     | 内凹按压阴影                      | `:active` 瞬时机械按压反馈           |
| `--background-image-op-topo-light` / `dark` | 内联 SVG 有机等高线暗纹           | 胶囊表面工业微纹理叠层               |
| `--font-op-sans` / `--font-op-mono`         | 无衬线 / 等宽字体栈               | 界面主排版与数值标识字体             |

## 样式入口与局部极性切换

按接入层级选择对应的 CSS 入口：

::code-group

```css [app.css (React)]
@import "tailwindcss";
@import "@outpost-ui/react/styles.css";
```

```css [theme.css (Theme)]
/* 仅声明 @theme 变量与 [data-theme="light" | "dark"] 规则，不重复引入 tailwindcss */
@import "@outpost-ui/theme/styles.css";
```

::
