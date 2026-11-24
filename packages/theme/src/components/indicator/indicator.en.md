---
title: Indicator
description: Cross-framework specification for the 45° concentric diamond structure, radar pulse animation, and host anchor offsets.
---

## 1. Three-Layer Geometry & Motion Specification

1. **Solid diamond core**: A square rotated `45°`, filled with signal orange (`--color-op-notify`) and accompanied by a subtle matching glow (`--shadow-op-notify`).
2. **Static concentric inner ring**: Separated from the core by a `2px` transparent gap and framed by a `1px` semi-transparent diamond outline rotated `45°`.
3. **Periodic radar pulse (`pulse`)**: A concentric `1px` diamond frame scaling uniformly from `1.25×` to `2.8×` over a `2.2s` cycle while fading opacity from `0.85` to `0` (`--animate-op-diamond-ping`).

## 2. Host Silhouette Anchor Calibration (`offset`)

When `Indicator` wraps a target control and anchors to a corner (top-right by default), select the offset preset matching the host silhouette so the marker neither floats detached nor overlaps label copy:

| Offset Preset | Host Silhouette                  | Calibrated Anchor Position                                                  |
| ------------- | -------------------------------- | --------------------------------------------------------------------------- |
| `default`     | Small-radius cards, tabs, badges | Outer corner vertex (protruding `4px` past the corner)                      |
| `capsule`     | Full-pill stadium buttons        | Pulled inward along the upper-right shoulder above the concentric icon disc |
| `circular`    | Round icon-only buttons          | Tangent to the `45°` arc of the circle                                      |

## 3. Usage Guidelines & Behavioral Contract

- **Restrained radar pulse**: Enable `pulse` only for actionable unread notices or claimable rewards requiring immediate attention; static filter markers or low-priority badges should set `pulse={false}` to render a calm two-layer static diamond.
- **Reduced motion support**: When the operating system requests `prefers-reduced-motion: reduce`, automatically suppress the expanding radar wave and fall back to the crisp static concentric diamond.

::warning
**Hide without unmounting**: Clearing an unread state must remove only the marker node itself — never unmount or remount the wrapped button or tab, preserving keyboard focus and transition state.
::
