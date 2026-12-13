---
title: Icon
description: Cross-framework specification for SVG icon scale, stroke geometry, polarity inheritance, and accessibility.
scope: atomic
---

## Glyph Geometry & Design Origin

- **Built-in industrial glyphs** :origin-badge{origin="canon"}: Distilled 1:1 from in-game controls and named strictly by geometric/functional role:
  - `CloseIcon`: Four `45°` `butt`-capped strokes (`2.8px`) leaving a center square gap.
  - `CreditIcon`: Orthogonal folded `F` mark with a short left crossbar (`square` caps).
  - `DiamondIcon`: Outer `45°` diamond wireframe enclosing a solid inner diamond core.
- **General functional icon wrapper** :origin-badge{origin="extrapolated"}: Normalizes `24 × 24` community vector icons (`1.75px–2px` stroke weights) into a five-step scale and semantic tones.

## Size Scale & Host Pairing

Keep the size scale closed. Do not add a sixth step to match a single frame.

| Tier           | Dimensions  | Host Pairing                                            |
| -------------- | ----------- | ------------------------------------------------------- |
| `xs`           | `12 × 12px` | Compact inline tags and auxiliary badges                |
| `sm`           | `14 × 14px` | `sm` capsules (`32px`), `icon-sm` buttons, `24px` discs |
| `md` (default) | `16 × 16px` | `md` capsules (`40px`), list rows, `28px–36px` discs    |
| `lg`           | `20 × 20px` | `icon-lg` buttons (`48px`), panel header actions        |
| `xl`           | `24 × 24px` | Primary navigation entries and empty states             |

## Semantic Tones

- `current` (default): Inherits `currentColor` across porcelain, tactical dark, and inverted disc surfaces.
- `fg` / `muted` / `accent` / `notify`: Binds to `--color-op-*` foreground tokens when standalone.

## Dual-Mode Accessibility

- **Decorative mode (`label` omitted)**: Applies `aria-hidden="true"` and `focusable="false"`.
- **Semantic mode (`label` provided)**: Applies `role="img"` and `aria-label` while stripping inner `aria-hidden`.
