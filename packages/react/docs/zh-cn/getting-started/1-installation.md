---

title: 安装
description: 在 React 项目中安装并接入 End UI。
---

## 环境要求

- Node.js 22.23.4+
- React 19+
- Tailwind CSS v4

## 安装

```bash
pnpm add @endui/react
```

## 引入样式

组件样式基于 Tailwind CSS v4 构建，内部自动包含 `@endui/theme` 的语义 Token、双极性变量与 `@source` 组件类名扫描规则：

```css
@import "tailwindcss";
@import "@endui/react/styles.css";
```

若宿主项目只需引入纯设计变量与极性工具类（不重复引入 Tailwind），可单独加载主题包样式：

```css
@import "@endui/theme/styles.css";
```

## 使用

```tsx
import { Button, Icon, Indicator } from "@endui/react";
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
