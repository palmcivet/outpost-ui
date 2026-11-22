---
title: Indicator
description: 基于 45° 同心信号橙菱形与扩散雷达波纹的未读/待办状态提示组件。
---

## 变体与内联模式

::tabs
  :::tabs-item{icon="i-lucide-eye" label="预览"}
    ::::react-demo{demo="indicator/variants"}
    ::::
  :::

  :::tabs-item{icon="i-lucide-code" label="代码"}
    ```tsx [IndicatorVariantsDemo.tsx]
    import { Indicator } from "@outpost-ui/react";

    export function IndicatorVariantsDemo() {
      return (
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-op-md border border-op-border bg-op-surface px-3 py-2 text-sm">
            <Indicator />
            <span>未读提示（脉冲）</span>
          </div>
          <div className="flex items-center gap-2 rounded-op-md border border-op-border bg-op-surface px-3 py-2 text-sm">
            <Indicator pulse={false} />
            <span>静态双层菱形</span>
          </div>
          <div className="flex items-center gap-2 rounded-op-md border border-op-border bg-op-surface px-3 py-2 text-sm">
            <Indicator variant="accent" />
            <span>信号黄焦点提示</span>
          </div>
          <div className="flex items-center gap-2 rounded-op-md border border-op-border bg-op-surface px-3 py-2 text-sm">
            <Indicator variant="muted" pulse={false} />
            <span>已读静默态</span>
          </div>
        </div>
      );
    }
    ```
  :::
::

## 包裹挂载（胶囊按钮与侧栏圆钮）

针对不同轮廓宿主提供 `offset` 几何预设：`capsule` 适配全圆角胶囊右肩（如「收取信用」），`circular` 贴合正圆按钮 `45°` 切线（如侧边导航「公告」）。点击下方按钮可体验未读角标的动态清除与恢复。

::tabs
  :::tabs-item{icon="i-lucide-eye" label="预览"}
    ::::react-demo{demo="indicator/attachments"}
    ::::
  :::

  :::tabs-item{icon="i-lucide-code" label="代码"}
    ```tsx [IndicatorAttachmentsDemo.tsx]
    import { Button, CreditIcon, Icon, Indicator } from "@outpost-ui/react";
    import { Megaphone, Settings, Wrench } from "lucide-react";
    import { useState } from "react";

    export function IndicatorAttachmentsDemo() {
      const [creditUnread, setCreditUnread] = useState(true);
      const [noticeUnread, setNoticeUnread] = useState(true);

      return (
        <div className="flex flex-wrap items-center gap-8">
          <Indicator show={creditUnread} offset="capsule">
            <Button
              icon={<Icon icon={CreditIcon} />}
              onClick={() => setCreditUnread((prev) => !prev)}
            >
              {creditUnread ? "收取信用" : "信用已领（点击恢复提示）"}
            </Button>
          </Indicator>

          <div className="flex flex-col items-end gap-3">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium tracking-widest">公告</span>
              <Indicator
                show={noticeUnread}
                offset="circular"
                label="有未读公告"
              >
                <Button
                  size="icon"
                  variant="secondary"
                  aria-label="查看公告"
                  onClick={() => setNoticeUnread((prev) => !prev)}
                >
                  <Icon icon={Megaphone} />
                </Button>
              </Indicator>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium tracking-widest">设置</span>
              <Button size="icon" variant="secondary" aria-label="系统设置">
                <Icon icon={Settings} />
              </Button>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium tracking-widest">客服</span>
              <Button size="icon" variant="secondary" aria-label="客户服务">
                <Icon icon={Wrench} />
              </Button>
            </div>
          </div>
        </div>
      );
    }
    ```
  :::
::

## API

::field-group
  :::field{name="variant" type='"default" | "accent" | "muted"'}
  默认 `"default"`。控制菱形色彩语气（信号橙、信号黄、静默灰）。
  :::

  :::field{name="size" type='"sm" | "md" | "lg"'}
  默认 `"md"`。控制实心菱形核心几何尺寸。
  :::

  :::field{name="placement" type='"top-right" | "top-left" | "bottom-right" | "bottom-left"'}
  默认 `"top-right"`。包裹子元素时的角落挂载方位。
  :::

  :::field{name="offset" type='"default" | "capsule" | "circular"'}
  默认 `"default"`。针对小圆角矩形、胶囊按钮与正圆按钮校准的锚点偏移预设。
  :::

  :::field{name="show" type="boolean"}
  默认 `true`。控制提示角标显隐；包裹模式下切换为 `false` 仅隐藏角标自身，不会卸载子元素。
  :::

  :::field{name="pulse" type="boolean"}
  默认 `true`。是否播放向外扩散渐隐的同心菱形雷达波纹（自动遵循系统 `prefers-reduced-motion` 偏好）。
  :::

  :::field{name="label" type="string"}
  读屏状态播报文本；传入时自动标记 `role="status"`。
  :::
::
