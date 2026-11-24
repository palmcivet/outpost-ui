---
title: Button
description: Cross-framework drawing and usage specification for capsule geometry, detached halo rings, flexible connector lines, and concentric icon discs.
---

## 1. Visual Anatomy & Drawing Laws

A complete capsule button is composed of five geometric layers. Every framework implementation must adhere to the following drawing rules:

### 1.1 Stadium Silhouette & Detached Outer Halo

- **Primary silhouette**: Both capsule buttons and circular icon-only buttons share full stadium rounding (`--radius-op-pill`: `9999px`) with a crisp `1px` solid structural border.
- **Detached outer halo**: Leave a **true `2px` transparent gap** outside the primary border, surrounded by a `1px` contour ring (`outline: 1px solid var(--color-op-halo-*); outline-offset: 2px;`).
- **Density toggle**: Standalone toolbars enable the halo ring by default; when buttons are embedded inside dense list or settings rows, disable the halo so adjacent rows do not visually collide.

::warning
The `2px` clearance between the button border and outer halo must remain truly transparent so underlying canvas surfaces and grid textures show through — never fake the gap with an opaque `box-shadow`.
::

### 1.2 Top Inner Highlight & Elevation Shadow

Porcelain surfaces render a `1px` bright inner top highlight (`inset 0 1px 0 oklch(1 0 0 / 0.95)`) paired with a soft downward shadow (`--shadow-op-btn-light`), keeping light buttons crisp and elevated even when placed atop light industrial gray panels.

### 1.3 Subtle Topographic Micro-Texture

Filled capsules layer a low-contrast (`5%–6%` opacity) organic horizontal contour texture (`--background-image-op-topo-light` / `--background-image-op-topo-dark`) above a solid `background-color`. Separating fill color and background image ensures hover and active transitions animate surface lightness smoothly without flickering the texture.

### 1.4 Flexible Left Connector Line

- Positioned to the left of the label, built from a **left circular node (`4px`) + horizontal hairline (`1px`) + right circular node (`4px`)** (`•━━━━━━•`) inheriting `currentColor` at `30%–50%` opacity.
- **Elastic alignment rule**: The connector line absorbs horizontal flex space (`flex: 1` with a minimum width floor). When sibling buttons share a fixed outer width with labels of varying character lengths, the left line stretches or compresses automatically so trailing labels and circular badges stay strictly aligned.

### 1.5 Polarity-Inverted Concentric Icon Disc

::note
**Three-way concentric inset formula**: When a circular icon badge is embedded on the right end of a capsule, it must maintain equal clearance from the top, bottom, and right outer edges of the button: `inset = (H - D) / 2`.
::

- **Geometric dimensions**:
  - Small (`H = 32px`): disc diameter `D = 24px`, top/bottom/right outer clearance `4px` (right padding `--spacing-op-cap-sm: 3px` after accounting for the `1px` border).
  - Medium (`H = 40px`): disc diameter `D = 28px`, top/bottom/right outer clearance `6px` (right padding `--spacing-op-cap-md: 5px`).
  - Large (`H = 48px`): disc diameter `D = 36px`, top/bottom/right outer clearance `6px` (right padding `--spacing-op-cap-md: 5px`).
- **Polarity mirror pairing**:
  - Porcelain capsule (`default`) pairs with a **dark charcoal disc + porcelain glyph**;
  - Tactical dark capsule (`secondary`) inverts to a **porcelain disc + dark charcoal glyph**;
  - Signal yellow capsule (`primary`) pairs with a **dark charcoal disc + signal yellow glyph**.

## 2. Variant Semantics & Usage Guidelines

| Variant     | Bound Surface & Foreground Tokens                             | Intended Scenario                                                    | Anti-Pattern                                                    |
| ----------- | ------------------------------------------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------- |
| `default`   | `--color-op-porcelain` / `--color-op-porcelain-fg`            | Standard high-frequency actions (navigation, entry points, claiming) | —                                                               |
| `primary`   | `--color-op-accent` / `--color-op-accent-fg`                  | Single primary confirmation, highlight, or high-priority callout     | Never place multiple signal-yellow primary buttons side by side |
| `secondary` | `--color-op-tactical` / `--color-op-tactical-fg`              | Secondary actions alongside primary controls (clear, delete read)    | —                                                               |
| `ghost`     | Transparent / `--color-op-fg`, hover `--color-op-ghost-hover` | Panel header actions and low-weight triggers in compact toolbars     | Outer halo disabled by default                                  |
| `link`      | Transparent / `--color-op-link`, hover underline              | Inline navigational jumps within descriptive copy                    | Do not use for primary form submission                          |

## 3. Size Scale & Mixed Toolbar Alignment

Capsule buttons provide three height tiers paired with exact height-matched circular icon-only sizes so mixed horizontal toolbars align flush from top to bottom:

| Tier                   | Height / Dimensions | Font Size | Matched Circular Size   |
| ---------------------- | ------------------- | --------- | ----------------------- |
| Small (`sm`)           | `32px`              | `12px`    | `icon-sm` (`32 × 32px`) |
| Medium (`md`, default) | `40px`              | `14px`    | `icon` (`40 × 40px`)    |
| Large (`lg`)           | `48px`              | `16px`    | `icon-lg` (`48 × 48px`) |

## 4. State Matrix & Accessibility Baseline

- **Default**: Clearly establishes surface polarity, top inner highlight, and detached outer halo.
- **Hover**: Slightly elevates surface lightness and outer halo contrast; **never alters dimensions or causes layout shift**.
- **Active**: Switches immediately to pressed surface tone and recessed shadow (`--shadow-op-btn-press`) with a crisp `100ms` transition — no spring or bounce easing.
- **Focus-visible**: Focusing via :kbd{value="Tab"} upgrades the outer ring to a `2px` high-contrast focus indicator (`--color-op-focus`); focus rings must never be silently suppressed.
- **Disabled**: Drops opacity to `45%` and blocks pointer activation while preserving box-model footprint.
- **Screen readers & host semantics**: Circular icon-only buttons require an explicit accessible name (`aria-label`); polymorphic link hosts (`<a>`) must never receive a button-only `type` attribute.
