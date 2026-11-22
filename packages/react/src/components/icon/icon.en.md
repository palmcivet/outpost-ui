---
title: Icon
description: Unified SVG icon primitive normalizing dimensions, semantic tones, and accessibility across community icon libraries and built-in industrial glyphs.
---

## Sizes & Tones

::tabs
  :::tabs-item{icon="i-lucide-eye" label="Preview"}
    ::::react-demo{demo="icon/sizes"}
    ::::
  :::

  :::tabs-item{icon="i-lucide-code" label="Code"}
    ```tsx [IconSizesDemo.tsx]
    import {
      CloseIcon,
      CreditIcon,
      DiamondIcon,
      Icon,
    } from "@outpost-ui/react";
    import { Settings } from "lucide-react";

    export function IconSizesDemo() {
      return (
        <div className="flex flex-wrap items-center gap-3">
          <Icon icon={Settings} size="xs" />
          <Icon icon={Settings} size="sm" />
          <Icon icon={Settings} size="md" />
          <Icon icon={Settings} size="lg" />
          <Icon icon={Settings} size="xl" />
          <Icon icon={CloseIcon} size="lg" tone="muted" />
          <Icon icon={CreditIcon} size="lg" tone="fg" />
          <Icon icon={DiamondIcon} size="lg" tone="notify" />
        </div>
      );
    }
    ```
  :::
::

## Common Icons & Semantic Search

::tabs
  :::tabs-item{icon="i-lucide-eye" label="Preview"}
    ::::react-demo{demo="icon/search"}
    ::::
  :::

  :::tabs-item{icon="i-lucide-code" label="Code"}
    ```tsx [IconSearchDemo.tsx]
    import {
      CloseIcon,
      CreditIcon,
      DiamondIcon,
      Icon,
      type IconGlyph,
    } from "@outpost-ui/react";
    import {
      ArrowDownWideNarrow,
      Check,
      ChevronsRight,
      CircleHelp,
      Filter,
      Megaphone,
      Menu,
      Scan,
      Settings,
      Star,
      Trash2,
      UserX,
      Wrench,
      X,
    } from "lucide-react";
    import { useState } from "react";

    const ICON_CATALOG: { name: string; glyph: IconGlyph; keywords: string[] }[] = [
      { name: "CloseIcon", glyph: CloseIcon, keywords: ["close", "dismiss", "cancel", "x"] },
      { name: "CreditIcon", glyph: CreditIcon, keywords: ["credit", "currency", "claim", "reward"] },
      { name: "DiamondIcon", glyph: DiamondIcon, keywords: ["diamond", "node", "marker", "alert"] },
      { name: "UserX", glyph: UserX, keywords: ["blacklist", "ban", "block", "user"] },
      { name: "Menu", glyph: Menu, keywords: ["menu", "list", "requests", "more"] },
      { name: "ChevronsRight", glyph: ChevronsRight, keywords: ["forward", "configure", "go", "chevron"] },
      { name: "Star", glyph: Star, keywords: ["favorite", "star", "bookmark"] },
      { name: "CircleHelp", glyph: CircleHelp, keywords: ["help", "rules", "info", "question"] },
      { name: "Megaphone", glyph: Megaphone, keywords: ["announcement", "notice", "broadcast"] },
      { name: "Settings", glyph: Settings, keywords: ["settings", "gear", "config", "system"] },
      { name: "Wrench", glyph: Wrench, keywords: ["support", "wrench", "repair", "tool"] },
      { name: "Filter", glyph: Filter, keywords: ["filter", "funnel", "criteria"] },
      { name: "ArrowDownWideNarrow", glyph: ArrowDownWideNarrow, keywords: ["sort", "descending", "order"] },
      { name: "Scan", glyph: Scan, keywords: ["scan", "focus", "detect"] },
      { name: "Trash2", glyph: Trash2, keywords: ["delete", "trash", "remove"] },
      { name: "Check", glyph: Check, keywords: ["check", "done", "selected"] },
      { name: "X", glyph: X, keywords: ["close", "clear", "x"] },
    ];

    export function IconSearchDemo() {
      const [query, setQuery] = useState("");
      const normalized = query.trim().toLowerCase();

      const filtered = normalized
        ? ICON_CATALOG.filter(
            (item) =>
              item.name.toLowerCase().includes(normalized) ||
              item.keywords.some((kw) => kw.toLowerCase().includes(normalized)),
          )
        : ICON_CATALOG;

      return (
        <div className="flex flex-col gap-4">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by semantic keyword, e.g. blacklist, forward, credit, notice, filter, close..."
            aria-label="Search icons by semantic keyword"
            className="h-9 w-full rounded-op-md border border-op-border bg-op-surface px-3 text-sm text-op-fg placeholder:text-op-fg-muted outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-op-focus"
          />
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {filtered.map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-2.5 rounded-op-md border border-op-border bg-op-surface px-3 py-2 text-op-fg"
              >
                <Icon icon={item.glyph} size="lg" />
                <div className="min-w-0 flex-1">
                  <div className="truncate font-op-mono text-xs font-medium">
                    {item.name}
                  </div>
                  <div className="truncate text-xs text-op-fg-muted">
                    {item.keywords.slice(0, 3).join(" · ")}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }
    ```
  :::
::

## API

::field-group
  :::field{name="icon" type="ComponentType<SVGProps<SVGSVGElement>>"}
  Community (`lucide-react`) or built-in industrial SVG glyph component (`CloseIcon`, `CreditIcon`, `DiamondIcon`).
  :::

  :::field{name="size" type='"xs" | "sm" | "md" | "lg" | "xl"'}
  Defaults to `"md"`. Controls the icon size scale (`12px` to `24px`).
  :::

  :::field{name="tone" type='"current" | "fg" | "muted" | "accent" | "notify"'}
  Defaults to `"current"`. Semantic color binding; inherits parent `currentColor` by default.
  :::

  :::field{name="label" type="string"}
  Accessible name; when omitted, `aria-hidden="true"` is applied automatically for decorative rendering.
  :::

  :::field{name="asChild" type="boolean"}
  Defaults to `false`. Merges size and accessibility attributes onto a single custom `<svg>` child.
  :::
::

::tip
Leave `label` omitted when an icon sits beside visible button or menu text so screen readers do not announce duplicate labels.
::
