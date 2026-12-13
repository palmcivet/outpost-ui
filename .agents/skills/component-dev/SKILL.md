---
name: component-dev
description: End-to-end workflow for adding or updating components, theme tokens, unit tests, interactive demos, and bilingual Docus documentation across packages/theme and framework packages. Use during authoring sessions when creating or iterating components and docs.
---

# Component Development & Documentation Workflow

Use this skill during authoring sessions. Read the repository's specification documents as implementation references, and **do not invoke `code-review` automatically**—review is triggered explicitly by the user (recommended in a separate session).

## Stage 0: Load Authoritative References

Before writing code or prose, read the canonical specifications instead of guessing conventions:

- **Tokens & Polarity**: `packages/docs/content/zh-cn/guide/2-design-system/2-tokens.md`
- **Accessibility & DOM Contract**: `packages/docs/content/zh-cn/guide/2-design-system/3-component-contract.md`
- **Composition Patterns & Interaction Rules**: `packages/docs/content/zh-cn/guide/2-design-system/4-patterns.md`
- **Component, Demo & Test Conventions**: `packages/docs/content/zh-cn/development/1-conventions/1-component-and-testing.md`
- **ASD-STE100 Authoring & MDC Parity**: `packages/docs/content/zh-cn/development/1-conventions/2-docs-and-authoring.md`
- **Known Pitfalls (when touching build/SSR/MDC)**: `packages/docs/content/zh-cn/development/2-pitfalls/`

## Stage 1: Visual Measurement Input (Optional)

1. If an external visual measurement skill is linked locally under `.cursor/skills/`, read its OKLCH color, layer anatomy, and geometric invariant outputs first.
2. Enforce strict repository isolation per `1-component-and-testing.md` (zero copied screenshots or external path/repo references).

## Stage 2: Shared Tokens, Contract CSS & Specification (`packages/theme/`)

1. Determine the component's granularity (`scope: "atomic" | "domain"`) and variant-level design origins (`Game Canon`, `Extrapolated`, `Web Utility`) per `3-component-contract.md`. Do not add a variant or size step without a real, repeating scene. A one-off deviation is an Override. Repeating page assembly belongs in `4-patterns.md`, not in a new component.
2. Define required `--*-op-*` tokens as standard CSS custom properties in `packages/theme/src/tokens.css` (plus `@theme inline reference` mappings in `packages/theme/src/tailwind.css`) following `2-tokens.md`. Keep functional `warning` / `danger` / `success` hues off `accent` and `notify`. Use `--shadow-op-elevation-*` for container altitude and `--shadow-op-btn-*` for control bevels. Author the framework-agnostic `@layer components` stylesheet in `packages/theme/src/components/<name>/<name>.css` keyed strictly on `[data-slot="op-<name>"]` (child slots `op-<name>-<part>`) / `data-*` / native HTML & ARIA states, and import it from `packages/theme/src/styles.css`.
3. Author or update bilingual cross-framework specifications in `packages/theme/src/components/<name>/<name>.{cn,en}.md` (including `scope` in frontmatter, unnumbered headings, geometry, formulas, token bindings, `:origin-badge{origin="canon" | "extrapolated" | "web-utility"}` in specification origin tables/lists, sizes, state matrix, and accessibility).

## Stage 3: Framework Implementation (`packages/<framework>/src/components/<name>/`)

1. Create or update colocated `index.ts`, `<name>.tsx`, `<name>.test.tsx`, `<name>.demo.tsx`, `<name>.cn.md`, and `<name>.en.md`, and register flat, tree-shakeable exports in package `src/index.ts` and `src/demos.ts` (both `atomic` and `domain` components share the flat `src/components/<name>/` directory and `src/index.ts` entrypoint).
2. Keep framework components as thin semantic DOM + ARIA adapters emitting `data-slot` / `data-*` hooks (zero duplicated utility recipes, `cva`, or `tailwind-merge`), and follow all polymorphic, bilingual `COPY[locale]` demo, SSR bundling (`tsdown.config.ts`), and non-brittle unit test rules defined in `3-component-contract.md` and `1-component-and-testing.md`.

## Stage 4: Bilingual Documentation (`*.{cn,en}.md`)

1. Ensure both `.cn.md` and `.en.md` declare matching `scope` (`"atomic" | "domain"`) in frontmatter.
2. Author `.cn.md` and `.en.md` following the ASD-STE100, unnumbered headings, layout-first, flush-left MDC, and structural 1-to-1 demo parity rules in `2-docs-and-authoring.md`.

## Stage 5: Pre-Handoff Gate

1. Run the workspace verification pipeline and resolve any failures:

```bash
pnpm format && pnpm lint && pnpm test && pnpm check && pnpm build
```

2. Stop after handoff—do not auto-run a review pass. Remind the user they can explicitly run `/code-review` in a fresh session when ready.
