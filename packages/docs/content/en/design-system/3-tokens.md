---
title: Design Tokens
description: Token contract and CSS entrypoints.
---

Every visual parameter in End UI must be defined as a semantic token before being referenced in component variants. Raw literals such as `#fff`, `12px`, or `rgba(...)` are forbidden in component code.

## Stylesheet Entrypoints

- **`@endui/react/styles.css`**: Full component stylesheet including `@theme` tokens and Tailwind CSS v4 `@source` directives.
- **`@endui/react/tokens.css`**: Standalone `@theme` variables without importing `tailwindcss` a second time, suited for host shells and cross-framework consumers.
