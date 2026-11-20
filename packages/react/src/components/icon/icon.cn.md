---

title: Icon
description: 统一尺寸、色彩语气与无障碍语义的图标原语，集成社区图标库与内置工业几何符号。
---

## 尺寸与语气

::react-demo{demo="icon/sizes"}
::

```tsx
import {
  CloseIcon,
  CreditIcon,
  DiamondIcon,
  Icon,
} from "@outpost-ui/react";
import { Settings } from "lucide-react";

<Icon icon={Settings} size="xs" />
<Icon icon={Settings} size="md" />
<Icon icon={Settings} size="xl" />

<Icon icon={CloseIcon} size="lg" tone="muted" />
<Icon icon={CreditIcon} size="lg" tone="fg" />
<Icon icon={DiamondIcon} size="lg" tone="notify" />
```

## 常用图标与语义检索

::react-demo{demo="icon/search"}
::

## API

| 属性      | 类型                                                           | 默认值      | 说明                                                         |
| --------- | -------------------------------------------------------------- | ----------- | ------------------------------------------------------------ |
| `icon`    | `ComponentType<SVGProps<SVGSVGElement>>`                       | —           | 传入 `lucide-react` 或组件库内置符号组件                     |
| `size`    | `"xs"` \| `"sm"` \| `"md"` \| `"lg"` \| `"xl"`                 | `"md"`      | 图标尺寸阶梯（`12px` 至 `24px`）                             |
| `tone`    | `"current"` \| `"fg"` \| `"muted"` \| `"accent"` \| `"notify"` | `"current"` | 颜色语义，默认跟随父元素 `currentColor`                      |
| `label`   | `string`                                                       | —           | 无障碍名称；省略时默认标记 `aria-hidden="true"` 作为装饰图标 |
| `asChild` | `boolean`                                                      | `false`     | 将尺寸与语义属性合并至单一自定义 `<svg>` 子节点              |
