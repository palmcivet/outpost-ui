---
seo:
  title: "Outpost UI · UI Design System Inspired by Arknights: Endfield"
  description: "Design system and multi-framework component library distilled from the in-game controls of Arknights: Endfield."
---

::u-page-hero
#title
Outpost UI

#description
Design system and multi-framework component library distilled from the in-game controls of Arknights: Endfield — deploying prefabricated UI primitives with cross-framework OKLCH tokens and accessible contracts.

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
  icon: i-lucide-book-open
  size: lg
  to: /en/guide/overview/introduction
  variant: outline
  ---
  Read Guide
  :::

#default
  :::u-page-grid
    ::::u-page-card
    ---
    icon: i-lucide-book-open
    title: Guide
    description: Project overview, naming rationale, visual principles, semantic OKLCH tokens, and accessibility contracts.
    to: /en/guide/overview/introduction
    ---
    ::::

    ::::u-page-card
    ---
    icon: i-simple-icons-react
    title: React Components
    description: Installation, Tailwind CSS v4 entrypoints, interactive bilingual demos, and props APIs.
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
