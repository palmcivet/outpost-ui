---

title: Button
description: Foundational button component for triggering actions.
---

Foundational button component. Structure and interaction are wired up; visual skins will be finalized once the design specification is complete.

## Variants

::react-demo{demo="button/variants"}
::

```tsx
import { Button } from "@endui/react";

<Button>Default</Button>
<Button variant="primary">Primary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>
```

## Sizes

::react-demo{demo="button/sizes"}
::

```tsx
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
<Button size="icon" aria-label="Icon">+</Button>
```

## API

| Prop      | Type                                        | Default   | Description                                             |
| --------- | ------------------------------------------- | --------- | ------------------------------------------------------- |
| `variant` | `default` \| `primary` \| `ghost` \| `link` | `default` | Visual style variant                                    |
| `size`    | `sm` \| `md` \| `lg` \| `icon`              | `md`      | Button dimensions                                       |
| `block`   | `boolean`                                   | `false`   | Stretches to fill the parent width                      |
| `asChild` | `boolean`                                   | `false`   | Merges props and behavior onto the single child element |

All other attributes are forwarded to the underlying `<button>`. When `asChild` is enabled, no default `type` is injected so anchor elements (`<a>`) remain clean.
