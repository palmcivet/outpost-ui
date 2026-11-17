---
seo:
  title: End UI · 终末地界面语言的设计系统与组件库
  description: 提炼自《明日方舟：终末地》界面控件的设计系统与多框架组件库，当前提供 React 实现。
---

::u-page-hero
#title
End UI

#description
从《明日方舟：终末地》游戏内控件提炼出的设计系统与组件库。以跨框架 OKLCH 语义 Token 与通用交互契约为核心，源码可控，当前提供 React 实现。

#links
  :::u-button
  ---
  color: primary
  size: lg
  to: /zh-cn/react/getting-started/installation
  trailing-icon: i-lucide-arrow-right
  ---
  快速上手 React
  :::

  :::u-button
  ---
  color: neutral
  icon: i-lucide-swatch-book
  size: lg
  to: /zh-cn/design-system/introduction
  variant: outline
  ---
  阅读设计系统
  :::

#default
  :::u-page-grid
    ::::u-page-card
    ---
    icon: i-lucide-swatch-book
    title: 设计系统
    description: 项目定位与边界、工业科幻视觉语言提炼、三层 Token 架构与无障碍交互契约。
    to: /zh-cn/design-system/introduction
    ---
    ::::

    ::::u-page-card
    ---
    icon: i-simple-icons-react
    title: React 组件库
    description: 基于 React 19、Tailwind CSS v4 与 CVA 的实现层，包含安装指南、交互演示与属性 API。
    to: /zh-cn/react/getting-started/installation
    ---
    ::::

    ::::u-page-card
    ---
    icon: i-lucide-wrench
    title: 开发
    description: 组件演进闭环、语义 Token 与多态组件实现陷阱，以及文档站构建踩坑归档。
    to: /zh-cn/development/workflow
    ---
    ::::
  :::
::
