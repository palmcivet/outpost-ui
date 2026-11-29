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
  });

  it("preserves both surface color and topographic background-image classes", () => {
    const defaultClasses = extractClassList(render());
    expect(defaultClasses).toContain("bg-op-porcelain");
    expect(defaultClasses).toContain("bg-op-topo-light");
    expect(defaultClasses).toContain("outline-op-halo-light");
    expect(defaultClasses).toContain("h-10");

    const primaryClasses = extractClassList(
      render({ variant: "primary", size: "lg" }),
    );
    expect(primaryClasses).toContain("bg-op-accent");
    expect(primaryClasses).toContain("bg-op-topo-light");
    expect(primaryClasses).toContain("h-12");
    expect(primaryClasses).not.toContain("bg-op-porcelain");

    const secondaryClasses = extractClassList(
      render({ variant: "secondary", size: "sm" }),
    );
    expect(secondaryClasses).toContain("bg-op-tactical");
    expect(secondaryClasses).toContain("bg-op-topo-dark");
    expect(secondaryClasses).toContain("text-op-tactical-fg");
    expect(secondaryClasses).toContain("h-8");
  });

  it("disables halo by default on ghost/link and respects explicit halo overrides", () => {
    const ghost = render({ variant: "ghost" });
    expect(ghost).toContain('data-halo="false"');
    expect(extractClassList(ghost)).not.toContain("outline-1");

    const link = render({ variant: "link" });
    const linkClasses = extractClassList(link);
    expect(link).toContain('data-halo="false"');
    expect(linkClasses).toContain("text-op-link");
    expect(linkClasses).toContain("decoration-op-link-underline");
    expect(linkClasses).toContain("hover:text-op-link-hover");
    expect(linkClasses).not.toContain("outline-1");

    const rowButton = render({ halo: false });
    expect(rowButton).toContain('data-halo="false"');
    expect(extractClassList(rowButton)).not.toContain("outline-op-halo-light");

    const haloGhost = render({ variant: "ghost", halo: true });
    expect(haloGhost).toContain('data-halo="true"');
    expect(extractClassList(haloGhost)).toContain("outline-op-halo-dark");
  });

  it("renders the terminal-node connector line and polarity-inverted concentric icon disc", () => {
    const iconSvg = createElement("svg", { "data-testid": "trail" });
    const lightHtml = render({ line: true, icon: iconSvg });
    expect(lightHtml).toContain('data-slot="button-line"');
    expect(lightHtml).toContain('data-slot="button-label"');
    expect(lightHtml).toContain('data-slot="button-icon"');
    expect(extractClassList(lightHtml)).toContain("pr-op-cap-md");
    expect(lightHtml).toContain("bg-op-porcelain-fg text-op-porcelain");

    const darkHtml = render({
      variant: "secondary",
      size: "sm",
      icon: iconSvg,
    });
    expect(extractClassList(darkHtml)).toContain("pr-op-cap-sm");
    expect(darkHtml).toContain("bg-op-porcelain text-op-porcelain-fg");
  });

  it("supports icon-only circular sizes without rendering capsule-only slots", () => {
    const star = createElement("svg", { "data-testid": "star" });
    const html = renderToStaticMarkup(
      createElement(
        Button,
        {
          size: "icon-sm",
          variant: "primary",
          line: true,
          "aria-label": "Favorite",
        },
        star,
      ),
    );
    expect(html).toContain('data-size="icon-sm"');
    expect(extractClassList(html)).toContain("size-8");
    expect(html).not.toContain('data-slot="button-line"');
  });

  it("lets className override conflicting utilities including custom op-* tokens", () => {
    const classes = extractClassList(
      render({
        size: "md",
        className: "h-6 justify-between rounded-op-md shadow-none",
      }),
    );
    expect(classes).toContain("h-6");
    expect(classes).toContain("justify-between");
    expect(classes).toContain("rounded-op-md");
    expect(classes).toContain("shadow-none");
    expect(classes).not.toContain("h-10");
    expect(classes).not.toContain("justify-center");
    expect(classes).not.toContain("rounded-op-pill");
    expect(classes).not.toContain("shadow-op-btn-light");
  });

  it("renders polymorphic child cleanly in asChild mode with or without decorations", () => {
    const plainLink = renderToStaticMarkup(
      createElement(
        Button,
        { asChild: true },
        createElement("a", { href: "/next" }, "Next"),
      ),
    );
    expect(plainLink).toContain("<a");
    expect(plainLink).toContain('href="/next"');
    expect(plainLink).not.toContain('type="button"');
    expect(plainLink).not.toContain("<button");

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
