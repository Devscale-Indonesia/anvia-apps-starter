# 0003: Adopt PostgreSQL as the primary database

- **Date:** 2026-12-19
- **Status:** Accepted
- **Supersedes:** None
- **Superseded by:** None
- **Related:** [0002](./0002-use-drizzle-orm-for-database-access.md), [0005](./0005-use-only-the-anvia-ecosystem-for-ai.md)

## Context

`docker-compose.yml` runs PostgreSQL 17. Agent memory comes from `@anvia/memory-drizzle`, which supports PostgreSQL only, so the SQLite setup could not be kept.

## Decision

Use PostgreSQL as the primary database, run locally with Docker Compose. `packages/db` uses the `bun-sql` Drizzle driver and `DATABASE_URL`. The schema contains the four `@anvia/memory-drizzle` tables, re-exported from `packages/db/src/schema.ts`. The container is published on host port 5435 because 5432 is often taken by a local Postgres.

## Alternatives Considered

- **Stay on SQLite:** Simplest for local work, but a single file is a poor fit for concurrent writes and a deployed service.

## Consequences

- **Positive:** A production-grade database that matches likely deployment, with the same engine in dev and prod. Required for `@anvia/memory-drizzle`.
- **Negative / Trade-offs:** Developers need Docker running. `drizzle-kit` runs under the Bun runtime (`bun --bun x drizzle-kit`) because `@anvia/memory-drizzle` is ESM-only, and it needs the `postgres` driver as a dev dependency.
