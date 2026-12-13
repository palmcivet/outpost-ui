---
title: Component Contract
description: Accessibility and DOM conventions shared across framework implementations.
---

All framework implementations uphold the same behavioral and structural contract:

- **Scope & design-origin taxonomy**: Components declare their granularity (`scope`: `atomic` vs. `domain`) in frontmatter while keeping package exports flat and tree-shakeable; variant-level design origins (:origin-badge{origin="canon"}, :origin-badge{origin="extrapolated"}, :origin-badge{origin="web-utility"}) are badged in each component's specification table. Repeating page assembly lives in [Composition Patterns](/en/guide/design-system/patterns) and does not add a third `scope`. Do not add a variant without a real, repeating scene.
- **Native semantics & keyboard operability**: Prefer native interactive elements, support full keyboard navigation (:kbd{value="Tab"}, :kbd{value="Enter"}, :kbd{value="Space"}, :kbd{value="Escape"}), and preserve high-contrast `:focus-visible` outlines (`--color-op-focus`) in both polarities without bare `outline-none`.
- **Accessible naming & motion**: Icon-only controls (`size="icon*"`) require `aria-label`; decorative icons default to `aria-hidden="true"` and switch to `role="img"` + `aria-label` when labeled; labeled status indicators expose `role="status"`; continuous animations disable themselves under `@media (prefers-reduced-motion: reduce)`.
- **Clean polymorphism**: When merging props onto a child element (such as `asChild` on `<a>`), pass a single host element and never inject `type="button"` onto non-button hosts.
- **Self-enforcing DOM & CSS contract**: `data-slot` values are page-global, so they use an `op-` prefix (`op-button`, `op-button-line`). Styles match that slot name alone. Discrete variants use `data-*` attributes. Opt-in flags emit `"true"` only when active. Attributes whose theme CSS already supplies a default (`data-halo`, wrapped `data-offset`) are omitted unless the caller overrides that default. Nested panels switch polarity as a pair: `data-theme="light"` with `bg-op-panel` / `text-op-panel-fg`, or `data-theme="dark"` with `bg-op-hud` / `text-op-hud-fg`.

::tip{to="/en/react/components/button"}
Explore **React Components · Button** for interactive demos, cross-framework drawing specifications, and prop APIs.
::
