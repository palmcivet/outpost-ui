---

title: Installation
description: Install and set up End UI in a React project.
---

## Prerequisites

- Node.js 22.23.4+
- React 19+
- Tailwind CSS v4

## Install

```bash
pnpm add @endui/react
```

## Import Styles

Component styles are built on Tailwind CSS v4. Design tokens are split into `tokens.css` so consumers that only need theme variables can import them without pulling in a second Tailwind entrypoint:

```css
/* app.css */
@import "tailwindcss";
@import "@endui/react/styles.css";
```

If you only need the design tokens, import the smaller entrypoint instead:

```css
@import "@endui/react/tokens.css";
```

## Usage

```tsx
import { Button } from "@endui/react";

export function Example() {
  return <Button variant="primary">Confirm</Button>;
}
```
