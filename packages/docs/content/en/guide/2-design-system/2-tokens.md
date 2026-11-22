---
title: Design Tokens
description: Token contract and CSS entrypoints for Outpost UI.
---

::warning
Every visual parameter must be defined first as a semantic `--*-op-*` token in `@outpost-ui/theme`; raw hex/RGB literals and arbitrary pixel brackets are forbidden inside component variants.
::

::code-group

```css [app.css]
@import "tailwindcss";
@import "@outpost-ui/react/styles.css";
```

```css [theme.css]
@import "@outpost-ui/theme/styles.css";
```

::

::note{icon="i-lucide-languages" to="/zh-cn/guide/design-system/tokens"}
Switch to the Chinese locale for the complete OKLCH semantic token reference table.
::
