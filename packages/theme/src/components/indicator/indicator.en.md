---
title: Indicator
description: Cross-framework specification for the 45° concentric diamond structure, radar pulse animation, and host anchor offsets.
scope: atomic
---

## Three-Layer Geometry & Motion

1. **Solid diamond core**: `45°` rotated square filled with `--color-op-notify` and `--shadow-op-notify`.
2. **Static concentric ring**: `1px` diamond outline separated by a `2px` transparent gap.
3. **Periodic radar wave (`pulse`)**: `1px` diamond frame scaling from `1.25×` to `2.8×` over `2.2s` while fading opacity from `0.85` to `0` (`--animate-op-diamond-ping`).

## Variant Semantics & Design Origin

| Variant / State | Design Origin                        | Color & Motion Tokens                                  | Intended Scenario                             |
| --------------- | ------------------------------------ | ------------------------------------------------------ | --------------------------------------------- |
| `default`       | :origin-badge{origin="canon"}        | `--color-op-notify` + `--shadow-op-notify`             | Unread notification and claimable reward mark |
| `accent`        | :origin-badge{origin="extrapolated"} | `--color-op-accent` + `--shadow-op-btn-accent`         | Focus status marker extrapolated from accent  |
| `muted`         | :origin-badge{origin="extrapolated"} | `--color-op-fg-muted`                                  | Persistent Web read-state list indicator      |
| `pulse={false}` | :origin-badge{origin="extrapolated"} | Disables `--animate-op-diamond-ping` on double diamond | Static marker for dense filter/status lists   |

## Host Anchor Presets (`offset`)

| Preset     | Host Silhouette                  | Anchor Position                                     |
| ---------- | -------------------------------- | --------------------------------------------------- |
| `default`  | Small-radius cards, tabs, badges | Outer corner vertex (`4px` protrusion)              |
| `capsule`  | Full-pill stadium buttons        | Upper-right shoulder above the concentric icon disc |
| `circular` | Round icon-only buttons          | Tangent to the `45°` circle arc                     |

## Behavioral & Accessibility Contract

- **Restrained pulse**: Reserve `pulse` for actionable unread states; use `pulse={false}` for static indicators.
- **Reduced motion**: Suppress the expanding radar wave under `prefers-reduced-motion: reduce`.

::warning
Setting `show={false}` must remove only the marker node — never unmount or remount the wrapped child control.
::
