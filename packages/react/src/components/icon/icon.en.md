---

title: Icon
description: Unified SVG icon primitive normalizing dimensions, semantic tones, and accessibility across community icon libraries and built-in industrial glyphs.
---

## Sizes & Tones

::react-demo{demo="icon/sizes"}
::

```tsx
import {
  CloseIcon,
  CreditIcon,
  DiamondIcon,
  Icon,
} from "@outpost-ui/react";
import { Settings } from "lucide-react";

<Icon icon={Settings} size="xs" />
<Icon icon={Settings} size="md" />
<Icon icon={Settings} size="xl" />

<Icon icon={CloseIcon} size="lg" tone="muted" />
<Icon icon={CreditIcon} size="lg" tone="fg" />
<Icon icon={DiamondIcon} size="lg" tone="notify" />
```

## Common Icons & Semantic Search

::react-demo{demo="icon/search"}
::

## API

| Prop      | Type                                                           | Default     | Description                                                        |
| --------- | -------------------------------------------------------------- | ----------- | ------------------------------------------------------------------ |
| `icon`    | `ComponentType<SVGProps<SVGSVGElement>>`                       | —           | Community (`lucide-react`) or built-in SVG glyph component         |
| `size`    | `"xs"` \| `"sm"` \| `"md"` \| `"lg"` \| `"xl"`                 | `"md"`      | Icon size scale (`12px` to `24px`)                                 |
| `tone`    | `"current"` \| `"fg"` \| `"muted"` \| `"accent"` \| `"notify"` | `"current"` | Semantic color binding; inherits parent `currentColor` by default  |
| `label`   | `string`                                                       | —           | Accessible name; when omitted, `aria-hidden="true"` is applied     |
| `asChild` | `boolean`                                                      | `false`     | Merges size and accessibility attributes onto a single `<svg>` kid |
