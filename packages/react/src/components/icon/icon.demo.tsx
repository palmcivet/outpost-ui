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
import {
  EndfieldCloseIcon,
  EndfieldCreditIcon,
  EndfieldDiamondIcon,
  Icon,
  type IconGlyph,
} from "./index";

type CatalogItem = {
  name: string;
  glyph: IconGlyph;
  source: "endfield" | "lucide";
  keywords: string[];
};

const ICON_CATALOG: CatalogItem[] = [
  {
    name: "EndfieldCloseIcon",
    glyph: EndfieldCloseIcon,
    source: "endfield",
    keywords: ["关闭", "取消", "叉", "断开", "close", "dismiss", "x"],
  },
  {
    name: "EndfieldCreditIcon",
    glyph: EndfieldCreditIcon,
    source: "endfield",
    keywords: ["信用", "货币", "收取", "奖励", "credit", "currency"],
  },
  {
    name: "EndfieldDiamondIcon",
    glyph: EndfieldDiamondIcon,
    source: "endfield",
    keywords: ["菱形", "节点", "标记", "提示", "diamond", "node"],
  },
  {
    name: "UserX",
    glyph: UserX,
    source: "lucide",
    keywords: ["黑名单", "屏蔽", "拉黑", "用户", "blacklist", "ban", "user"],
  },
  {
    name: "Menu",
    glyph: Menu,
    source: "lucide",
    keywords: ["菜单", "列表", "好友申请", "更多", "menu", "list"],
  },
  {
    name: "ChevronsRight",
    glyph: ChevronsRight,
    source: "lucide",
    keywords: ["前往", "跳转", "快进", "箭头", "go", "forward", "chevron"],
  },
  {
    name: "Star",
    glyph: Star,
    source: "lucide",
    keywords: ["收藏", "星标", "重要", "标记", "star", "favorite"],
  },
  {
    name: "CircleHelp",
    glyph: CircleHelp,
    source: "lucide",
    keywords: ["帮助", "说明", "规则", "问号", "help", "info", "question"],
  },
  {
    name: "Megaphone",
    glyph: Megaphone,
    source: "lucide",
    keywords: ["公告", "通知", "广播", "消息", "announcement", "notice"],
  },
  {
    name: "Settings",
    glyph: Settings,
    source: "lucide",
    keywords: ["设置", "系统", "齿轮", "操控", "settings", "gear", "config"],
  },
  {
    name: "Wrench",
    glyph: Wrench,
    source: "lucide",
    keywords: ["维护", "修复", "工具", "客服", "wrench", "repair", "tool"],
  },
  {
    name: "Filter",
    glyph: Filter,
    source: "lucide",
    keywords: ["筛选", "过滤", "漏斗", "条件", "filter", "funnel"],
  },
  {
    name: "ArrowDownWideNarrow",
    glyph: ArrowDownWideNarrow,
    source: "lucide",
    keywords: ["排序", "降序", "顺序", "排列", "sort", "descending"],
  },
  {
    name: "Scan",
    glyph: Scan,
    source: "lucide",
    keywords: ["扫描", "聚焦", "识别", "取景", "scan", "focus"],
  },
  {
    name: "Trash2",
    glyph: Trash2,
    source: "lucide",
    keywords: ["删除", "清空", "邮件", "移除", "delete", "trash", "remove"],
  },
  {
    name: "Check",
    glyph: Check,
    source: "lucide",
    keywords: ["完成", "选中", "确认", "勾", "check", "done", "selected"],
  },
  {
    name: "X",
    glyph: X,
    source: "lucide",
    keywords: ["关闭", "删除", "清除", "close", "clear", "x"],
  },
];

function SemanticIconSearchDemo() {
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
        className="h-9 w-full rounded-ed-md border border-ed-border bg-ed-surface px-3 text-sm text-ed-fg placeholder:text-ed-fg-muted outline-none focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-ed-focus"
      />
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {filtered.map((item) => (
          <div
            key={item.name}
            className="flex items-center gap-2.5 rounded-ed-md border border-ed-border bg-ed-surface px-3 py-2 text-ed-fg"
          >
            <Icon icon={item.glyph} size="lg" />
            <div className="min-w-0 flex-1">
              <div className="truncate font-ed-mono text-xs font-medium">
                {item.name}
              </div>
              <div className="truncate text-xs text-ed-fg-muted">
                {item.keywords.slice(0, 3).join(" · ")}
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
    <div className="ed-demo-row">
      <Icon icon={Settings} size="xs" />
      <Icon icon={Settings} size="sm" />
      <Icon icon={Settings} size="md" />
      <Icon icon={Settings} size="lg" />
      <Icon icon={Settings} size="xl" />
      <Icon icon={EndfieldCloseIcon} size="lg" tone="muted" />
      <Icon icon={EndfieldCreditIcon} size="lg" tone="fg" />
      <Icon icon={EndfieldDiamondIcon} size="lg" tone="notify" />
    </div>
  ),
  search: () => <SemanticIconSearchDemo />,
};
