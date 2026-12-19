import { Hono } from "hono";
import { cors } from "hono/cors";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { db, trades } from "@repo/db";

const app = new Hono()
  .use(cors())
  .get("/trades", async (c) => c.json(await db.select().from(trades)))
  .post(
    "/trades",
    zValidator(
      "json",
      z.object({
        symbol: z.string().min(1),
        side: z.enum(["buy", "sell"]),
        quantity: z.number().int().positive(),
      }),
    ),
    async (c) => {
      const [trade] = await db.insert(trades).values(c.req.valid("json")).returning();
      return c.json(trade, 201);
    },
  );

export type AppType = typeof app;

export default { port: 8000, fetch: app.fetch };
