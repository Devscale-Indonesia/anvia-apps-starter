# 0001: Use a Bun workspace monorepo

- **Date:** 2026-12-19
- **Status:** Accepted
- **Supersedes:** None
- **Superseded by:** None
- **Related:** [0002](./0002-use-drizzle-orm-for-database-access.md)

## Context

Trading Analyzer has a React frontend, an HTTP API and a database layer that the API needs. They should live together and share code without publishing packages.

## Decision

Use a single Bun workspace (`apps/*`, `packages/*`) with one root lockfile:

- `apps/web`: React, Vite, Tailwind, TanStack Router and Query (port 3000)
- `apps/api`: Hono with zod validation (port 8000)
- `packages/db`: Drizzle schema and client, imported as `@repo/db`

Bun is the package manager and runtime, so no extra monorepo tool is needed.

## Alternatives Considered

- **Separate repositories:** Sharing the db package would need publishing or git dependencies. Too much overhead for a small project.
- **Turborepo or Nx on top of Bun:** Task caching and orchestration are not needed at this size.

## Consequences

- **Positive:** One install, one lockfile, shared types between API and web, minimal tooling.
- **Negative / Trade-offs:** No task orchestration or caching. Scripts are run per package with `bun run --cwd`.
