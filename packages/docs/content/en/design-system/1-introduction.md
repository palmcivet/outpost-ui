---
title: Introduction
description: Scope and architectural positioning of End UI.
---

End UI is a design system and component library distilled from the in-game interface language of _Arknights: Endfield_.

## Positioning

- **Specification before bindings**: Visual tokens, interaction states, and accessibility baselines are defined upstream, then implemented per framework (starting with [React](/en/react/getting-started/installation)).
- **Composable web primitives**: End UI provides reusable controls rather than pixel-by-pixel clones of complete game screens.
- **Independent framework coverage**: Component availability is tracked per framework in the top navigation.
