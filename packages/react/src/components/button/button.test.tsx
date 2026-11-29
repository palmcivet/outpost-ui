import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Button } from "./index";

const render = (props: Parameters<typeof Button>[0] = {}, label = "Confirm") =>
  renderToStaticMarkup(createElement(Button, props, label));

const extractClassList = (html: string) => {
  const match = html.match(/class="([^"]*)"/);
  return (match?.[1] ?? "").split(/\s+/).filter(Boolean);
};

describe("Button", () => {
  it("renders a button element with slot, variant, size, and halo hooks", () => {
    const html = render();
    expect(html).toContain("<button");
    expect(html).toContain('data-slot="button"');
    expect(html).toContain('data-variant="default"');
    expect(html).toContain('data-size="md"');
    expect(html).toContain('data-halo="true"');
    expect(html).toContain('type="button"');
    expect(html).toContain("Confirm");

    const blockHtml = render({ variant: "primary", size: "lg", block: true });
    expect(blockHtml).toContain('data-variant="primary"');
    expect(blockHtml).toContain('data-size="lg"');
    expect(blockHtml).toContain('data-block="true"');
  });

  it("disables halo by default on ghost/link and respects explicit halo overrides", () => {
    expect(render({ variant: "secondary" })).toContain('data-halo="true"');
    expect(render({ variant: "ghost" })).toContain('data-halo="false"');
    expect(render({ variant: "link" })).toContain('data-halo="false"');
    expect(render({ halo: false })).toContain('data-halo="false"');
    expect(render({ variant: "ghost", halo: true })).toContain(
      'data-halo="true"',
    );
  });

  it("renders terminal-node connector line and trailing icon slots in capsule sizes", () => {
    const iconSvg = createElement("svg", { "data-testid": "trail" });
    const html = render({ line: true, icon: iconSvg });
    expect(html).toContain('<span data-slot="button-line" aria-hidden="true">');
    expect(html).toContain('<span data-slot="button-label">Confirm</span>');
    expect(html).toContain('<span data-slot="button-icon" aria-hidden="true">');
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
    expect(html).not.toContain('data-slot="button-line"');
    expect(html).not.toContain('data-slot="button-icon"');
  });

  it("forwards consumer className cleanly and merges onto polymorphic asChild hosts", () => {
    const classes = extractClassList(
      render({
        size: "md",
        className: "h-6 justify-between font-op-mono rounded-op-md shadow-none",
      }),
    );
    expect(classes).toEqual([
      "h-6",
      "justify-between",
      "font-op-mono",
      "rounded-op-md",
      "shadow-none",
    ]);

    const plainLink = renderToStaticMarkup(
      createElement(
        Button,
        { asChild: true, className: "w-48" },
        createElement("a", { href: "/next", className: "custom-link" }, "Next"),
      ),
    );
    expect(plainLink).toContain("<a");
    expect(plainLink).toContain('href="/next"');
    expect(plainLink).not.toContain('type="button"');
    expect(plainLink).not.toContain("<button");
    expect(extractClassList(plainLink)).toContain("w-48");
    expect(extractClassList(plainLink)).toContain("custom-link");

    const decoratedLink = renderToStaticMarkup(
      createElement(
        Button,
        {
          asChild: true,
          line: true,
          icon: createElement("svg"),
        },
        createElement("a", { href: "/mail" }, "Mail"),
      ),
    );
    expect(decoratedLink).toContain("<a");
    expect(decoratedLink).toContain('href="/mail"');
    expect(decoratedLink).not.toContain('type="button"');
    expect(decoratedLink).toContain('data-slot="button-line"');
    expect(decoratedLink).toContain('data-slot="button-icon"');
  });
});
