---

title: Icon
description: Unified SVG icon primitive integrating community icon libraries and bespoke Endfield glyphs.
---

Foundational SVG icon wrapper normalizing dimensions, semantic color tones, and screen-reader attributes. Works seamlessly with tree-shakeable community libraries such as `lucide-react` while providing bespoke _Arknights: Endfield_ glyphs (`EndfieldCloseIcon`, `EndfieldCreditIcon`, `EndfieldDiamondIcon`).

## Sizes & Tones

::react-demo{demo="icon/sizes"}
::

```tsx
import {
  EndfieldCloseIcon,
  EndfieldCreditIcon,
  EndfieldDiamondIcon,
  Icon,
} from "@endui/react";
import { Settings } from "lucide-react";

<Icon icon={Settings} size="xs" />
<Icon icon={Settings} size="md" />
<Icon icon={Settings} size="xl" />

<Icon icon={EndfieldCloseIcon} size="lg" tone="muted" />
<Icon icon={EndfieldCreditIcon} size="lg" tone="fg" />
<Icon icon={EndfieldDiamondIcon} size="lg" tone="notify" />
```

## Semantic Icon Search

::react-demo{demo="icon/search"}
::

## API

| Prop      | Type                                                           | Default     | Description                                                    |
| --------- | -------------------------------------------------------------- | ----------- | -------------------------------------------------------------- |
| `icon`    | `ComponentType<SVGProps<SVGSVGElement>>`                       | —           | Community (`lucide-react`) or Endfield glyph component         |
| `size`    | `"xs"` \| `"sm"` \| `"md"` \| `"lg"` \| `"xl"`                 | `"md"`      | Icon dimensions (`12px` to `24px`)                             |
| `tone`    | `"current"` \| `"fg"` \| `"muted"` \| `"accent"` \| `"notify"` | `"current"` | Semantic color binding; inherits `currentColor` by default     |
| `label`   | `string`                                                       | —           | Accessible name; when omitted, `aria-hidden="true"` is applied |
| `asChild` | `boolean`                                                      | `false`     | Merges styling and attributes onto a single child `<svg>`      |
