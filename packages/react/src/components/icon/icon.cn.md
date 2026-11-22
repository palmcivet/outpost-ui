---
title: Icon
description: 统一尺寸、色彩语气与无障碍语义的图标原语，集成社区图标库与内置工业几何符号。
---

## 尺寸与语气

::tabs
  :::tabs-item{icon="i-lucide-eye" label="预览"}
    ::::react-demo{demo="icon/sizes"}
    ::::
  :::

  :::tabs-item{icon="i-lucide-code" label="代码"}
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

## 常用图标与语义检索

::tabs
  :::tabs-item{icon="i-lucide-eye" label="预览"}
    ::::react-demo{demo="icon/search"}
    ::::
  :::

  :::tabs-item{icon="i-lucide-code" label="代码"}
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
      { name: "CloseIcon", glyph: CloseIcon, keywords: ["关闭", "取消", "叉", "断开"] },
      { name: "CreditIcon", glyph: CreditIcon, keywords: ["信用", "货币", "收取", "奖励"] },
      { name: "DiamondIcon", glyph: DiamondIcon, keywords: ["菱形", "节点", "标记", "提示"] },
      { name: "UserX", glyph: UserX, keywords: ["黑名单", "屏蔽", "拉黑", "用户"] },
      { name: "Menu", glyph: Menu, keywords: ["菜单", "列表", "好友申请", "更多"] },
      { name: "ChevronsRight", glyph: ChevronsRight, keywords: ["前往", "跳转", "快进", "箭头"] },
      { name: "Star", glyph: Star, keywords: ["收藏", "星标", "重要", "标记"] },
      { name: "CircleHelp", glyph: CircleHelp, keywords: ["帮助", "说明", "规则", "问号"] },
      { name: "Megaphone", glyph: Megaphone, keywords: ["公告", "通知", "广播", "消息"] },
      { name: "Settings", glyph: Settings, keywords: ["设置", "系统", "齿轮", "操控"] },
      { name: "Wrench", glyph: Wrench, keywords: ["维护", "修复", "工具", "客服"] },
      { name: "Filter", glyph: Filter, keywords: ["筛选", "过滤", "漏斗", "条件"] },
      { name: "ArrowDownWideNarrow", glyph: ArrowDownWideNarrow, keywords: ["排序", "降序", "顺序", "排列"] },
      { name: "Scan", glyph: Scan, keywords: ["扫描", "聚焦", "识别", "取景"] },
      { name: "Trash2", glyph: Trash2, keywords: ["删除", "清空", "邮件", "移除"] },
      { name: "Check", glyph: Check, keywords: ["完成", "选中", "确认", "勾"] },
      { name: "X", glyph: X, keywords: ["关闭", "删除", "清除"] },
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
            placeholder="输入语义词检索，如：黑名单、前往、信用、公告、筛选、close..."
            aria-label="语义搜索图标"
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
  传入 `lucide-react` 图标或组件库内置工业几何符号组件（`CloseIcon`、`CreditIcon`、`DiamondIcon`）。
  :::

  :::field{name="size" type='"xs" | "sm" | "md" | "lg" | "xl"'}
  默认 `"md"`。控制图标像素尺寸阶梯（`12px` 至 `24px`）。
  :::

  :::field{name="tone" type='"current" | "fg" | "muted" | "accent" | "notify"'}
  默认 `"current"`。绑定颜色语义，默认跟随父元素 `currentColor` 自动适配表面极性。
  :::

  :::field{name="label" type="string"}
  可读无障碍名称；省略时默认标记 `aria-hidden="true"` 作为纯装饰图形处理。
  :::

  :::field{name="asChild" type="boolean"}
  默认 `false`。将尺寸与无障碍属性合并至单一自定义 `<svg>` 子节点。
  :::
::

::tip
当图标嵌套在已包含可见文案的 `Button` 或菜单项中时，保持 `label` 留空即可避免读屏软件重复播报。
::
