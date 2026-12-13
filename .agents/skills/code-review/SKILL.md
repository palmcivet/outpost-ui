---
name: code-review
description: Explicit multi-dimensional audit workflow for components, theme tokens, bilingual documentation, and the docs site shell. Run only when explicitly invoked, ideally in a fresh session separate from authoring.
disable-model-invocation: true
---

# Code, Accessibility & Documentation Review Workflow

Run this skill when explicitly triggered via `/code-review` (recommended in a dedicated session separate from authoring) to audit changes across `packages/theme`, `packages/<framework>`, and `packages/docs`.

## Step 1: Load Canonical Baselines

Read the repository's single-source specification documents to ground every check:

1. **Tokens & Naming Scope**: `packages/docs/content/zh-cn/guide/2-design-system/2-tokens.md`
2. **Accessibility & DOM Contract**: `packages/docs/content/zh-cn/guide/2-design-system/3-component-contract.md`
3. **Composition Patterns & Interaction Rules**: `packages/docs/content/zh-cn/guide/2-design-system/4-patterns.md`
4. **Component, Demo & Test Conventions**: `packages/docs/content/zh-cn/development/1-conventions/1-component-and-testing.md`
5. **ASD-STE100 Authoring, MDC Parity & Docs Shell**: `packages/docs/content/zh-cn/development/1-conventions/2-docs-and-authoring.md`
6. **Engineering Pitfalls**: `packages/docs/content/zh-cn/development/2-pitfalls/`
7. **Target Component Specs**: `packages/theme/src/components/<name>/<name>.{cn,en}.md`

## Step 2: Five-Dimensional Audit

Audit all touched files against the loaded baselines across five dimensions:

1. **Accessibility & Polymorphic Contract** (`3-component-contract.md`): Semantic primitives, keyboard loop, `:focus-visible` contrast, non-text/status labeling, `prefers-reduced-motion: reduce` handling, polymorphic host safety, and `data-slot` / `data-*` hooks.
2. **Docs Site Shell & SSR Determinism** (`2-docs-and-authoring.md` §4 & `2-pitfalls/`): Deterministic SSR state/singletons, lifecycle cleanup of timers and imperative roots, single-source config (`navigation.config.ts`, `useGitHubConfig()`), and restraint on custom Docus overrides.
3. **ASD-STE100 Clarity, Scope Metadata & Demo Parity** (`2-docs-and-authoring.md`): Matching `scope` (`"atomic" | "domain"`) frontmatter across theme and framework `.cn.md` / `.en.md` files, `:origin-badge{origin="..."}` badges restricted to design-system guides and `packages/theme/` specifications (keeping implementation demos and `::field` APIs badge-free), zero hardcoded numeric prefixes (`1.`, `1.1`) in Markdown headings, zero filler prose under headings or redundant demo banners, scannable STE100 structure (`::field` starting with default value in `1–2` sentences), flush-left MDC syntax, `.cn.md` / `.en.md` completeness, and structural 1-to-1 parity between live demos and Markdown code blocks.
4. **Token Purity, CSS Contract & Test Resilience** (`2-tokens.md` & `1-component-and-testing.md`): Zero raw color literals or arbitrary brackets, component drawing rules consolidated in `packages/theme/src/components/<name>/<name>.css` under `@layer components`, scope-minimal naming, icon primitive reuse, dead-code removal, and non-brittle unit tests.
5. **Variant Admission, Patterns & Hue Isolation** (`4-patterns.md`): No new variant without a repeating scene; patterns stay off the component sidebar; hover never hides actions; at most one `primary` per action group; functional status colors stay off `accent` and `notify`.

## Step 3: Report, Remediate & Verify

1. **Structured Report**: List findings grouped by severity before editing:
   - `[P1 | P2 | P3] path/to/file:line — Violation summary & concrete fix`
2. **Remediation**: Unless the user explicitly asked for a read-only report, fix all identified issues directly.
3. **Verification Gate**: Run the full gate (for read-only audits, skip `pnpm format` and start from `pnpm lint`):

```bash
pnpm format && pnpm lint && pnpm test && pnpm check && pnpm build
```
