import { agentToClientStream, parseClientStreamRequest } from "@anvia/client";
import type { Message } from "@anvia/core";
import { DrizzleMemoryStore } from "@anvia/memory-drizzle";
import { createClientStreamResponse } from "@anvia/server";
import { runAgent } from "@repo/agents";
import { db } from "@repo/db";
import type { Context } from "hono";

const MAX_TITLE_LENGTH = 60;

export const store = new DrizzleMemoryStore({ db });
await store.validate();

export function getTitleFromMessages(messages: Message[]): string | undefined {
  const firstUserMessage = messages.find((message) => message.role === "user");

  if (!firstUserMessage) {
    return undefined;
  }

  const content = firstUserMessage.content;

  if (typeof content === "string") {
    const trimmed = content.trim();
    return trimmed ? trimmed.slice(0, MAX_TITLE_LENGTH) : undefined;
  }

  const text = content
    .filter((part): part is { type: "text"; text: string } => part.type === "text")
    .map((part) => part.text)
    .join(" ")
    .trim();

  return text ? text.slice(0, MAX_TITLE_LENGTH) : undefined;
}

export async function handleChatStream(c: Context, sessionId: string) {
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
    session: { sessionId },
    abortSignal: c.req.raw.signal,
  });

  return createClientStreamResponse({ events: agentToClientStream({ events: stream }) });
}
