---
title: 安装
description: 在 React 项目中安装并配置 Outpost UI。
---

## 环境要求

- **Node.js** `22.23.4+`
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
`@outpost-ui/react/styles.css` 等价重导出了 `@outpost-ui/theme/styles.css`（包含全部 `--*-op-*` 变量、`[data-theme]` 极性规则与 `@layer components` 组件契约样式），多框架混用时只需引入一次。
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
