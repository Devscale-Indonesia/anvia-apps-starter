import { Hono } from "hono";
import { cors } from "hono/cors";
import { agentRouter } from "./modules/agent/router";

const app = new Hono()
  .use(cors({ exposeHeaders: ["x-anvia-stream-protocol"] }))
  .route("/agent", agentRouter);

export type AppType = typeof app;

export default { port: 8000, fetch: app.fetch };
