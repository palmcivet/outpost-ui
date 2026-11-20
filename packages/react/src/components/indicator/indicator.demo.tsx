import { Megaphone, Settings, Wrench } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/button";
import { CreditIcon, Icon } from "@/components/icon";
import { Indicator } from "./index";

function InteractiveHudDemo() {
  const [creditUnread, setCreditUnread] = useState(true);
  const [noticeUnread, setNoticeUnread] = useState(true);

  return (
    <div className="flex flex-wrap items-center gap-8">
      <Indicator show={creditUnread} offset="capsule">
        <Button
          icon={<Icon icon={CreditIcon} />}
          onClick={() => setCreditUnread((prev) => !prev)}
        >
          {creditUnread ? "收取信用" : "信用已领（点击恢复提示）"}
        </Button>
      </Indicator>

      <div className="flex flex-col items-end gap-3">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium tracking-widest">公告</span>
          <Indicator show={noticeUnread} offset="circular" label="有未读公告">
            <Button
              size="icon"
              variant="secondary"
              aria-label="查看公告"
              onClick={() => setNoticeUnread((prev) => !prev)}
            >
              <Icon icon={Megaphone} />
            </Button>
          </Indicator>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium tracking-widest">设置</span>
          <Button size="icon" variant="secondary" aria-label="系统设置">
            <Icon icon={Settings} />
          </Button>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium tracking-widest">客服</span>
          <Button size="icon" variant="secondary" aria-label="客户服务">
            <Icon icon={Wrench} />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default {
  variants: () => (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center gap-2 rounded-op-md border border-op-border bg-op-surface px-3 py-2 text-sm">
        <Indicator />
        <span>未读提示（脉冲）</span>
      </div>
      <div className="flex items-center gap-2 rounded-op-md border border-op-border bg-op-surface px-3 py-2 text-sm">
        <Indicator pulse={false} />
        <span>静态双层菱形</span>
      </div>
      <div className="flex items-center gap-2 rounded-op-md border border-op-border bg-op-surface px-3 py-2 text-sm">
        <Indicator variant="accent" />
        <span>信号黄焦点提示</span>
      </div>
      <div className="flex items-center gap-2 rounded-op-md border border-op-border bg-op-surface px-3 py-2 text-sm">
        <Indicator variant="muted" pulse={false} />
        <span>已读静默态</span>
      </div>
    </div>
  ),
  attachments: () => <InteractiveHudDemo />,
};
