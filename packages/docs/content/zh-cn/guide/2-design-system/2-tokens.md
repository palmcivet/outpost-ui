---
title: Design Tokens
description: op- 命名空间、三层 OKLCH 语义变量表与样式入口。
---

::warning
视觉参数必须先在 `@outpost-ui/theme` 中定义为 `--*-op-*` 语义 Token。画布、可读前景、外环、描边与落影对比度使用 CSS `light-dark()`；材质填色与 `panel` / `hud` 写死绝对色。组件代码中严禁出现 `#fff`、`12px`、`rgba(...)`、`oklch(...)` 或 `-[...]` 任意值方括号。
::

## 命名空间与三层分工

遵循**命名最小作用域原则**：仅全局扁平层携带 `op-` 前缀，避免污染宿主项目的 `rounded-md`、`font-sans` 或 `--ui-*` 变量。这一层包括 npm 包作用域 `@outpost-ui/*`、CSS 自定义属性 `--*-op-*`，以及 `data-slot` 的值（`op-button`、`op-button-line`）。组件导出名、`data-variant` 与 `data-size` 不加前缀：

1. **基础尺度**：色相、明度梯度、字重与圆角阶梯。
2. **语义 Token**：表达画布、面板极性、控件表面、信号强调与分离外环，供组件变体直接绑定。
3. **结构辅助 Token**：同心胶囊收口内边距、内高光阴影、等高线/网格纹理与关键帧动效。

## 极性行为

`color-scheme`（`:root`、`.light` / `.dark`、`[data-theme]`）驱动全部 `light-dark()`。组件样式只绑定语义 Token。

| 极性     | Token                                                                                                          | 日夜切换时                                                 |
| -------- | -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| 自适应   | `bg`、`surface`、`border`（容器描边）、`fg`、`fg-muted`、`ghost-*`、`link*`、`warning*`、`danger*`、`success*` | 浅冷灰面板与深炭灰终端互换，正文、幽灵底与告警墨色随底板走 |
| 材质恒定 | `porcelain*` 填色与前景、`tactical*` 填色与前景、`accent*` 填色与前景、`notify`                                | 瓷白、战术深灰、信号黄保持物理本色                         |
| 仅对比度 | `porcelain-border`、`tactical-border`、`accent-border`、`focus`、`halo-*`、`elevation-*`                       | 色相不动，夜间只提高明度或不透明度                         |
| 绝对锁定 | `panel` / `panel-fg`、`hud` / `hud-fg`                                                                         | 写死绝对色。页面主题变化时底板保持游戏内的那一块           |

局部还原游戏内深浅穿插时，极性范围与绝对底板成对使用：

- `data-theme="light"`、`bg-op-panel`、`text-op-panel-fg`
- `data-theme="dark"`、`bg-op-hud`、`text-op-hud-fg`

`data-theme` 让子树里的自适应色与对比色进入对应分支。`bg-op-panel` / `bg-op-hud` 把底板锁在绝对色上。

## 语义 Token 速查表

### 画布、容器与前景

| Token 变量                      | Tailwind 工具类                    | 极性     | 默认值                        | 职责                       |
| ------------------------------- | ---------------------------------- | -------- | ----------------------------- | -------------------------- |
| `--color-op-bg`                 | `bg-op-bg`                         | 自适应   | `light-dark(0.915, 0.205)`    | 自适应画布与演示舞台底色   |
| `--color-op-surface`            | `bg-op-surface`                    | 自适应   | `light-dark(0.865, 0.265)`    | 自适应面板与列表行底色     |
| `--color-op-panel` / `panel-fg` | `bg-op-panel` / `text-op-panel-fg` | 绝对锁定 | `oklch(0.91)` / `oklch(0.26)` | 显式浅灰面板与深色正文     |
| `--color-op-hud` / `hud-fg`     | `bg-op-hud` / `text-op-hud-fg`     | 绝对锁定 | `oklch(0.19)` / `oklch(0.95)` | 显式深色 HUD 与浅白正文    |
| `--color-op-border`             | `border-op-border`                 | 自适应   | `light-dark(0.78, 0.36)`      | 容器与控件分隔描边         |
| `--color-op-fg` / `fg-muted`    | `text-op-fg` / `text-op-fg-muted`  | 自适应   | `light-dark(...)`             | 主/次可读文本与图标色      |
| `--color-op-ghost-*`            | `bg-op-ghost-*`                    | 自适应   | `light-dark(...)`             | 无物理填色的幽灵悬停与按下 |
| `--color-op-link*`              | `text-op-link*`                    | 自适应   | `light-dark(...)`             | 可读链接色。夜间落到信号黄 |

### 控件表面、信号色与外环

| Token 变量                              | Tailwind 工具类                                | 极性     | 默认值                                  | 职责                                                        |
| --------------------------------------- | ---------------------------------------------- | -------- | --------------------------------------- | ----------------------------------------------------------- |
| `--color-op-porcelain`                  | `bg-op-porcelain`                              | 材质恒定 | `oklch(0.965 0.002 340)`                | 瓷白主交互表面（含恒定的 `-hover` / `-active`）             |
| `--color-op-porcelain-fg`               | `text-op-porcelain-fg`                         | 材质恒定 | `oklch(0.32 0.004 260)`                 | 瓷白表面深炭灰文字与反转圆章底色                            |
| `--color-op-porcelain-border`           | `border-op-porcelain-border`                   | 仅对比度 | `light-dark(0.7, 0.76)`                 | 瓷白控件内沿描边                                            |
| `--color-op-tactical`                   | `bg-op-tactical`                               | 材质恒定 | `oklch(0.38 0.005 260 / 0.94)`          | 战术深灰表面（含恒定的 `-hover` / `-active` / `-fg`）       |
| `--color-op-tactical-border`            | `border-op-tactical-border`                    | 仅对比度 | `light-dark(0.3, 0.54)`                 | 战术深灰描边                                                |
| `--color-op-accent` / `accent-fg`       | `bg-op-accent` / `text-op-accent-fg`           | 材质恒定 | `oklch(0.92 0.195 102)` / `oklch(0.25)` | 信号黄强调表面与深炭灰前景（含恒定的 `-hover` / `-active`） |
| `--color-op-accent-border`              | `border-op-accent-border`                      | 仅对比度 | `light-dark(0.74, 0.8)`                 | 信号黄内沿描边                                              |
| `--color-op-focus`                      | `outline-op-focus`                             | 仅对比度 | `light-dark(0.62, 0.92)`                | 高对比键盘焦点环                                            |
| `--color-op-notify`                     | `bg-op-notify`                                 | 材质恒定 | `oklch(0.7 0.195 48)`                   | `45°` 同心菱形未读提示信号橙                                |
| `--color-op-warning` / `warning-border` | `text-op-warning` / `border-op-warning-border` | 自适应   | `light-dark(...)`                       | 功能警告墨色与描边。色相约 `85°`，离开信号黄与提示橙        |
| `--color-op-danger` / `danger-border`   | `text-op-danger` / `border-op-danger-border`   | 自适应   | `light-dark(...)`                       | 功能危险墨色与描边。色相约 `25°`                            |
| `--color-op-success` / `success-border` | `text-op-success` / `border-op-success-border` | 自适应   | `light-dark(...)`                       | 功能成功墨色与描边。色相约 `165°`                           |
| `--color-op-halo-{light,dark,accent}`   | `outline-op-halo-*`                            | 仅对比度 | `light-dark(...)`                       | 分离式 `1px` 外轮廓环（含 `-hover`）                        |

### 几何、阴影、纹理与字体

| Token 变量                                          | 值 / 说明                                                                         | 职责                                              |
| --------------------------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------- |
| `--radius-op-{sm,md,lg,pill}`                       | `0.125rem` / `0.25rem` / `0.5rem` / `9999px`                                      | 微标记、浮层、面板与全胶囊圆角                    |
| `--color-op-elevation-{light,dark,accent,press}`    | 日间 α `0.18` / `0.28` / `0.22` / `0.16`，夜间 α `0.42` / `0.5` / `0.45` / `0.36` | 按钮落影色。`light` / `dark` 表示材质，不表示日夜 |
| `--shadow-op-btn-{light,dark,accent,press}`         | 恒定顶部 `1px` 内高光 + `elevation` 落影                                          | 立体浮起层次与 `:active` 按压反馈                 |
| `--shadow-op-elevation-{rest,raised,float,modal}`   | 随海拔增强的容器外阴影                                                            | 贴地面板、抬起卡片、浮层与模态终端                |
| `--background-image-op-{topo-light,topo-dark,grid}` | 内联 SVG 纹理                                                                     | 胶囊等高线暗纹与舞台方格底纹                      |
| `--font-op-{sans,mono}`                             | 无衬线 / 等宽字体栈                                                               | 界面正文与数值代码字体                            |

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
