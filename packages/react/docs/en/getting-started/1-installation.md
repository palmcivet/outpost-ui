---
title: Installation
description: Install and configure Outpost UI in a React project.
---

## Prerequisites

- **Node.js** `22.23.4+`
- **React** `19+`
- **Tailwind CSS** `v4`

::steps{level="2"}

## Install the Package

::code-group{sync="pm"}

```bash [pnpm]
pnpm add @outpost-ui/react
```

```bash [npm]
npm install @outpost-ui/react
```

```bash [yarn]
yarn add @outpost-ui/react
```

```bash [bun]
bun add @outpost-ui/react
```

::

## Import Styles

```css [app.css]
@import "tailwindcss";
@import "@outpost-ui/react/styles.css";
```

::tip
`@outpost-ui/react/styles.css` re-exports `@outpost-ui/theme/styles.css` (`--*-op-*` tokens, `[data-theme]` polarity scopes, and `@layer components` contract styles) — import either entrypoint once per app.
::

## Usage

```tsx [App.tsx]
import { Button, Icon, Indicator } from "@outpost-ui/react";
import { UserX } from "lucide-react";

export function Example() {
  return (
    <Indicator offset="capsule">
      <Button line icon={<Icon icon={UserX} />}>
        Blacklist
      </Button>
    </Indicator>
  );
}
```

::
