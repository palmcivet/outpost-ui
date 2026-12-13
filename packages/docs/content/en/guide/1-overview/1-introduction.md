---
title: Introduction
description: Naming, positioning, component design, and maturity of Outpost UI.
---

Outpost UI is a production-ready design system. It consists of a design specification and a component library.

The specification distills geometry, materials, and state feedback from the industrial interface of _Arknights: Endfield_. From these rules, it provides a ready-to-use React component library.

## Naming

The name follows the _Arknights: Endfield_ slogan **“Over the Frontier, Into the Front”**, on three levels:

- **Prefabricated deployment**: An outpost drops standardized cabin modules onto the frontier and assembles them on site. The library drops calibrated UI primitives into an application the same way.
- **Spatial imagery**: Compared with the broader name `End UI` (the previous name), `Outpost` points directly to beacons, metal bulkheads, and high-contrast signal lamps.
- **Trademark boundary**: The package scope (`@outpost-ui/*`) and the component and icon APIs use generic public-domain terms. They do not use the game brand, and they include no unpacked game art.

## Positioning

Aesthetics follow the geometry and material order of _Arknights: Endfield_. Engineering and interaction follow modern Web component libraries.

This project serves:

- **Game ecosystem and community developers**: wikis, base and production planners, team and stat calculators, fan project sites
- **Developers who need an industrial or tactical sci-fi interface**: developer tools, AI consoles, hardware and robot monitors, technical documentation sites

## Component design

Components split by granularity into atomic components and domain components. A page pattern is not a component. When you add a component or variant, first decide which layer it belongs to. Write that decision in the origin mark on its design specification. Do not add a variant without a real, repeating scene.

### Game Canon `canon`

Controls that appear often in the game and define the interface.

### Extrapolated `extrapolated`

Interactive controls with no direct in-game counterpart.

### Web Utility `web-utility`

Lightweight variants that exist only for HTML semantics and body text.

## Component maturity

| Stage              | Meaning                                                                                 |
| ------------------ | --------------------------------------------------------------------------------------- |
| **Planned**        | Category and design intent are confirmed. Implementation is not final.                  |
| **In development** | DOM structure, interaction, or tokens are still being calibrated.                       |
| **Experimental**   | Installable for trial. The API may still change slightly.                               |
| **Stable**         | Unit tests, bilingual docs, and accessibility checks are complete. Safe for production. |
