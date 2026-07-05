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
import { Loader2, Activity, LayoutDashboard, BarChart3 } from "lucide-react";

export type ReportType = "progress" | "whats_next" | "whats_done" | "full_overview";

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
  const [activeTab, setActiveTab] = useState<"dashboard" | "activity">("dashboard");

  const reposQuery = trpc.github.listRepos.useQuery({ username: "asherlewis-uk" });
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
    return commits.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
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
      return { repoCount: 0, totalOpenIssues: 0, totalCommits30d: 0, activeProjects: 0 };
    }
    return {
      repoCount: reposQuery.data.length,
      totalOpenIssues: reposQuery.data.reduce((sum, r) => sum + r.openIssues, 0),
      totalCommits30d: recentActivity.data.reduce((sum, a) => sum + a.commitCount, 0),
      activeProjects: recentActivity.data.filter((a) => a.commitCount > 0).length,
    };
  }, [reposQuery.data, recentActivity.data]);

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
    } catch (error) {
      setReport({
        title: "Error",
        content: "Failed to generate report. The GitHub API may be rate-limited or the token needs refreshing.",
        type,
      });
    } finally {
      setGenerating(false);
    }
  };

  const isLoading = reposQuery.isLoading || recentActivity.isLoading;

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      {/* Header */}
      <header className="border-b border-zinc-800/60 bg-[#09090b]/90 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-emerald-500/15 rounded-lg flex items-center justify-center border border-emerald-500/20">
                <Activity className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div>
                <h1 className="text-sm font-semibold tracking-tight text-zinc-100">Dev Mission Control</h1>
              </div>
            </div>

            <nav className="hidden sm:flex items-center gap-1">
              <button
                onClick={() => setActiveTab("dashboard")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  activeTab === "dashboard"
                    ? "bg-zinc-800 text-zinc-200"
                    : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50"
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab("activity")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  activeTab === "activity"
                    ? "bg-zinc-800 text-zinc-200"
                    : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50"
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                Activity
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => { setShowHistory(!showHistory); setReport(null); }}
              className={`text-xs px-3 py-1.5 rounded-md transition-colors ${
                showHistory ? "bg-zinc-800 text-zinc-200" : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50"
              }`}
            >
              History
            </button>
            <GenerateDropdown onGenerate={handleGenerate} generating={generating} />
          </div>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-5 space-y-5">
        {/* Stats Bar */}
        <StatsBar
          repoCount={stats.repoCount}
          totalOpenIssues={stats.totalOpenIssues}
          totalCommits30d={stats.totalCommits30d}
          activeProjects={stats.activeProjects}
        />

        {/* Report / History overlay */}
        {(report || showHistory) && !generating && (
          <div className="animate-fade-in">
            {report && <ReportDisplay report={report} onClose={() => setReport(null)} />}
            {showHistory && !report && <ReportHistory onSelect={setReport} />}
          </div>
        )}

        {/* Loading state */}
        {generating && (
          <div className="panel flex items-center justify-center py-12">
            <div className="text-center space-y-3">
              <Loader2 className="w-5 h-5 animate-spin text-emerald-400 mx-auto" />
              <p className="text-sm text-zinc-400">Analyzing GitHub activity and generating report...</p>
            </div>
          </div>
        )}

        {/* Main 3-column layout */}
        {!generating && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Left: Repositories */}
            <div className="lg:col-span-3">
              {isLoading ? (
                <div className="panel p-4">
                  <div className="animate-pulse space-y-3">
                    <div className="h-4 w-24 bg-zinc-800 rounded" />
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="h-16 bg-zinc-800/60 rounded-lg" />
                    ))}
                  </div>
                </div>
              ) : (
                <RepoGrid
                  repos={reposQuery.data || []}
                  activity={recentActivity.data || []}
                  onSelectViz={(name) => setVizRepo(vizRepo === name ? null : name)}
                  activeViz={vizRepo}
                />
              )}
            </div>

            {/* Center: Activity Visualization + Report Area */}
            <div className="lg:col-span-6 space-y-4">
              {vizRepo && recentActivity.data ? (
                <div className="animate-fade-in">
                  <ActivityVisualization
                    repoName={vizRepo}
                    activity={recentActivity.data.find((a) => a.repo.name === vizRepo)}
                  />
                </div>
              ) : (
                <div className="panel p-8 text-center">
                  <BarChart3 className="w-8 h-8 text-zinc-700 mx-auto mb-3" />
                  <p className="text-sm text-zinc-400 mb-1">Select a repository to view activity</p>
                  <p className="text-xs text-zinc-600">Click any repo card on the left to see commits, issues, and contributor data</p>
                </div>
              )}

              {/* Contribution Heatmap */}
              <ContributionHeatmap data={heatmapData} loading={isLoading} />
            </div>

            {/* Right: Activity Feed */}
            <div className="lg:col-span-3">
              <ActivityFeed commits={allCommits} loading={isLoading} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
