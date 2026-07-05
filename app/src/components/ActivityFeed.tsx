import { GitCommit } from "lucide-react";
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
      <div className="panel p-4 h-full">
        <p className="text-xs font-medium text-zinc-400 mb-3">Activity Feed</p>
        <div className="space-y-3 animate-pulse">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex gap-2">
              <div className="w-6 h-6 rounded-full bg-zinc-800" />
              <div className="flex-1 space-y-1">
                <div className="h-3 bg-zinc-800 rounded w-3/4" />
                <div className="h-2 bg-zinc-800 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (commits.length === 0) {
    return (
      <div className="panel p-4 h-full">
        <p className="text-xs font-medium text-zinc-400 mb-3">Activity Feed</p>
        <p className="text-xs text-zinc-600 text-center py-8">No activity in the last 30 days</p>
      </div>
    );
  }

  return (
    <div className="panel h-full flex flex-col">
      <div className="px-4 py-3 border-b border-zinc-800/60 flex items-center justify-between">
        <p className="text-xs font-medium text-zinc-400">Activity Feed</p>
        <span className="text-[10px] text-zinc-600">{commits.length} events</span>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-1 max-h-[calc(100vh-220px)]">
        {commits.map((commit, i) => (
          <a
            key={`${commit.sha}-${i}`}
            href={commit.htmlUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-2.5 p-2 rounded-md hover:bg-zinc-800/40 transition-colors group"
          >
            <div className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 mt-0.5">
              <GitCommit className="w-3 h-3 text-emerald-500/60" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-zinc-300 truncate group-hover:text-emerald-400 transition-colors">
                {commit.message.split("\n")[0]}
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] text-zinc-500">{commit.repoName}</span>
                <span className="text-[10px] text-zinc-600">{formatDistanceToNow(new Date(commit.date), { addSuffix: true })}</span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
