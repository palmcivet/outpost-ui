---
title: Icon
description: Cross-framework specification for SVG icon scale, stroke geometry, polarity inheritance, and accessibility.
---

## 1. Glyph Geometry & Classification Rules

1. **General functional icons**: Directional indicators, system settings, filtering, sorting, and broadcast actions reuse clean `24 × 24` vector icon sets with `1.75px–2px` stroke weights and crisp terminals.
2. **Built-in industrial glyphs**: Distinct tactical control-panel symbols are drawn with geometric precision and named strictly by visual/semantic role rather than brand or external IP prefixes:
   - **Segmented close cross (`CloseIcon`)**: Four `45°` diagonal strokes (`2.8px` width, `butt` caps) converging toward the center while leaving a crisp square gap at the intersection.
   - **Rectilinear credit mark (`CreditIcon`)**: Orthogonal folded strokes paired with a short left crossbar using sharp `square` line caps.
   - **Concentric tactical diamond (`DiamondIcon`)**: An outer `45°` diamond wireframe enclosing a solid inner diamond core with strict four-axis symmetry.

## 2. Size Scale & Host Pairing

| Size Tier      | Dimensions  | Recommended Host Pairing                                                    |
| -------------- | ----------- | --------------------------------------------------------------------------- |
| `xs`           | `12 × 12px` | Compact inline tags and auxiliary status markers                            |
| `sm`           | `14 × 14px` | Small capsules (`32px`), `icon-sm` buttons, and `24px` concentric discs     |
| `md` (default) | `16 × 16px` | Medium buttons (`40px`), list action rows, and `28px–36px` concentric discs |
| `lg`           | `20 × 20px` | Large circular buttons (`icon-lg`) and standalone panel header actions      |
| `xl`           | `24 × 24px` | Primary navigation entries, empty states, and onboarding feature cards      |

## 3. Tone & Polarity Inheritance

- **Inherited (`current`, default)**: Binds to `currentColor` so icons placed inside porcelain capsules, tactical dark buttons, or polarity-inverted discs automatically achieve optimal contrast without manual overrides.
- **Explicit semantic tones (`fg` / `muted` / `accent` / `notify`)**: When rendered standalone alongside body text, bind directly to `--color-op-*` semantic foreground tokens; raw color literals are forbidden.

## 4. Accessibility Contract

::note
Dual-mode accessibility contract: hide icons when accompanied by visible copy, and expose explicit `role="img"` + `aria-label` when conveying standalone meaning.
::

- **Decorative mode (default)**: When an icon accompanies visible text inside a button or menu item, hide it from assistive technology (`aria-hidden="true"`, `focusable="false"`) to prevent redundant announcements.
- **Semantic mode**: When an icon conveys standalone meaning without adjacent text, expose `role="img"` and an explicit `aria-label` while stripping any underlying `aria-hidden` attribute.
