---
title: Design Tokens
description: 三层 Token 架构、OKLCH 语义变量清单与样式入口约定。
---

在 End UI 中，Design Tokens 是连接设计规范与各框架实现的唯一视觉契约。**任何视觉参数必须先定义为 Token，再由组件变体引用；组件代码中严禁出现 `#fff`、`12px`、`rgba(...)` 等裸露字面量。**

## 三层架构与消费规则

Token 按抽象职责划分为三层，形成单向依赖：

1. **基础 Token（Primitive）**：原始色阶、尺寸阶梯、字重等与具体用途无关的原子值。
2. **语义 Token（Semantic）**：表达界面角色与意图的值，如画布背景、容器表面、分隔边框、主次前景文本与主题强调色。
3. **组件 Token（Component）**：仅当通用语义无法准确表达某个复杂控件的局部特征时，才为该组件单独设立的具名变量。

**消费优先级**：组件变体优先绑定语义 Token；不要越过语义层直接消费原始数值，也不要在尚能复用语义变量时过早拆出大量碎片化的组件 Token。

## 当前核心语义 Token

所有核心 Token 使用 **OKLCH** 色彩空间定义在 `@theme` 块中，兼顾跨色域感知均匀性与明度可预测性：

### 色彩与表面

| Token 变量 | Tailwind 工具类映射示例 | 默认值 | 语义职责 |
| --- | --- | --- | --- |
| `--color-ed-bg` | `bg-ed-bg` | `oklch(0.18 0.008 250)` | 底层画布与暗色演示舞台背景 |
| `--color-ed-surface` | `bg-ed-surface` | `oklch(0.24 0.01 250)` | 常规控件默认底色与面板表面 |
| `--color-ed-border` | `border-ed-border` | `oklch(0.42 0.015 250)` | 控件描边、容器分隔与结构边界 |
| `--color-ed-fg` | `text-ed-fg` | `oklch(0.96 0.005 250)` | 主要可读文本与高优先级图标 |
| `--color-ed-fg-muted` | `text-ed-fg-muted` | `oklch(0.72 0.01 250)` | 次要说明文本、占位符与弱化图标 |
| `--color-ed-accent` | `bg-ed-accent` / `outline-ed-accent` | `oklch(0.83 0.16 92)` | 主操作强调色与键盘焦点环颜色 |
| `--color-ed-accent-fg` | `text-ed-accent-fg` | `oklch(0.2 0.02 92)` | 落在强调色表面上的深色对比前景 |

### 圆角与字体栈

| Token 变量 | 默认值 | 语义职责 |
| --- | --- | --- |
| `--radius-ed-sm` | `0.125rem` | 紧凑型内联标记与微组件圆角 |
| `--radius-ed-md` | `0.25rem` | 标准按钮、输入框等交互控件圆角 |
| `--radius-ed-lg` | `0.5rem` | 面板容器、浮层与演示舞台圆角 |
| `--font-ed-sans` | `"Inter", "PingFang SC", "Noto Sans SC", system-ui, sans-serif` | 界面主无衬线字体栈 |
| `--font-ed-mono` | `"JetBrains Mono", ui-monospace, monospace` | 代码、数值与状态标识等宽字体栈 |

## 样式入口选择

End UI 将纯主题变量与 Tailwind 组件样式拆分成了两个独立入口，便于不同技术栈按需消费：

- **完整组件样式入口（`@endui/react/styles.css`）**：包含 Token 定义与 `@source` 组件类名扫描声明，适合基于 Tailwind CSS v4 的业务应用直接引入。
- **纯 Token 入口（`@endui/react/tokens.css`）**：仅声明 `@theme` 变量与深色 `color-scheme`，不重复引入 `tailwindcss`。适合文档站外壳、跨框架宿主项目或只需复用设计变量的场景。
