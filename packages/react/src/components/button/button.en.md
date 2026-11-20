---

title: Button
description: Capsule action button featuring detached halo rings, flexible terminal-node connector lines, and polarity-inverted concentric icon discs.
---

## Variants

Demo stages respond automatically to the site's light and dark color modes, verifying contrast across both light panels and dark HUD canvases.

::react-demo{demo="button/variants"}
::

```tsx
import { Button } from "@outpost-ui/react";

<Button>Default</Button>
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>
<Button variant="secondary" disabled>Disabled</Button>
```

## Anatomy & Composition

Combine `line`, `icon`, and `halo` with [`Icon`](/en/react/components/icon) and [`Indicator`](/en/react/components/indicator) across light modal panels (`data-theme="light"`), dark HUD toolbars (`data-theme="dark"`), unread notification prompts, and compact settings rows. When adjacent buttons share an explicit width, the `line` connector flexes automatically to absorb label length differences so trailing labels and circular badges align cleanly.

::react-demo{demo="button/anatomy"}
::

```tsx
import {
  Button,
  CloseIcon,
  CreditIcon,
  Icon,
  Indicator,
} from "@outpost-ui/react";
import { ChevronsRight, UserX } from "lucide-react";

<Button line icon={<Icon icon={UserX} />} className="w-48">
  Blacklist
</Button>

<Button
  size="sm"
  variant="secondary"
  line
  icon={<Icon icon={CloseIcon} />}
>
  Delete Mail
</Button>

<Indicator offset="capsule">
  <Button icon={<Icon icon={CreditIcon} />}>Claim Credits</Button>
</Indicator>

<Button size="sm" halo={false} className="w-40 justify-between">
  <span>Configure</span>
  <Icon icon={ChevronsRight} />
</Button>
```

## Sizes & Circular Icon Buttons

Capsule heights (`sm` / `md` / `lg`) pair directly with height-matched circular icon buttons (`icon-sm` / `icon` / `icon-lg`) for aligned horizontal toolbars.

::react-demo{demo="button/sizes"}
::

```tsx
import { Button, Icon, Indicator } from "@outpost-ui/react";
import { CircleHelp, Megaphone, Star } from "lucide-react";

<Button size="sm" line>Small</Button>
<Button size="md" line>Medium</Button>
<Button size="lg" line>Large</Button>

<Button size="icon-sm" variant="primary" aria-label="Favorite">
  <Icon icon={Star} fill="currentColor" />
</Button>
<Button size="icon" aria-label="Help">
  <Icon icon={CircleHelp} />
</Button>
<Indicator offset="circular">
  <Button size="icon-lg" variant="secondary" aria-label="Announcements">
    <Icon icon={Megaphone} />
  </Button>
</Indicator>
```

## API

| Prop      | Type                                                                 | Default                                                | Description                                                                                 |
| --------- | -------------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| `variant` | `"default"` \| `"primary"` \| `"secondary"` \| `"ghost"` \| `"link"` | `"default"`                                            | Surface polarity and hierarchy (porcelain light, signal yellow, tactical dark, ghost, link) |
| `size`    | `"sm"` \| `"md"` \| `"lg"` \| `"icon-sm"` \| `"icon"` \| `"icon-lg"` | `"md"`                                                 | Capsule height or height-matched circular icon button dimensions                            |
| `halo`    | `boolean`                                                            | `true` for filled variants, `false` for `ghost`/`link` | Toggles the detached `1px` outer contour ring separated by a `2px` transparent gap          |
| `line`    | `boolean`                                                            | `false`                                                | Renders the flexible left terminal-node connector line (`•━━━━•`)                           |
| `icon`    | `ReactNode`                                                          | —                                                      | Polarity-inverted circular icon disc concentrically inset in the right capsule cap          |
| `block`   | `boolean`                                                            | `false`                                                | Stretches to fill the parent container width                                                |
| `asChild` | `boolean`                                                            | `false`                                                | Merges props and styles onto a single child element without injecting `type="button"`       |

All standard `<button>` attributes are forwarded. Always pass an explicit `aria-label` when using icon-only sizes (`icon-sm`, `icon`, `icon-lg`).
