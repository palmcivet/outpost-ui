---
title: Component Contract
description: Accessibility and DOM conventions shared across framework implementations.
---

All framework implementations uphold the same behavioral and structural contract:

- **Native semantics & keyboard operability**: Prefer native interactive elements, support full keyboard navigation, and preserve visible focus rings.
- **Accessible naming**: Icon-only controls require an explicit `aria-label` or associated label.
- **Clean polymorphism**: When merging props onto a child element (such as `asChild` on `<a>`), never inject a default `type="button"`.
- **Stable DOM hooks**: Root elements expose `data-slot="<name>"` and reflect key variants via `data-*` attributes.
