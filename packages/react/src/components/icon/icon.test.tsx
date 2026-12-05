import { Settings } from "lucide-react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CloseIcon, Icon } from "./index";

describe("Icon", () => {
  it("omits data-size by default and sets decorative attributes", () => {
    const html = renderToStaticMarkup(createElement(Icon, { icon: Settings }));
    expect(html).toContain("<svg");
    expect(html).toContain('data-slot="op-icon"');
    expect(html).toContain('data-tone="current"');
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain('focusable="false"');
    expect(html).not.toContain("data-size");
  });

  it("exposes explicit data-size, role=img, and aria-label when labeled", () => {
    const html = renderToStaticMarkup(
      createElement(Icon, {
        icon: CloseIcon,
        size: "lg",
        tone: "notify",
        label: "关闭面板",
      }),
    );
    expect(html).toContain('role="img"');
    expect(html).toContain('aria-label="关闭面板"');
    expect(html).toContain('data-size="lg"');
    expect(html).toContain('data-tone="notify"');
    expect(html).not.toContain('aria-hidden="true"');
  });

  it("supports asChild and raw SVG path children", () => {
    const slotted = renderToStaticMarkup(
      createElement(
        Icon,
        { asChild: true, size: "xl" },
        createElement("svg", { "data-custom": "1" }),
      ),
    );
    expect(slotted).toContain('data-slot="op-icon"');
    expect(slotted).toContain('data-custom="1"');
    expect(slotted).toContain('data-size="xl"');

    const raw = renderToStaticMarkup(
      createElement(
        Icon,
        { size: "sm" },
        createElement("path", { d: "M0 0h10" }),
      ),
    );
    expect(raw).toContain("<path");
    expect(raw).toContain('data-size="sm"');
  });
});
