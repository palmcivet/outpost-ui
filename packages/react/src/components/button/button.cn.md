---

title: Button
description: 具备胶囊几何、分离双层外环、弹性端接引导线与同心反转圆章的基础操作按钮。
---

## 变体

演示舞台自动响应站点亮暗主题切换，验证各变体在浅灰面板与深色 HUD 下的对比表现。

::react-demo{demo="button/variants"}
::

```tsx
import { Button } from "@outpost-ui/react";

<Button>常规操作</Button>
<Button variant="primary">主要确认</Button>
<Button variant="secondary">战术次操作</Button>
<Button variant="ghost">辅助操作</Button>
<Button variant="link">文本链接</Button>
<Button variant="secondary" disabled>未就绪状态</Button>
```

## 特征结构与组件组合

通过 `line`、`icon`、`halo` 搭配 [`Icon`](/zh-cn/react/components/icon) 与 [`Indicator`](/zh-cn/react/components/indicator)，覆盖浅色功能面板（`data-theme="light"`）、深色 HUD 工具栏（`data-theme="dark"`）、未读提示与密集设置列表四类典型场景。当同排按钮指定统一宽度时，`line` 端接引导线会自动弹性吸收字数差，使右侧文案与圆章严格对齐。

::react-demo{demo="button/anatomy"}
::

```tsx
import {
  Button,
  CloseIcon,
  CreditIcon,
  Icon,
  Indicator,
} from "@outpost-ui/react";
import { ChevronsRight, UserX } from "lucide-react";

<Button line icon={<Icon icon={UserX} />} className="w-48">
  黑名单
</Button>

<Button
  size="sm"
  variant="secondary"
  line
  icon={<Icon icon={CloseIcon} />}
>
  删除邮件
</Button>

<Indicator offset="capsule">
  <Button icon={<Icon icon={CreditIcon} />}>收取信用</Button>
</Indicator>

<Button size="sm" halo={false} className="w-40 justify-between">
  <span>前往</span>
  <Icon icon={ChevronsRight} />
</Button>
```

## 尺寸与正圆图标按钮

胶囊尺寸（`sm` / `md` / `lg`）分别对应同高度的正圆图标尺寸（`icon-sm` / `icon` / `icon-lg`），可在同一工具栏中水平混排对齐。

::react-demo{demo="button/sizes"}
::

```tsx
import { Button, Icon, Indicator } from "@outpost-ui/react";
import { CircleHelp, Megaphone, Star } from "lucide-react";

<Button size="sm" line>小尺寸</Button>
<Button size="md" line>标准尺寸</Button>
<Button size="lg" line>大尺寸</Button>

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
```

## API

| 属性      | 类型                                                                 | 默认值                                       | 说明                                                                     |
| --------- | -------------------------------------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------ |
| `variant` | `"default"` \| `"primary"` \| `"secondary"` \| `"ghost"` \| `"link"` | `"default"`                                  | 表面极性与视觉层级（瓷白常规、信号黄强调、深灰战术、透明辅助、内联链接） |
| `size`    | `"sm"` \| `"md"` \| `"lg"` \| `"icon-sm"` \| `"icon"` \| `"icon-lg"` | `"md"`                                       | 胶囊高度与同规格正圆图标按钮尺寸                                         |
| `halo`    | `boolean`                                                            | 实体变体为 `true`，`ghost`/`link` 为 `false` | 是否展示胶囊外侧间隔 `2px` 的 `1px` 分离轮廓外环                         |
| `line`    | `boolean`                                                            | `false`                                      | 在标签左侧渲染两端带圆节点的自适应端接引导线（`•━━━━•`）                 |
| `icon`    | `ReactNode`                                                          | —                                            | 嵌入胶囊右端半圆同心位置的极性反转圆形图标徽章                           |
| `block`   | `boolean`                                                            | `false`                                      | 撑满父容器宽度                                                           |
| `asChild` | `boolean`                                                            | `false`                                      | 将样式与交互合并至单一子元素，不向非按钮宿主注入默认 `type`              |

其余属性透传给底层 `<button>`。纯图标尺寸（`icon-sm` / `icon` / `icon-lg`）请始终传入明确的 `aria-label`。
