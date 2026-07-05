import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { GitCommit } from "lucide-react";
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

export function ActivityVisualization({ repoName, activity }: ActivityVisualizationProps) {
  if (!activity) {
    return (
      <div className="bg-zinc-900/60 border border-zinc-800 rounded-lg p-6 text-center text-sm text-zinc-500">
        No activity data available for <strong className="text-zinc-300">{repoName}</strong>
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

  const openIssues = activity.issues.filter((i) => i.state === "open");

  const topContributors: Record<string, number> = {};
  for (const commit of activity.commits) {
    topContributors[commit.author] = (topContributors[commit.author] || 0) + 1;
  }
  const sortedContributors = Object.entries(topContributors)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <div className="bg-zinc-900/60 border border-zinc-800 rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <GitCommit className="w-4 h-4 text-emerald-400" />
          <h3 className="text-sm font-medium text-zinc-200">{repoName} — 30 Day Activity</h3>
        </div>
        <a
          href={activity.repo.htmlUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-zinc-500 hover:text-emerald-400 transition-colors"
        >
          View on GitHub
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-zinc-800">
        <div className="lg:col-span-2 p-4">
          <p className="text-xs text-zinc-500 mb-3">Daily commits (last 30 days)</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <XAxis
                dataKey="date"
                tick={{ fontSize: 10, fill: "#52525b" }}
                interval={6}
                axisLine={{ stroke: "#27272a" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: "#52525b" }}
                axisLine={false}
                tickLine={false}
                width={25}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#18181b",
                  border: "1px solid #27272a",
                  borderRadius: "6px",
                  fontSize: "12px",
                  color: "#e4e4e7",
                }}
                formatter={(value: number) => [`${value} commits`, "Commits"]}
                labelStyle={{ color: "#a1a1aa" }}
              />
              <Bar dataKey="commits" radius={[2, 2, 0, 0]} maxBarSize={16}>
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.commits > 0 ? "#10b981" : "#27272a"}
                    fillOpacity={entry.commits > 0 ? 0.6 + (entry.commits / Math.max(...chartData.map((d) => d.commits))) * 0.4 : 1}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="p-4 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-zinc-950/50 rounded-md p-3">
              <p className="text-2xl font-semibold text-emerald-400">{activity.commitCount}</p>
              <p className="text-[10px] text-zinc-500 mt-0.5">Commits</p>
            </div>
            <div className="bg-zinc-950/50 rounded-md p-3">
              <p className="text-2xl font-semibold text-blue-400">{openIssues.length}</p>
              <p className="text-[10px] text-zinc-500 mt-0.5">Open Issues</p>
            </div>
          </div>

          {sortedContributors.length > 0 && (
            <div>
              <p className="text-[10px] text-zinc-500 mb-2 uppercase tracking-wider">Contributors</p>
              {sortedContributors.map(([name, count]) => (
                <div key={name} className="flex items-center justify-between text-xs py-1">
                  <span className="text-zinc-400">{name}</span>
                  <span className="text-zinc-600">{count}</span>
                </div>
              ))}
            </div>
          )}

          {activity.commits.length > 0 && (
            <div>
              <p className="text-[10px] text-zinc-500 mb-2 uppercase tracking-wider">Recent Commits</p>
              <div className="space-y-1 max-h-32 overflow-y-auto">
                {activity.commits.slice(0, 5).map((commit) => (
                  <a
                    key={commit.sha}
                    href={`https://github.com/asherlewis-uk/${repoName}/commit/${commit.sha}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-xs text-zinc-400 hover:text-emerald-400 transition-colors truncate"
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
