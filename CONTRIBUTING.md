# CONTRIBUTING

## Repository Structure

```
.agents/skills/     Component development workflow skills for this repo
packages/
  theme/            Cross-framework CSS tokens, `@layer components` styles, and drawing specs
  react/            React semantic DOM/ARIA components + tests + demos + docs
  docs/             Docus site shell, rendering framework implementations and design specs at standalone paths
```

## Development

Requires Node.js 22+.

```bash
pnpm build    # Full build
pnpm check    # Type checking
pnpm test     # Unit tests
pnpm lint     # Code style lint
pnpm format   # Code formatting
```

## Skill Management

Public workflow skills live in `.agents/skills/` and are managed with `npx skills`; local editor-private helper skills are ignored by `.gitignore`.

```bash
npx skills list
```

## Tech Stack

- TypeScript 6, `strict` + `verbatimModuleSyntax` + `noUncheckedIndexedAccess`
- Packages are built with tsdown, outputting ESM + `.d.ts`
- Formatting and linting with Biome
- Docs site uses Nuxt 4 + Docus 5, with content in Markdown + MDC

### React

Shadcn-style: component source lives in the repository and can be modified directly, and visual parameters uniformly consume design tokens from `@outpost-ui/theme`.

- React 19, function components, named exports
- Tailwind CSS v4
- Single source of truth for style tokens is `packages/theme/src/tokens.css`
