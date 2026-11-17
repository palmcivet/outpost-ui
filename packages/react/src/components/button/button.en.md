---

title: Button
description: Endfield capsule button featuring detached halo rings, terminal-node connector lines, and concentric icon discs.
---

Action button modeled after _Arknights: Endfield_ in-game controls. Reproduces porcelain, tactical-dark, and signal-yellow surfaces, subtle topographic contour overlays, detached `1px` outer halo rings, left terminal-node connector lines, and polarity-inverted concentric icon discs. Compose with [`Indicator`](/en/react/components/indicator) for unread diamond prompts and [`Icon`](/en/react/components/icon) for iconography.

## Variants

Demo stages adapt automatically to the site's light and dark color modes.

::react-demo{demo="button/variants"}
::

```tsx
import { Button } from "@endui/react";

<Button>Default</Button>
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>
<Button variant="secondary" disabled>Disabled</Button>
```

## Endfield Anatomy & Composition

Combine `line`, `icon`, and `halo` with `Icon` and `Indicator` across light modal panels, dark HUD toolbars, unread notification actions, and compact settings rows.

::react-demo{demo="button/anatomy"}
::

```tsx
import {
  Button,
  EndfieldCloseIcon,
  EndfieldCreditIcon,
  Icon,
  Indicator,
} from "@endui/react";
import { ChevronsRight, UserX } from "lucide-react";

<Button line icon={<Icon icon={UserX} />} className="w-48">
  Blacklist
</Button>

<Button
  size="sm"
  variant="secondary"
  line
  icon={<Icon icon={EndfieldCloseIcon} />}
>
  Delete Mail
</Button>

<Indicator offset="capsule">
  <Button icon={<Icon icon={EndfieldCreditIcon} />}>Claim Credits</Button>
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
import { Button, Icon, Indicator } from "@endui/react";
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
| `size`    | `"sm"` \| `"md"` \| `"lg"` \| `"icon-sm"` \| `"icon"` \| `"icon-lg"` | `"md"`                                                 | Capsule height or matching circular icon dimensions                                         |
| `halo`    | `boolean`                                                            | `true` for filled variants, `false` for `ghost`/`link` | Toggles the detached `1px` outer contour ring separated by a `2px` gap                      |
| `line`    | `boolean`                                                            | `false`                                                | Renders the flexible left terminal-node connector line (`•━━━━•`)                           |
| `icon`    | `ReactNode`                                                          | —                                                      | Polarity-inverted circular icon disc concentrically inset in the right capsule cap          |
| `block`   | `boolean`                                                            | `false`                                                | Stretches to fill the parent container width                                                |
| `asChild` | `boolean`                                                            | `false`                                                | Merges props and styles onto the single child element without leaking `type="button"`       |

All standard `<button>` attributes are forwarded. Always pass an explicit `aria-label` when using icon-only sizes (`icon-sm`, `icon`, `icon-lg`).
