# 0005: Use only the Anvia ecosystem for AI

- **Date:** 2026-12-19
- **Status:** Accepted
- **Supersedes:** None
- **Superseded by:** None
- **Related:** [0001](./0001-use-a-bun-workspace-monorepo.md)

## Context

Trading Analyzer will use LLMs for analysis. AI code lives in `packages/agents` (`@repo/agents`), which already depends on `@anvia/core`, `@anvia/openai` and `@anvia/anthropic`. The project needs one consistent way to build agents and talk to model providers.

## Decision

All AI functionality uses the Anvia ecosystem (`@anvia/*` packages) only:

- `@anvia/core` for agent building blocks
- `@anvia/openai` and `@anvia/anthropic` as the model providers
- Other providers are added through their `@anvia/*` adapters

AI code lives in `packages/agents`. `apps/api` and `apps/web` use it through `@repo/agents` and do not import AI libraries directly.

## Alternatives Considered

- **Provider SDKs directly (`openai`, `@anthropic-ai/sdk`):** Each has its own API shape, so switching or mixing providers needs custom glue.
- **Other agent frameworks (Vercel AI SDK, LangChain):** A second abstraction next to Anvia would split the codebase over two ways of building agents.

## Consequences

- **Positive:** One API for agents and providers, a single place for AI code, and no competing abstractions.
- **Negative / Trade-offs:** The project depends on Anvia's release pace and provider coverage. A provider without an `@anvia/*` adapter has to wait for one, or this decision has to be revisited. Replacing the framework later means a new ADR that supersedes this one.
