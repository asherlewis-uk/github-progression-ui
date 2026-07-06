import { trpc } from "@/providers/trpc";
import { Loader2, FileText, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import type { GeneratedReport } from "@/pages/Dashboard";

interface ReportHistoryProps {
  onSelect: (report: GeneratedReport) => void;
}

const typeLabels: Record<string, string> = {
  progress: "Progress",
  whats_next: "What's Next",
  whats_done: "What's Done",
  full_overview: "Overview",
};

const typeColors: Record<string, string> = {
  progress: "text-blue-400",
  whats_next: "text-amber-400",
  whats_done: "text-emerald-400",
  full_overview: "text-cyan-300",
};

export function ReportHistory({ onSelect }: ReportHistoryProps) {
  const { data, isLoading } = trpc.reports.list.useQuery({ limit: 10 });

  if (isLoading) {
    return (
      <div className="panel flex items-center justify-center gap-3 py-8">
        <Loader2 className="h-4 w-4 animate-spin text-emerald-300" />
        <p className="text-sm text-zinc-500">Loading report history</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="panel p-8 text-center">
        <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
          <FileText className="h-4 w-4 text-zinc-500" />
        </div>
        <p className="text-sm font-medium text-zinc-200">
          No reports generated yet
        </p>
        <p className="mt-1 text-xs text-zinc-500">
          Use the Generate button to create your first project narrative.
        </p>
      </div>
    );
  }

  return (
    <div className="panel overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <Clock className="h-3.5 w-3.5 text-zinc-500" />
          <h3 className="text-sm font-medium text-zinc-100">Recent Reports</h3>
        </div>
        <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1 text-xs text-zinc-500">
          {data.length} saved
        </span>
      </div>
      <div className="divide-y divide-white/10">
        {data.map(report => (
          <button
            type="button"
            key={report.id}
            onClick={() =>
              onSelect({
                title: report.title,
                content: report.content,
                type: report.type as GeneratedReport["type"],
              })
            }
            className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors hover:bg-white/[0.04]"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
                <FileText
                  className={`h-3.5 w-3.5 ${typeColors[report.type] || "text-zinc-500"}`}
                />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-zinc-200">
                  {report.title}
                </p>
                <p className="mt-0.5 text-xs text-zinc-600">
                  {formatDistanceToNow(report.createdAt, { addSuffix: true })}
                </p>
              </div>
            </div>
            <span
              className={`shrink-0 text-xs ${typeColors[report.type] || "text-zinc-500"}`}
            >
              {typeLabels[report.type] || report.type}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
