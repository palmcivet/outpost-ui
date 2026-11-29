---
title: 组件契约与可访问性
description: 跨框架组件分类、状态矩阵、无障碍基线与 data-slot 结构契约。
---

## 五大组件分类

| 分类                   | 职责                           | 代表组件                     |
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
| **Hover**           | 微提明度与外环对比度，严禁改变尺寸或产生位移                                            |
| **Active**          | `100ms` 切换按压色阶与内凹阴影，确认输入已接收                                          |
| **Focus-visible**   | :kbd{value="Tab"} 聚焦时展示 `2px` 焦点环（`--color-op-focus`），绝不静默移除 `outline` |
| **Disabled**        | 降低不透明度并阻断指针事件，保留盒模型占位                                              |
| **Loading / Error** | 保持宽高稳定，通过语义属性同步状态给辅助技术                                            |

## 可访问性基线

1. **原生语义优先**：使用 `<button>`、`<input>` 或成熟无障碍原语，禁止用无语义 `<div>` 伪造交互控件。
2. **完整键盘闭环与焦点可见性**：支持 :kbd{value="Tab"} 移动焦点、:kbd{value="Enter"} / :kbd{value="Space"} 激活、:kbd{value="Escape"} 关闭浮层；`:focus-visible` 在亮暗极性下均呈现高对比焦点环（`--color-op-focus`），禁止出现无可见替代态的裸 `outline-none`。
3. **非文本控件与状态命名**：纯图标按钮（`size="icon*"`）必须传入 `aria-label`；装饰性图标默认 `aria-hidden="true"`，传入 `label` 时切换为 `role="img"` + `aria-label`；带语义文本的状态指示器暴露 `role="status"`。
4. **减少动态效果**：持续循环动效统一附带 `motion-reduce:hidden`。
5. **多态属性安全**：透传属性至子宿主（如 `asChild`）时必须传入单一宿主元素，且在渲染为 `<a>` 等非按钮宿主时严禁注入 `type="button"`。

## DOM 结构与测试暴露契约

- **根槽位钩子**：组件根元素固定挂载 `data-slot="<component-name>"`（子槽位如 `data-slot="button-icon"`）。
- **变体与极性属性**：核心变体映射为 `data-variant`、`data-size`、`data-halo` 等属性；局部容器极性统一使用 `data-theme="light"` / `data-theme="dark"`。

::tip{to="/zh-cn/react/components/button"}
前往 **React 组件 · Button** 查看在线演示、跨端绘制规范与属性 API。
::
