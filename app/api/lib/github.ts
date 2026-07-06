import { HttpClient } from "./http";

// Create client getter that reads env var at runtime, not build time
function getGithubClient() {
  return new HttpClient("https://api.github.com", {
    headers: {
      Accept: "application/vnd.github.v3+json",
      Authorization: `Bearer ${process.env.GITHUB_TOKEN || ""}`,
      "User-Agent": "dev-mission-control",
    },
  });
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  default_branch: string;
  html_url: string;
  private: boolean;
  updated_at: string;
  created_at: string;
}

export interface GitHubCommit {
  sha: string;
  commit: {
    message: string;
    author: {
      name: string;
      date: string;
    };
  };
  html_url: string;
  author: {
    login: string;
    avatar_url: string;
  } | null;
}

export interface GitHubIssue {
  id: number;
  number: number;
  title: string;
  state: string;
  html_url: string;
  created_at: string;
  updated_at: string;
  closed_at: string | null;
  user: {
    login: string;
  };
  labels: Array<{
    name: string;
    color: string;
  }>;
}

export async function listRepos(username: string): Promise<GitHubRepo[]> {
  return getGithubClient().get<GitHubRepo[]>(`/users/${username}/repos`, {
    sort: "updated",
    direction: "desc",
    per_page: 100,
  });
}

export async function getCommits(
  owner: string,
  repo: string,
  since?: string,
  perPage: number = 30
): Promise<GitHubCommit[]> {
  const params: Record<string, string | number> = { per_page: perPage };
  if (since) params.since = since;
  return getGithubClient().get<GitHubCommit[]>(
    `/repos/${owner}/${repo}/commits`,
    params
  );
}

export async function getIssues(
  owner: string,
  repo: string,
  state: "open" | "closed" | "all" = "all",
  perPage: number = 100
): Promise<GitHubIssue[]> {
  return getGithubClient().get<GitHubIssue[]>(`/repos/${owner}/${repo}/issues`, {
    state,
    per_page: perPage,
    sort: "updated",
    direction: "desc",
  });
}

export async function getCommitActivity(
  owner: string,
  repo: string
): Promise<Array<{ week: number; total: number; days: number[] }>> {
  return getGithubClient().get(`/repos/${owner}/${repo}/stats/commit_activity`);
}
