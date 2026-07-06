import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { CircleDot, ExternalLink, GitCommit, UsersRound } from "lucide-react";
import { format, subDays } from "date-fns";

interface Commit {
  sha: string;
  message: string;
  date: string;
  author: string;
}

interface Issue {
  id: number;
  number: number;
  title: string;
  state: string;
  labels: string[];
}

interface ActivityData {
  repo: {
    name: string;
    language: string | null;
    htmlUrl: string;
    openIssues: number;
  };
  commits: Commit[];
  issues: Issue[];
  commitCount: number;
  issueCount: number;
}

interface ActivityVisualizationProps {
  repoName: string;
  activity: ActivityData | undefined;
}

export function ActivityVisualization({
  repoName,
  activity,
}: ActivityVisualizationProps) {
  if (!activity) {
    return (
      <div className="panel p-8 text-center">
        <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
          <GitCommit className="h-4 w-4 text-zinc-500" />
        </div>
        <p className="text-sm font-medium text-zinc-200">
          No activity data for <span className="text-zinc-50">{repoName}</span>
        </p>
        <p className="mt-1 text-xs text-zinc-500">
          Select another repository or refresh the GitHub data source.
        </p>
      </div>
    );
  }

  const dailyCommits: Record<string, number> = {};
  for (let i = 29; i >= 0; i--) {
    const date = format(subDays(new Date(), i), "yyyy-MM-dd");
    dailyCommits[date] = 0;
  }

  for (const commit of activity.commits) {
    const date = commit.date.split("T")[0];
    if (dailyCommits[date] !== undefined) {
      dailyCommits[date]++;
    }
  }

  const chartData = Object.entries(dailyCommits).map(([date, count]) => ({
    date: format(new Date(date), "MMM dd"),
    fullDate: date,
    commits: count,
  }));
  const maxCommits = Math.max(1, ...chartData.map(d => d.commits));

  const openIssues = activity.issues.filter(i => i.state === "open");

  const topContributors: Record<string, number> = {};
  for (const commit of activity.commits) {
    topContributors[commit.author] = (topContributors[commit.author] || 0) + 1;
  }
  const sortedContributors = Object.entries(topContributors)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  const languageLabel = activity.repo.language || "Mixed";

  return (
    <div className="panel overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-white/10 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-400/20 bg-emerald-400/10">
            <GitCommit className="h-4 w-4 text-emerald-300" />
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-zinc-50">
              {repoName}
            </h3>
            <p className="text-xs text-zinc-500">30-day repository activity</p>
          </div>
        </div>
        <a
          href={activity.repo.htmlUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-zinc-100"
        >
          View on GitHub
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3">
        <div className="border-b border-white/10 p-4 lg:col-span-2 lg:border-b-0 lg:border-r">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-zinc-100">
                Commit cadence
              </p>
              <p className="text-xs text-zinc-500">
                Daily commits over the last month
              </p>
            </div>
            <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1 text-xs text-zinc-400">
              {languageLabel}
            </span>
          </div>
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={chartData}>
              <XAxis
                dataKey="date"
                tick={{ fontSize: 10, fill: "#71717a" }}
                interval={6}
                axisLine={{ stroke: "rgba(255,255,255,0.08)" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "#71717a" }}
                axisLine={false}
                tickLine={false}
                width={25}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(12,12,14,0.96)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "#e4e4e7",
                  boxShadow: "0 18px 60px rgba(0,0,0,0.35)",
                }}
                formatter={(value: number) => [`${value} commits`, "Commits"]}
                labelStyle={{ color: "#a1a1aa" }}
              />
              <Bar dataKey="commits" radius={[4, 4, 0, 0]} maxBarSize={18}>
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={
                      entry.commits > 0 ? "#6ee7b7" : "rgba(255,255,255,0.08)"
                    }
                    fillOpacity={
                      entry.commits > 0
                        ? 0.35 + (entry.commits / maxCommits) * 0.55
                        : 1
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-4 p-4">
          <div className="grid grid-cols-2 overflow-hidden rounded-lg border border-white/10">
            <div className="border-r border-white/10 p-3">
              <div className="mb-2 flex items-center gap-2 text-xs text-zinc-500">
                <GitCommit className="h-3.5 w-3.5" />
                Commits
              </div>
              <p className="text-2xl font-semibold tabular-nums text-emerald-200">
                {activity.commitCount}
              </p>
            </div>
            <div className="p-3">
              <div className="mb-2 flex items-center gap-2 text-xs text-zinc-500">
                <CircleDot className="h-3.5 w-3.5" />
                Issues
              </div>
              <p className="text-2xl font-semibold tabular-nums text-sky-200">
                {openIssues.length}
              </p>
            </div>
          </div>

          {sortedContributors.length > 0 && (
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-medium text-zinc-300">
                <UsersRound className="h-3.5 w-3.5 text-zinc-500" />
                Contributors
              </div>
              {sortedContributors.map(([name, count]) => (
                <div
                  key={name}
                  className="flex items-center justify-between border-b border-white/10 py-1.5 text-xs last:border-b-0"
                >
                  <span className="truncate text-zinc-400">{name}</span>
                  <span className="tabular-nums text-zinc-500">{count}</span>
                </div>
              ))}
            </div>
          )}

          {activity.commits.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-medium text-zinc-300">
                Latest commits
              </p>
              <div className="max-h-36 space-y-1 overflow-y-auto">
                {activity.commits.slice(0, 5).map(commit => (
                  <a
                    key={commit.sha}
                    href={`https://github.com/asherlewis-uk/${repoName}/commit/${commit.sha}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block truncate rounded-md px-2 py-1.5 text-xs text-zinc-400 transition-colors hover:bg-white/[0.04] hover:text-emerald-200"
                    title={commit.message}
                  >
                    {commit.message.split("\n")[0]}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
