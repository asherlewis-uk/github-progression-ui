import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { getDb } from "../queries/connection";
import { contextNotes } from "@db/schema";
import { eq, desc } from "drizzle-orm";

export const contextRouter = createRouter({
  list: publicQuery
    .input(
      z
        .object({
          projectId: z.number().optional(),
        })
        .optional()
    )
    .query(async ({ input }) => {
      const db = getDb();
      if (input?.projectId) {
        return db
          .select()
          .from(contextNotes)
          .where(eq(contextNotes.projectId, input.projectId))
          .orderBy(desc(contextNotes.createdAt));
      }
      return db
        .select()
        .from(contextNotes)
        .orderBy(desc(contextNotes.createdAt));
    }),

  create: publicQuery
    .input(
      z.object({
        projectId: z.number(),
        content: z.string().min(1),
        tags: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      const result = await db.insert(contextNotes).values({
        projectId: input.projectId,
        content: input.content,
        tags: input.tags,
      });
      return {
        id: Number((result as unknown as { insertId?: number }).insertId) || 0,
      };
    }),

  delete: publicQuery
    .input(
      z.object({
        id: z.number(),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
      await db.delete(contextNotes).where(eq(contextNotes.id, input.id));
      return { success: true };
    }),
});
