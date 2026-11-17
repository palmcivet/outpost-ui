---
seo:
  title: "End UI · Arknights: Endfield UI Component Library"
  description: "Design system and UI component library distilled from Arknights: Endfield controls."
---

::u-page-hero
#title
End UI

#description
Design system and multi-framework component library distilled from the in-game controls of Arknights: Endfield.

#links
  :::u-button
  ---
  color: primary
  size: lg
  to: /en/react/getting-started/installation
  trailing-icon: i-lucide-arrow-right
  ---
  Get Started
  :::

  :::u-button
  ---
  color: neutral
  icon: i-lucide-swatch-book
  size: lg
  to: /en/design-system/introduction
  variant: outline
  ---
  Design System
  :::

#default
  :::u-page-grid
    ::::u-page-card
    ---
    icon: i-lucide-swatch-book
    title: Design System
    description: Scope, visual principles, semantic OKLCH tokens, and cross-framework accessibility contracts.
    to: /en/design-system/introduction
    ---
    ::::

    ::::u-page-card
    ---
    icon: i-simple-icons-react
    title: React
    description: Installation, Tailwind CSS v4 entrypoints, interactive component demos, and props APIs.
    to: /en/react/getting-started/installation
    ---
    ::::

    ::::u-page-card
    ---
    icon: i-lucide-wrench
    title: Development
    description: Component workflow, token and polymorphic rendering pitfalls, and documentation build notes.
    to: /en/development/workflow
    ---
    ::::
  :::
::
