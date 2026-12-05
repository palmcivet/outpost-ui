import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Indicator } from "./index";

describe("Indicator", () => {
  it("renders a standalone concentric diamond with radar ping by default", () => {
    const html = renderToStaticMarkup(createElement(Indicator));
    expect(html).toContain('data-slot="op-indicator"');
    expect(html).toContain('data-variant="default"');
    expect(html).toContain('data-size="md"');
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain('data-slot="op-indicator-ping"');
    expect(html).not.toContain("data-placement");
    expect(html).not.toContain("data-offset");
  });

  it("returns null when standalone show=false, and omits the default offset on wrappers", () => {
    const empty = renderToStaticMarkup(
      createElement(Indicator, { show: false }),
    );
    expect(empty).toBe("");

    const wrappedHidden = renderToStaticMarkup(
      createElement(
        Indicator,
        { show: false },
        createElement("button", { type: "button" }, "Inbox"),
      ),
    );
    expect(wrappedHidden).toContain("<button");
    expect(wrappedHidden).toContain("Inbox");
    expect(wrappedHidden).not.toContain('data-slot="op-indicator-marker"');

    const wrappedDefault = renderToStaticMarkup(
      createElement(
        Indicator,
        undefined,
        createElement("button", { type: "button" }, "Inbox"),
      ),
    );
    expect(wrappedDefault).toContain('data-placement="top-right"');
    expect(wrappedDefault).not.toContain("data-offset");
  });

  it("anchors onto wrapped elements with an explicit offset and status semantics", () => {
    const capsule = renderToStaticMarkup(
      createElement(
        Indicator,
        { offset: "capsule", pulse: false, label: "待领取奖励" },
        createElement("button", { type: "button" }, "收取信用"),
      ),
    );
    expect(capsule).toContain('data-placement="top-right"');
    expect(capsule).toContain('data-offset="capsule"');
    expect(capsule).toContain('data-slot="op-indicator-marker"');
    expect(capsule).toContain('role="status"');
    expect(capsule).toContain('aria-label="待领取奖励"');
    expect(capsule).not.toContain('data-slot="op-indicator-ping"');
  });
});
