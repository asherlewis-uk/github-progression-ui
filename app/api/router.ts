import { createRouter, publicQuery } from "./middleware";
import { githubRouter } from "./routers/github";
import { reportsRouter } from "./routers/reports";
import { contextRouter } from "./routers/context";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  github: githubRouter,
  reports: reportsRouter,
  context: contextRouter,
});

export type AppRouter = typeof appRouter;
