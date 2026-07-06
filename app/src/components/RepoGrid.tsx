import {
  GitFork,
  Star,
  CircleDot,
  GitCommit,
  ArrowUpRight,
  FolderGit,
} from "lucide-react";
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
  TypeScript: "bg-sky-400/10 text-sky-300 border-sky-400/20",
  Python: "bg-yellow-400/10 text-yellow-300 border-yellow-400/20",
  JavaScript: "bg-amber-400/10 text-amber-300 border-amber-400/20",
  Kotlin: "bg-pink-400/10 text-pink-300 border-pink-400/20",
  HTML: "bg-orange-400/10 text-orange-300 border-orange-400/20",
  Swift: "bg-pink-400/10 text-pink-300 border-pink-400/20",
  Java: "bg-red-400/10 text-red-300 border-red-400/20",
  Go: "bg-cyan-400/10 text-cyan-300 border-cyan-400/20",
  Rust: "bg-orange-500/10 text-orange-300 border-orange-500/20",
  "C++": "bg-indigo-400/10 text-indigo-300 border-indigo-400/20",
};

function getStatusBadge(
  commitCount: number,
  openIssues: number
): { text: string; class: string } {
  if (commitCount > 10) {
    return {
      text: "Shipping",
      class: "bg-emerald-400/10 text-emerald-200 border-emerald-400/20",
    };
  }
  if (commitCount > 0) {
    return {
      text: "Moving",
      class: "bg-sky-400/10 text-sky-200 border-sky-400/20",
    };
  }
  if (openIssues > 0) {
    return {
      text: "Attention",
      class: "bg-amber-400/10 text-amber-200 border-amber-400/20",
    };
  }
  return {
    text: "Quiet",
    class: "bg-white/[0.03] text-zinc-500 border-white/10",
  };
}

function getLanguageColor(lang: string | null): string {
  if (!lang) return "bg-white/[0.03] text-zinc-500 border-white/10";
  return (
    languageColors[lang] || "bg-white/[0.03] text-zinc-500 border-white/10"
  );
}

function MiniSparkline({
  commitCount,
  name,
}: {
  commitCount: number;
  name: string;
}) {
  const bars = 8;
  const seed = [...name].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const heights = Array.from({ length: bars }, (_, i) => {
    if (commitCount === 0) return i % 2 === 0 ? 16 : 24;
    return 28 + ((seed + commitCount * (i + 3) + i * 11) % 42);
  });
  const maxH = Math.max(...heights, 1);

  return (
    <div className="flex h-6 items-end gap-[3px]" aria-hidden="true">
      {heights.map((h, i) => (
        <div
          key={i}
          className={`w-1 rounded-full ${commitCount > 0 ? "bg-emerald-300/60" : "bg-white/10"}`}
          style={{
            height: `${Math.max(18, (h / maxH) * 100)}%`,
            opacity: commitCount > 0 ? 0.45 + (i / bars) * 0.45 : 1,
          }}
        />
      ))}
    </div>
  );
}

export function RepoGrid({
  repos,
  activity,
  onSelectViz,
  activeViz,
}: RepoGridProps) {
  const sortedRepos = [...repos].sort((a, b) => {
    const aActivity = activity.find(act => act.repo.name === a.name);
    const bActivity = activity.find(act => act.repo.name === b.name);
    return (bActivity?.commitCount || 0) - (aActivity?.commitCount || 0);
  });

  if (repos.length === 0) {
    return (
      <div className="panel p-6 text-center">
        <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
          <FolderGit className="h-4 w-4 text-zinc-500" />
        </div>
        <p className="text-sm font-medium text-zinc-200">
          No repositories found
        </p>
        <p className="mt-1 text-xs text-zinc-500">
          Check the configured GitHub account or token permissions.
        </p>
      </div>
    );
  }

  return (
    <div className="panel flex max-h-[calc(100vh-190px)] flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div>
          <p className="text-sm font-medium text-zinc-100">Repositories</p>
          <p className="text-xs text-zinc-500">
            Sorted by recent commit volume
          </p>
        </div>
        <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1 text-xs text-zinc-400">
          {repos.length} total
        </span>
      </div>
      <div className="space-y-2 overflow-y-auto p-3">
        {sortedRepos.map(repo => {
          const repoActivity = activity.find(a => a.repo.name === repo.name);
          const commitCount = repoActivity?.commitCount || 0;
          const status = getStatusBadge(commitCount, repo.openIssues);
          const isActive = activeViz === repo.name;

          return (
            <div
              key={repo.id}
              role="button"
              tabIndex={0}
              aria-pressed={isActive}
              onClick={() => onSelectViz(repo.name)}
              onKeyDown={event => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onSelectViz(repo.name);
                }
              }}
              className={`group cursor-pointer rounded-lg border p-3 outline-none transition-all focus-visible:border-emerald-300/40 focus-visible:ring-2 focus-visible:ring-emerald-300/15 ${
                isActive
                  ? "border-emerald-300/35 bg-emerald-300/[0.07] shadow-[0_0_0_1px_rgba(110,231,183,0.06)]"
                  : "border-white/10 bg-white/[0.025] hover:border-white/15 hover:bg-white/[0.045]"
              }`}
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <a
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={e => e.stopPropagation()}
                    className="flex min-w-0 items-center gap-1.5 text-sm font-medium text-zinc-100 transition-colors hover:text-emerald-200"
                  >
                    <span className="truncate">{repo.name}</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0 text-zinc-600 transition-colors group-hover:text-emerald-300" />
                  </a>
                  {repo.description && (
                    <p className="mt-1 line-clamp-2 text-xs leading-5 text-zinc-500">
                      {repo.description}
                    </p>
                  )}
                </div>
                <div className="shrink-0">
                  <MiniSparkline commitCount={commitCount} name={repo.name} />
                </div>
              </div>

              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-md border px-1.5 py-0.5 text-[10px] ${status.class}`}
                >
                  {status.text}
                </span>
                {repo.language && (
                  <span
                    className={`rounded-md border px-1.5 py-0.5 text-[10px] ${getLanguageColor(repo.language)}`}
                  >
                    {repo.language}
                  </span>
                )}
                <span className="text-[10px] text-zinc-600">
                  Updated{" "}
                  {formatDistanceToNow(new Date(repo.updatedAt), {
                    addSuffix: true,
                  })}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2 border-t border-white/10 pt-3 text-[11px] text-zinc-500">
                <span className="flex items-center gap-1">
                  <Star className="h-3 w-3" />
                  <span className="tabular-nums text-zinc-300">
                    {repo.stars}
                  </span>
                </span>
                <span className="flex items-center gap-1">
                  <GitFork className="h-3 w-3" />
                  <span className="tabular-nums text-zinc-300">
                    {repo.forks}
                  </span>
                </span>
                <span className="flex items-center gap-1">
                  <CircleDot className="h-3 w-3" />
                  <span className="tabular-nums text-zinc-300">
                    {repo.openIssues}
                  </span>
                </span>
                <span className="flex items-center gap-1 text-emerald-300/80">
                  <GitCommit className="h-3 w-3" />
                  <span className="tabular-nums">{commitCount}</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
