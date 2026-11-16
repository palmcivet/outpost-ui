---

title: Button
description: 触发操作的基础按钮。
---

基础按钮组件。当前只打通结构与交互，视觉皮肤待设计规范确定后补齐。

## 变体

::react-demo{demo="button/variants"}
::

```tsx
import { Button } from "@endui/react";

<Button>Default</Button>
<Button variant="primary">Primary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>
```

## 尺寸

::react-demo{demo="button/sizes"}
::

```tsx
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
<Button size="icon" aria-label="Icon">+</Button>
```

## API

| 属性      | 类型                                        | 默认值    | 说明                         |
| --------- | ------------------------------------------- | --------- | ---------------------------- |
| `variant` | `default` \| `primary` \| `ghost` \| `link` | `default` | 视觉变体                     |
| `size`    | `sm` \| `md` \| `lg` \| `icon`              | `md`      | 尺寸                         |
| `block`   | `boolean`                                   | `false`   | 撑满父容器宽度               |
| `asChild` | `boolean`                                   | `false`   | 以子元素渲染，融合样式与行为 |

其余属性透传给底层 `<button>`。`asChild` 模式下默认不注入 `type`，便于渲染为 `<a>`。
