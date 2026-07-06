import {
  GitCommit,
  CircleDot,
  FolderGit,
  Zap,
  ArrowUpRight,
} from "lucide-react";

interface StatsBarProps {
  repoCount: number;
  totalOpenIssues: number;
  totalCommits30d: number;
  activeProjects: number;
}

export function StatsBar({
  repoCount,
  totalOpenIssues,
  totalCommits30d,
  activeProjects,
}: StatsBarProps) {
  const stats = [
    {
      label: "Repositories",
      value: repoCount,
      icon: FolderGit,
      tone: "text-sky-300 bg-sky-400/10 border-sky-400/20",
      helper: "Indexed portfolio",
    },
    {
      label: "Open Issues",
      value: totalOpenIssues,
      icon: CircleDot,
      tone: "text-amber-300 bg-amber-400/10 border-amber-400/20",
      helper: "Needs triage",
    },
    {
      label: "Commits",
      value: totalCommits30d,
      icon: GitCommit,
      tone: "text-emerald-300 bg-emerald-400/10 border-emerald-400/20",
      helper: "Last 30 days",
    },
    {
      label: "Active Projects",
      value: activeProjects,
      icon: Zap,
      tone: "text-rose-300 bg-rose-400/10 border-rose-400/20",
      helper: "Recent movement",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(stat => (
        <div key={stat.label} className="metric-card group p-4">
          <div className="flex items-start justify-between gap-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${stat.tone}`}
            >
              <stat.icon className="h-4 w-4" />
            </div>
            <ArrowUpRight className="h-4 w-4 text-zinc-700 transition-colors group-hover:text-zinc-400" />
          </div>
          <div className="mt-4">
            <p className="text-2xl font-semibold tabular-nums text-zinc-50">
              {stat.value.toLocaleString()}
            </p>
            <div className="mt-1 flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-zinc-300">{stat.label}</p>
              <p className="text-xs text-zinc-500">{stat.helper}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
