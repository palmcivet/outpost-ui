---
title: Button
description: Capsule action button featuring detached halo rings, flexible terminal-node connector lines, and polarity-inverted concentric icon discs.
---

## Variants

Demo stages respond automatically to the site's light and dark color modes, verifying contrast across both light panels and dark HUD canvases.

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

Combine `line`, `icon`, and `halo` with [`Icon`](/en/react/components/icon) and [`Indicator`](/en/react/components/indicator) across light modal panels (`data-theme="light"`), dark HUD toolbars (`data-theme="dark"`), unread notification prompts, and compact settings rows. When adjacent buttons share an explicit width, the `line` connector flexes automatically to absorb label length differences so trailing labels and circular badges align cleanly.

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
        <div className="flex flex-col gap-5">
          <div
            data-theme="light"
            className="rounded-op-md border border-op-border bg-op-panel p-4 text-op-panel-fg"
          >
            <div className="mb-3 text-xs font-medium opacity-75">
              Light Panel · Connector Line & Concentric Icon Disc
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Button line icon={<Icon icon={UserX} />} className="w-48">
                Blacklist
              </Button>
              <Button line icon={<Icon icon={Menu} />} className="w-48">
                Friend Requests
              </Button>
            </div>
          </div>

          <div
            data-theme="dark"
            className="rounded-op-md border border-op-border bg-op-hud p-4 text-op-hud-fg"
          >
            <div className="mb-3 text-xs font-medium opacity-70">
              Dark HUD Toolbar · Polarity Inversion & Circular Accent
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm" line>
                  Claim All
                </Button>
                <Button size="sm" variant="secondary" line>
                  Delete Read
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  size="icon-sm"
                  variant="primary"
                  aria-label="Favorite mail"
                >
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
          </div>

          <div
            data-theme="light"
            className="rounded-op-md border border-op-border bg-op-panel p-4 text-op-panel-fg"
          >
            <div className="mb-3 text-xs font-medium opacity-75">
              Paired with Indicator Diamond Marker (click button to toggle)
            </div>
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

## Sizes & Circular Icon Buttons

Capsule heights (`sm` / `md` / `lg`) pair directly with height-matched circular icon buttons (`icon-sm` / `icon` / `icon-lg`) for aligned horizontal toolbars.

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
            <Button
              size="lg"
              variant="secondary"
              icon={<Icon icon={CloseIcon} />}
            >
              Delete Mail
            </Button>
            <Button size="icon-sm" variant="primary" aria-label="Favorite">
              <Icon icon={Star} fill="currentColor" />
            </Button>
            <Button size="icon" aria-label="Help">
              <Icon icon={CircleHelp} />
            </Button>
            <Indicator offset="circular">
              <Button
                size="icon-lg"
                variant="secondary"
                aria-label="Announcements"
              >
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
  Defaults to `"default"`. Controls surface polarity and visual hierarchy (porcelain light, signal yellow, tactical dark, ghost, link).
  :::

  :::field{name="size" type='"sm" | "md" | "lg" | "icon-sm" | "icon" | "icon-lg"'}
  Defaults to `"md"`. Capsule height or height-matched circular icon button dimensions.
  :::

  :::field{name="halo" type="boolean"}
  Defaults to `true` for filled variants (`default` / `primary` / `secondary`) and `false` for `ghost` / `link`. Toggles the detached `1px` outer contour ring separated by a `2px` transparent gap.
  :::

  :::field{name="line" type="boolean"}
  Defaults to `false`. Renders the flexible left terminal-node connector line (`•━━━━•`).
  :::

  :::field{name="icon" type="ReactNode"}
  Polarity-inverted circular icon disc concentrically inset into the right capsule cap.
  :::

  :::field{name="block" type="boolean"}
  Defaults to `false`. Stretches to fill the parent container width.
  :::

  :::field{name="asChild" type="boolean"}
  Defaults to `false`. Merges props and styles onto a single child element without injecting `type="button"` onto non-button hosts.
  :::
::

::note
All standard `<button>` attributes are forwarded. Always pass an explicit `aria-label` when using icon-only sizes (`icon-sm`, `icon`, `icon-lg`).
::
