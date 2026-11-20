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
import type { ComponentDemos, DemoLocale } from "@/demos";
import {
  CloseIcon,
  CreditIcon,
  DiamondIcon,
  Icon,
  type IconGlyph,
} from "./index";

type CatalogItem = {
  name: string;
  glyph: IconGlyph;
  keywords: Record<DemoLocale, string[]>;
};

const SEARCH_COPY = {
  "zh-cn": {
    placeholder: "输入语义词检索，如：黑名单、前往、信用、公告、筛选、close...",
    ariaLabel: "语义搜索图标",
  },
  en: {
    placeholder:
      "Search by semantic keyword, e.g. blacklist, forward, credit, notice, filter, close...",
    ariaLabel: "Search icons by semantic keyword",
  },
} as const;

const ICON_CATALOG: CatalogItem[] = [
  {
    name: "CloseIcon",
    glyph: CloseIcon,
    keywords: {
      "zh-cn": ["关闭", "取消", "叉", "断开"],
      en: ["close", "dismiss", "cancel", "x"],
    },
  },
  {
    name: "CreditIcon",
    glyph: CreditIcon,
    keywords: {
      "zh-cn": ["信用", "货币", "收取", "奖励"],
      en: ["credit", "currency", "claim", "reward"],
    },
  },
  {
    name: "DiamondIcon",
    glyph: DiamondIcon,
    keywords: {
      "zh-cn": ["菱形", "节点", "标记", "提示"],
      en: ["diamond", "node", "marker", "alert"],
    },
  },
  {
    name: "UserX",
    glyph: UserX,
    keywords: {
      "zh-cn": ["黑名单", "屏蔽", "拉黑", "用户"],
      en: ["blacklist", "ban", "block", "user"],
    },
  },
  {
    name: "Menu",
    glyph: Menu,
    keywords: {
      "zh-cn": ["菜单", "列表", "好友申请", "更多"],
      en: ["menu", "list", "requests", "more"],
    },
  },
  {
    name: "ChevronsRight",
    glyph: ChevronsRight,
    keywords: {
      "zh-cn": ["前往", "跳转", "快进", "箭头"],
      en: ["forward", "configure", "go", "chevron"],
    },
  },
  {
    name: "Star",
    glyph: Star,
    keywords: {
      "zh-cn": ["收藏", "星标", "重要", "标记"],
      en: ["favorite", "star", "bookmark"],
    },
  },
  {
    name: "CircleHelp",
    glyph: CircleHelp,
    keywords: {
      "zh-cn": ["帮助", "说明", "规则", "问号"],
      en: ["help", "rules", "info", "question"],
    },
  },
  {
    name: "Megaphone",
    glyph: Megaphone,
    keywords: {
      "zh-cn": ["公告", "通知", "广播", "消息"],
      en: ["announcement", "notice", "broadcast"],
    },
  },
  {
    name: "Settings",
    glyph: Settings,
    keywords: {
      "zh-cn": ["设置", "系统", "齿轮", "操控"],
      en: ["settings", "gear", "config", "system"],
    },
  },
  {
    name: "Wrench",
    glyph: Wrench,
    keywords: {
      "zh-cn": ["维护", "修复", "工具", "客服"],
      en: ["support", "wrench", "repair", "tool"],
    },
  },
  {
    name: "Filter",
    glyph: Filter,
    keywords: {
      "zh-cn": ["筛选", "过滤", "漏斗", "条件"],
      en: ["filter", "funnel", "criteria"],
    },
  },
  {
    name: "ArrowDownWideNarrow",
    glyph: ArrowDownWideNarrow,
    keywords: {
      "zh-cn": ["排序", "降序", "顺序", "排列"],
      en: ["sort", "descending", "order"],
    },
  },
  {
    name: "Scan",
    glyph: Scan,
    keywords: {
      "zh-cn": ["扫描", "聚焦", "识别", "取景"],
      en: ["scan", "focus", "detect"],
    },
  },
  {
    name: "Trash2",
    glyph: Trash2,
    keywords: {
      "zh-cn": ["删除", "清空", "邮件", "移除"],
      en: ["delete", "trash", "remove"],
    },
  },
  {
    name: "Check",
    glyph: Check,
    keywords: {
      "zh-cn": ["完成", "选中", "确认", "勾"],
      en: ["check", "done", "selected"],
    },
  },
  {
    name: "X",
    glyph: X,
    keywords: {
      "zh-cn": ["关闭", "删除", "清除"],
      en: ["close", "clear", "x"],
    },
  },
];

function SemanticIconSearchDemo({ locale }: { locale: DemoLocale }) {
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();
  const t = SEARCH_COPY[locale];

  const filtered = normalized
    ? ICON_CATALOG.filter((item) => {
        const allKeywords = [...item.keywords["zh-cn"], ...item.keywords.en];
        return (
          item.name.toLowerCase().includes(normalized) ||
          allKeywords.some((kw) => kw.toLowerCase().includes(normalized))
        );
      })
    : ICON_CATALOG;

  return (
    <div className="flex flex-col gap-4">
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={t.placeholder}
        aria-label={t.ariaLabel}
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
                {item.keywords[locale].slice(0, 3).join(" · ")}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default {
  sizes: () => (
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
  ),
  search: ({ locale = "zh-cn" }) => <SemanticIconSearchDemo locale={locale} />,
} satisfies ComponentDemos;
