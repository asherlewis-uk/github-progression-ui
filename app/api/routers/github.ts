import { z } from "zod";
import { createRouter, publicQuery } from "../middleware";
import * as githubApi from "../lib/github";

export const githubRouter = createRouter({
  listRepos: publicQuery
    .input(
      z.object({
        username: z.string().default("asherlewis-uk"),
      })
    )
    .query(async ({ input }) => {
      const repos = await githubApi.listRepos(input.username);
      return repos.map(repo => ({
        id: repo.id,
        name: repo.name,
        fullName: repo.full_name,
        description: repo.description,
        language: repo.language,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        openIssues: repo.open_issues_count,
        defaultBranch: repo.default_branch,
        htmlUrl: repo.html_url,
        isPrivate: repo.private,
        updatedAt: repo.updated_at,
        createdAt: repo.created_at,
      }));
    }),

  getCommits: publicQuery
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        since: z.string().optional(),
        perPage: z.number().min(1).max(100).default(30),
      })
    )
    .query(async ({ input }) => {
      const commits = await githubApi.getCommits(
        input.owner,
        input.repo,
        input.since,
        input.perPage
      );
      return commits.map(commit => ({
        sha: commit.sha,
        message: commit.commit.message,
        date: commit.commit.author.date,
        author: commit.author?.login || commit.commit.author.name,
        htmlUrl: commit.html_url,
      }));
    }),

  getIssues: publicQuery
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        state: z.enum(["open", "closed", "all"]).default("all"),
        perPage: z.number().min(1).max(100).default(100),
      })
    )
    .query(async ({ input }) => {
      const issues = await githubApi.getIssues(
        input.owner,
        input.repo,
        input.state,
        input.perPage
      );
      return issues.map(issue => ({
        id: issue.id,
        number: issue.number,
        title: issue.title,
        state: issue.state,
        htmlUrl: issue.html_url,
        createdAt: issue.created_at,
        updatedAt: issue.updated_at,
        closedAt: issue.closed_at,
        author: issue.user.login,
        labels: issue.labels.map(l => l.name),
      }));
    }),

  getCommitActivity: publicQuery
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
      })
    )
    .query(async ({ input }) => {
      try {
        const activity = await githubApi.getCommitActivity(
          input.owner,
          input.repo
        );
        return activity.map(week => ({
          week: week.week,
          total: week.total,
          days: week.days,
        }));
      } catch {
        return [];
      }
    }),

  getRecentActivity: publicQuery
    .input(
      z.object({
        owner: z.string().default("asherlewis-uk"),
        daysBack: z.number().default(30),
        repoLimit: z.number().default(10),
      })
    )
    .query(async ({ input }) => {
      const since = new Date();
      since.setDate(since.getDate() - input.daysBack);
      const sinceIso = since.toISOString();

      const repos = await githubApi.listRepos(input.owner);
      const recentRepos = repos.slice(0, input.repoLimit);

      const activity = await Promise.all(
        recentRepos.map(async repo => {
          try {
            const [commits, issues] = await Promise.all([
              githubApi.getCommits(input.owner, repo.name, sinceIso, 50),
              githubApi.getIssues(input.owner, repo.name, "all", 50),
            ]);

            return {
              repo: {
                id: repo.id,
                name: repo.name,
                fullName: repo.full_name,
                language: repo.language,
                htmlUrl: repo.html_url,
                openIssues: repo.open_issues_count,
              },
              commits: commits.map(c => ({
                sha: c.sha,
                message: c.commit.message,
                date: c.commit.author.date,
                author: c.author?.login || c.commit.author.name,
              })),
              issues: issues.map(i => ({
                id: i.id,
                number: i.number,
                title: i.title,
                state: i.state,
                labels: i.labels.map(l => l.name),
              })),
              commitCount: commits.length,
              issueCount: issues.length,
            };
          } catch {
            return null;
          }
        })
      );

      return activity.filter((a): a is NonNullable<typeof a> => a !== null);
    }),
});
