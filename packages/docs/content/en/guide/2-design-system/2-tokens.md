---
title: Design Tokens
description: Token contract and CSS entrypoints for Outpost UI.
---

::warning
Every visual parameter must be defined first as a semantic `--*-op-*` custom property in `tokens.css`. Canvas, readable ink, halos, borders, and elevation use CSS `light-dark()`. Material fills and `panel` / `hud` stay absolute colors. Tailwind utilities are registered separately in `tailwind.css` with `@theme inline reference`. Raw `#hex`, `12px`, `rgba(...)`, `oklch(...)`, and arbitrary `-[...]` brackets are forbidden in component code. Brand or external IP prefixes stay on `@outpost-ui/*` package scopes and `--*-op-*` custom properties.
::

::code-group

```css [app.css (Tailwind v4 + React)]
@import "tailwindcss";
@import "@outpost-ui/react/styles.css";
```

```css [styles.css (Standard CSS / Non-Tailwind Host)]
@import "@outpost-ui/theme/styles.css";
```

::

::note{icon="i-lucide-languages" to="/zh-cn/guide/design-system/tokens"}
Switch to the Chinese locale for the complete OKLCH semantic token reference table.
::
