import { createHttpClientTransport } from "@anvia/client";
import type { Message } from "@anvia/core";

const endpoint = "http://localhost:8000/agent";

export const transport = createHttpClientTransport({ endpoint });

export async function getMessages() {
  const response = await fetch(endpoint);

  return (await response.json()) as Message[];
}
