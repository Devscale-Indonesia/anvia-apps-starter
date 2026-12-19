import { Database } from "bun:sqlite";
import { drizzle } from "drizzle-orm/bun-sqlite";
import * as schema from "./schema";

const sqlite = new Database(new URL("../../../local.db", import.meta.url).pathname);

export const db = drizzle(sqlite, { schema });
export * from "./schema";
