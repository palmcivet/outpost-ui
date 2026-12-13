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

## 通过 shadcn CLI 安装

这条路径只安装 `@outpost-ui/react` 的薄壳，并把源码拷进业务项目。几何与状态样式仍由 `@outpost-ui/theme` 提供。组件从项目 `aliases.ui` 目录下的文件导入。

::steps{level="3"}

### 登记 Registry

在已有 `components.json` 的项目中登记 `@outpost`。`{name}` 由 CLI 替换。

::shadcn-registry{:origin="docsOrigin"}
::

::tip
条目名是 `theme`、`button`、`icon`、`indicator`。
::

### 添加组件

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

`@outpost/theme` 安装 `@outpost-ui/theme`，并在 Tailwind v4 入口已有的 `@import` 之后追加：

```css [app.css]
@import "@outpost-ui/theme/tailwind.css";
```

`button`、`icon`、`indicator` 写入 `aliases.ui`。默认别名如下：

```tsx [App.tsx]
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Indicator } from "@/components/ui/indicator";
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
