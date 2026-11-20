---
seo:
  title: Outpost UI · 提炼自《明日方舟：终末地》的设计系统与组件库
  description: 复刻并提炼自《明日方舟：终末地》游戏内控件的设计系统与多框架组件库，以跨框架 OKLCH 语义 Token 与通用交互契约为核心。
---

::u-page-hero
#title
Outpost UI

#description
复刻并提炼自《明日方舟：终末地》游戏内控件的设计系统与组件库。将预制化界面原语部署至业务前线，以跨框架 OKLCH 语义 Token 与通用交互契约为核心，源码可控，当前提供 React 实现。

#links
  :::u-button
  ---
  color: primary
  size: lg
  to: /zh-cn/react/getting-started/installation
  trailing-icon: i-lucide-arrow-right
  ---
  快速开始
  :::

  :::u-button
  ---
  color: neutral
  icon: i-lucide-book-open
  size: lg
  to: /zh-cn/guide/overview/introduction
  variant: outline
  ---
  阅读指南
  :::

#default
  :::u-page-grid
    ::::u-page-card
    ---
    icon: i-lucide-book-open
    title: 指南
    description: 项目背景与前哨站命名由来，以及终末地工业科幻设计系统（视觉语言、三层 Token 与无障碍契约）。
    to: /zh-cn/guide/overview/introduction
    ---
    ::::

    ::::u-page-card
    ---
    icon: i-simple-icons-react
    title: React 组件
    description: 基于 React 19、Tailwind CSS v4 与 CVA 构建，支持同组件独立路径切换组件实现与设计规范。
    to: /zh-cn/react/getting-started/installation
    ---
    ::::

    ::::u-page-card
    ---
    icon: i-lucide-wrench
    title: 开发文档
    description: 组件演进闭环、命名最小作用域与多态组件实现陷阱，以及文档站构建踩坑归档。
    to: /zh-cn/development/workflow
    ---
    ::::
  :::
::
