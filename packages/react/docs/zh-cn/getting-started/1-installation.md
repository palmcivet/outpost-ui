---
title: 安装
description: 在 React 项目中安装并配置 Outpost UI。
---

## 环境要求

- **Node.js** `22+`
- **React** `19+`
- **Tailwind CSS** `v4`

::steps{level="2"}

## 安装组件包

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

## 引入样式

```css [app.css]
@import "tailwindcss";
@import "@outpost-ui/react/styles.css";
```

::tip
`@outpost-ui/react/styles.css` 重导出了 `@outpost-ui/theme/tailwind.css`（包含标准 CSS Token、`[data-theme]` 极性规则、`@layer components` 组件契约样式及 Tailwind v4 `@theme inline reference` 映射）；若宿主不使用 Tailwind CSS，可直接引入纯标准样式表 `@outpost-ui/theme/styles.css`。
::

## 使用组件

```tsx [App.tsx]
import { Button, Icon, Indicator } from "@outpost-ui/react";
import { UserX } from "lucide-react";

export function Example() {
  return (
    <Indicator offset="capsule">
      <Button line icon={<Icon icon={UserX} />}>
        黑名单
      </Button>
    </Indicator>
  );
}
```

::
