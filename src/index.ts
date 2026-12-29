import { Elysia } from "elysia";
import { sql } from "drizzle-orm";
import { db } from "./db";

const port = Number(process.env.PORT ?? 3000);

const app = new Elysia()
  .get("/", () => ({
    name: "p2m",
    status: "running",
  }))
  .get("/health", async ({ set }) => {
    try {
      await db.execute(sql`SELECT 1`);
      return {
        status: "ok",
        database: "connected",
      };
    } catch (error) {
      set.status = 503;
      return {
        status: "error",
        database: "disconnected",
        message: error instanceof Error ? error.message : "Unknown database error",
      };
    }
  })
  .listen(port);

console.log(`Elysia server is running at http://${app.server?.hostname}:${app.server?.port}`);

export type App = typeof app;
