---
title: Installation
description: Install and configure Outpost UI in a React project.
---

## Prerequisites

- **Node.js** `22+`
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
`@outpost-ui/react/styles.css` re-exports `@outpost-ui/theme/tailwind.css` (standard CSS tokens, `[data-theme]` polarity scopes, `@layer components` contract styles, and Tailwind v4 `@theme inline reference` mappings). Non-Tailwind hosts can import the pure W3C stylesheet `@outpost-ui/theme/styles.css` directly.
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

## Install with the shadcn CLI

This path installs only the `@outpost-ui/react` shells and copies them into the app. Geometry and state styles still come from `@outpost-ui/theme`. Import each component from the file under the project's `aliases.ui` directory.

::steps{level="3"}

### Register the registry

Run this in a project that already has `components.json`. The CLI replaces `{name}`.

::shadcn-registry{:origin="docsOrigin"}
::

::tip
The items are `theme`, `button`, `icon`, and `indicator`.
::

### Add components

::code-group{sync="pm"}

```bash [pnpm]
pnpm dlx shadcn@latest add @outpost/theme @outpost/button @outpost/icon @outpost/indicator
```

```bash [npm]
npx shadcn@latest add @outpost/theme @outpost/button @outpost/icon @outpost/indicator
```

```bash [yarn]
yarn dlx shadcn@latest add @outpost/theme @outpost/button @outpost/icon @outpost/indicator
```

```bash [bun]
bunx --bun shadcn@latest add @outpost/theme @outpost/button @outpost/icon @outpost/indicator
```

::

`@outpost/theme` installs `@outpost-ui/theme` and inserts this import after the existing `@import` rules in the Tailwind v4 entry:

```css [app.css]
@import "@outpost-ui/theme/tailwind.css";
```

`button`, `icon`, and `indicator` are written under `aliases.ui`. With the default alias:

```tsx [App.tsx]
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Indicator } from "@/components/ui/indicator";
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
