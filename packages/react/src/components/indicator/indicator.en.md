---

title: Indicator
description: 45° concentric signal-orange diamond notification and status indicator with radar pulse wave.
---

## Variants & Inline Mode

::react-demo{demo="indicator/variants"}
::

```tsx
import { Indicator } from "@outpost-ui/react";

<Indicator />
<Indicator pulse={false} />
<Indicator variant="accent" />
<Indicator variant="muted" pulse={false} />
```

## Wrapping Capsule & Circular Controls

Dedicated `offset` geometry presets align the diamond marker cleanly to different host silhouettes: `capsule` settles onto the upper-right shoulder of stadium buttons, while `circular` hugs the `45°` tangent of round `size="icon"` buttons. Click the buttons below to toggle unread markers dynamically.

::react-demo{demo="indicator/attachments"}
::

```tsx
import { Button, CreditIcon, Icon, Indicator } from "@outpost-ui/react";
import { Megaphone } from "lucide-react";

<Indicator offset="capsule">
  <Button icon={<Icon icon={CreditIcon} />}>Claim Credits</Button>
</Indicator>

<Indicator offset="circular" label="Unread announcements">
  <Button size="icon" variant="secondary" aria-label="View announcements">
    <Icon icon={Megaphone} />
  </Button>
</Indicator>
```

## API

| Prop        | Type                                                                 | Default       | Description                                                                       |
| ----------- | -------------------------------------------------------------------- | ------------- | --------------------------------------------------------------------------------- |
| `variant`   | `"default"` \| `"accent"` \| `"muted"`                               | `"default"`   | Color tone (signal orange, signal yellow, muted gray)                             |
| `size`      | `"sm"` \| `"md"` \| `"lg"`                                           | `"md"`        | Solid diamond core dimensions                                                     |
| `placement` | `"top-right"` \| `"top-left"` \| `"bottom-right"` \| `"bottom-left"` | `"top-right"` | Corner anchor when wrapping a child element                                       |
| `offset`    | `"default"` \| `"capsule"` \| `"circular"`                           | `"default"`   | Anchor offset preset calibrated for rectangular, capsule, or circular hosts       |
| `show`      | `boolean`                                                            | `true`        | Controls marker visibility without unmounting wrapped children                    |
| `pulse`     | `boolean`                                                            | `true`        | Emits the expanding concentric diamond radar wave (`prefers-reduced-motion` safe) |
| `label`     | `string`                                                             | —             | Screen-reader status announcement (`role="status"`)                               |
