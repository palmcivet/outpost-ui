---

title: Installation
description: Install and configure Outpost UI in a React project.
---

## Prerequisites

- Node.js 22.23.4+
- React 19+
- Tailwind CSS v4

## Install

```bash
pnpm add @outpost-ui/react
```

## Import Styles

Component styles are built on Tailwind CSS v4 and bundle `@outpost-ui/theme` semantic tokens, polarity rules, and `@source` class scanning directives out of the box:

```css
@import "tailwindcss";
@import "@outpost-ui/react/styles.css";
```

If your host shell only needs design variables and `[data-theme]` polarity helpers without importing a second Tailwind entrypoint, load the standalone theme stylesheet instead:

```css
@import "@outpost-ui/theme/styles.css";
```

## Usage

```tsx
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
