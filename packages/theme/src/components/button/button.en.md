---
title: Button
description: Cross-framework specification for capsule geometry, detached halo rings, flexible connector lines, and concentric icon discs.
scope: atomic
---

## Visual Anatomy & Drawing Laws

### Stadium Silhouette & Detached Halo

- **Primary silhouette**: Full stadium rounding (`--radius-op-pill`: `9999px`) with a `1px` solid border.
- **Detached outer halo**: `2px` transparent clearance surrounded by a `1px` contour ring (`outline: 1px solid var(--color-op-halo-*); outline-offset: 2px;`).
- **Row density**: Enabled by default in standalone toolbars; disabled inside dense list or settings rows.

::warning
Keep the `2px` halo clearance truly transparent so underlying surfaces show through — never fake it with an opaque `box-shadow`.
::

### Top Inner Highlight & Micro-Texture

- **Bevel & shadow**: Porcelain surfaces combine a constant `1px` inner top highlight (`inset 0 1px 0 oklch(1 0 0 / 0.95)`) with a soft drop shadow (`--shadow-op-btn-light`). The drop color `--color-op-elevation-light` only raises its alpha on a dark canvas.
- **Topographic overlay**: Layer `--background-image-op-topo-*` (`5%–6%` opacity) over `background-color` so hover/active states transition fill lightness without flickering the texture.

### Flexible Left Connector Line

- Built from **left dot (`4px`) + hairline (`1px`) + right dot (`4px`)** (`•━━━━━━•`) using `currentColor` at `30%–50%` opacity.
- **Elastic alignment**: Uses `flex: 1` with a minimum width floor to absorb label length differences across fixed-width sibling buttons.

### Polarity-Inverted Concentric Icon Disc

::note
**Three-way concentric inset**: The trailing circular disc maintains equal top, bottom, and right clearance: `inset = (H - D) / 2`.
::

| Tier | Capsule Height `H` | Disc Diameter `D` | Clearance `inset`                   | Polarity Inversion                             |
| ---- | ------------------ | ----------------- | ----------------------------------- | ---------------------------------------------- |
| `sm` | `32px`             | `24px`            | `4px` (`3px` padding inside border) | `default`: charcoal disc + porcelain glyph     |
| `md` | `40px`             | `28px`            | `6px` (`5px` padding inside border) | `secondary`: porcelain disc + charcoal glyph   |
| `lg` | `48px`             | `36px`            | `6px` (`5px` padding inside border) | `primary`: charcoal disc + signal-yellow glyph |

## Variant Semantics & Design Origin

| Variant     | Design Origin                        | Surface & Foreground Tokens                                                                         | Intended Scenario                        | Constraint                        |
| ----------- | ------------------------------------ | --------------------------------------------------------------------------------------------------- | ---------------------------------------- | --------------------------------- |
| `default`   | :origin-badge{origin="canon"}        | `--color-op-porcelain` / `--color-op-porcelain-fg`                                                  | Standard high-frequency actions          | —                                 |
| `primary`   | :origin-badge{origin="canon"}        | `--color-op-accent` / `--color-op-accent-fg`                                                        | Single primary confirmation or highlight | Max one per action group          |
| `secondary` | :origin-badge{origin="canon"}        | `--color-op-tactical` / `--color-op-tactical-fg`                                                    | Secondary or batch cleanup actions       | —                                 |
| `ghost`     | :origin-badge{origin="extrapolated"} | Transparent / `--color-op-fg`, hover `--color-op-ghost-hover`                                       | Compact toolbar and table header actions | Outer halo disabled by default    |
| `link`      | :origin-badge{origin="web-utility"}  | Transparent / `--color-op-link`, resting `1px` rule (`--color-op-link-underline`), hover solid line | Inline text and route navigation         | Halo disabled; no form submission |

- **Inline metrics**: `link` does not use the capsule height. Height follows the content, line height is inherited, weight is `400`, and inline padding is `0.125rem`. Text wraps and stays selectable.

## Size Scale

| Tier           | Capsule Height | Font Size | Matched Circular Size   |
| -------------- | -------------- | --------- | ----------------------- |
| `sm`           | `32px`         | `12px`    | `icon-sm` (`32 × 32px`) |
| `md` (default) | `40px`         | `14px`    | `icon` (`40 × 40px`)    |
| `lg`           | `48px`         | `16px`    | `icon-lg` (`48 × 48px`) |

Keep the size scale closed. Do not add `xs`, `xl`, or a one-off height to match a single frame.

## States & Accessibility

- **Default**: Establishes surface polarity, top inner highlight, and detached halo.
- **Hover**: Signals interactivity only. Elevates surface lightness and halo contrast without layout shift.
- **Active**: `100ms` transition to pressed tone and recessed shadow (`--shadow-op-btn-press`); no spring bounce.
- **Focus-visible**: :kbd{value="Tab"} focus renders a `2px` high-contrast ring (`--color-op-focus`).
- **Disabled**: `45%` opacity with pointer events disabled.
- **Accessibility**: Icon-only sizes require `aria-label`; link hosts (`<a>`) must never receive `type="button"`.
