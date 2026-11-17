---

title: Indicator
description: Endfield 45° concentric diamond notification indicator with radar pulse wave.
---

Notification and status indicator modeled after _Arknights: Endfield_'s `45°` concentric diamond prompt. Works both standalone inline and wrapped around any button, circular action, tab, or card without unmounting its child when toggled off.

## Variants & Inline Usage

::react-demo{demo="indicator/variants"}
::

```tsx
import { Indicator } from "@endui/react";

<Indicator />
<Indicator pulse={false} />
<Indicator variant="accent" />
<Indicator variant="muted" pulse={false} />
```

## Anchoring to Capsule & Circular Controls

Use `offset="capsule"` for stadium buttons and `offset="circular"` for round `size="icon"` buttons so the diamond hugs the `45°` arc cleanly. Click the buttons below to toggle the unread state.

::react-demo{demo="indicator/attachments"}
::

```tsx
import { Button, EndfieldCreditIcon, Icon, Indicator } from "@endui/react";
import { Megaphone } from "lucide-react";

<Indicator offset="capsule">
  <Button icon={<Icon icon={EndfieldCreditIcon} />}>Claim Credits</Button>
</Indicator>

<Indicator offset="circular" label="Unread announcements">
  <Button size="icon" variant="secondary" aria-label="Announcements">
    <Icon icon={Megaphone} />
  </Button>
</Indicator>
```

## API

| Prop        | Type                                                                 | Default       | Description                                                                       |
| ----------- | -------------------------------------------------------------------- | ------------- | --------------------------------------------------------------------------------- |
| `variant`   | `"default"` \| `"accent"` \| `"muted"`                               | `"default"`   | Color polarity (signal orange, signal yellow, muted)                              |
| `size`      | `"sm"` \| `"md"` \| `"lg"`                                           | `"md"`        | Core diamond dimensions                                                           |
| `placement` | `"top-right"` \| `"top-left"` \| `"bottom-right"` \| `"bottom-left"` | `"top-right"` | Corner anchor when wrapping `children`                                            |
| `offset`    | `"default"` \| `"capsule"` \| `"circular"`                           | `"default"`   | Geometry preset for rectangular, stadium, or round hosts                          |
| `show`      | `boolean`                                                            | `true`        | Shows or hides the marker without unmounting `children`                           |
| `pulse`     | `boolean`                                                            | `true`        | Emits the expanding concentric diamond radar wave (`prefers-reduced-motion` safe) |
| `label`     | `string`                                                             | —             | Screen-reader status announcement (`role="status"`)                               |
