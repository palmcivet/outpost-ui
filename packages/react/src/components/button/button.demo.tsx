import {
  ChevronsRight,
  CircleHelp,
  Megaphone,
  Menu,
  Star,
  UserX,
} from "lucide-react";
import { useState } from "react";
import { EndfieldCloseIcon, EndfieldCreditIcon, Icon } from "@/components/icon";
import { Indicator } from "@/components/indicator";
import { Button } from "./index";

function CreditNotificationDemo() {
  const [unread, setUnread] = useState(true);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Indicator show={unread} offset="capsule">
        <Button
          icon={<Icon icon={EndfieldCreditIcon} />}
          onClick={() => setUnread((prev) => !prev)}
        >
          {unread ? "收取信用" : "已收取（点击重置）"}
        </Button>
      </Indicator>
      <Button size="icon" aria-label="信用规则说明">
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
  variants: () => (
    <div className="ed-demo-row">
      <Button>常规操作</Button>
      <Button variant="primary">主要确认</Button>
      <Button variant="secondary">战术次操作</Button>
      <Button variant="ghost">辅助操作</Button>
      <Button variant="link">文本链接</Button>
      <Button variant="secondary" disabled>
        未就绪状态
      </Button>
    </div>
  ),
  anatomy: () => (
    <div className="flex flex-col gap-5">
      <div className="ed-light rounded-ed-md border border-ed-border bg-ed-panel p-4 text-ed-panel-fg">
        <div className="mb-3 text-xs font-medium opacity-75">
          浅色功能面板 · 端接引导线与同心圆徽章
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Button line icon={<Icon icon={UserX} />} className="w-48">
            黑名单
          </Button>
          <Button line icon={<Icon icon={Menu} />} className="w-48">
            好友申请
          </Button>
        </div>
      </div>

      <div className="ed-dark rounded-ed-md border border-ed-border bg-ed-hud p-4 text-ed-hud-fg">
        <div className="mb-3 text-xs font-medium opacity-70">
          深色 HUD 工具栏 · 极性反转与正圆强调钮
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm" line>
              全部收取
            </Button>
            <Button size="sm" variant="secondary" line>
              删除已读
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="icon-sm" variant="primary" aria-label="收藏邮件">
              <Icon icon={Star} fill="currentColor" />
            </Button>
            <Button
              size="sm"
              variant="secondary"
              line
              icon={<Icon icon={EndfieldCloseIcon} />}
              className="w-40"
            >
              删除邮件
            </Button>
          </div>
        </div>
      </div>

      <div className="ed-light rounded-ed-md border border-ed-border bg-ed-panel p-4 text-ed-panel-fg">
        <div className="mb-3 text-xs font-medium opacity-75">
          组合 Indicator 同心菱形提示（点击按钮切换状态）
        </div>
        <CreditNotificationDemo />
      </div>

      <div className="ed-dark flex flex-wrap items-center justify-between gap-4 rounded-ed-md border border-ed-border bg-ed-hud px-4 py-3 text-ed-hud-fg">
        <span className="text-sm font-medium">操控键位绑定</span>
        <Button size="sm" halo={false} className="w-40 justify-between">
          <span>前往</span>
          <Icon icon={ChevronsRight} />
        </Button>
      </div>
    </div>
  ),
  sizes: () => (
    <div className="flex flex-col gap-4">
      <div className="ed-demo-row">
        <Button size="sm" line>
          小尺寸
        </Button>
        <Button size="md" line>
          标准尺寸
        </Button>
        <Button size="lg" line>
          大尺寸
        </Button>
      </div>
      <div className="ed-demo-row">
        <Button size="sm" icon={<Icon icon={ChevronsRight} />}>
          前往
        </Button>
        <Button size="md" icon={<Icon icon={Menu} />}>
          好友申请
        </Button>
        <Button
          size="lg"
          variant="secondary"
          icon={<Icon icon={EndfieldCloseIcon} />}
        >
          删除邮件
        </Button>
        <Button size="icon-sm" variant="primary" aria-label="收藏">
          <Icon icon={Star} fill="currentColor" />
        </Button>
        <Button size="icon" aria-label="帮助">
          <Icon icon={CircleHelp} />
        </Button>
        <Indicator offset="circular">
          <Button size="icon-lg" variant="secondary" aria-label="公告">
            <Icon icon={Megaphone} />
          </Button>
        </Indicator>
      </div>
    </div>
  ),
};
