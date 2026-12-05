---
title: Button
description: 具备胶囊几何、分离双层外环、弹性端接引导线与同心反转圆章的基础操作按钮。
scope: atomic
---

## 变体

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

## 结构与组合

当同排按钮指定固定宽度时，`line` 会自动伸缩以对齐右侧文案与 [`Icon`](/zh-cn/react/components/icon) 圆章；未读角标通过外层包裹 [`Indicator`](/zh-cn/react/components/indicator) 挂载。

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
    <div className="flex flex-col gap-4">
      <div
        data-theme="light"
        className="flex flex-wrap items-center gap-4 rounded-op-md border border-op-border bg-op-panel p-4 text-op-panel-fg"
      >
        <Button line icon={<Icon icon={UserX} />} className="w-48">
          黑名单
        </Button>
        <Button line icon={<Icon icon={Menu} />} className="w-48">
          好友申请
        </Button>
      </div>

      <div
        data-theme="dark"
        className="flex flex-wrap items-center justify-between gap-3 rounded-op-md border border-op-border bg-op-hud p-4 text-op-hud-fg"
      >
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

      <div
        data-theme="light"
        className="rounded-op-md border border-op-border bg-op-panel p-4 text-op-panel-fg"
      >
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

## 尺寸

`sm` / `md` / `lg` 与 `icon-sm` / `icon` / `icon-lg` 高度一一对应。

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
        <Button size="lg" variant="secondary" icon={<Icon icon={CloseIcon} />}>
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
默认 `"default"`。`"default"` / `"primary"` / `"secondary"` 还原游戏内胶囊表面；`"ghost"` 用于紧凑工具栏；`"link"` 以自动高度、字重 `400` 与 `0.125rem` 水平内边距保持行内跳转。
:::

:::field{name="size" type='"sm" | "md" | "lg" | "icon-sm" | "icon" | "icon-lg"'}
默认 `"md"`。胶囊高度或等高正圆图标按钮尺寸。
:::

:::field{name="halo" type="boolean"}
实体变体默认 `true`，`ghost` / `link` 默认 `false`。控制外侧 `2px` 间隙的 `1px` 分离外环。
:::

:::field{name="line" type="boolean"}
默认 `false`。渲染左侧自适应端接引导线（`•━━━━•`）。
:::

:::field{name="icon" type="ReactNode"}
嵌入胶囊右端同心位置的极性反转圆章图标。
:::

:::field{name="block" type="boolean"}
默认 `false`。撑满父容器宽度。
:::

:::field{name="asChild" type="boolean"}
默认 `false`。合并样式与行为至单一子元素，不向非按钮宿主注入 `type="button"`。
:::
::

::note
使用 `icon-sm` / `icon` / `icon-lg` 纯图标规格时，必须传入 `aria-label`。
::
