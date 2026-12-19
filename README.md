# Anvia Apps Starter

A starter app for building AI products with [Anvia](https://github.com/anvia-hq/anvia).

It is made by **Devscale Indonesia** for the **AI Product Engineering** bootcamp, **Batch 3**. It gives you a working full-stack AI chat to learn from and build on: a streaming agent with memory, an API, and a chat UI.

## What's inside

A Bun workspace monorepo:

| Path              | What it is                                                                      |
| ----------------- | ------------------------------------------------------------------------------- |
| `apps/web`        | React, Vite, Tailwind, TanStack Router and Query, and the Anvia chat UI         |
| `apps/api`        | Hono API with zod validation. `POST /agent` streams, `GET /agent` loads history |
| `packages/agents` | `runAgent()`: the Anvia agent, with Anthropic as the default model              |
| `packages/db`     | Drizzle and PostgreSQL, including the Anvia agent memory tables                 |
| `docs/decision`   | Architecture decision records (ADRs) explaining the choices                     |

## Requirements

- [Bun](https://bun.com)
- [Docker](https://www.docker.com) (for PostgreSQL)
- An [Anthropic API key](https://console.anthropic.com)

## Getting started

```sh
bun install
cp .env.example .env        # then set ANTHROPIC_API_KEY in .env
docker compose up -d        # PostgreSQL on localhost:5435
bun run --cwd packages/db push
```

Start the API and the web app in two terminals:

```sh
bun run --cwd apps/api dev  # http://localhost:8000
bun run --cwd apps/web dev  # http://localhost:3000
```

Open http://localhost:3000 and start chatting.

## Scripts

```sh
bun run fmt    # format
bun run lint   # lint
```

## Good to know

- Every browser shares one conversation, the `default` session. The sidebar is a placeholder.
- `packages/agents` has empty `tools/` and `mcp/` folders for you to fill in. MCP is not wired up yet.
- The agent runs up to 75 turns per request.
- Decisions behind the setup are in [`docs/decision`](./docs/decision).
