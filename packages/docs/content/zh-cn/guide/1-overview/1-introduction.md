---
title: 介绍
description: Outpost UI 的设计来源、命名边界、三层架构与成熟度阶段。
---

Outpost UI 提炼自《明日方舟：终末地》（_Arknights: Endfield_）的工业科幻界面语言，将表面极性、几何比例与状态反馈沉淀为跨框架语义 Token 与无障碍组件原语。

## 为什么定名为 Outpost UI（前哨站）

源于《明日方舟：终末地》的标语 **“Over the Frontier, Into the Front（跨越边境，直至前线）”**：

- **预制化部署**：前哨站将标准化的预制舱体投送至荒原前线快速拼装，对应前端将校准好的界面原语直接接入业务工程。
- **鲜明空间意象**：相比宽泛的 `End UI`，`Outpost` 直接传达信标、金属舱壁与高对比信号灯的工业机能秩序。
- **清晰商标边界**：说明文案坦诚交代灵感来源，但包作用域（`@outpost-ui/*`）与组件/图标 API 均采用公有领域通用词汇，不包含任何游戏解包美术资产。

## 三层架构

| 层级                  | 包 / 目录                                                   | 核心职责                                                                                              |
| --------------------- | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| **1. 设计系统**       | `guide/design-system`                                       | 定义双极性视觉语言、OKLCH 语义 Token 与跨端无障碍契约                                                 |
| **2. 主题与组件库**   | `@outpost-ui/theme`、`@outpost-ui/react`、`@outpost-ui/vue` | 在 `theme` 集中承载语义 Token、`@layer components` 样式与绘制规范，各框架包仅保留轻量 DOM/ARIA 语义壳 |
| **3. 工程规范与踩坑** | `development`                                               | 沉淀组件实现、单测与写作规范，并按模块归档 SSR 与构建踩坑                                             |

## 边界声明

- **源于终末地美学，生于 Web 工程**：组件自适应任意文案长度、日夜极性切换与完整键盘闭环，同时服务《终末地》社区工具站与工业机能风 Web 应用，而非静态画面贴图临摹。
- **粒度与来源分层**：侧边栏按 **形态粒度（`scope`）** 划分为 `原子组件` 与 `业务组件`；具体变体与特性的设计来源（:origin-badge{origin="canon"} / :origin-badge{origin="extrapolated"} / :origin-badge{origin="web-utility"}）统一收敛在设计指南与各组件的「设计规范」表格中，保持 API 与演示纯净。
- **规范与 DOM 契约先于框架运行时**：`asChild` 等多态组合属于框架宿主细节；几何公式、状态矩阵与色彩极性统一由 `@outpost-ui/theme` 基于 `data-slot` / `data-*` 与原生 ARIA 属性驱动。
- **各端独立演进**：不同框架的组件覆盖度相互独立，以对应框架目录已发布文档为准。

## 组件成熟度

| 阶段       | 含义                                       |
| ---------- | ------------------------------------------ |
| **计划中** | 分类与设计意图已确认，尚未定稿编码         |
| **开发中** | DOM 结构、交互或 Token 仍在校准            |
| **实验性** | 可安装试用，API 仍可能微调                 |
| **稳定**   | 完成单测、双语文档与无障碍验收，可用于生产 |

## 快速导航

::card-group
:::card{title="React 组件接入" icon="i-simple-icons-react" to="/zh-cn/react/getting-started/installation"}
安装 `@outpost-ui/react`，配置 Tailwind CSS v4 并体验交互演示。
:::

:::card{title="视觉语言与 Token" icon="i-lucide-palette" to="/zh-cn/guide/design-system/visual-language"}
查阅双极性表面、三层 OKLCH 变量与无障碍契约。
:::

:::card{title="工程规范与踩坑" icon="i-lucide-wrench" to="/zh-cn/development/conventions/component-and-testing"}
查看组件实现、双语文档写作规范及 SSR 预渲染避坑指南。
:::
::
