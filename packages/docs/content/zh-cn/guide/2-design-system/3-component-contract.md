---
title: 组件契约与可访问性
description: 组件分类、状态矩阵、无障碍基线与 data-slot 结构契约。
---

## 组件分层与五大功能域

组件在侧边栏按 **形态粒度（`scope`）** 划分为「原子组件」与「业务组件」。对外 ESM 根导出保持扁平，以支持 Tree-shaking。各变体与特性的 **设计来源** 统一写在「设计规范」页的变体表中。页面与区块的重复装配写在 [装配模式](/zh-cn/guide/design-system/patterns)。装配模式不新增第三种 `scope`。

| 维度         | 分类                                 | 定义与设计边界                                                                                    |
| ------------ | ------------------------------------ | ------------------------------------------------------------------------------------------------- |
| **形态粒度** | 原子组件 `atomic`                    | 零业务耦合的通用 UI 原语（如 `Button`、`Icon`、`Indicator`、`Select`、`Dialog`）                  |
| **形态粒度** | 业务组件 `domain`                    | 面向游戏复合面板与终端特定场景的高阶组件（如编队卡、资源状态栏、简报终端）                        |
| **装配模式** | Pattern（无 `scope`）                | 用原子组件与业务组件拼出的重复区块。模式不是组件，不进入包导出                                    |
| **设计来源** | :origin-badge{origin="canon"}        | 1:1 提炼自游戏内真实控件与属性（如 `Button` 的 `default`/`primary`/`secondary`/`line`/`icon`）    |
| **设计来源** | :origin-badge{origin="extrapolated"} | 游戏内不存在，基于工业机能色板与几何法则外推的组件或变体（如 `Button ghost`、`Indicator accent`） |
| **设计来源** | :origin-badge{origin="web-utility"}  | 满足 Web 语义、路由跳转与无障碍读屏的轻量变体或属性（如 `Button link`、`asChild`）                |

没有真实、重复出现的场景，不新增变体。单张画面上的一次性尺寸或间距属于 Override。

| 功能域                 | 职责                           | 代表组件                     |
| ---------------------- | ------------------------------ | ---------------------------- |
| **操作（Actions）**    | 触发即时命令、提交或模式切换   | `Button`、`Icon`             |
| **表单（Forms）**      | 收集、编辑与校验结构化输入     | `Select`、`Switch`、`Slider` |
| **覆盖层（Overlays）** | 承载模态确认或上下文详情浮层   | `Dialog`、`Popover`          |
| **导航（Navigation）** | 多视图或面板区域间的定位与切换 | `Tabs`                       |
| **反馈（Feedback）**   | 传达未读状态、进度或系统告警   | `Indicator`、`Badge`         |

## 标准状态矩阵

| 状态                | 视觉与交互契约                                                                          |
| ------------------- | --------------------------------------------------------------------------------------- |
| **Default**         | 交代表面极性、顶部内高光与分离外环层级                                                  |
| **Hover**           | 只表示可交互。微提明度与外环对比度，严禁改变尺寸、位移，或把操作藏在悬停后面            |
| **Active**          | `100ms` 切换按压色阶与内凹阴影，确认输入已接收                                          |
| **Focus-visible**   | :kbd{value="Tab"} 聚焦时展示 `2px` 焦点环（`--color-op-focus`），绝不静默移除 `outline` |
| **Disabled**        | 降低不透明度并阻断指针事件，保留盒模型占位                                              |
| **Loading / Error** | 保持宽高稳定，通过语义属性同步状态给辅助技术                                            |

## 可访问性基线

1. **原生语义优先**：使用 `<button>`、`<input>` 或成熟无障碍原语，禁止用无语义 `<div>` 伪造交互控件。
2. **完整键盘闭环与焦点可见性**：支持 :kbd{value="Tab"} 移动焦点、:kbd{value="Enter"} / :kbd{value="Space"} 激活、:kbd{value="Escape"} 关闭浮层；`:focus-visible` 在亮暗极性下均呈现高对比焦点环（`--color-op-focus`），禁止出现无可见替代态的裸 `outline-none`。
3. **非文本控件与状态命名**：纯图标按钮（`size="icon*"`）必须传入 `aria-label`；装饰性图标默认 `aria-hidden="true"`，传入 `label` 时切换为 `role="img"` + `aria-label`；带语义文本的状态指示器暴露 `role="status"`。
4. **减少动态效果**：持续循环动效统一在 `@outpost-ui/theme` 中通过 `@media (prefers-reduced-motion: reduce)` 自动关闭。
5. **多态属性安全**：透传属性至子宿主（如 `asChild`）时必须传入单一宿主元素，且在渲染为 `<a>` 等非按钮宿主时严禁注入 `type="button"`。

## DOM 结构与样式/测试契约

- **根槽位钩子**：`data-slot` 的值是页面级全局名字，统一使用 `op-` 前缀：根槽为 `op-<component-name>`（如 `op-button`），子槽为 `op-<component-name>-<part>`（如 `op-button-line`）。样式只匹配这个槽名，不再叠加 `data-variant` 来避开宿主组件。
- **变体、布尔开关与极性属性**：离散变体映射为 `data-variant`、`data-size` 等属性；单向可选标记仅在激活时输出 `data-block="true"`。主题 CSS 已给出默认值的属性在默认值下省略：`halo` 仅在显式传入时输出 `data-halo`，包裹角标的 `offset` 仅在非 `default` 时输出 `data-offset`。禁止输出无样式消费的冗余 `data-*` 属性。局部容器极性统一使用成对的 `data-theme="light"` + `bg-op-panel` / `text-op-panel-fg`，或 `data-theme="dark"` + `bg-op-hud` / `text-op-hud-fg`。

::tip{to="/zh-cn/react/components/button"}
前往 **React 组件 · Button** 查看在线演示、跨端绘制规范与属性 API。
::
