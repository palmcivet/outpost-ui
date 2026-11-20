import { Megaphone, Settings, Wrench } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/button";
import { CreditIcon, Icon } from "@/components/icon";
import type { ComponentDemos, DemoLocale } from "@/demos";
import { Indicator } from "./index";

const COPY = {
  "zh-cn": {
    variants: {
      pulse: "未读提示（脉冲）",
      staticDiamond: "静态双层菱形",
      accent: "信号黄焦点提示",
      muted: "已读静默态",
    },
    attachments: {
      claimCredits: "收取信用",
      creditsClaimed: "信用已领（点击恢复提示）",
      announcements: "公告",
      unreadAnnouncementsLabel: "有未读公告",
      viewAnnouncementsLabel: "查看公告",
      settings: "设置",
      systemSettingsLabel: "系统设置",
      support: "客服",
      customerSupportLabel: "客户服务",
    },
  },
  en: {
    variants: {
      pulse: "Unread marker (pulse)",
      staticDiamond: "Static double diamond",
      accent: "Signal yellow accent",
      muted: "Muted read state",
    },
    attachments: {
      claimCredits: "Claim Credits",
      creditsClaimed: "Credits Claimed (click to restore)",
      announcements: "Notices",
      unreadAnnouncementsLabel: "Unread announcements",
      viewAnnouncementsLabel: "View announcements",
      settings: "Settings",
      systemSettingsLabel: "System settings",
      support: "Support",
      customerSupportLabel: "Customer support",
    },
  },
} as const;

function InteractiveHudDemo({ locale }: { locale: DemoLocale }) {
  const [creditUnread, setCreditUnread] = useState(true);
  const [noticeUnread, setNoticeUnread] = useState(true);
  const t = COPY[locale].attachments;
  const labelTracking =
    locale === "zh-cn" ? "tracking-widest" : "tracking-wide";

  return (
    <div className="flex flex-wrap items-center gap-8">
      <Indicator show={creditUnread} offset="capsule">
        <Button
          icon={<Icon icon={CreditIcon} />}
          onClick={() => setCreditUnread((prev) => !prev)}
        >
          {creditUnread ? t.claimCredits : t.creditsClaimed}
        </Button>
      </Indicator>

      <div className="flex flex-col items-end gap-3">
        <div className="flex items-center gap-3">
          <span className={`text-sm font-medium ${labelTracking}`}>
            {t.announcements}
          </span>
          <Indicator
            show={noticeUnread}
            offset="circular"
            label={t.unreadAnnouncementsLabel}
          >
            <Button
              size="icon"
              variant="secondary"
              aria-label={t.viewAnnouncementsLabel}
              onClick={() => setNoticeUnread((prev) => !prev)}
            >
              <Icon icon={Megaphone} />
            </Button>
          </Indicator>
        </div>
        <div className="flex items-center gap-3">
          <span className={`text-sm font-medium ${labelTracking}`}>
            {t.settings}
          </span>
          <Button
            size="icon"
            variant="secondary"
            aria-label={t.systemSettingsLabel}
          >
            <Icon icon={Settings} />
          </Button>
        </div>
        <div className="flex items-center gap-3">
          <span className={`text-sm font-medium ${labelTracking}`}>
            {t.support}
          </span>
          <Button
            size="icon"
            variant="secondary"
            aria-label={t.customerSupportLabel}
          >
            <Icon icon={Wrench} />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default {
  variants: ({ locale = "zh-cn" }) => {
    const t = COPY[locale].variants;
    return (
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 rounded-op-md border border-op-border bg-op-surface px-3 py-2 text-sm">
          <Indicator />
          <span>{t.pulse}</span>
        </div>
        <div className="flex items-center gap-2 rounded-op-md border border-op-border bg-op-surface px-3 py-2 text-sm">
          <Indicator pulse={false} />
          <span>{t.staticDiamond}</span>
        </div>
        <div className="flex items-center gap-2 rounded-op-md border border-op-border bg-op-surface px-3 py-2 text-sm">
          <Indicator variant="accent" />
          <span>{t.accent}</span>
        </div>
        <div className="flex items-center gap-2 rounded-op-md border border-op-border bg-op-surface px-3 py-2 text-sm">
          <Indicator variant="muted" pulse={false} />
          <span>{t.muted}</span>
        </div>
      </div>
    );
  },
  attachments: ({ locale = "zh-cn" }) => <InteractiveHudDemo locale={locale} />,
} satisfies ComponentDemos;
