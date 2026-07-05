import { GitCommit, CircleDot, FolderGit, Zap } from "lucide-react";

interface StatsBarProps {
  repoCount: number;
  totalOpenIssues: number;
  totalCommits30d: number;
  activeProjects: number;
}

export function StatsBar({ repoCount, totalOpenIssues, totalCommits30d, activeProjects }: StatsBarProps) {
  const stats = [
    { label: "Active Repos", value: repoCount, icon: FolderGit, color: "text-blue-400" },
    { label: "Open Issues", value: totalOpenIssues, icon: CircleDot, color: "text-amber-400" },
    { label: "Commits (30d)", value: totalCommits30d, icon: GitCommit, color: "text-emerald-400" },
    { label: "Active Projects", value: activeProjects, icon: Zap, color: "text-purple-400" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((stat) => (
        <div key={stat.label} className="panel p-4 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-zinc-800/60 flex items-center justify-center shrink-0">
            <stat.icon className={`w-4 h-4 ${stat.color}`} />
          </div>
          <div>
            <p className="text-xl font-semibold text-zinc-100">{stat.value}</p>
            <p className="text-[11px] text-zinc-500">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
