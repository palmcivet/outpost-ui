---
title: Indicator
description: 45° concentric signal-orange diamond notification and status indicator with radar pulse wave.
---

## Variants & Inline Mode

::tabs
  :::tabs-item{icon="i-lucide-eye" label="Preview"}
    ::::react-demo{demo="indicator/variants"}
    ::::
  :::

  :::tabs-item{icon="i-lucide-code" label="Code"}
    ```tsx [IndicatorVariantsDemo.tsx]
    import { Indicator } from "@outpost-ui/react";

    export function IndicatorVariantsDemo() {
      return (
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-op-md border border-op-border bg-op-surface px-3 py-2 text-sm">
            <Indicator />
            <span>Unread marker (pulse)</span>
          </div>
          <div className="flex items-center gap-2 rounded-op-md border border-op-border bg-op-surface px-3 py-2 text-sm">
            <Indicator pulse={false} />
            <span>Static double diamond</span>
          </div>
          <div className="flex items-center gap-2 rounded-op-md border border-op-border bg-op-surface px-3 py-2 text-sm">
            <Indicator variant="accent" />
            <span>Signal yellow accent</span>
          </div>
          <div className="flex items-center gap-2 rounded-op-md border border-op-border bg-op-surface px-3 py-2 text-sm">
            <Indicator variant="muted" pulse={false} />
            <span>Muted read state</span>
          </div>
        </div>
      );
    }
    ```
  :::
::

## Wrapping Capsule & Circular Controls

Dedicated `offset` geometry presets align the diamond marker cleanly to different host silhouettes: `capsule` settles onto the upper-right shoulder of stadium buttons, while `circular` hugs the `45°` tangent of round `size="icon"` buttons. Click the buttons below to toggle unread markers dynamically.

::tabs
  :::tabs-item{icon="i-lucide-eye" label="Preview"}
    ::::react-demo{demo="indicator/attachments"}
    ::::
  :::

  :::tabs-item{icon="i-lucide-code" label="Code"}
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
              {creditUnread ? "Claim Credits" : "Credits Claimed (click to restore)"}
            </Button>
          </Indicator>

          <div className="flex flex-col items-end gap-3">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium tracking-wide">Notices</span>
              <Indicator
                show={noticeUnread}
                offset="circular"
                label="Unread announcements"
              >
                <Button
                  size="icon"
                  variant="secondary"
                  aria-label="View announcements"
                  onClick={() => setNoticeUnread((prev) => !prev)}
                >
                  <Icon icon={Megaphone} />
                </Button>
              </Indicator>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium tracking-wide">Settings</span>
              <Button size="icon" variant="secondary" aria-label="System settings">
                <Icon icon={Settings} />
              </Button>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium tracking-wide">Support</span>
              <Button size="icon" variant="secondary" aria-label="Customer support">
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
  Defaults to `"default"`. Color tone (signal orange, signal yellow, muted gray).
  :::

  :::field{name="size" type='"sm" | "md" | "lg"'}
  Defaults to `"md"`. Solid diamond core dimensions.
  :::

  :::field{name="placement" type='"top-right" | "top-left" | "bottom-right" | "bottom-left"'}
  Defaults to `"top-right"`. Corner anchor when wrapping a child element.
  :::

  :::field{name="offset" type='"default" | "capsule" | "circular"'}
  Defaults to `"default"`. Anchor offset preset calibrated for rectangular, capsule, or circular hosts.
  :::

  :::field{name="show" type="boolean"}
  Defaults to `true`. Controls marker visibility without unmounting wrapped children.
  :::

  :::field{name="pulse" type="boolean"}
  Defaults to `true`. Emits the expanding concentric diamond radar wave (`prefers-reduced-motion` safe).
  :::

  :::field{name="label" type="string"}
  Screen-reader status announcement (`role="status"`).
  :::
::
