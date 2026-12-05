import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Button } from "./index";

const render = (props: Parameters<typeof Button>[0] = {}, label = "Confirm") =>
  renderToStaticMarkup(createElement(Button, props, label));

describe("Button", () => {
  it("renders a button element with slot, variant, size, and native type hooks", () => {
    const html = render();
    expect(html).toContain("<button");
    expect(html).toContain('data-slot="op-button"');
    expect(html).toContain('data-variant="default"');
    expect(html).toContain('data-size="md"');
    expect(html).toContain('type="button"');
    expect(html).toContain("Confirm");
    expect(html).not.toContain("data-halo");
    expect(html).not.toContain("data-block");

    const blockHtml = render({ variant: "primary", size: "lg", block: true });
    expect(blockHtml).toContain('data-variant="primary"');
    expect(blockHtml).toContain('data-size="lg"');
    expect(blockHtml).toContain('data-block="true"');
  });

  it("delegates variant-default halo to CSS and emits data-halo only on explicit override", () => {
    expect(render({ variant: "ghost" })).not.toContain("data-halo");
    expect(render({ halo: false })).toContain('data-halo="false"');
    expect(render({ variant: "ghost", halo: true })).toContain(
      'data-halo="true"',
    );
  });

  it("renders connector line, label, and icon slots in capsule sizes", () => {
    const html = render({
      line: true,
      icon: createElement("svg", { "data-testid": "trail" }),
    });
    expect(html).toContain('data-slot="op-button-line"');
    expect(html).toContain('data-slot="op-button-label"');
    expect(html).toContain("Confirm");
    expect(html).toContain('data-slot="op-button-icon"');
    expect(html).toContain('data-testid="trail"');
  });

  it("suppresses capsule-only slots on circular icon-only sizes", () => {
    const star = createElement("svg", { "data-testid": "star" });
    const html = renderToStaticMarkup(
      createElement(
        Button,
        {
          size: "icon-sm",
          variant: "primary",
          line: true,
          icon: star,
          "aria-label": "Favorite",
        },
        star,
      ),
    );
    expect(html).toContain('data-size="icon-sm"');
    expect(html).toContain('aria-label="Favorite"');
    expect(html).not.toContain('data-slot="op-button-line"');
    expect(html).not.toContain('data-slot="op-button-icon"');
  });

  it("forwards consumer className and merges onto polymorphic asChild hosts", () => {
    const html = render({
      size: "md",
      className: "h-6 justify-between font-op-mono rounded-op-md shadow-none",
    });
    for (const token of [
      "h-6",
      "justify-between",
      "font-op-mono",
      "rounded-op-md",
      "shadow-none",
    ]) {
      expect(html).toContain(token);
    }

    const plainLink = renderToStaticMarkup(
      createElement(
        Button,
        { asChild: true, className: "w-48" },
        createElement("a", { href: "/next", className: "custom-link" }, "Next"),
      ),
    );
    expect(plainLink).toContain("<a");
    expect(plainLink).toContain('href="/next"');
    expect(plainLink).toContain("w-48");
    expect(plainLink).toContain("custom-link");
    expect(plainLink).not.toContain('type="button"');
    expect(plainLink).not.toContain("<button");

    const decoratedLink = renderToStaticMarkup(
      createElement(
        Button,
        { asChild: true, line: true, icon: createElement("svg") },
        createElement("a", { href: "/mail" }, "Mail"),
      ),
    );
    expect(decoratedLink).toContain("<a");
    expect(decoratedLink).toContain('href="/mail"');
    expect(decoratedLink).not.toContain('type="button"');
    expect(decoratedLink).toContain('data-slot="op-button-line"');
    expect(decoratedLink).toContain('data-slot="op-button-icon"');
  });
});
