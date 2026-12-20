import { createHttpClientTransport } from "@anvia/client";
import type { MemoryConversationSummary, Message } from "@anvia/core";

const endpoint = "http://localhost:8000/agent";

export type SessionSummary = MemoryConversationSummary & {
  title: string;
};

export type SessionDetails = {
  sessionId: string;
  messages: Message[];
};

export type SkillSummary = {
  name: string;
  description: string;
};

export const transport = createHttpClientTransport({ endpoint });

export function createThreadId() {
  return crypto.randomUUID();
}

export function createSessionTransport(sessionId: string) {
  return createHttpClientTransport({
    endpoint: `${endpoint}/sessions/${encodeURIComponent(sessionId)}`,
  });
}

export async function getMessages() {
  const response = await fetch(endpoint);

  return (await response.json()) as Message[];
}

export async function getSessions() {
  const response = await fetch(`${endpoint}/sessions`);

  return (await response.json()) as SessionSummary[];
}

export async function getSession(sessionId: string) {
  const response = await fetch(`${endpoint}/sessions/${encodeURIComponent(sessionId)}`);

  return (await response.json()) as SessionDetails;
}

export async function getSkills() {
  const response = await fetch(`${endpoint}/skills`);

  return (await response.json()) as SkillSummary[];
}
