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

Install `@outpost-ui/react` with your preferred package manager (optionally pair with `lucide-react` for general functional icons):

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

Component styles are built on Tailwind CSS v4 and bundle `@outpost-ui/theme` semantic tokens, polarity rules, and `@source` class scanning directives out of the box:

```css [app.css]
@import "tailwindcss";
@import "@outpost-ui/react/styles.css";
```

::tip
If your host shell already imports `tailwindcss` separately and only needs design variables plus `[data-theme]` polarity helpers, load the standalone theme stylesheet instead:

```css [theme.css]
@import "@outpost-ui/theme/styles.css";
```
::

## Usage

Import and compose primitives directly in your React components:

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
