---
name: component-dev
description: End-to-end workflow for adding or updating components and authoring bilingual Docus documentation across packages/theme, packages/react, and packages/vue. Use in development sessions when creating or iterating components, tokens, demos, unit tests, and docs.
---

# Component Development & Documentation Workflow

Use this skill during development sessions when adding or updating components, design tokens, interactive demos, and bilingual documentation. (Code and architecture review is performed in a separate session via the `code-review` skill.)

## Stage 1: Visual Measurement Input

1. If a visual measurement skill or analysis report is available in the local workspace (e.g. linked under `.cursor/skills/`), consult its objective color (OKLCH), layer anatomy, and geometric invariant outputs first.
2. **Strict Repository Boundary**: Never copy reference screenshots into this repository, and never reference external repository names, local mount paths, or screenshot filenames anywhere in code, comments, or docs. High-level prose in user-facing docs may naturally mention that the visual language is inspired by _Arknights: Endfield_, while package scopes and code identifiers stay strictly trademark-free.

## Stage 2: Shared Tokens & Cross-Framework Specification (`packages/theme/`)

1. **Token-First (`packages/theme/src/tokens.css`)**:
   - Define all colors, radii, shadows, concentric spacing offsets, animations, and inline SVG textures inside `@theme` under the `--*-op-*` namespace.
   - Use CSS `light-dark()` for adaptive canvas, surface, border, halo, ghost/link foreground, and focus tokens so controls maintain crisp contrast across both light panels (`[data-theme="light"]`) and dark HUDs (`[data-theme="dark"]`).
2. **Bilingual Component Specification (`packages/theme/src/components/<name>/<name>.{cn,en}.md`)**:
   - Document how the component is drawn (layered anatomy, geometric formulas, polarity symmetry, token bindings) and how it is used (variant semantics, size pairing, state matrix, accessibility baseline) in a framework-agnostic manner.
   - Maintain complete, equivalent Chinese (`.cn.md`) and English (`.en.md`) specifications.

## Stage 3: Framework Component Implementation (`packages/react/src/components/<name>/`)

1. **Colocated Files**:
   - Maintain `index.ts`, `<name>.tsx`, `<name>.test.tsx`, `<name>.demo.tsx`, `<name>.cn.md`, and `<name>.en.md`.
   - Export public symbols in `packages/react/src/index.ts` and register demos in `packages/react/src/demos.ts`.
2. **Variant & DOM Contract**:
   - Never use raw color or pixel literals (`#fff`, `12px`, `rgba(...)`, `oklch(...)`, or arbitrary brackets like `h-[42px]`) in component code.
   - Register any new non-color `@theme` namespaces (`--background-image-op-*`, `--radius-op-*`, `--shadow-op-*`, `--spacing-op-*`) in `packages/react/src/lib/cn.ts` via `extendTailwindMerge` so `cn()` never strips surface colors.
   - Export both `<Component>` and `<component>Variants` (`cva`), typing props via `ComponentProps<"..."> & VariantProps<typeof ...Variants>`.
   - Attach `data-slot="<name>"` to the root element and expose primary variants via `data-*` attributes (`data-variant`, `data-size`, etc.).
   - Follow scope-minimal naming: never prefix exported components, bespoke glyphs (`CloseIcon`, `CreditIcon`, `DiamondIcon`), DOM hooks, or state keys with brand or external IP names.
3. **Safe Polymorphism (`asChild`)**:
   - In `asChild` mode (`@radix-ui/react-slot`), never inject `type="button"` onto non-button hosts (`<a>`), and ensure `<Slot>` always receives a single React element child even when optional inner decorations are active.
   - Keep demo-only icon packages (`lucide-react`) in `devDependencies` and `deps.alwaysBundle` in `packages/react/tsdown.config.ts`.

## Stage 4: Bilingual Documentation & Docus Native Features

1. **Route & Language Parity**:
   - Every document owns a distinct, query-string-free path (`/zh-cn/react/components/<name>`, `/zh-cn/theme/components/<name>`).
   - Component usage docs, API reference, and design specifications must be authored in full for both Chinese (`.cn.md`) and English (`.en.md`).
2. **Maximize Docus & Nuxt UI MDC Capabilities**:
   - **Preview / Code Tabs**: Wrap every interactive demo in `::tabs` with `:::tabs-item{icon="i-lucide-eye" label="预览" | "Preview"}` (`::::react-demo{demo="<name>/<key>"}`) and `:::tabs-item{icon="i-lucide-code" label="代码" | "Code"}`. The TSX code block must match the actual structure, props, and interactive state rendered by `*.demo.tsx` 1-to-1.
   - **Props API**: Use `::field-group` and `::field{name="..." type="..."}` rather than hand-rolled tables for component props.
   - **Code Groups & Filenames**: Use `::code-group{sync="pm"}` for package manager commands and attach `[filename]` headers to standalone code blocks.
   - **Callouts, Steps & Keys**: Use `::steps` for sequential workflows, `::note` / `::tip` / `::warning` for callouts, and `:kbd{value="Tab"}` for keyboard keys (never use unparsed `$$...$$` math blocks).
   - **Top-Level MDC Formatting**: Write MDC block colons (`::`, `:::`, `::::`) flush-left with inline attributes (`{key="value"}`) so `biome format` formats Markdown cleanly without escaping.

## Stage 5: Pre-Handoff Verification

Before concluding the development session and handing off to a separate review session, run:

```bash
pnpm format && pnpm lint && pnpm test && pnpm check && pnpm build
```
