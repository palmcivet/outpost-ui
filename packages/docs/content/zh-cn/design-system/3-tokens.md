---
title: Design Tokens
description: 三层 Token 架构、实机采样校准后的 OKLCH 语义变量清单与样式入口约定。
---

在 End UI 中，Design Tokens 是连接设计规范与各框架实现的唯一视觉契约。**任何视觉参数必须先定义为 Token，再由组件变体引用；组件代码中严禁出现 `#fff`、`12px`、`rgba(...)` 或任意像素方括号字面量。**

## 三层架构与消费规则

Token 按抽象职责划分为三层，形成单向依赖：

1. **基础尺度**：色相倾向、明度梯度、间距与字重基准。
2. **语义 Token（Semantic）**：表达界面极性、表面层级、描边、外环与信号角色，是组件变体的首选绑定目标。
3. **结构辅助 Token**：承载同心胶囊内边距、内高光立体投影与等高线表面微纹理。

## 核心语义 Token 清单

所有色彩 Token 使用 **OKLCH** 定义在 `packages/theme/src/tokens.css` 的 `@theme` 块中：

### 画布、表面与前景

| Token 变量 | Tailwind 工具类示例 | 默认值 | 语义职责 |
| --- | --- | --- | --- |
| `--color-ed-bg` | `bg-ed-bg` | `oklch(0.18 0.008 250)` | 深色 HUD 底层画布与默认演示舞台背景 |
| `--color-ed-surface` | `bg-ed-surface` | `oklch(0.25 0.008 250)` | 深色承载面板与设置列表行底色 |
| `--color-ed-panel` | `bg-ed-panel` | `oklch(0.9 0.003 260)` | 浅灰弹窗面板底色 |
| `--color-ed-panel-fg` | `text-ed-panel-fg` | `oklch(0.28 0.004 260)` | 浅灰面板上的深色正文文本 |
| `--color-ed-border` | `border-ed-border` | `oklch(0.42 0.012 250)` | 深色容器分隔与结构边界 |
| `--color-ed-fg` | `text-ed-fg` | `oklch(0.95 0.004 260)` | 深色表面上的主要可读文本与图标 |
| `--color-ed-fg-muted` | `text-ed-fg-muted` | `oklch(0.72 0.008 250)` | 次要说明文本与弱化标识 |

### 控件极性表面、信号色与外环

| Token 变量 | Tailwind 工具类示例 | 默认值 | 语义职责 |
| --- | --- | --- | --- |
| `--color-ed-porcelain` | `bg-ed-porcelain` | `oklch(0.945 0.003 340)` | 常规瓷白按钮表面（含 `hover` / `active` 阶梯） |
| `--color-ed-porcelain-fg` | `text-ed-porcelain-fg` | `oklch(0.34 0.004 260)` | 瓷白表面上的深炭灰文本及反转圆章底色 |
| `--color-ed-porcelain-border` | `border-ed-porcelain-border` | `oklch(0.73 0.006 260)` | 瓷白控件内沿结构描边 |
| `--color-ed-tactical` | `bg-ed-tactical` | `oklch(0.39 0.005 260 / 0.92)` | 深灰半透明战术按钮表面（含 `hover` / `active` 阶梯） |
| `--color-ed-tactical-border` | `border-ed-tactical-border` | `oklch(0.52 0.008 260 / 0.65)` | 深灰战术控件结构描边 |
| `--color-ed-accent` | `bg-ed-accent` / `outline-ed-accent` | `oklch(0.92 0.195 102)` | 终末地信号黄强调表面与键盘焦点环 |
| `--color-ed-accent-fg` | `text-ed-accent-fg` | `oklch(0.26 0.01 100)` | 信号黄表面上的高对比深炭灰前景 |
| `--color-ed-notify` | `bg-ed-notify` | `oklch(0.7 0.195 48)` | 右上角同心菱形未读提示信号橙 |
| `--color-ed-halo-light` | `outline-ed-halo-light` | `oklch(0.8 0.004 260 / 0.65)` | 瓷白胶囊分离式 `1px` 外轮廓环 |
| `--color-ed-halo-dark` | `outline-ed-halo-dark` | `oklch(0.85 0.004 260 / 0.24)` | 深灰战术胶囊分离式 `1px` 外轮廓环 |
| `--color-ed-halo-accent` | `outline-ed-halo-accent` | `oklch(0.92 0.195 102 / 0.72)` | 信号黄控件分离式 `1px` 外轮廓环 |

### 圆角、阴影、纹理与字体栈

| Token 变量 | 默认值 / 说明 | 语义职责 |
| --- | --- | --- |
| `--radius-ed-sm` / `md` / `lg` | `0.125rem` / `0.25rem` / `0.5rem` | 微标记、下拉浮层与承载面板圆角 |
| `--radius-ed-pill` | `9999px` | 胶囊按钮、正圆图标钮与同心圆徽章圆角 |
| `--spacing-ed-cap-sm` / `md` | `0.1875rem` / `0.3125rem` | 胶囊右端同心圆章精确收口内边距 |
| `--shadow-ed-btn-light` / `dark` / `accent` | 顶部 `1px` 内高光 + 柔和底影 | 控件立体边缘与浮起层次 |
| `--shadow-ed-btn-press` | 内凹按压阴影 | `:active` 瞬时机械按压反馈 |
| `--background-image-ed-topo-light` / `dark` | 内联 SVG 有机等高线暗纹 | 胶囊表面工业微纹理叠层 |
| `--font-ed-sans` / `--font-ed-mono` | 无衬线 / 等宽字体栈 | 界面主排版与数值标识字体 |

## 样式入口选择

- **完整组件样式入口（`@endui/react/styles.css`）**：包含 Token 定义与 `@source` 组件类名扫描声明，适合基于 Tailwind CSS v4 的业务应用直接引入。
- **纯主题与基础极性入口（`@endui/theme/styles.css` / `@endui/theme/tokens.css`）**：仅声明 `@theme` 变量与 `.ed-light` / `.ed-dark` 基础极性规则，不重复引入 `tailwindcss`，供跨框架组件包与文档站外壳共用。
