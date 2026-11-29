---
title: Button
description: 胶囊几何、分离双层外环、弹性端接引导线与同心反转圆章规范。
scope: atomic
---

## 视觉解剖与绘制法则

### 全胶囊轮廓与分离外环

- **主体轮廓**：胶囊与正圆图标按钮统一使用 `--radius-op-pill`（`9999px`）与 `1px` 实线描边。
- **分离式外环**：主体外侧留出 **`2px` 透明间隙**，再环绕 `1px` 细线轮廓环（`outline: 1px solid var(--color-op-halo-*); outline-offset: 2px;`）。
- **密集行收敛**：独立操作栏默认开启外环；嵌入密集列表或设置行时关闭外环。

::warning
`2px` 间隙必须真实透出底层画布或网格纹理，禁止使用实色 `box-shadow` 伪造遮挡。
::

### 顶部内高光与微纹理

- **内高光与底影**：瓷白表面顶部内嵌 `1px` 亮白高光边（`inset 0 1px 0 oklch(1 0 0 / 0.95)`）并配柔和底影（`--shadow-op-btn-light`）。
- **等高线纹理层**：在 `background-color` 之上独立叠加约 `5%–6%` 不透明度的横向等高线层（`--background-image-op-topo-*`），悬停与按下时仅过渡底色。

### 左侧弹性端接引导线

- 由**左圆节点（`4px`）+ 水平细线（`1px`）+ 右圆节点（`4px`）**构成（`•━━━━━━•`），继承 `currentColor`（`30%–50%` 不透明度）。
- **弹性对齐**：水平方向设为 `flex: 1` 搭配最小宽度保底；当同排等宽按钮字数不同时，由引导线自动伸缩吸收差值。

### 右侧极性反转同心圆章

::note
**三向同心公式**：右侧圆章距按钮上、下、右外沿的距离严格相等：`inset = (H - D) / 2`。
::

| 尺寸档位 | 胶囊高度 `H` | 圆章直径 `D` | 三向等距 `inset`                    | 极性反转配对                       |
| -------- | ------------ | ------------ | ----------------------------------- | ---------------------------------- |
| `sm`     | `32px`       | `24px`       | `4px`（`--spacing-op-cap-sm: 3px`） | `default`：深炭灰圆章 + 瓷白图标   |
| `md`     | `40px`       | `28px`       | `6px`（`--spacing-op-cap-md: 5px`） | `secondary`：瓷白圆章 + 深炭灰图标 |
| `lg`     | `48px`       | `36px`       | `6px`（`--spacing-op-cap-md: 5px`） | `primary`：深炭灰圆章 + 信号黄图标 |

## 变体语义与设计来源

| 变体        | 设计来源                             | 表面与前景 Token                                                                             | 适用场景                     | 限制                     |
| ----------- | ------------------------------------ | -------------------------------------------------------------------------------------------- | ---------------------------- | ------------------------ |
| `default`   | :origin-badge{origin="canon"}        | `--color-op-porcelain` / `--color-op-porcelain-fg`                                           | 标准高频操作                 | —                        |
| `primary`   | :origin-badge{origin="canon"}        | `--color-op-accent` / `--color-op-accent-fg`                                                 | 当前视图唯一主确认或高亮动作 | 同区域禁止并排多个主按钮 |
| `secondary` | :origin-badge{origin="canon"}        | `--color-op-tactical` / `--color-op-tactical-fg`                                             | 次级动作、批量清理等战术命令 | —                        |
| `ghost`     | :origin-badge{origin="extrapolated"} | 透明底 / `--color-op-fg`，悬停 `--color-op-ghost-hover`                                      | 紧凑工具栏与表头触发器       | 默认关闭分离外环         |
| `link`      | :origin-badge{origin="web-utility"}  | 透明底 / `--color-op-link`，静态 `1px` 刻度底线（`--color-op-link-underline`），悬停实线提亮 | 行内文本与路由跳转           | 默认关闭外环，禁用于提交 |

## 尺寸阶梯

| 档位         | 胶囊高度 | 胶囊字号 | 等高正圆规格             |
| ------------ | -------- | -------- | ------------------------ |
| `sm`         | `32px`   | `12px`   | `icon-sm`（`32 × 32px`） |
| `md`（默认） | `40px`   | `14px`   | `icon`（`40 × 40px`）    |
| `lg`         | `48px`   | `16px`   | `icon-lg`（`48 × 48px`） |

## 状态与无障碍

- **Default**：呈现表面极性、顶部内高光与分离外环。
- **Hover**：微提表面明度与外环对比度，严禁改变尺寸或位移。
- **Active**：`100ms` 切换按压色阶与内凹阴影（`--shadow-op-btn-press`），禁用弹性回弹。
- **Focus-visible**：:kbd{value="Tab"} 聚焦时展示 `2px` 焦点环（`--color-op-focus`）。
- **Disabled**：`45%` 不透明度并阻断指针事件。
- **无障碍**：纯图标规格必须提供 `aria-label`；多态链接宿主（`<a>`）禁止注入 `type` 属性。
