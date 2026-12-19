# 0004: Use Bun built-in formatter and linter

- **Date:** 2026-12-19
- **Status:** Accepted
- **Supersedes:** None
- **Superseded by:** None
- **Related:** [0001](./0001-use-a-bun-workspace-monorepo.md)

## Context

The repo needs consistent formatting and linting, ideally without adding dependencies or per-package config files.

## Decision

Use `bun fmt` and `bun lint`, configured once in the root `bunfig.toml` (print width 100, type-aware lint rules). Root scripts `fmt` and `lint` wrap them. The per-app `.oxlintrc.json` was removed.

## Alternatives Considered

- **oxlint with its own config per app:** Works, but adds a dependency and one config file per package. The `oxlint` dependency and `lint` script in `apps/web` are still there and could be removed.
- **ESLint and Prettier:** More dependencies and config for the same result.

## Consequences

- **Positive:** No extra dependencies and one config file for the whole repo.
- **Negative / Trade-offs:** Ties the repo to this Bun version's tooling. The generated `routeTree.gen.ts` is also formatted and may fail `bun fmt --check` after the router plugin regenerates it.
