import { agentToClientStream, parseClientStreamRequest } from "@anvia/client";
import { DrizzleMemoryStore } from "@anvia/memory-drizzle";
import { createClientStreamResponse } from "@anvia/server";
import { runAgent } from "@repo/agents";
import { db } from "@repo/db";
import { Hono } from "hono";

const SESSION_ID = "default";

const store = new DrizzleMemoryStore({ db });
await store.validate();

export const agentRouter = new Hono()
  .get("/", async (c) => c.json(await store.load({ scope: { sessionId: SESSION_ID } })))
  .post("/", async (c) => {
    const body = parseClientStreamRequest(await c.req.json());

    if (body.type !== "messages") {
      return c.json({ error: "Only messages requests are supported." }, 400);
    }

    const prompt = body.messages.at(-1);

    if (prompt?.role !== "user") {
      return c.json({ error: "The last message must be a user message." }, 400);
    }

    const stream = runAgent({
      prompt,
      memory: { store, savePolicy: "turn" },
      session: { sessionId: SESSION_ID },
      abortSignal: c.req.raw.signal,
    });

    return createClientStreamResponse({ events: agentToClientStream({ events: stream }) });
  });
