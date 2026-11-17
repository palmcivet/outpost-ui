---

title: Indicator
description: 复刻终末地 45° 同心信号橙菱形与扩散雷达波纹的未读/待办提示组件。
---

复刻《明日方舟：终末地》界面中的 `45°` 同心菱形未读与状态提示组件。既可作为内联状态点独立展示，也可包裹任意按钮、圆形图标钮、页签或卡片锚定在四角，并支持点击清除时保持子元素不卸载。

## 变体与内联模式

::react-demo{demo="indicator/variants"}
::

```tsx
import { Indicator } from "@endui/react";

<Indicator />
<Indicator pulse={false} />
<Indicator variant="accent" />
<Indicator variant="muted" pulse={false} />
```

## 包裹挂载（胶囊按钮与侧栏圆钮）

针对不同轮廓宿主提供 `offset` 几何预设：`capsule` 适配全圆角胶囊右肩（如「收取信用」），`circular` 贴合正圆按钮 `45°` 切线（如侧边导航「公告」）。点击下方按钮可体验未读角标的动态清除与恢复。

::react-demo{demo="indicator/attachments"}
::

```tsx
import { Button, EndfieldCreditIcon, Icon, Indicator } from "@endui/react";
import { Megaphone } from "lucide-react";

<Indicator offset="capsule">
  <Button icon={<Icon icon={EndfieldCreditIcon} />}>收取信用</Button>
</Indicator>

<Indicator offset="circular" label="有未读公告">
  <Button size="icon" variant="secondary" aria-label="查看公告">
    <Icon icon={Megaphone} />
  </Button>
</Indicator>
```

## API

| 属性        | 类型                                                                 | 默认值        | 说明                                                       |
| ----------- | -------------------------------------------------------------------- | ------------- | ---------------------------------------------------------- |
| `variant`   | `"default"` \| `"accent"` \| `"muted"`                               | `"default"`   | 色彩语气（信号橙、信号黄、静默灰）                         |
| `size`      | `"sm"` \| `"md"` \| `"lg"`                                           | `"md"`        | 实心菱形核心尺寸                                           |
| `placement` | `"top-right"` \| `"top-left"` \| `"bottom-right"` \| `"bottom-left"` | `"top-right"` | 包裹子元素时的挂载角落                                     |
| `offset`    | `"default"` \| `"capsule"` \| `"circular"`                           | `"default"`   | 针对矩形、胶囊按钮与正圆按钮的锚点偏移校准                 |
| `show`      | `boolean`                                                            | `true`        | 控制提示角标显隐；包裹模式下隐藏不会卸载子元素             |
| `pulse`     | `boolean`                                                            | `true`        | 是否播放向外扩散渐隐的同心菱形雷达波纹（遵循减少动态偏好） |
| `label`     | `string`                                                             | —             | 读屏状态播报文本；传入时自动标记 `role="status"`           |
