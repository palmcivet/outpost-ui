---
title: Indicator
description: 45° 同心信号橙菱形、雷达扩散波纹与宿主轮廓锚点规范。
scope: atomic
---

## 三层几何与动效结构

1. **实心菱形核心**：正方形旋转 `45°`，填充 `--color-op-notify` 并配同色光晕（`--shadow-op-notify`）。
2. **静态同心内框**：外侧留 `2px` 透明间隙，环绕 `1px` 半透明同心菱形细框。
3. **周期雷达波纹（`pulse`）**：`1px` 同心菱形框以 `2.2s` 周期从 `1.25×` 等比扩散至 `2.8×`，不透明度从 `0.85` 衰减至 `0`（`--animate-op-diamond-ping`）。

## 变体语义与设计来源

| 变体 / 状态     | 设计来源                             | 色彩与动效 Token                                   | 适用场景                               |
| --------------- | ------------------------------------ | -------------------------------------------------- | -------------------------------------- |
| `default`       | :origin-badge{origin="canon"}        | `--color-op-notify` + `--shadow-op-notify`         | 未读通知与待领奖励角标                 |
| `accent`        | :origin-badge{origin="extrapolated"} | `--color-op-accent` + `--shadow-op-btn-accent`     | 复用信号黄色板推演的焦点状态指示       |
| `muted`         | :origin-badge{origin="extrapolated"} | `--color-op-fg-muted`                              | 复用次级前景色推演的已读静默态         |
| `pulse={false}` | :origin-badge{origin="extrapolated"} | 关闭 `--animate-op-diamond-ping`，保留静态双层菱形 | 面向密集列表或静态筛选标记的降噪静态态 |

## 宿主轮廓锚点预设（`offset`）

| 预设值     | 宿主轮廓                   | 锚定位置                                     |
| ---------- | -------------------------- | -------------------------------------------- |
| `default`  | 小圆角卡片、页签、方形徽标 | 外角顶点（向外微探 `4px`）                   |
| `capsule`  | 全圆角胶囊按钮             | 收敛至右肩圆弧上方（对准右侧同心圆章斜上方） |
| `circular` | 正圆纯图标按钮             | 紧贴正圆 `45°` 圆弧切点                      |

## 行为与无障碍契约

- **脉冲克制**：仅对需立即响应的未读通知或待领奖励开启 `pulse`；静态筛选标记设为 `pulse={false}`。
- **减弱动态降级**：在 `prefers-reduced-motion: reduce` 下自动隐藏扩散波纹，仅保留静态双层同心菱形。

::warning
隐藏角标（`show={false}`）时只移除角标节点自身，严禁卸载或重建被包裹的子控件。
::
