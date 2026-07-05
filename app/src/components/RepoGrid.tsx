import { GitFork, Star, CircleDot, GitCommit } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface Repo {
  id: number;
  name: string;
  fullName: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  openIssues: number;
  htmlUrl: string;
  updatedAt: string;
}

interface ActivityItem {
  repo: { id: number; name: string };
  commitCount: number;
  issueCount: number;
}

interface RepoGridProps {
  repos: Repo[];
  activity: ActivityItem[];
  onSelectViz: (name: string) => void;
  activeViz: string | null;
}

const languageColors: Record<string, string> = {
  TypeScript: "bg-blue-500/15 text-blue-400 border-blue-500/20",
  Python: "bg-yellow-500/15 text-yellow-400 border-yellow-500/20",
  JavaScript: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  Kotlin: "bg-purple-500/15 text-purple-400 border-purple-500/20",
  HTML: "bg-orange-500/15 text-orange-400 border-orange-500/20",
  Swift: "bg-pink-500/15 text-pink-400 border-pink-500/20",
  Java: "bg-red-500/15 text-red-400 border-red-500/20",
  Go: "bg-cyan-500/15 text-cyan-400 border-cyan-500/20",
  Rust: "bg-orange-600/15 text-orange-500 border-orange-600/20",
  "C++": "bg-indigo-500/15 text-indigo-400 border-indigo-500/20",
};

function getStatusBadge(commitCount: number, openIssues: number): { text: string; class: string } {
  if (commitCount > 10) return { text: "Active", class: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20" };
  if (commitCount > 0) return { text: "In Progress", class: "bg-blue-500/15 text-blue-400 border-blue-500/20" };
  if (openIssues > 0) return { text: "Needs Attention", class: "bg-amber-500/15 text-amber-400 border-amber-500/20" };
  return { text: "Stable", class: "bg-zinc-500/15 text-zinc-500 border-zinc-500/20" };
}

function getLanguageColor(lang: string | null): string {
  if (!lang) return "bg-zinc-800 text-zinc-500 border-zinc-700";
  return languageColors[lang] || "bg-zinc-800 text-zinc-500 border-zinc-700";
}

function MiniSparkline(commitCount: number) {
  const bars = 7;
  const heights = Array.from({ length: bars }, () => Math.random() * Math.min(commitCount, 10));
  const maxH = Math.max(...heights, 1);

  return (
    <div className="flex items-end gap-[2px] h-5">
      {heights.map((h, i) => (
        <div
          key={i}
          className="w-1 rounded-sm bg-emerald-500/40"
          style={{ height: `${(h / maxH) * 100}%`, opacity: 0.3 + (i / bars) * 0.7 }}
        />
      ))}
    </div>
  );
}

export function RepoGrid({ repos, activity, onSelectViz, activeViz }: RepoGridProps) {
  const sortedRepos = [...repos].sort((a, b) => {
    const aActivity = activity.find((act) => act.repo.name === a.name);
    const bActivity = activity.find((act) => act.repo.name === b.name);
    return (bActivity?.commitCount || 0) - (aActivity?.commitCount || 0);
  });

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between px-1">
        <p className="text-xs font-medium text-zinc-400">Repositories</p>
        <span className="text-[10px] text-zinc-600">{repos.length} total</span>
      </div>
      <div className="space-y-2 max-h-[calc(100vh-240px)] overflow-y-auto pr-1">
        {sortedRepos.map((repo) => {
          const repoActivity = activity.find((a) => a.repo.name === repo.name);
          const commitCount = repoActivity?.commitCount || 0;
          const status = getStatusBadge(commitCount, repo.openIssues);
          const isActive = activeViz === repo.name;

          return (
            <div
              key={repo.id}
              onClick={() => onSelectViz(repo.name)}
              className={`p-3 rounded-lg border cursor-pointer transition-all hover:bg-zinc-800/40 ${
                isActive
                  ? "bg-zinc-800/60 border-emerald-500/30 ring-1 ring-emerald-500/10"
                  : "bg-zinc-900/40 border-zinc-800/60 hover:border-zinc-700"
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2 min-w-0">
                  <a
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-sm font-medium text-zinc-200 hover:text-emerald-400 transition-colors truncate"
                  >
                    {repo.name}
                  </a>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded border ${status.class} shrink-0`}>
                    {status.text}
                  </span>
                </div>
                <div className="flex items-center gap-1 shrink-0 ml-2">
                  {MiniSparkline(commitCount)}
                </div>
              </div>

              {repo.description && (
                <p className="text-[11px] text-zinc-500 mb-2 line-clamp-1">{repo.description}</p>
              )}

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-[10px] text-zinc-600">
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    {repo.stars}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="w-3 h-3" />
                    {repo.forks}
                  </span>
                  {repo.openIssues > 0 && (
                    <span className="flex items-center gap-1">
                      <CircleDot className="w-3 h-3" />
                      {repo.openIssues}
                    </span>
                  )}
                  {commitCount > 0 && (
                    <span className="flex items-center gap-1 text-emerald-500/70">
                      <GitCommit className="w-3 h-3" />
                      {commitCount}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {repo.language && (
                    <span className={`text-[9px] px-1.5 py-0.5 rounded border ${getLanguageColor(repo.language)}`}>
                      {repo.language}
                    </span>
                  )}
                  <span className="text-[9px] text-zinc-600">
                    {formatDistanceToNow(new Date(repo.updatedAt), { addSuffix: true })}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
