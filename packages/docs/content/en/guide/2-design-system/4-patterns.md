---
title: Composition Patterns
description: Boundary between atomic components, domain components, and page patterns, plus variant admission and cross-component interaction rules.
---

## Three assembly layers

The sidebar groups components only by granularity. A pattern is not a third component type, and it is not a package export.

| Layer            | Mark            | What it is                                                                              | What it is not                           |
| ---------------- | --------------- | --------------------------------------------------------------------------------------- | ---------------------------------------- |
| Atomic component | `scope: atomic` | A generic primitive with no business coupling, such as `Button`, `Icon`, or `Indicator` | A page layout recipe                     |
| Domain component | `scope: domain` | A reusable composite control with its own API, such as a squad card or resource bar     | A one-off page layout                    |
| Pattern          | No `scope`      | A repeating block assembled from atomic and domain components                           | A new component, variant, or `data-slot` |

When the same block appears in two or more real scenes, write it as a pattern first. Promote it to a domain component only after it has a stable API.

## Variant admission

Do not add a variant without a real, repeating scene. A one-off size, color, or gap from a single frame is an Override. Handle an Override with host layout or a local `className`.

Keep size scales closed:

- Button capsules use only `sm` / `md` / `lg`. Circular buttons use only `icon-sm` / `icon` / `icon-lg`.
- Icons use only `xs` / `sm` / `md` / `lg` / `xl`.
- Do not add `xs`, `xl`, or one-off props to match a single screenshot.

## Interaction rules

These rules govern page assembly. Each component specification still owns its own state matrix.

- **Hover only signals interactivity**: Hover may raise lightness and halo contrast. Hover must not change size, shift position, or apply elastic scale.
- **Actions must not hide behind hover**: Touch and keyboard users must see and reach action controls directly. Do not reveal a toolbar of buttons only on hover.
- **At most one `primary` in an action group**: The current view uses one signal-yellow confirmation. Other actions use `default`, `secondary`, or `ghost`.
- **Dense rows turn the halo off**: Standalone toolbars keep the default `halo`. List rows, settings rows, and table-header triggers turn the halo off.
- **Links stay separate from submit**: `variant="link"` is for inline navigation. Form submit uses a capsule button.
- **Icon-only controls need a name**: `size="icon*"` requires `aria-label`.

## Current patterns

These patterns use only the published atomic components. Domain components join the same rules when they ship.

### Polarity-locked panel

To restage in-game light and dark panels, pair polarity with the absolute floor:

- `data-theme="light"`, `bg-op-panel`, `text-op-panel-fg`
- `data-theme="dark"`, `bg-op-hud`, `text-op-hud-fg`

Panels use `--radius-op-md` or `--radius-op-lg`. A panel resting on the canvas uses `--shadow-op-elevation-rest`. A raised panel uses `--shadow-op-elevation-raised`.

### Action group

Pick variants by duty inside one action group:

- Primary confirmation: one `primary`
- Standard action: `default`
- Secondary or batch command: `secondary`
- Compact toolbar: `ghost`, with the halo off

Equal-width sibling buttons use `line` to absorb label length. Trailing function icons go in the `icon` disc.

### Panel header

The header puts the title on the left and actions on the right.

- A standalone header may use `sm` capsules with the default halo.
- A dense header uses `ghost` or `icon-sm`, with the halo off.
- Icon-only actions require `aria-label`.

### Dense list row

Row actions use `ghost` or `secondary`, with the halo off. Unread state wraps the host in `Indicator`. It does not replace the host.

### Unread marker attachment

`Indicator` wraps a button or another host. A capsule host uses `offset="capsule"`. A circular host uses `offset="circular"`. `show={false}` hides only the marker. It does not unmount the child control.

## Reserved patterns

Form validation, filter-bar and table joining, dropdown overlays, and modal terminals wait until the matching atomic components ship. Overlays take shadow by altitude:

| Altitude | Token                          | Use                     |
| -------- | ------------------------------ | ----------------------- |
| Rest     | `--shadow-op-elevation-rest`   | Panel on the canvas     |
| Raised   | `--shadow-op-elevation-raised` | Card or inspector block |
| Float    | `--shadow-op-elevation-float`  | `Select`, `Popover`     |
| Modal    | `--shadow-op-elevation-modal`  | `Dialog`                |

Functional alerts use `--color-op-warning`, `--color-op-danger`, and `--color-op-success`. An alert uses ink, a `1px` border, and an icon. An alert does not use a signal-yellow capsule or an unread orange diamond.
