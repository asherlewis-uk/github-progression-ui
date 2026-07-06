import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import { generateReport } from "../lib/ai-reports";
import { getDb } from "../queries/connection";
import { reports } from "../../db/schema";
import { desc } from "drizzle-orm";

export const reportsRouter = createRouter({
  generate: publicQuery
    .input(
      z.object({
        type: z.enum(["progress", "whats_next", "whats_done", "full_overview"]),
        owner: z.string().default("asherlewis-uk"),
        daysBack: z.number().default(30),
        repos: z.array(z.string()).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const { listRepos, getCommits, getIssues } =
        await import("../lib/github");

      const since = new Date();
      since.setDate(since.getDate() - input.daysBack);
      const sinceIso = since.toISOString();

      const allRepos = await listRepos(input.owner);
      const targetRepos = input.repos
        ? allRepos.filter(r => input.repos!.includes(r.name))
        : allRepos.slice(0, 8);

      const projectData = await Promise.all(
        targetRepos.map(async repo => {
          try {
            const [commits, issues] = await Promise.all([
              getCommits(input.owner, repo.name, sinceIso, 50),
              getIssues(input.owner, repo.name, "all", 50),
            ]);

            return {
              projectName: repo.name,
              timeframe: `Last ${input.daysBack} days`,
              commits: commits.map(c => ({
                message: c.commit.message,
                date: c.commit.author.date,
                author: c.author?.login || c.commit.author.name,
              })),
              issues: issues.map(i => ({
                title: i.title,
                state: i.state,
                labels: i.labels.map(l => l.name),
              })),
            };
          } catch {
            return {
              projectName: repo.name,
              timeframe: `Last ${input.daysBack} days`,
              commits: [],
              issues: [],
            };
          }
        })
      );

      const filteredData = projectData.filter(
        p => p.commits.length > 0 || p.issues.length > 0
      );

      if (filteredData.length === 0) {
        return {
          title: "No Activity Found",
          content: `No commits or issues found in the last ${input.daysBack} days across the selected repositories.`,
          type: input.type,
        };
      }

      const reportContent = await generateReport(input.type, filteredData);

      const titleMap: Record<string, string> = {
        progress: `Progress Report — Last ${input.daysBack} Days`,
        whats_next: `What's Next — Upcoming Priorities`,
        whats_done: `What's Done — Win Summary`,
        full_overview: `Full Overview — All Projects`,
      };

      const db = getDb();
      await db.insert(reports).values({
        type: input.type,
        title: titleMap[input.type],
        content: reportContent,
        dataSnapshot: JSON.stringify(
          filteredData.map(p => ({
            name: p.projectName,
            commits: p.commits.length,
            issues: p.issues.length,
          }))
        ),
      });

      return {
        title: titleMap[input.type],
        content: reportContent,
        type: input.type,
      };
    }),

  list: publicQuery
    .input(
      z
        .object({
          limit: z.number().default(20),
        })
        .optional()
    )
    .query(async ({ input }) => {
      const db = getDb();
      return db
        .select()
        .from(reports)
        .orderBy(desc(reports.createdAt))
        .limit(input?.limit || 20);
    }),
});
