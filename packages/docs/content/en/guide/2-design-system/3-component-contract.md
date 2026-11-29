---
title: Component Contract
description: Accessibility and DOM conventions shared across framework implementations.
---

All framework implementations uphold the same behavioral and structural contract:

- **Scope & design-origin taxonomy**: Components declare their granularity (`scope`: `atomic` vs. `domain`) in frontmatter while keeping package exports flat and tree-shakeable; variant-level design origins (:origin-badge{origin="canon"}, :origin-badge{origin="extrapolated"}, :origin-badge{origin="web-utility"}) are badged in each component's specification table.
- **Native semantics & keyboard operability**: Prefer native interactive elements, support full keyboard navigation (:kbd{value="Tab"}, :kbd{value="Enter"}, :kbd{value="Space"}, :kbd{value="Escape"}), and preserve high-contrast `:focus-visible` outlines (`--color-op-focus`) in both polarities without bare `outline-none`.
- **Accessible naming & motion**: Icon-only controls (`size="icon*"`) require `aria-label`; decorative icons default to `aria-hidden="true"` and switch to `role="img"` + `aria-label` when labeled; labeled status indicators expose `role="status"`; continuous animations include `motion-reduce:hidden`.
- **Clean polymorphism**: When merging props onto a child element (such as `asChild` on `<a>`), pass a single host element and never inject `type="button"` onto non-button hosts.
- **Stable DOM hooks**: Root elements expose `data-slot="<name>"` and reflect key variants via `data-*` attributes, while nested panels switch polarity via `data-theme="light"` / `data-theme="dark"`.

::tip{to="/en/react/components/button"}
Explore **React Components · Button** for interactive demos, cross-framework drawing specifications, and prop APIs.
::
