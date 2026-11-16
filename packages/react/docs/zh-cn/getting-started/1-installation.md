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

组件样式基于 Tailwind v4。token 单独拆在 `tokens.css` 里，方便文档站之类只需要主题、不需要 Tailwind 的场景复用：

```css
/* app.css */
@import "tailwindcss";
@import "@endui/react/styles.css";
```

只需要设计 token 时，改为引入更轻量的入口：

```css
@import "@endui/react/tokens.css";
```

## 使用

```tsx
import { Button } from "@endui/react";

export function Example() {
  return <Button variant="primary">Confirm</Button>;
}
```
