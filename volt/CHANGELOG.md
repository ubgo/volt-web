# Changelog

All notable changes to Volt are documented here. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Brand identity kit under `volt/brand/` — logo, favicon, wordmark, lockups, light/dark OG social covers, and design tokens, all regenerable from `volt/brand/brand.json`.
- `/demo/branding` page and `task branding:gen` — documents every icon asset and regenerates the set from one source image.
- Typed GraphQL SDK via [gqlkit](https://github.com/ubgo/gqlkit) (`src/generated/sdk`, `src/lib/gql-clients.ts`) with a live `/demo/gqlkit` demo.
- Per-route typesafe document titles via `src/lib/seo.ts`.
- `AdminShell` takes `sections`, for an area of the app with a menu of its own; a nav item's `icon` is optional.
- `@tanstack/virtual-file-routes`, to mount pages that live outside `src/routes`, and `src/lib/graft-client.ts.example`, the client file generated admin pages import. See "Pages from a generator" in `volt/docs/building-a-page.md`.

- `src/components/app-identity.ts`: the app's name, tagline and logo (`APP`) and the signed-in user (`useAppUser()`) the sidebar and page titles show. It replaces `SITE_NAME` in `src/lib/seo.ts` and the values written into `admin-shell.tsx`.

### Changed
- The form-kit (`Field`, `FormSection`, `StatusBadge`, …) moved from `src/demo/form/` to `src/components/form/form-kit.tsx`, so it stays when the demo is deleted. Change imports of `@/demo/form/form-kit` to `@/components/form/form-kit`.
- Toasts show at the top centre; at the top right they covered a page's action buttons, at the bottom right a form's Save.
- `ReadonlyValue` grows with a long text instead of cutting it.
- The sidebar links moved from `admin-shell.tsx` to `src/components/nav-sections.ts`.
- The app's `tsconfig.json` leaves out `scripts/`, which is a package with its own dependencies and `tsconfig.json`; `task typecheck` now passes on a fresh install.
- Licensed under the Apache License 2.0 (previously a proprietary license); the repository is now public.
- Rebranded the project to **Volt** across the app (logo/favicon, manifest, page titles, sidebar) and docs.
- Migrated GraphQL tooling from graphql-codegen to gqlkit; removed all graphql-codegen traces.
- Upgraded the stack to latest (Vite 8, TypeScript 6, Base UI 1.6, Tailwind CSS v4).

### Fixed
- `ServerDataTable`: a new filter started on the type's default operator even when the field's `operators` left it out.
- `ServerDataTable`: a filter by a record picked from a list showed the record's key instead of its name.

### Removed
- graphql-codegen integration and its dependencies.
- Placeholder TanStack starter assets (`logo192/512.png`, circle/word logos).
