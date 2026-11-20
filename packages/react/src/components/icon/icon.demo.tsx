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
  CloseIcon,
  CreditIcon,
  DiamondIcon,
  Icon,
  type IconGlyph,
} from "./index";

type CatalogItem = {
  name: string;
  glyph: IconGlyph;
  keywords: string[];
};

const ICON_CATALOG: CatalogItem[] = [
  {
    name: "CloseIcon",
    glyph: CloseIcon,
    keywords: ["关闭", "取消", "叉", "断开", "close", "dismiss", "x"],
  },
  {
    name: "CreditIcon",
    glyph: CreditIcon,
    keywords: ["信用", "货币", "收取", "奖励", "credit", "currency"],
  },
  {
    name: "DiamondIcon",
    glyph: DiamondIcon,
    keywords: ["菱形", "节点", "标记", "提示", "diamond", "node"],
  },
  {
    name: "UserX",
    glyph: UserX,
    keywords: ["黑名单", "屏蔽", "拉黑", "用户", "blacklist", "ban", "user"],
  },
  {
    name: "Menu",
    glyph: Menu,
    keywords: ["菜单", "列表", "好友申请", "更多", "menu", "list"],
  },
  {
    name: "ChevronsRight",
    glyph: ChevronsRight,
    keywords: ["前往", "跳转", "快进", "箭头", "go", "forward", "chevron"],
  },
  {
    name: "Star",
    glyph: Star,
    keywords: ["收藏", "星标", "重要", "标记", "star", "favorite"],
  },
  {
    name: "CircleHelp",
    glyph: CircleHelp,
    keywords: ["帮助", "说明", "规则", "问号", "help", "info", "question"],
  },
  {
    name: "Megaphone",
    glyph: Megaphone,
    keywords: ["公告", "通知", "广播", "消息", "announcement", "notice"],
  },
  {
    name: "Settings",
    glyph: Settings,
    keywords: ["设置", "系统", "齿轮", "操控", "settings", "gear", "config"],
  },
  {
    name: "Wrench",
    glyph: Wrench,
    keywords: ["维护", "修复", "工具", "客服", "wrench", "repair", "tool"],
  },
  {
    name: "Filter",
    glyph: Filter,
    keywords: ["筛选", "过滤", "漏斗", "条件", "filter", "funnel"],
  },
  {
    name: "ArrowDownWideNarrow",
    glyph: ArrowDownWideNarrow,
    keywords: ["排序", "降序", "顺序", "排列", "sort", "descending"],
  },
  {
    name: "Scan",
    glyph: Scan,
    keywords: ["扫描", "聚焦", "识别", "取景", "scan", "focus"],
  },
  {
    name: "Trash2",
    glyph: Trash2,
    keywords: ["删除", "清空", "邮件", "移除", "delete", "trash", "remove"],
  },
  {
    name: "Check",
    glyph: Check,
    keywords: ["完成", "选中", "确认", "勾", "check", "done", "selected"],
  },
  {
    name: "X",
    glyph: X,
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
  search: () => <SemanticIconSearchDemo />,
};
