---
title: Button
description: 具备胶囊几何、分离双层外环、弹性端接引导线与同心反转圆章的基础操作按钮。
---

## 变体

演示舞台自动响应站点亮暗主题切换，验证各变体在浅灰面板与深色 HUD 下的对比表现。

::tabs
  :::tabs-item{icon="i-lucide-eye" label="预览"}
    ::::react-demo{demo="button/variants"}
    ::::
  :::

  :::tabs-item{icon="i-lucide-code" label="代码"}
    ```tsx [ButtonVariantsDemo.tsx]
    import { Button } from "@outpost-ui/react";

    export function ButtonVariantsDemo() {
      return (
        <div className="flex flex-wrap items-center gap-3">
          <Button>常规操作</Button>
          <Button variant="primary">主要确认</Button>
          <Button variant="secondary">战术次操作</Button>
          <Button variant="ghost">辅助操作</Button>
          <Button variant="link">文本链接</Button>
          <Button variant="secondary" disabled>
            未就绪状态
          </Button>
        </div>
      );
    }
    ```
  :::
::

## 特征结构与组件组合

通过 `line`、`icon`、`halo` 搭配 [`Icon`](/zh-cn/react/components/icon) 与 [`Indicator`](/zh-cn/react/components/indicator)，覆盖浅色功能面板（`data-theme="light"`）、深色 HUD 工具栏（`data-theme="dark"`）、未读提示与密集设置列表四类典型场景。当同排按钮指定统一宽度时，`line` 端接引导线会自动弹性吸收字数差，使右侧文案与圆章严格对齐。

::tabs
  :::tabs-item{icon="i-lucide-eye" label="预览"}
    ::::react-demo{demo="button/anatomy"}
    ::::
  :::

  :::tabs-item{icon="i-lucide-code" label="代码"}
    ```tsx [ButtonAnatomyDemo.tsx]
    import {
      Button,
      CloseIcon,
      CreditIcon,
      Icon,
      Indicator,
    } from "@outpost-ui/react";
    import { ChevronsRight, CircleHelp, Menu, Star, UserX } from "lucide-react";
    import { useState } from "react";

    export function ButtonAnatomyDemo() {
      const [unread, setUnread] = useState(true);

      return (
        <div className="flex flex-col gap-5">
          <div
            data-theme="light"
            className="rounded-op-md border border-op-border bg-op-panel p-4 text-op-panel-fg"
          >
            <div className="mb-3 text-xs font-medium opacity-75">
              浅色功能面板 · 端接引导线与同心圆徽章
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Button line icon={<Icon icon={UserX} />} className="w-48">
                黑名单
              </Button>
              <Button line icon={<Icon icon={Menu} />} className="w-48">
                好友申请
              </Button>
            </div>
          </div>

          <div
            data-theme="dark"
            className="rounded-op-md border border-op-border bg-op-hud p-4 text-op-hud-fg"
          >
            <div className="mb-3 text-xs font-medium opacity-70">
              深色 HUD 工具栏 · 极性反转与正圆强调钮
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm" line>
                  全部收取
                </Button>
                <Button size="sm" variant="secondary" line>
                  删除已读
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="icon-sm" variant="primary" aria-label="收藏邮件">
                  <Icon icon={Star} fill="currentColor" />
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  line
                  icon={<Icon icon={CloseIcon} />}
                  className="w-40"
                >
                  删除邮件
                </Button>
              </div>
            </div>
          </div>

          <div
            data-theme="light"
            className="rounded-op-md border border-op-border bg-op-panel p-4 text-op-panel-fg"
          >
            <div className="mb-3 text-xs font-medium opacity-75">
              组合 Indicator 同心菱形提示（点击按钮切换状态）
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Indicator show={unread} offset="capsule">
                <Button
                  icon={<Icon icon={CreditIcon} />}
                  onClick={() => setUnread((prev) => !prev)}
                >
                  {unread ? "收取信用" : "已收取（点击重置）"}
                </Button>
              </Indicator>
              <Button size="icon" aria-label="信用规则说明">
                <Icon icon={CircleHelp} />
              </Button>
            </div>
          </div>

          <div
            data-theme="dark"
            className="flex flex-wrap items-center justify-between gap-4 rounded-op-md border border-op-border bg-op-hud px-4 py-3 text-op-hud-fg"
          >
            <span className="text-sm font-medium">操控键位绑定</span>
            <Button size="sm" halo={false} className="w-40 justify-between">
              <span>前往</span>
              <Icon icon={ChevronsRight} />
            </Button>
          </div>
        </div>
      );
    }
    ```
  :::
::

## 尺寸与正圆图标按钮

胶囊尺寸（`sm` / `md` / `lg`）分别对应同高度的正圆图标尺寸（`icon-sm` / `icon` / `icon-lg`），可在同一工具栏中水平混排对齐。

::tabs
  :::tabs-item{icon="i-lucide-eye" label="预览"}
    ::::react-demo{demo="button/sizes"}
    ::::
  :::

  :::tabs-item{icon="i-lucide-code" label="代码"}
    ```tsx [ButtonSizesDemo.tsx]
    import { Button, CloseIcon, Icon, Indicator } from "@outpost-ui/react";
    import { ChevronsRight, CircleHelp, Megaphone, Menu, Star } from "lucide-react";

    export function ButtonSizesDemo() {
      return (
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm" line>
              小尺寸
            </Button>
            <Button size="md" line>
              标准尺寸
            </Button>
            <Button size="lg" line>
              大尺寸
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm" icon={<Icon icon={ChevronsRight} />}>
              前往
            </Button>
            <Button size="md" icon={<Icon icon={Menu} />}>
              好友申请
            </Button>
            <Button
              size="lg"
              variant="secondary"
              icon={<Icon icon={CloseIcon} />}
            >
              删除邮件
            </Button>
            <Button size="icon-sm" variant="primary" aria-label="收藏">
              <Icon icon={Star} fill="currentColor" />
            </Button>
            <Button size="icon" aria-label="帮助">
              <Icon icon={CircleHelp} />
            </Button>
            <Indicator offset="circular">
              <Button size="icon-lg" variant="secondary" aria-label="公告">
                <Icon icon={Megaphone} />
              </Button>
            </Indicator>
          </div>
        </div>
      );
    }
    ```
  :::
::

## API

::field-group
  :::field{name="variant" type='"default" | "primary" | "secondary" | "ghost" | "link"'}
  默认 `"default"`。控制表面极性与视觉层级（瓷白常规、信号黄强调、深灰战术、透明辅助、内联链接）。
  :::

  :::field{name="size" type='"sm" | "md" | "lg" | "icon-sm" | "icon" | "icon-lg"'}
  默认 `"md"`。控制胶囊高度或同规格正圆图标按钮尺寸。
  :::

  :::field{name="halo" type="boolean"}
  实体变体（`default` / `primary` / `secondary`）默认为 `true`，`ghost` 与 `link` 默认为 `false`。是否展示胶囊外侧间隔 `2px` 的 `1px` 分离轮廓外环。
  :::

  :::field{name="line" type="boolean"}
  默认 `false`。在标签左侧渲染两端带圆节点的自适应端接引导线（`•━━━━•`）。
  :::

  :::field{name="icon" type="ReactNode"}
  嵌入胶囊右端半圆同心位置的极性反转圆形图标徽章。
  :::

  :::field{name="block" type="boolean"}
  默认 `false`。撑满父容器全部可用宽度。
  :::

  :::field{name="asChild" type="boolean"}
  默认 `false`。将样式与交互合并至单一子元素（如 `<a>`），且不会向非按钮宿主注入默认 `type="button"`。
  :::
::

::note
其余标准 `<button>` 属性均直接透传。使用纯图标尺寸（`icon-sm` / `icon` / `icon-lg`）时，请务必传入明确的 `aria-label` 以保证读屏可访问性。
::
