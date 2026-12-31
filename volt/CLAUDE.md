# Volt — agent & developer guide

Volt is a commercial TanStack Start boilerplate (SSR React) with a token-driven design system, a dashboard shell, dual RPC (tRPC + oRPC), Drizzle + PostgreSQL, a typed GraphQL SDK (gqlkit), light/dark theming, and typesafe env. This is the operating guide for AI agents and developers working in the codebase.

## Repository layout

- `src/` — the app. Routes are file-based (TanStack Router); `src/routes/__root.tsx` is the document shell.
- `src/routes/demo/` + `src/demo/` — the demo/showcase, fully isolated. Delete both to strip the demos.
- `src/components/ui/` — the design system (basecn / Base UI) + the bespoke `ServerDataTable`.
- `src/components/` — the app frame (`admin-shell.tsx`), its menu (`nav-sections.ts`), its name and signed-in user (`app-identity.ts`) and the shared form scaffolding (`form/form-kit.tsx`).
- `src/integrations/` — self-contained modules: drizzle · trpc · orpc · tanstack-query · sentry.
- `src/generated/sdk/` — the generated gqlkit GraphQL SDK. **Do not edit by hand.**
- `src/lib/` — utils, theme, `seo`, `gql-clients`.
- `src/styles.css` — Tailwind v4 + design tokens (colors + control density). Dark mode is the `.dark` class.
- `public/` — runtime assets (favicon, PWA icons, logo). App-facing, not the brand kit.
- `volt/` — everything Volt-specific (this guide, `README.md`, `CONTRIBUTING.md`, `rules/`, `brand/`, `docs/`). Updated as one unit; deletable when you make the repo your own.
- `.claude/rules/` — **your** project rules (Volt never writes there); Volt's baseline rules live in `volt/rules/`.

## Code standards

Before writing or editing code, read **`volt/rules/code-standards.md`** — the standing engineering bar (full type safety, zero hardcoded strings for closed-set values, context-dense comments, modular/no-slop structure) plus pre/post-flight checklists. The stack-specific rules below are the short version; that file is the full one.

For any React / TSX / styling work, also read **`volt/rules/frontend.md`** — the full concrete frontend ruleset (the commandments, design tokens, components, forms, data fetching, routing, dialogs, tables, SSR safety, and verbatim-className UI patterns).

## Conventions (do / don't)

- **Never use `process.env` directly.** Use the typesafe env objects: `env` from `@/env/server`, `drizzleEnv` from `@/integrations/drizzle/env`. Raw access bypasses validation and loses type safety.
- **Never edit generated files:** `src/generated/**` and `src/routeTree.gen.ts`. Regenerate them instead.
- **Styling is token-first.** Change density/colors via the CSS variables in `src/styles.css`; don't hardcode per-component sizing. Every token has a `.dark` value, so dark mode "just works."
- **UI components** come from basecn (the Base UI port of shadcn): `pnpm dlx shadcn@latest add https://basecn.dev/r/<name>.json`.
- **Per-route document titles** are typesafe via `seo()` in `src/lib/seo.ts` + the route `head` option.

## Commands (Taskfile — run `task --list`)

- `task dev:guard` — dev server via portless at **https://volt.localhost**, auto-restarts on crash (use day-to-day). Plain `pnpm dev` serves http://localhost:3000.
- `task typecheck` (tsc) · `task check` (biome) · `task build`.
- `task db:push | db:generate | db:migrate | db:studio` — Drizzle.
- `task gqlkit:all` — regenerate the GraphQL SDK · `task branding:gen` — regenerate app icons · `task screenshots` — capture demo screenshots.
- `task hooks:install` — enable the pre-commit secret scanner (gitleaks + regex fallback; one-time per clone) · `task secrets:scan` / `secrets:scan:staged`. Never commit real secrets — use `.env` + the typed env.
- The dev URL is derived from `portless.json` (`name` → `https://<name>.localhost`).

## Git

- Conventional commits: `type(scope): description`. See `volt/rules/git-commit.md`.
- Never include AI attribution — no "Generated with Claude Code", no "Co-Authored-By: Claude".

## Docs

- Documentation home (navigable index): `volt/docs/README.md`.
- Setup + dev workflow: `volt/docs/getting-started.md`; project map: `volt/docs/project-structure.md`; env: `volt/docs/configuration.md`.
- Guides: `volt/docs/design-system.md`, `building-a-page.md`, `data/{database,rpc,graphql}.md`, `rendering.md`, `monitoring.md`, `branding.md`, `deployment.md`, `secret-scanning.md`, `making-it-yours.md`; postmortems in `volt/docs/incidents/`.
- Brand identity (for reuse across the family, e.g. Volt API): `volt/brand/BRAND_GUIDELINES.md`.
