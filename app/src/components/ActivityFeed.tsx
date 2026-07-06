import { GitCommit, Radio, UserRound } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface FeedCommit {
  sha: string;
  message: string;
  date: string;
  author: string;
  repoName: string;
  htmlUrl: string;
}

interface ActivityFeedProps {
  commits: FeedCommit[];
  loading: boolean;
}

export function ActivityFeed({ commits, loading }: ActivityFeedProps) {
  if (loading) {
    return (
      <div className="panel h-full p-4">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-zinc-100">Activity Feed</p>
            <p className="text-xs text-zinc-500">Recent commits across repos</p>
          </div>
          <Radio className="h-4 w-4 text-zinc-600" />
        </div>
        <div className="animate-pulse space-y-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex gap-2">
              <div className="h-8 w-8 rounded-lg bg-white/10" />
              <div className="flex-1 space-y-1">
                <div className="h-3 w-3/4 rounded bg-white/10" />
                <div className="h-2 w-1/2 rounded bg-white/[0.06]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (commits.length === 0) {
    return (
      <div className="panel flex h-full min-h-64 flex-col items-center justify-center p-6 text-center">
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
          <GitCommit className="h-4 w-4 text-zinc-500" />
        </div>
        <p className="text-sm font-medium text-zinc-200">No recent commits</p>
        <p className="mt-1 text-xs text-zinc-500">
          No activity was found in the last 30 days.
        </p>
      </div>
    );
  }

  return (
    <div className="panel flex h-full flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div>
          <p className="text-sm font-medium text-zinc-100">Activity Feed</p>
          <p className="text-xs text-zinc-500">Recent commits across repos</p>
        </div>
        <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1 text-xs text-zinc-400">
          {commits.length} events
        </span>
      </div>
      <div className="max-h-[calc(100vh-220px)] flex-1 space-y-1 overflow-y-auto p-3">
        {commits.map((commit, i) => (
          <a
            key={`${commit.sha}-${i}`}
            href={commit.htmlUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-3 rounded-lg border border-transparent p-2.5 transition-colors hover:border-white/10 hover:bg-white/[0.035]"
          >
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-400/15 bg-emerald-400/10">
              <GitCommit className="h-3.5 w-3.5 text-emerald-300/80" />
            </div>
            <div className="min-w-0 flex-1 border-b border-white/10 pb-2 group-last:border-b-0">
              <p className="truncate text-sm text-zinc-200 transition-colors group-hover:text-emerald-200">
                {commit.message.split("\n")[0]}
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                <span className="rounded-md bg-white/[0.03] px-1.5 py-0.5 text-zinc-400">
                  {commit.repoName}
                </span>
                <span>
                  {formatDistanceToNow(new Date(commit.date), {
                    addSuffix: true,
                  })}
                </span>
                <span className="inline-flex items-center gap-1">
                  <UserRound className="h-3 w-3" />
                  {commit.author}
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
