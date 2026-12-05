---
title: Button
description: Capsule action button with detached halo rings, flexible terminal-node connector lines, and polarity-inverted concentric icon discs.
scope: atomic
---

## Variants

::tabs
:::tabs-item{icon="i-lucide-eye" label="Preview"}
::::react-demo{demo="button/variants"}
::::
:::

:::tabs-item{icon="i-lucide-code" label="Code"}

```tsx [ButtonVariantsDemo.tsx]
import { Button } from "@outpost-ui/react";

export function ButtonVariantsDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Default</Button>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button variant="secondary" disabled>
        Disabled
      </Button>
    </div>
  );
}
```
:::
::

## Anatomy & Composition

When sibling buttons share a fixed width, `line` stretches automatically so trailing labels and [`Icon`](/en/react/components/icon) discs stay aligned. Wrap with [`Indicator`](/en/react/components/indicator) to attach unread diamond markers.

::tabs
:::tabs-item{icon="i-lucide-eye" label="Preview"}
::::react-demo{demo="button/anatomy"}
::::
:::

:::tabs-item{icon="i-lucide-code" label="Code"}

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
          Blacklist
        </Button>
        <Button line icon={<Icon icon={Menu} />} className="w-48">
          Friend Requests
        </Button>
      </div>

      <div
        data-theme="dark"
        className="flex flex-wrap items-center justify-between gap-3 rounded-op-md border border-op-border bg-op-hud p-4 text-op-hud-fg"
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm" line>
            Claim All
          </Button>
          <Button size="sm" variant="secondary" line>
            Delete Read
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="icon-sm" variant="primary" aria-label="Favorite mail">
            <Icon icon={Star} fill="currentColor" />
          </Button>
          <Button
            size="sm"
            variant="secondary"
            line
            icon={<Icon icon={CloseIcon} />}
            className="w-40"
          >
            Delete Mail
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
              {unread ? "Claim Credits" : "Claimed (click to reset)"}
            </Button>
          </Indicator>
          <Button size="icon" aria-label="Credit rules">
            <Icon icon={CircleHelp} />
          </Button>
        </div>
      </div>

      <div
        data-theme="dark"
        className="flex flex-wrap items-center justify-between gap-4 rounded-op-md border border-op-border bg-op-hud px-4 py-3 text-op-hud-fg"
      >
        <span className="text-sm font-medium">Keybindings</span>
        <Button size="sm" halo={false} className="w-40 justify-between">
          <span>Configure</span>
          <Icon icon={ChevronsRight} />
        </Button>
      </div>
    </div>
  );
}
```
:::
::

## Sizes

`sm` / `md` / `lg` heights match `icon-sm` / `icon` / `icon-lg` circular buttons 1-to-1.

::tabs
:::tabs-item{icon="i-lucide-eye" label="Preview"}
::::react-demo{demo="button/sizes"}
::::
:::

:::tabs-item{icon="i-lucide-code" label="Code"}

```tsx [ButtonSizesDemo.tsx]
import { Button, CloseIcon, Icon, Indicator } from "@outpost-ui/react";
import { ChevronsRight, CircleHelp, Megaphone, Menu, Star } from "lucide-react";

export function ButtonSizesDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm" line>
          Small
        </Button>
        <Button size="md" line>
          Medium
        </Button>
        <Button size="lg" line>
          Large
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm" icon={<Icon icon={ChevronsRight} />}>
          Configure
        </Button>
        <Button size="md" icon={<Icon icon={Menu} />}>
          Friend Requests
        </Button>
        <Button size="lg" variant="secondary" icon={<Icon icon={CloseIcon} />}>
          Delete Mail
        </Button>
        <Button size="icon-sm" variant="primary" aria-label="Favorite">
          <Icon icon={Star} fill="currentColor" />
        </Button>
        <Button size="icon" aria-label="Help">
          <Icon icon={CircleHelp} />
        </Button>
        <Indicator offset="circular">
          <Button size="icon-lg" variant="secondary" aria-label="Announcements">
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
Defaults to `"default"`. `"default"` / `"primary"` / `"secondary"` reproduce in-game capsule surfaces; `"ghost"` fits compact toolbars; `"link"` keeps inline flow with auto height, weight `400`, and `0.125rem` inline padding.
:::

:::field{name="size" type='"sm" | "md" | "lg" | "icon-sm" | "icon" | "icon-lg"'}
Defaults to `"md"`. Capsule height or height-matched circular icon size.
:::

:::field{name="halo" type="boolean"}
Defaults to `true` for filled variants and `false` for `ghost` / `link`. Toggles the `1px` outer ring across a `2px` gap.
:::

:::field{name="line" type="boolean"}
Defaults to `false`. Renders the flexible left connector line (`•━━━━•`).
:::

:::field{name="icon" type="ReactNode"}
Polarity-inverted circular icon disc concentrically inset in the right cap.
:::

:::field{name="block" type="boolean"}
Defaults to `false`. Stretches to fill the parent width.
:::

:::field{name="asChild" type="boolean"}
Defaults to `false`. Merges props onto a single child element without injecting `type="button"`.
:::
::

::note
Pass an explicit `aria-label` when using `icon-sm`, `icon`, or `icon-lg`.
::
