import { useState, useMemo } from "react";
import { trpc } from "@/providers/trpc";
import { RepoGrid } from "@/components/RepoGrid";
import { ReportDisplay } from "@/components/ReportDisplay";
import { GenerateDropdown } from "@/components/GenerateDropdown";
import { ActivityVisualization } from "@/components/ActivityVisualization";
import { ReportHistory } from "@/components/ReportHistory";
import { StatsBar } from "@/components/StatsBar";
import { ActivityFeed } from "@/components/ActivityFeed";
import { ContributionHeatmap } from "@/components/ContributionHeatmap";
import {
  Loader2,
  Activity,
  LayoutDashboard,
  BarChart3,
  GitBranch,
  Github,
  History,
  Sparkles,
  GitCommit,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export type ReportType =
  "progress" | "whats_next" | "whats_done" | "full_overview";

export interface GeneratedReport {
  title: string;
  content: string;
  type: ReportType;
}

export default function Dashboard() {
  const [report, setReport] = useState<GeneratedReport | null>(null);
  const [generating, setGenerating] = useState(false);
  const [vizRepo, setVizRepo] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [activeTab, setActiveTab] = useState<"dashboard" | "activity">(
    "dashboard"
  );

  const reposQuery = trpc.github.listRepos.useQuery({
    username: "asherlewis-uk",
  });
  const generateMutation = trpc.reports.generate.useMutation();

  const recentActivity = trpc.github.getRecentActivity.useQuery(
    { owner: "asherlewis-uk", daysBack: 30, repoLimit: 12 },
    { enabled: !reposQuery.isLoading }
  );

  const allCommits = useMemo(() => {
    if (!recentActivity.data) return [];
    const commits: Array<{
      sha: string;
      message: string;
      date: string;
      author: string;
      repoName: string;
      htmlUrl: string;
    }> = [];
    for (const act of recentActivity.data) {
      for (const c of act.commits) {
        commits.push({
          sha: c.sha,
          message: c.message,
          date: c.date,
          author: c.author,
          repoName: act.repo.name,
          htmlUrl: `https://github.com/${act.repo.fullName}/commit/${c.sha}`,
        });
      }
    }
    return commits.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }, [recentActivity.data]);

  const heatmapData = useMemo(() => {
    const daily: Record<string, number> = {};
    const now = new Date();
    for (let i = 180; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      daily[d.toISOString().split("T")[0]] = 0;
    }
    for (const c of allCommits) {
      const date = c.date.split("T")[0];
      if (daily[date] !== undefined) {
        daily[date]++;
      }
    }
    return Object.entries(daily).map(([date, count]) => ({ date, count }));
  }, [allCommits]);

  const stats = useMemo(() => {
    if (!reposQuery.data || !recentActivity.data) {
      return {
        repoCount: 0,
        totalOpenIssues: 0,
        totalCommits30d: 0,
        activeProjects: 0,
      };
    }
    return {
      repoCount: reposQuery.data.length,
      totalOpenIssues: reposQuery.data.reduce(
        (sum, r) => sum + r.openIssues,
        0
      ),
      totalCommits30d: recentActivity.data.reduce(
        (sum, a) => sum + a.commitCount,
        0
      ),
      activeProjects: recentActivity.data.filter(a => a.commitCount > 0).length,
    };
  }, [reposQuery.data, recentActivity.data]);

  const topActivity = useMemo(() => {
    if (!recentActivity.data || recentActivity.data.length === 0)
      return undefined;
    return [...recentActivity.data].sort(
      (a, b) => b.commitCount - a.commitCount
    )[0];
  }, [recentActivity.data]);

  const visualizedActivity = useMemo(() => {
    if (!recentActivity.data) return undefined;
    if (vizRepo) {
      return recentActivity.data.find(a => a.repo.name === vizRepo);
    }
    return topActivity;
  }, [recentActivity.data, topActivity, vizRepo]);

  const visualizedRepoName = vizRepo ?? visualizedActivity?.repo.name ?? null;

  const handleGenerate = async (type: ReportType) => {
    setGenerating(true);
    setReport(null);
    setShowHistory(false);
    try {
      const result = await generateMutation.mutateAsync({
        type,
        owner: "asherlewis-uk",
        daysBack: 30,
      });
      setReport(result);
    } catch {
      setReport({
        title: "Error",
        content:
          "Failed to generate report. The GitHub API may be rate-limited or the token needs refreshing.",
        type,
      });
    } finally {
      setGenerating(false);
    }
  };

  const isLoading = reposQuery.isLoading || recentActivity.isLoading;

  return (
    <div className="app-shell min-h-screen text-zinc-100">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#09090b]/88 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1480px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-5">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-400/20 bg-emerald-400/10 shadow-[0_0_0_1px_rgba(16,185,129,0.04)]">
                <Activity className="h-4 w-4 text-emerald-300" />
              </div>
              <div className="min-w-0">
                <h1 className="truncate text-sm font-semibold text-zinc-50">
                  Dev Mission Control
                </h1>
                <p className="hidden text-xs text-zinc-500 sm:block">
                  asherlewis-uk repository intelligence
                </p>
              </div>
            </div>

            <nav className="hidden items-center rounded-lg border border-white/10 bg-white/[0.03] p-1 sm:flex">
              <button
                type="button"
                onClick={() => setActiveTab("dashboard")}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  activeTab === "dashboard"
                    ? "bg-zinc-100 text-zinc-950"
                    : "text-zinc-500 hover:bg-white/[0.05] hover:text-zinc-200"
                }`}
              >
                <LayoutDashboard className="h-3.5 w-3.5" />
                Dashboard
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("activity")}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  activeTab === "activity"
                    ? "bg-zinc-100 text-zinc-950"
                    : "text-zinc-500 hover:bg-white/[0.05] hover:text-zinc-200"
                }`}
              >
                <BarChart3 className="h-3.5 w-3.5" />
                Activity
              </button>
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setShowHistory(!showHistory);
                setReport(null);
              }}
              className={`inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-xs font-medium transition-colors ${
                showHistory
                  ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-200"
                  : "border-white/10 bg-white/[0.03] text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-100"
              }`}
            >
              <History className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">History</span>
            </button>
            <GenerateDropdown
              onGenerate={handleGenerate}
              generating={generating}
            />
          </div>
        </div>
      </header>

      <main className="relative mx-auto max-w-[1480px] space-y-5 px-4 py-5 sm:px-6 lg:py-6">
        <section className="panel overflow-hidden">
          <div className="grid gap-5 p-5 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-200">
                  <Sparkles className="h-3.5 w-3.5" />
                  Premium GitHub overview
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-400">
                  <Github className="h-3.5 w-3.5" />
                  Live repository data
                </span>
              </div>
              <h2 className="text-2xl font-semibold text-zinc-50 md:text-3xl">
                Portfolio signal, delivery cadence, and AI reports in one
                cockpit.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
                Track active repositories, recent commits, open issues, and
                generated progress reports without leaving the operational
                dashboard.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="rounded-lg border border-white/10 bg-black/20 px-3 py-2">
                <p className="text-zinc-500">Window</p>
                <p className="mt-1 font-medium text-zinc-100">30 days</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-black/20 px-3 py-2">
                <p className="text-zinc-500">Scan</p>
                <p className="mt-1 font-medium text-zinc-100">12 repos</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-black/20 px-3 py-2">
                <p className="text-zinc-500">Focus</p>
                <p className="mt-1 truncate font-medium text-zinc-100">
                  {visualizedRepoName ?? "Loading"}
                </p>
              </div>
            </div>
          </div>
        </section>

        <StatsBar
          repoCount={stats.repoCount}
          totalOpenIssues={stats.totalOpenIssues}
          totalCommits30d={stats.totalCommits30d}
          activeProjects={stats.activeProjects}
          onStatClick={(stat) => {
            console.log(`Stat clicked: ${stat}`);
            // Future: Add filtering logic here
          }}
        />

        {(report || showHistory) && !generating && (
          <div className="animate-fade-in">
            {report && (
              <ReportDisplay report={report} onClose={() => setReport(null)} />
            )}
            {showHistory && !report && <ReportHistory onSelect={setReport} />}
          </div>
        )}

        {generating && (
          <div className="panel flex items-center justify-center px-6 py-12">
            <div className="max-w-sm text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-emerald-400/20 bg-emerald-400/10">
                <Loader2 className="h-5 w-5 animate-spin text-emerald-300" />
              </div>
              <p className="text-sm font-medium text-zinc-100">
                Generating report
              </p>
              <p className="mt-1 text-sm text-zinc-500">
                Analyzing recent GitHub activity, issues, and commit cadence.
              </p>
            </div>
          </div>
        )}

        {!generating && activeTab === "dashboard" && (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="lg:col-span-5 xl:col-span-4">
              {isLoading ? (
                <div className="panel p-4">
                  <div className="animate-pulse space-y-3">
                    <div className="h-4 w-28 rounded bg-white/10" />
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className="h-20 rounded-lg bg-white/[0.04]"
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <RepoGrid
                  repos={reposQuery.data || []}
                  activity={recentActivity.data || []}
                  onSelectViz={name =>
                    setVizRepo(vizRepo === name ? null : name)
                  }
                  activeViz={vizRepo}
                />
              )}
            </div>

            <div className="space-y-4 lg:col-span-7 xl:col-span-8">
              {/* Recent Commits Feed */}
              {allCommits.length > 0 && (
                <div className="panel max-h-[280px] overflow-hidden">
                  <div className="border-b border-white/10 px-4 py-3">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-zinc-100">Recent Commits</p>
                      <span className="text-xs text-zinc-500">{allCommits.length} total</span>
                    </div>
                  </div>
                  <div className="overflow-y-auto" style={{ maxHeight: '220px' }}>
                    {allCommits.slice(0, 8).map((commit) => (
                      <a
                        key={commit.sha}
                        href={commit.htmlUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start gap-3 border-b border-white/5 px-4 py-3 transition-colors hover:bg-white/[0.02]"
                      >
                        <GitCommit className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400/60" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm text-zinc-200">{commit.message.split('\n')[0]}</p>
                          <div className="mt-1 flex items-center gap-2 text-xs text-zinc-500">
                            <span className="truncate">{commit.repoName}</span>
                            <span>·</span>
                            <span>{formatDistanceToNow(new Date(commit.date), { addSuffix: true })}</span>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
              
              {visualizedActivity && visualizedRepoName ? (
                <div className="animate-fade-in">
                  <ActivityVisualization
                    repoName={visualizedRepoName}
                    activity={visualizedActivity}
                  />
                </div>
              ) : (
                <div className="panel px-6 py-10 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
                    <BarChart3 className="h-5 w-5 text-zinc-500" />
                  </div>
                  <p className="text-sm font-medium text-zinc-200">
                    Select a repository to inspect activity
                  </p>
                  <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-zinc-500">
                    Repository cards open a 30-day commit, issue, and
                    contributor view in this workspace.
                  </p>
                </div>
              )}

              <ContributionHeatmap data={heatmapData} loading={isLoading} />
            </div>

            <div className="lg:col-span-3">
              <ActivityFeed commits={allCommits} loading={isLoading} />
            </div>
          </div>
        )}

        {!generating && activeTab === "activity" && (
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
            <div className="space-y-4 xl:col-span-8">
              <ActivityFeed commits={allCommits} loading={isLoading} />
              <ContributionHeatmap data={heatmapData} loading={isLoading} />
            </div>
            <div className="space-y-4 xl:col-span-4">
              <div className="panel p-4">
                <div className="mb-3 flex items-center gap-2">
                  <GitBranch className="h-4 w-4 text-emerald-300" />
                  <div>
                    <p className="text-sm font-medium text-zinc-100">
                      Repository selector
                    </p>
                    <p className="text-xs text-zinc-500">
                      Choose a repo to update the activity focus.
                    </p>
                  </div>
                </div>
                {isLoading ? (
                  <div className="animate-pulse space-y-3">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className="h-20 rounded-lg bg-white/[0.04]"
                      />
                    ))}
                  </div>
                ) : (
                  <RepoGrid
                    repos={reposQuery.data || []}
                    activity={recentActivity.data || []}
                    onSelectViz={name =>
                      setVizRepo(vizRepo === name ? null : name)
                    }
                    activeViz={vizRepo}
                  />
                )}
              </div>
              {visualizedActivity && visualizedRepoName && (
                <ActivityVisualization
                  repoName={visualizedRepoName}
                  activity={visualizedActivity}
                />
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
