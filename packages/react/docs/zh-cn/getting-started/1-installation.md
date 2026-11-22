---
title: 安装
description: 在 React 项目中安装并接入 Outpost UI。
---

## 环境要求

- **Node.js** `22.23.4+`
- **React** `19+`
- **Tailwind CSS** `v4`

::steps{level="2"}

## 安装组件包

选择项目所使用的包管理器安装 `@outpost-ui/react`（可选安装 `lucide-react` 搭配通用矢量图标）：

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

组件样式基于 Tailwind CSS v4 构建，内部自动包含 `@outpost-ui/theme` 的语义 Token、局部极性规则与 `@source` 组件类名扫描指令：

```css [app.css]
@import "tailwindcss";
@import "@outpost-ui/react/styles.css";
```

::tip
若宿主项目已在更上层统一引入 `tailwindcss`，只需加载纯设计变量与 `[data-theme]` 极性规则，可单独引入主题包样式：

```css [theme.css]
@import "@outpost-ui/theme/styles.css";
```
::

## 开始使用

在任意业务组件中按需引入原语并组合使用：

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
