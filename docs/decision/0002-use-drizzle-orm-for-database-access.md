# 0002: Use Drizzle ORM for database access

- **Date:** 2026-12-19
- **Status:** Accepted
- **Supersedes:** None
- **Superseded by:** None
- **Related:** [0001](./0001-use-a-bun-workspace-monorepo.md), [0003](./0003-adopt-postgresql-as-the-primary-database.md)

## Context

The API needs typed database access, and the schema should live in a shared package (`packages/db`) so other apps can reuse it.

## Decision

Use Drizzle ORM with drizzle-kit for schema pushes and migrations. The schema is plain TypeScript in `packages/db/src/schema.ts`. The database is PostgreSQL, see [0003](./0003-adopt-postgresql-as-the-primary-database.md).

## Alternatives Considered

- **Prisma:** Heavier toolchain and a generated client. More than this project needs.
- **Raw SQL or a query builder:** Gives up the typed schema shared with the API.

## Consequences

- **Positive:** SQL-like typed queries, a small runtime, and a schema defined in TypeScript.
- **Negative / Trade-offs:** drizzle-kit needs a Postgres driver (`postgres`) as a dev dependency and has to run under the Bun runtime.
