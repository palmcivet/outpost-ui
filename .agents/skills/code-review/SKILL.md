---
name: code-review
description: Independent code, accessibility (a11y), Nuxt/Vue/Docus best-practice, and simplicity review workflow. Use in a dedicated review session to audit components, theme tokens, documentation, and the docs site shell.
---

# Code, Accessibility & Documentation Review Workflow

Use this skill in a dedicated review session (separate from the authoring session) to audit recent changes or existing modules across `packages/theme`, `packages/react`, `packages/vue`, and `packages/docs`.

## 1. Accessibility (a11y) Audit

- **Semantic Primitives & Keyboard Loop**:
  - Verify interactive controls use native HTML elements (`<button>`, `<input>`) or accessible primitives with full keyboard operability (`Tab`, `Enter`, `Space`, `Escape`).
  - Check that `asChild` polymorphism never leaks `type="button"` onto non-button hosts (`<a>`) and always passes a single React element child into `<Slot>`.
- **Focus Visibility & Contrast**:
  - Confirm `:focus-visible` renders a high-contrast outline (`--color-op-focus`) in both `[data-theme="light"]` and `[data-theme="dark"]` contexts; flag any `outline-none` that lacks a corresponding `focus-visible:outline-*` replacement.
- **Non-Text & Status Labeling**:
  - Ensure all icon-only buttons (`size="icon*"`) carry an explicit `aria-label` in demos, tests, and docs.
  - Verify decorative icons default to `aria-hidden="true"` and switch to `role="img"` + `aria-label` (stripping any inner `aria-hidden`) when `label` is passed.
  - Confirm status indicators expose `role="status"` when `label` is provided.
- **Motion Reduction**:
  - Verify continuous or pulsing animations (such as radar diamond waves) include `motion-reduce:hidden` or respect `prefers-reduced-motion: reduce`.

## 2. Nuxt 4, Vue 3 & Docus Best Practices Audit (`packages/docs/`)

- **SSR & Hydration Determinism**:
  - Check that shared composables use `useState`, `useAsyncData`, and `effectScope` singletons (like `useFrameworkTabs`) so server prerendering and client hydration stay 100% consistent without registering duplicate watchers per component instance.
  - Ensure client-only browser APIs (`localStorage`, `navigator.clipboard`) are guarded or run inside event handlers / `onMounted`.
- **Lifecycle & Resource Cleanup**:
  - Verify timers (`setTimeout` / `setInterval`) and imperative DOM roots (`createRoot` / `hydrateRoot`) are cleaned up via `onScopeDispose` or `onBeforeUnmount`.
- **Single-Source Configuration & Layer Restraint**:
  - Confirm top-level navigation order, icons, and framework metadata come exclusively from `navigation.config.ts`, and repository links come from `useGitHubConfig()`.
  - Check that overrides under `packages/docs/app/` do not duplicate built-in Docus / Nuxt UI capabilities (`UHeader`, `UPage`, `UContentNavigation`, `USelect`, `UFieldGroup`, `UTooltip`, `UColorModeButton`).

## 3. Docus Documentation & Demo Fidelity Audit

- **1-to-1 Demo / Code Parity**:
  - Compare every `*.demo.tsx` entry against its corresponding `:::tabs-item{label="代码" | "Code"}` block in `<name>.{cn,en}.md` to ensure rendered components, props, and interactive states match 1-to-1.
- **MDC Feature Utilization**:
  - Verify component docs use `::tabs` for preview/code switching, `::field-group` + `::field` for props APIs, `::code-group{sync="pm"}` for install commands, `[filename]` headers on code blocks, `::steps` for sequential guides, `::note` / `::tip` / `::warning` for callouts, and `:kbd` for keyboard keys (flag any raw `$$...$$` math formulas or unstyled tables where structured MDC components fit better).
- **Bilingual Completeness**:
  - Confirm component specs (`packages/theme/src/components/<name>/`) and usage docs (`packages/react/src/components/<name>/`) have complete, equivalent `.cn.md` and `.en.md` files, and all internal links use query-string-free standalone paths.

## 4. Token Contract, De-duplication & Simplicity Audit

- **Zero Raw Literals & `tailwind-merge` Safety**:
  - Grep component sources for forbidden raw values (`#hex`, `rgb()`, `oklch()`, or arbitrary pixel brackets `-[...]`).
  - Confirm any custom non-color `@theme` namespaces (`--background-image-op-*`, `--radius-op-*`, `--shadow-op-*`, `--spacing-op-*`) are registered in `packages/react/src/lib/cn.ts` so `cn()` never strips surface background colors.
- **Scope-Minimal Naming**:
  - Ensure no brand or external IP prefixes leak into exported component/icon names, DOM attributes (`data-slot`, `data-theme`), or state keys.
- **Eliminate Redundancy**:
  - Remove dead code, unused exports/props, duplicate inline SVGs (reuse glyphs from `@/components/icon`), and cross-package CSS coupling (demos must use standard Tailwind utilities rather than private classes from `packages/docs`).
- **Verification Gate**:
  - Run `pnpm format && pnpm lint && pnpm test && pnpm check && pnpm build` and verify zero errors or broken prerendered routes.
