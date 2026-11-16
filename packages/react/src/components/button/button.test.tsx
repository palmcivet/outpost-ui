import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Button } from "./index";

const render = (props: Parameters<typeof Button>[0] = {}) =>
  renderToStaticMarkup(createElement(Button, props, "Confirm"));

describe("Button", () => {
  it("renders a button element with the slot hook", () => {
    const html = render();
    expect(html).toContain("<button");
    expect(html).toContain('data-slot="button"');
    expect(html).toContain('type="button"');
    expect(html).toContain("Confirm");
  });

  it("defaults to the base variant", () => {
    const html = render();
    expect(html).toContain('data-variant="default"');
    expect(html).toContain("bg-ed-surface");
    expect(html).toContain("h-10");
  });

  it("applies the requested variant and size", () => {
    const html = render({ variant: "primary", size: "lg" });
    expect(html).toContain('data-variant="primary"');
    expect(html).toContain("bg-ed-accent");
    expect(html).toContain("h-12");
    expect(html).not.toContain("bg-ed-surface");
  });

  it("lets className override conflicting utilities", () => {
    const html = render({ size: "md", className: "h-6" });
    expect(html).toContain("h-6");
    expect(html).not.toContain("h-10");
  });

  it("renders the child element with asChild", () => {
    const html = renderToStaticMarkup(
      createElement(
        Button,
        { asChild: true },
        createElement("a", { href: "/next" }, "Next"),
      ),
    );
    expect(html).toContain("<a");
    expect(html).toContain('href="/next"');
    expect(html).not.toContain("<button");
  });
});
