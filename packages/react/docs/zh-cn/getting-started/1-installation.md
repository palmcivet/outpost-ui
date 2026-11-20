---

title: 安装
description: 在 React 项目中安装并接入 Outpost UI。
---

## 环境要求

- Node.js 22.23.4+
- React 19+
- Tailwind CSS v4

## 安装

```bash
pnpm add @outpost-ui/react
```

## 引入样式

组件样式基于 Tailwind CSS v4 构建，内部自动包含 `@outpost-ui/theme` 的语义 Token、局部极性规则与 `@source` 组件类名扫描指令：

```css
@import "tailwindcss";
@import "@outpost-ui/react/styles.css";
```

若宿主项目只需引入纯设计变量与 `[data-theme]` 极性规则（不重复引入 Tailwind），可单独加载主题包样式：

```css
@import "@outpost-ui/theme/styles.css";
```

## 使用

```tsx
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
