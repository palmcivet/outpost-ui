import {
  ChevronsRight,
  CircleHelp,
  Megaphone,
  Menu,
  Star,
  UserX,
} from "lucide-react";
import { useState } from "react";
import { CloseIcon, CreditIcon, Icon } from "@/components/icon";
import { Indicator } from "@/components/indicator";
import type { ComponentDemos, DemoLocale } from "@/demos";
import { Button } from "./index";

const COPY = {
  "zh-cn": {
    variants: {
      default: "常规操作",
      primary: "主要确认",
      secondary: "战术次操作",
      ghost: "辅助操作",
      link: "文本链接",
      disabled: "未就绪状态",
    },
    anatomy: {
      lightPanelTitle: "浅色功能面板 · 端接引导线与同心圆徽章",
      blacklist: "黑名单",
      friendRequests: "好友申请",
      darkHudTitle: "深色 HUD 工具栏 · 极性反转与正圆强调钮",
      claimAll: "全部收取",
      deleteRead: "删除已读",
      favoriteMailLabel: "收藏邮件",
      deleteMail: "删除邮件",
      indicatorTitle: "组合 Indicator 同心菱形提示（点击按钮切换状态）",
      claimCredits: "收取信用",
      claimedReset: "已收取（点击重置）",
      creditRulesLabel: "信用规则说明",
      keybindings: "操控键位绑定",
      configure: "前往",
    },
    sizes: {
      sm: "小尺寸",
      md: "标准尺寸",
      lg: "大尺寸",
      favoriteLabel: "收藏",
      helpLabel: "帮助",
      announcementsLabel: "公告",
    },
  },
  en: {
    variants: {
      default: "Default",
      primary: "Primary",
      secondary: "Secondary",
      ghost: "Ghost",
      link: "Link",
      disabled: "Disabled",
    },
    anatomy: {
      lightPanelTitle: "Light Panel · Connector Line & Concentric Icon Disc",
      blacklist: "Blacklist",
      friendRequests: "Friend Requests",
      darkHudTitle: "Dark HUD Toolbar · Polarity Inversion & Circular Accent",
      claimAll: "Claim All",
      deleteRead: "Delete Read",
      favoriteMailLabel: "Favorite mail",
      deleteMail: "Delete Mail",
      indicatorTitle:
        "Paired with Indicator Diamond Marker (click button to toggle)",
      claimCredits: "Claim Credits",
      claimedReset: "Claimed (click to reset)",
      creditRulesLabel: "Credit rules",
      keybindings: "Keybindings",
      configure: "Configure",
    },
    sizes: {
      sm: "Small",
      md: "Medium",
      lg: "Large",
      favoriteLabel: "Favorite",
      helpLabel: "Help",
      announcementsLabel: "Announcements",
    },
  },
} as const;

function CreditNotificationDemo({ locale }: { locale: DemoLocale }) {
  const [unread, setUnread] = useState(true);
  const t = COPY[locale].anatomy;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Indicator show={unread} offset="capsule">
        <Button
          icon={<Icon icon={CreditIcon} />}
          onClick={() => setUnread((prev) => !prev)}
        >
          {unread ? t.claimCredits : t.claimedReset}
        </Button>
      </Indicator>
      <Button size="icon" aria-label={t.creditRulesLabel}>
        <Icon icon={CircleHelp} />
      </Button>
    </div>
  );
}

/**
 * Demos for `button.<lang>.md`, rendered by the docs app.
 *
 * Lives next to the component so that changing the API changes the demo in the
 * same edit. Keys become `button/<key>` in MDC: `::react-demo{demo="button/variants"}`
 */
export default {
  variants: ({ locale = "zh-cn" }) => {
    const t = COPY[locale].variants;
    return (
      <div className="flex flex-wrap items-center gap-3">
        <Button>{t.default}</Button>
        <Button variant="primary">{t.primary}</Button>
        <Button variant="secondary">{t.secondary}</Button>
        <Button variant="ghost">{t.ghost}</Button>
        <Button variant="link">{t.link}</Button>
        <Button variant="secondary" disabled>
          {t.disabled}
        </Button>
      </div>
    );
  },
  anatomy: ({ locale = "zh-cn" }) => {
    const t = COPY[locale].anatomy;
    return (
      <div className="flex flex-col gap-5">
        <div
          data-theme="light"
          className="rounded-op-md border border-op-border bg-op-panel p-4 text-op-panel-fg"
        >
          <div className="mb-3 text-xs font-medium opacity-75">
            {t.lightPanelTitle}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button line icon={<Icon icon={UserX} />} className="w-48">
              {t.blacklist}
            </Button>
            <Button line icon={<Icon icon={Menu} />} className="w-48">
              {t.friendRequests}
            </Button>
          </div>
        </div>

        <div
          data-theme="dark"
          className="rounded-op-md border border-op-border bg-op-hud p-4 text-op-hud-fg"
        >
          <div className="mb-3 text-xs font-medium opacity-70">
            {t.darkHudTitle}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm" line>
                {t.claimAll}
              </Button>
              <Button size="sm" variant="secondary" line>
                {t.deleteRead}
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button
                size="icon-sm"
                variant="primary"
                aria-label={t.favoriteMailLabel}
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
                {t.deleteMail}
              </Button>
            </div>
          </div>
        </div>

        <div
          data-theme="light"
          className="rounded-op-md border border-op-border bg-op-panel p-4 text-op-panel-fg"
        >
          <div className="mb-3 text-xs font-medium opacity-75">
            {t.indicatorTitle}
          </div>
          <CreditNotificationDemo locale={locale} />
        </div>

        <div
          data-theme="dark"
          className="flex flex-wrap items-center justify-between gap-4 rounded-op-md border border-op-border bg-op-hud px-4 py-3 text-op-hud-fg"
        >
          <span className="text-sm font-medium">{t.keybindings}</span>
          <Button size="sm" halo={false} className="w-40 justify-between">
            <span>{t.configure}</span>
            <Icon icon={ChevronsRight} />
          </Button>
        </div>
      </div>
    );
  },
  sizes: ({ locale = "zh-cn" }) => {
    const t = COPY[locale];
    return (
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm" line>
            {t.sizes.sm}
          </Button>
          <Button size="md" line>
            {t.sizes.md}
          </Button>
          <Button size="lg" line>
            {t.sizes.lg}
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm" icon={<Icon icon={ChevronsRight} />}>
            {t.anatomy.configure}
          </Button>
          <Button size="md" icon={<Icon icon={Menu} />}>
            {t.anatomy.friendRequests}
          </Button>
          <Button
            size="lg"
            variant="secondary"
            icon={<Icon icon={CloseIcon} />}
          >
            {t.anatomy.deleteMail}
          </Button>
          <Button
            size="icon-sm"
            variant="primary"
            aria-label={t.sizes.favoriteLabel}
          >
            <Icon icon={Star} fill="currentColor" />
          </Button>
          <Button size="icon" aria-label={t.sizes.helpLabel}>
            <Icon icon={CircleHelp} />
          </Button>
          <Indicator offset="circular">
            <Button
              size="icon-lg"
              variant="secondary"
              aria-label={t.sizes.announcementsLabel}
            >
              <Icon icon={Megaphone} />
            </Button>
          </Indicator>
        </div>
      </div>
    );
  },
} satisfies ComponentDemos;
