import { tradingSkills } from "@repo/agents";
import { Hono } from "hono";
import { getTitleFromMessages, handleChatStream, store } from "./service";

const DEFAULT_SESSION_ID = "default";

export const agentRouter = new Hono()
  .get("/", async (c) => c.json(await store.load({ scope: { sessionId: DEFAULT_SESSION_ID } })))
  .post("/", (c) => handleChatStream(c, DEFAULT_SESSION_ID))
  .get("/skills", (c) =>
    c.json(
      tradingSkills.skills.map(({ name, description }) => ({
        name,
        description,
      })),
    ),
  )
  .get("/sessions", async (c) => {
    const conversations = await store.inspector.listConversations({ limit: 50 });
    const sessions = await Promise.all(
      conversations.map(async (conversation) => {
        const messages = await store.load({ scope: { sessionId: conversation.sessionId } });
        const title = getTitleFromMessages(messages) ?? conversation.sessionId;

        return { ...conversation, title };
      }),
    );

    return c.json(sessions);
  })
  .get("/sessions/:id", async (c) => {
    const sessionId = c.req.param("id");
    const messages = await store.load({ scope: { sessionId } });

    return c.json({ sessionId, messages });
  })
  .post("/sessions/:id", (c) => handleChatStream(c, c.req.param("id")));
