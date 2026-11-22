---
title: Component Contract
description: Accessibility and DOM conventions shared across framework implementations.
---

All framework implementations uphold the same behavioral and structural contract:

- **Native semantics & keyboard operability**: Prefer native interactive elements, support full keyboard navigation (:kbd{value="Tab"}, :kbd{value="Enter"}, :kbd{value="Space"}, :kbd{value="Escape"}), and preserve visible focus rings (`--color-op-focus`).
- **Accessible naming**: Icon-only controls require an explicit `aria-label` or associated label.
- **Clean polymorphism**: When merging props onto a child element (such as `asChild` on `<a>`), never inject a default `type="button"`.
- **Stable DOM hooks**: Root elements expose `data-slot="<name>"` and reflect key variants via `data-*` attributes, while nested panels switch polarity via `data-theme="light"` / `data-theme="dark"`.

::tip{to="/en/react/components/button"}
Explore **React Components · Button** for interactive demos, cross-framework drawing specifications, and prop APIs.
::
